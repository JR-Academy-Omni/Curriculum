import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

import narration from "../../narration/script.json";
import type { PracticeOutcome } from "../classroomBridge";
import { DAY_LABEL, Frame, lift, usePractice } from "../kit";
import { useStep } from "../lessonContext";
import CoverScene from "./CoverScene";
import { ClassQuestion, NextButton, Reply, useStage } from "./lesson";

// Hands-on parts shared by the 30 天突破 CCAR-F lessons from Day 3 on. Each lesson brings its own
// content and its own drawings (slides.tsx, styles.css); looks are in styles/play.css.

export type Tone = "coral" | "sky" | "mint" | "sun" | "pink" | "ink";
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ───────────── 封面 ───────────── */

export function Cover({ title, lead, chips, orbit, art }: { title: [string, string]; lead: string; chips: string[]; orbit: string[]; art: ReactNode }) {
  return (
    <Frame slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night" backdrop={
      <CoverScene orbit={orbit.map((text) => ({ text, code: /^[\w.\-/ ]+$/.test(text) }))}><div className="cover-result float">{art}</div></CoverScene>
    }>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">{title[0]}<br />{title[1]}</h1>
        <p className="lead cover-in">{lead}</p>
        <ul className="meta-chips cover-in"><li>约 {narration.durationMin} 分钟</li>{chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
        <div className="cover-result-phone">{art}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 课堂提问 ───────────── */

export function Check({ slideId, practiceId, question, options, art }: { slideId: string; practiceId: string; question: string; options: [string, PracticeOutcome][]; art: ReactNode }) {
  return (
    <Frame slideId={slideId} eyebrow="课堂提问">
      <ClassQuestion practiceId={practiceId} question={question} options={options.map(([label, outcome]) => ({ label, outcome }))}>{art}</ClassQuestion>
    </Frame>
  );
}

/* ───────────── 一张一张分：看完一张，点它该去的地方 ───────────── */

export type SortItem = { id: string; text: string; tag: string; bin: string; why: string };
export function Sorter({ practiceId, bins, items, ask, done: doneText }: {
  practiceId: string; bins: { id: string; label: string; sub?: string; tone: Tone }[]; items: SortItem[]; ask: string; done: string;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [at, setAt] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [why, setWhy] = useState("");
  const finished = revealed || at >= items.length;
  const placed = revealed ? items : items.slice(0, at);
  const item = items[at];
  const put = (bin: string) => {
    if (bin !== item.bin) { setTried((all) => [...all, bin]); return submit(`wrong:${item.id}`); }
    setWhy(item.why); setTried([]); setAt(at + 1);
    if (at + 1 === items.length) submit("correct");
  };
  const missed = tried.length > 0;
  return (
    <div className="sorter" data-play data-done={finished || undefined}>
      <div className={`sort-top${missed ? " miss" : ""}`} key={finished ? "end" : `${item.id}-${tried.length}`}>
        {finished ? <p className="sort-done">{doneText}</p> : <><i>{at + 1}<small>/{items.length}</small></i><p>{item.text}</p></>}
      </div>
      <div className="sort-bins" style={vars({ "--n": bins.length })}>
        {bins.map((bin) => (
          <button key={bin.id} type="button" data-try className={`sort-bin t-${bin.tone}${tried.includes(bin.id) ? " tried" : ""}`} disabled={finished || tried.includes(bin.id)} onClick={() => put(bin.id)}>
            <b>{bin.label}</b>{bin.sub && <em>{bin.sub}</em>}
            <span className="sort-pile">{placed.filter((one) => one.bin === bin.id).map((one) => <span key={one.id}>{one.tag}</span>)}</span>
          </button>
        ))}
      </div>
      <div className="say-row">
        {missed || finished ? <Reply practiceId={practiceId} outcome={outcome} revealed={revealed} /> : <p className="say" key={at}>{why || ask}</p>}
      </div>
    </div>
  );
}

/* ───────────── 一格一格填：左边的稿子越写越完整 ───────────── */

export type Slot = { id: string; label: string; ask: string; right: string; wrong: string[]; seat?: number };
export function Builder({ practiceId, slots, name, look = "paper", copy, mono }: {
  practiceId: string; slots: Slot[]; name: string; look?: "paper" | "code"; copy?: string; mono?: boolean;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [at, setAt] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const finished = revealed || at >= slots.length;
  const slot = slots[at];
  const options = !finished ? (() => { const list = [...slot.wrong]; list.splice((slot.seat ?? at * 2 + 1) % (list.length + 1), 0, slot.right); return list; })() : [];
  const choose = (text: string) => {
    if (text !== slot.right) { setTried((all) => [...all, text]); return submit(`wrong:${slot.id}`); }
    setTried([]); setAt(at + 1);
    if (at + 1 === slots.length) submit("correct");
  };
  const take = async () => {
    const text = copy ?? slots.map((one) => `${one.label}：${one.right}`).join("\n");
    try { await navigator.clipboard.writeText(text); } catch {
      const field = document.createElement("textarea"); field.value = text; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove();
    }
    setCopied(true);
  };
  return (
    <div className={`builder${finished ? " whole" : ""}`} data-play data-done={finished || undefined}>
      <div className={`draft ${look}${mono ? " mono" : ""}`}>
        <p className="draft-name">{name}</p>
        <ol>{slots.map((one, i) => {
          const set = finished || i < at;
          return <li key={one.id} className={set ? "set" : i === at ? "now" : ""}><b>{one.label}</b><span>{set ? one.right : ""}</span></li>;
        })}</ol>
      </div>
      <div className="draft-side">
        {!finished && <p className="draft-ask" key={slot.id}>{slot.ask}</p>}
        {options.map((text) => <button key={text} type="button" data-try className={`pick${tried.includes(text) ? " tried" : ""}`} disabled={tried.includes(text)} onClick={() => choose(text)}>{text}</button>)}
        {(tried.length > 0 || finished) && <Reply practiceId={practiceId} outcome={outcome} revealed={revealed} />}
        {finished && <button type="button" className="soft-btn" onClick={() => void take()}>{copied ? "已复制" : "复制带走"}</button>}
      </div>
    </div>
  );
}

/* ───────────── 排顺序：同一排的可以同时做 ───────────── */

export type OrderStep = { id: string; text: string; rank: number };
export function Order({ practiceId, steps, pool, ask, done: doneText }: { practiceId: string; steps: OrderStep[]; pool: string[]; ask: string; done: string }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [placed, setPlaced] = useState<string[]>([]);
  const [tried, setTried] = useState<string[]>([]);
  const finished = revealed || placed.length === steps.length;
  const here = finished ? steps.map((one) => one.id) : placed;
  const left = steps.filter((one) => !placed.includes(one.id));
  const rank = Math.min(...left.map((one) => one.rank));
  const ranks = [...new Set(steps.map((one) => one.rank))].sort((a, b) => a - b);
  const pick = (id: string) => {
    if (steps.find((one) => one.id === id)!.rank !== rank) { setTried((all) => [...all, id]); return submit(`wrong:${id}`); }
    setTried([]); setPlaced((all) => [...all, id]);
    if (placed.length + 1 === steps.length) submit("correct");
  };
  return (
    <div className={`order${finished ? " whole" : ""}`} data-play data-done={finished || undefined}>
      <ol className="order-track">{ranks.map((level, i) => {
        const row = steps.filter((one) => one.rank === level);
        return <li key={level} className={!finished && level === rank ? "now" : ""}><i>{i + 1}</i><div>{row.map((one) => here.includes(one.id) ? <b key={one.id}>{one.text}</b> : <span key={one.id} aria-hidden />)}</div>{row.length > 1 && <em>同时</em>}</li>;
      })}</ol>
      <div className="order-side">
        {finished ? <p className="draft-ask">{doneText}</p> : <p className="draft-ask">{ask}</p>}
        {!finished && pool.filter((id) => !placed.includes(id)).map((id) => <button key={id} type="button" data-try className={`pick${tried.includes(id) ? " tried" : ""}`} disabled={tried.includes(id)} onClick={() => pick(id)}>{steps.find((one) => one.id === id)!.text}</button>)}
        {(tried.length > 0 || finished) && <Reply practiceId={practiceId} outcome={outcome} revealed={revealed} />}
      </div>
    </div>
  );
}

/* ───────────── 找毛病：点中有问题的那几句 ───────────── */

export function Spot({ practiceId, lines, ask, mono }: { practiceId: string; lines: { id: string; text: string; fault?: string }[]; ask: string; mono?: boolean }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [hit, setHit] = useState<string[]>([]);
  const [tried, setTried] = useState<string[]>([]);
  const [last, setLast] = useState("");
  const faults = lines.filter((one) => one.fault);
  const finished = revealed || faults.every((one) => hit.includes(one.id));
  const tap = (one: (typeof lines)[number]) => {
    setLast(one.id);
    if (!one.fault) { setTried((all) => [...all, one.id]); return submit(`wrong:${one.id}`); }
    const next = [...hit, one.id]; setHit(next);
    if (faults.every((item) => next.includes(item.id))) submit("correct");
  };
  const missed = tried.includes(last) && !finished;
  return (
    <div className={`finder${mono ? " mono" : ""}`} data-play data-done={finished || undefined}>
      <ol>{lines.map((one, i) => {
        const found = one.fault && (finished || hit.includes(one.id));
        const fine = tried.includes(one.id) || (finished && !one.fault);
        return <li key={one.id}><button type="button" data-try className={found ? "found" : fine ? "fine" : ""} disabled={finished || Boolean(found) || fine} onClick={() => tap(one)}><i>{i + 1}</i><span>{one.text}</span>{found && <em>{one.fault}</em>}</button></li>;
      })}</ol>
      <div className="say-row">{missed || finished ? <Reply practiceId={practiceId} outcome={outcome} revealed={revealed} /> : <p className="say">{hit.length ? `找到 ${hit.length} 处，还有 ${faults.length - hit.length} 处` : ask}</p>}</div>
    </div>
  );
}

/* ───────────── 一步一步露出来 ───────────── */

export type Row = { k: string; v: string; tone?: Tone; note?: string };
/** `rows` 一行一行；`path` 一站一站往右走；`chat` 对话；`code` 代码逐行讲。 */
export function Steps({ slideId, rows, look = "rows", label = "下一步", says, start = 0, follow }: {
  slideId: string; rows: Row[]; look?: "rows" | "path" | "chat" | "code"; label?: string; says?: string[]; start?: number; follow?: number[];
}) {
  const step = useStep(slideId);
  const taught = follow && Number.isFinite(step) ? follow[Math.max(0, Math.min(step, follow.length - 1))] : step;
  const { at, next, atEnd } = useStage(taught, rows.length - 1, start);
  return (
    <>
      <ol className={`steps ${look}`} style={vars({ "--n": rows.length })}>{rows.map((row, i) => (
        <li key={`${row.k}-${i}`} className={`${row.tone ? `t-${row.tone}` : ""} ${i <= at ? "in" : "out"}${i === at ? " now" : ""}`}>
          <b>{row.k}</b><span>{row.v}</span>{row.note && i <= at && <em>{row.note}</em>}
        </li>
      ))}</ol>
      <div className="stage-foot"><p key={at}>{says?.[at] ?? ""}</p><NextButton atEnd={atEnd} onClick={next} label={label} /></div>
    </>
  );
}

/* ───────────── 切着看：每一格一个大字结论 ───────────── */

export type Panel = { tab: string; big: string; text: string; tone: Tone; code?: string; art?: ReactNode };
export function Tabs({ slideId, panels, follow, side }: { slideId: string; panels: Panel[]; follow?: number[]; side?: boolean }) {
  const step = useStep(slideId);
  const taught = !Number.isFinite(step) ? 0 : Math.max(0, Math.min(panels.length - 1, follow ? follow[Math.max(0, Math.min(step, follow.length - 1))] : step));
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  const now = panels[at];
  return (
    <div className={`tabs${side ? " side" : ""}`}>
      <div className="tab-row" style={vars({ "--n": panels.length })}>{panels.map((one, i) => <button key={one.tab} type="button" aria-pressed={at === i} className={`t-${one.tone}${at === i ? " on" : ""}`} onClick={() => setAt(i)}>{one.tab}</button>)}</div>
      <div className={`tab-panel t-${now.tone}${now.art ? " has-art" : ""}`} key={now.tab}>
        {now.art && <div className="tab-art">{now.art}</div>}
        <div className="tab-words"><h2>{now.big}</h2><p>{now.text}</p>{now.code && <code>{now.code}</code>}</div>
      </div>
    </div>
  );
}

/* ───────────── 拨一下看结果 ───────────── */

export function Switch({ options, value, onChange }: { options: { id: string; label: string; good: boolean }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="switch2" role="group">{options.map((one) => <button key={one.id} type="button" aria-pressed={value === one.id} className={value === one.id ? (one.good ? "on good" : "on bad") : ""} onClick={() => onChange(one.id)}>{one.label}</button>)}</div>
  );
}

export function Verdict({ good, big, children }: { good: boolean; big: string; children: ReactNode }) {
  return <div className={`verdict2 ${good ? "good" : "bad"}`} key={big} role="status"><b>{big}</b><p>{children}</p></div>;
}

export function Dial({ min, max, value, onChange, label }: { min: number; max: number; value: number; onChange: (n: number) => void; label: string }) {
  return <label className="dial"><span>{label}</span><input type="range" min={min} max={max} value={value} aria-label={label} onChange={(e) => onChange(Number(e.target.value))} style={vars({ "--at": `${((value - min) / (max - min)) * 100}%` })} /></label>;
}

/* ───────────── 三个坑：三种玩法轮着来 ───────────── */

export type Pit = { wrong: string; short: string; right: string; why: string };
export function Pits({ pits, title, play }: { pits: Pit[]; title: string; play: "flip" | "strike" | "judge" }) {
  const step = useStep("verify");
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setOpen(range(Math.min(Math.max(step, 0), pits.length))); }, [step, pits.length]);
  const toggle = (i: number) => setOpen((all) => all.includes(i) ? all.filter((n) => n !== i) : [...all, i]);
  return (
    <Frame slideId="verify" eyebrow="常见错误" title={title} tone={play === "strike" ? "canvas" : "night"}>
      {play === "flip" ? (
        <div className="pits">{pits.map((pit, i) => (
          <button key={pit.short} type="button" className={`pit t${i + 1}${open.includes(i) ? " open" : ""}`} aria-expanded={open.includes(i)} onClick={() => toggle(i)}>
            <span className="pit-face front"><em>{pit.short}</em><b>“{pit.wrong}”</b><i>点开看</i></span>
            <span className="pit-face back"><em>应该这样</em><b>{pit.right}</b><span>{pit.why}</span></span>
          </button>
        ))}</div>
      ) : play === "strike" ? (
        <ol className="strikes">{pits.map((pit, i) => (
          <li key={pit.short}><button type="button" aria-expanded={open.includes(i)} className={open.includes(i) ? "cut" : ""} onClick={() => toggle(i)}><b>{pit.wrong}</b>{open.includes(i) ? <span><strong>{pit.right}</strong>{pit.why}</span> : <i>点一下，划掉它</i>}</button></li>
        ))}</ol>
      ) : (
        <ol className="judges">{pits.map((pit, i) => (
          <li key={pit.short} className={open.includes(i) ? "open" : ""}>
            <p>{pit.wrong}</p>
            {open.includes(i) ? <span><strong>{pit.right}</strong>{pit.why}</span> : <div><button type="button" onClick={() => toggle(i)}>对</button><button type="button" onClick={() => toggle(i)}>不对</button></div>}
          </li>
        ))}</ol>
      )}
    </Frame>
  );
}

/* ───────────── 今天就记三句 ───────────── */

export function Wrap({ lines, tomorrow, title = "今天就记三句", next = "明天" }: { lines: [string, string][]; tomorrow: string; title?: string; next?: string }) {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title={title}>
      <ol className="three">{lines.map(([big, text], i) => <li key={big} className={i ? lift(step, i) : "rise"}><b>{big}</b><p>{text}</p></li>)}</ol>
      <p className={`tomorrow ${lift(step, 3)}`}><span>{next}</span>{tomorrow}</p>
    </Frame>
  );
}

/* ───────────── 判据卡：先自己想，再翻开对 ───────────── */

export type RecallCard = { q: string; a: string; tone: Tone };
export function Recall({ slideId, cards, start = 1 }: { slideId: string; cards: RecallCard[]; start?: number }) {
  const step = useStep(slideId);
  const taught = Number.isFinite(step) ? Math.max(0, step - start + 1) : 0;
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => { if (taught) setOpen((all) => [...new Set([...all, ...range(Math.min(taught, cards.length))])]); }, [taught, cards.length]);
  return (
    <div className="recall">{cards.map((one, i) => (
      <button key={one.q} type="button" aria-expanded={open.includes(i)} className={`t-${one.tone}${open.includes(i) ? " open" : ""}`} onClick={() => setOpen((all) => all.includes(i) ? all.filter((x) => x !== i) : [...all, i])}>
        <b>{one.q}</b><span>{open.includes(i) ? one.a : "先想，再点开"}</span>
      </button>
    ))}</div>
  );
}
