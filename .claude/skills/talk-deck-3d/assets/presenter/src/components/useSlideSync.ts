import { useCallback, useEffect, useRef, useState } from 'react';

interface PageRecord { page: number; updatedAt: number }
const defaultNamespace = 'talk-deck-presenter-v1';
export const syncKey = (room: string, namespace=defaultNamespace) => `${namespace}:${window.location.pathname}:${room}`;
export function readUrlPage(total: number): number {
 const raw = Number(new URL(window.location.href).searchParams.get('page') ?? '1');
 return Math.min(Math.max(0, Number.isFinite(raw) ? Math.floor(raw) - 1 : 0), total - 1);
}
function valid(value: unknown, total: number): value is PageRecord {
 if (!value || typeof value !== 'object') return false;
 const x = value as Partial<PageRecord>;
 return Number.isInteger(x.page) && x.page! >= 0 && x.page! < total && Number.isSafeInteger(x.updatedAt) && x.updatedAt! >= 0;
}
function saved(key: string, total: number): PageRecord | undefined {
 try { const r: unknown = JSON.parse(localStorage.getItem(key) || 'null'); return valid(r,total) ? r : undefined; } catch { return undefined; }
}
function persist(key: string, record: PageRecord) {
 try { localStorage.setItem(key,JSON.stringify(record)); } catch { /* BroadcastChannel still synchronizes when storage is unavailable. */ }
}
export function prepareRoom(room: string, page: number, namespace=defaultNamespace) { persist(syncKey(room,namespace),{page,updatedAt:Date.now()}); }

/** Only page changes are shared. Notes visibility, scrolling, and timer remain private. */
export function useSlideSync(total: number, room: string, active: boolean, namespace=defaultNamespace) {
 const key=syncKey(room,namespace);
 const [record,setRecord]=useState<PageRecord>(()=>active ? saved(key,total) ?? {page:readUrlPage(total),updatedAt:0} : {page:readUrlPage(total),updatedAt:0});
 const latest=useRef(record);
 const actor=useRef(globalThis.crypto?.randomUUID?.() ?? `tab-${Date.now()}-${Math.random().toString(36).slice(2)}`);
 const channel=useRef<BroadcastChannel | null>(null);
 useEffect(()=>{
  if (!active) return;
  const accept=(r:unknown)=>{if(valid(r,total) && r.updatedAt>=latest.current.updatedAt){latest.current=r;setRecord(r);}};
  accept(saved(key,total));
  const storage=(e:StorageEvent)=>{if(e.key!==key||!e.newValue)return;try{accept(JSON.parse(e.newValue));}catch{/* Ignore malformed unrelated storage. */}};
  window.addEventListener('storage',storage);
  try {
   if(typeof BroadcastChannel!=='undefined') {
    const bc=new BroadcastChannel(key);channel.current=bc;
    bc.onmessage=(event:MessageEvent)=>{
     const msg=event.data;
     if(!msg || typeof msg!=='object' || msg.sender===actor.current || (msg.target && msg.target!==actor.current))return;
     if(msg.type==='request')bc.postMessage({type:'state',sender:actor.current,target:msg.sender,record:latest.current});
     else if(msg.type==='page'||msg.type==='state')accept(msg.record);
    };
    bc.postMessage({type:'request',sender:actor.current});
   }
  } catch {channel.current=null;}
  return()=>{window.removeEventListener('storage',storage);channel.current?.close();channel.current=null;};
 },[active,key,total]);
 const go=useCallback((page:number)=>{
  if(!Number.isInteger(page)||page<0||page>=total||page===latest.current.page)return;
  const next={page,updatedAt:Math.max(Date.now(),latest.current.updatedAt+1)};
  latest.current=next;setRecord(next);
  if(active){persist(key,next);channel.current?.postMessage({type:'page',sender:actor.current,record:next});}
 },[active,key,total]);
 return {page:record.page,go};
}
