import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import SlideEngine from './SlideEngine';
import { prepareRoom, useSlideSync } from './useSlideSync';
import '../styles/presenter.css';

export interface PresentationShellProps {
 children: ReactNode[];
 notes?: string[];
 titles?: string[];
 title?: string;
 speakerName?: string;
 targetMinutes?: number;
 logoSrc?: string;
 defaultRoom?: string;
 syncNamespace?: string;
}
type PresenterProps = {
 page: number; total: number; notes: string[]; slideTitles: string[];
 go: (index: number) => void; room: string; title: string;
 speakerName?: string; targetMinutes?: number; logoSrc?: string; syncNamespace: string;
};

type Mode='slides'|'presenter'|'audience'|'preview';
function urlFor(view:Mode,room:string,page:number) {
 const url=new URL(window.location.href);url.searchParams.set('view',view);url.searchParams.set('room',room);url.searchParams.set('page',String(page+1));return url.href;
}
function currentMode():Mode {const x=new URL(window.location.href).searchParams.get('view');return x==='presenter'||x==='audience'||x==='preview'?x:'slides';}
function roomName(fallback:string){const value=new URL(window.location.href).searchParams.get('room')||fallback;return /^[a-zA-Z0-9_-]{1,64}$/.test(value)?value:'live';}

export default function PresentationShell({
 children, notes=[], titles=[], title='演示课件', speakerName,
 targetMinutes, logoSrc, defaultRoom='live', syncNamespace='talk-deck-presenter-v1',
}:PresentationShellProps) {
 const slideTitles=children.map((_,i)=>titles[i]||`第 ${i+1} 页`);
 const [mode,setMode]=useState<Mode>(currentMode);const [room]=useState(()=>roomName(defaultRoom));
 const linked=mode==='presenter'||mode==='audience';
 const {page,go}=useSlideSync(children.length,room,linked,syncNamespace);
 const [popupBlocked,setPopupBlocked]=useState(false);
 useEffect(()=>{
  const url=new URL(window.location.href);url.searchParams.set('page',String(page+1));
  if(mode!=='slides'){url.searchParams.set('view',mode);url.searchParams.set('room',room);}
  history.replaceState(null,'',url.href);
  document.title=mode==='presenter'?`${title} — 演讲者视图`:mode==='audience'?`${title} — 观众放映`:title;
 },[mode,page,room,title]);
 const openPresenter=useCallback(()=>{
  prepareRoom(room,page,syncNamespace);
  const win=window.open(urlFor('presenter',room,page),`talk-deck-presenter-${encodeURIComponent(location.pathname)}-${syncNamespace}-${room}`,'popup,width=1400,height=900');
  setPopupBlocked(!win);
  if(win){setMode('audience');win.focus();}
 },[page,room,syncNamespace]);
 if(mode==='presenter')return <Presenter page={page} total={children.length} notes={notes} go={go} room={room} slideTitles={slideTitles} title={title} speakerName={speakerName} targetMinutes={targetMinutes} logoSrc={logoSrc} syncNamespace={syncNamespace}/>;
 if(mode==='preview')return <div className="audience-shell preview-shell" data-view="preview"><SlideEngine audience page={page} notes={[]}>{children}</SlideEngine></div>;
 const audience=mode==='audience';
 return <div className={audience?'audience-shell':''} data-view={mode}>
 {popupBlocked&&!audience&&<div className="presenter-popup-message">浏览器拦截了新窗口。允许此站点弹出窗口后，再点“演讲者视图”。</div>}
 <SlideEngine page={page} onPageChange={go} audience={audience} onOpenPresenter={openPresenter} notes={audience?[]:notes}>{children}</SlideEngine>
 </div>;
}

