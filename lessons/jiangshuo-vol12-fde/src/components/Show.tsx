import type { ReactNode } from 'react';
import { Page, asset, parallax } from './kit';
import { guests, questions } from '../data/program';

export function Brand({dark = false,volume=12}:{dark?:boolean,volume?:number}){
  return <header className={'lockup '+(dark?'dark':'')}>
    <div className="marks">
      <img alt="匠人学院 JR Academy" className="jr" src={asset('brand/jr.png')} />
      <i />
      <img alt="匠说" className="series" src={asset('brand/series.png')} />
    </div>
    <div className="vol">匠说 Vol.{volume}</div>
  </header>
}
export function Paper({children,variant=''}:{children:ReactNode,variant?:string}){
  return <Page><div className={'paper '+variant}><div className="grid-paper" aria-hidden/><Brand/>{children}</div></Page>
}
export function Portrait({id, className=''}:{id:number,className?:string}){
  const g=guests[id]
  return <div className={'portrait portrait-'+id+' '+className}><img src={asset('photos/'+g.photo)} alt={g.name}/></div>
}
export function Guest({id}:{id:number}){
  const g=guests[id]
  return <Paper variant="bio">
    <div className="guest-wrap scene" {...parallax}>
      <div className="stage">
        <div className="guest-back" />
        <div className="photo-stack flip"><Portrait id={id}/></div>
      </div>
    </div>
    <article className="bio-copy">
      <div className="kicker"><b>对谈嘉宾</b><span/> 0{id+1} / 03</div>
      <h1><span className="marker">{g.name}</span>{g.full && <small>{g.full}</small>}</h1>
      <h2>{g.role}</h2>
      <div className="bio-desc">{g.lines.map((s)=> <p key={s}>{s}</p>)}</div>
    </article>
  </Paper>
}
export function ObjectStage({id}:{id:number}){
  return <div {...parallax} className="scene object-stage" aria-hidden>
    <div className="stage"><div className="platform"/>
      <div className="lift">
        <img className="float" src={asset('art/'+String(id).padStart(2,'0')+'.webp')} alt=""/>
      </div>
    </div>
  </div>
}
export function Question({number}:{number:number}){
  const q=questions[number-1]
  return <Paper variant={'question q'+number}>
    <div className="question-box">
      <div className="q-label"><strong>0{number}</strong><span/> <b>{q.label}</b></div>
      <h1 className="question-title" style={{fontSize:q.font}}>{q.lines.map((line,i)=>
        <span key={i} className="q-line">{line.split('|').map((x,k)=> k%2 ? <em key={k} className="marker">{x}</em>:x)}</span>)}</h1>
    </div>
    <ObjectStage id={number}/>
    <div className="segments" aria-label={'第 '+number+' 题，共 8 题'}>{questions.map((_,i)=><i key={i} className={number===i+1?'here':number>i?'done':''}/>)}<span>{String(number).padStart(2,'0')} / 08</span></div>
  </Paper>
}