function Presenter({page,total,notes,go,room,slideTitles,title,speakerName,targetMinutes,logoSrc,syncNamespace}:PresenterProps) {
 const noteArea=useRef<HTMLDivElement>(null);
 const [fontSize,setFontSize]=useState(26);
 const [accumulated,setAccumulated]=useState(0);const [activeSince,setActiveSince]=useState<number|null>(null);const [now,setNow]=useState(Date.now);
 const [popupBlocked,setPopupBlocked]=useState(false);
 useEffect(()=>{noteArea.current?.scrollTo({top:0});},[page]);
 useEffect(()=>{if(activeSince===null)return;const id=setInterval(()=>setNow(Date.now()),250);return()=>clearInterval(id);},[activeSince]);
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{
   if(e.metaKey||e.ctrlKey||e.altKey||(e.target instanceof HTMLElement&&(e.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))))return;
   if(['ArrowRight','ArrowDown',' '].includes(e.key)){e.preventDefault();go(page+1);}
   else if(['ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();go(page-1);}
   else if(e.key==='Home'){e.preventDefault();go(0);}
   else if(e.key==='End'){e.preventDefault();go(total-1);}
  };
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[go,page,total]);
 const elapsed=Math.floor((accumulated+(activeSince===null?0:Math.max(0,now-activeSince)))/1000);
 const clock=`${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(elapsed%60).padStart(2,'0')}`;
 const toggleClock=()=>{
  if(activeSince===null){const t=Date.now();setNow(t);setActiveSince(t);}
  else{setAccumulated(x=>x+Date.now()-activeSince);setActiveSince(null);}
 };
 const openAudience=()=>{
  prepareRoom(room,page,syncNamespace);
  const win=window.open(urlFor('audience',room,page),`talk-deck-audience-${encodeURIComponent(location.pathname)}-${syncNamespace}-${room}`,'popup,width=1280,height=800');
  setPopupBlocked(!win);
  if(win)win.focus();
 };
 return <div className="presenter-board" data-view="presenter">
 <header className="presenter-header">
  <div className="presenter-brand">{logoSrc&&<img src={logoSrc} alt=""/>}<div><h1>{title}{speakerName?` · ${speakerName}`:''}</h1><p>此窗口给你看。会议中只共享“观众窗口”。</p></div></div>
  <div className="presenter-header-actions"><div className="presenter-clock"><span>已讲用时</span><strong aria-label="演讲计时">{clock}</strong>{targetMinutes!==undefined&&Number.isFinite(targetMinutes)&&targetMinutes>0&&<small>目标 {targetMinutes} 分钟</small>}</div><div className="presenter-clock-actions"><button onClick={toggleClock}>{activeSince===null?(elapsed?'继续计时':'开始计时'):'暂停计时'}</button><button onClick={()=>{setAccumulated(0);setActiveSince(null);}}>重置</button></div><button className="presenter-primary" onClick={openAudience}>打开观众窗口 ↗</button></div>
 </header>
 {popupBlocked&&<div className="presenter-popup-message">浏览器拦截了新窗口。请允许此站点弹出窗口，再点“打开观众窗口”。</div>}
 <main className="presenter-workspace">
  <section className="presenter-previews" aria-label="幻灯片预览">
   <div className="presenter-preview-panel"><h2>当前页 <span>{page+1} / {total}</span></h2><div className="presenter-preview-viewport"><iframe title="当前页预览" src={urlFor('preview',room,page)} tabIndex={-1}/></div></div>
   <div className="presenter-preview-panel next-preview"><h2>下一页 <span>{page+1<total?slideTitles[page+1]:'已是最后一页'}</span></h2><div className="presenter-preview-viewport">{page+1<total?<iframe title="下一页预览" src={urlFor('preview',room,page+1)} tabIndex={-1}/>:<p className="presenter-end">分享结束，谢谢大家</p>}</div></div>
  </section>
  <section className="presenter-notes-panel" aria-label="本页讲稿">
   <header><div><span className="presenter-note-label">本页讲稿</span><h2>{slideTitles[page]||`第 ${page+1} 页`}</h2></div><div className="presenter-font-controls"><button aria-label="缩小讲稿字号" disabled={fontSize<=20} onClick={()=>setFontSize(x=>Math.max(20,x-2))}>A−</button><output aria-label="讲稿字号">{fontSize}</output><button aria-label="放大讲稿字号" disabled={fontSize>=38} onClick={()=>setFontSize(x=>Math.min(38,x+2))}>A＋</button></div></header>
   <div ref={noteArea} className="presenter-notes-text" data-presenter-notes style={{fontSize}}>{notes[page]||'本页暂无讲稿。'}</div>
  </section>
 </main>
 <footer className="presenter-controls">
  <div className="presenter-page-controls"><button onClick={()=>go(page-1)} disabled={page===0}>← 上一页</button><label>跳到 <select aria-label="跳转幻灯片" value={page} onChange={e=>go(Number(e.target.value))}>{Array.from({length:total},(_,i)=><option key={i} value={i}>{String(i+1).padStart(2,'0')}　{slideTitles[i]}</option>)}</select></label><button className="presenter-primary" onClick={()=>go(page+1)} disabled={page===total-1}>下一页 →</button></div>
  <p>← → 或空格翻页；在讲稿区域滚动阅读。两窗口请用同一浏览器打开。</p>
 </footer>
 </div>;
}
