import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

import narration from "../../narration/script.json";
import { EXAM_HINTS, EXAM_ITEMS } from "../exam";
import { ChoiceQuestion, DAY_LABEL, Frame, show, usePractice } from "../kit";
import { useLesson, useStep } from "../lessonContext";
import CoverScene from "./CoverScene";
import { ExamQuiz } from "./play";

// Page frames and hands-on boards shared by the CCAR-P lessons. Every board reports to the
// classroom the same way: `correct`, `wrong:<what to look at>`, or `other` when something is empty.

/** The item in focus: the teacher's in class, the learner's own pick as soon as they tap one. */
export function useFocus(step: number, spoken: number) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  return [picked ?? spoken, setPicked] as const;
}

/** The segment being spoken, or `rest` when the page is opened on its own. */
export const at = (step: number, rest: number) => (Number.isFinite(step) ? step : rest);

/* ───────────── icons ───────────── */

const PATHS: Record<string, string> = {
  user: "M24 24a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM7 43c1-9 8-14 17-14s16 5 17 14",
  chat: "M6 9h36v24H22l-9 8v-8H6zM16 21h.1M24 21h.1M32 21h.1",
  server: "M7 7h34v14H7zM7 27h34v14H7zM14 14h.1M14 34h.1M24 14h10M24 34h10",
  db: "M8 11c0-7 32-7 32 0v26c0 7-32 7-32 0zM8 11c0 7 32 7 32 0M8 24c0 7 32 7 32 0",
  tool: "M41 12l-7 7-5-5 7-7a11 11 0 0 0-14 14L6 37l5 5 16-16a11 11 0 0 0 14-14z",
  doc: "M10 5h19l9 9v29H10zM29 5v9h9M17 24h14M17 32h14",
  search: "M21 35a14 14 0 1 0 0-28 14 14 0 0 0 0 28zM31 31l11 11",
  lock: "M10 21h28v21H10zM16 21v-6a8 8 0 0 1 16 0v6M24 29v6",
  key: "M16 32a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM25 23h18v8M35 23v6",
  mail: "M5 10h38v28H5zM5 12l19 15 19-15",
  clock: "M24 43a19 19 0 1 0 0-38 19 19 0 0 0 0 38zM24 13v12l8 5",
  money: "M24 43a19 19 0 1 0 0-38 19 19 0 0 0 0 38zM30 17c-2-4-12-4-12 1 0 6 12 5 12 11 0 5-10 5-12 1M24 11v26",
  shield: "M24 4l17 7v12c0 10-7 17-17 21C14 40 7 33 7 23V11zM16 23l6 6 11-12",
  gate: "M5 42V12h38v30M5 20h38M14 20v22M24 20v22M34 20v22",
  box: "M5 14L24 5l19 9v20l-19 9-19-9zM5 14l19 9 19-9M24 23v20",
  eye: "M4 24c9-17 31-17 40 0-9 17-31 17-40 0zM24 30a6 6 0 1 0 0-12 6 6 0 0 0 0 12z",
  chart: "M6 42h37M12 36V22M22 36V9M32 36V17",
  cloud: "M14 38a9 9 0 0 1-1-18 12 12 0 0 1 23-2 10 10 0 0 1-1 20z",
  flag: "M11 44V6M11 8h26l-6 8 6 8H11",
  code: "M16 13L5 24l11 11M32 13l11 11-11 11M27 8l-6 32",
  bolt: "M27 4L9 27h13l-2 17 19-24H26z",
  team: "M17 23a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM4 40c0-8 6-12 13-12s13 4 13 12M32 23a6 6 0 1 0-2-11M34 28c6 1 10 5 10 12",
  cross: "M12 12l24 24M36 12L12 36",
  check: "M9 25l10 10 20-22"
};
export function Icon({ name }: { name: string }) {
  return <svg className="icon" viewBox="0 0 48 48" aria-hidden><path d={PATHS[name]} /></svg>;
}

/* ───────────── page frames ───────────── */

export function Cover({ title, lead, chips, orbit, children }: {
  title: ReactNode; lead: string; chips: string[]; orbit: { text: string; code?: boolean }[]; children: ReactNode;
}) {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night"
      backdrop={<CoverScene orbit={orbit}><div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><div className="shot cover-card">{children}</div></div></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">{title}</h1>
        <p className="lead cover-in">{lead}</p>
        <ul className="meta-chips cover-in"><li>约 {narration.durationMin} 分钟</li>{chips.map((c) => <li key={c}>{c}</li>)}</ul>
        <div className="cover-result-phone"><div className="cover-card">{children}</div></div>
      </div>
    </Frame>
  );
}

export function QuizPage({ title = "三道英文题，试试手" }: { title?: string }) {
  return <Frame slideId="quiz" eyebrow="小测 · 匠人练习题" title={title} compact><ExamQuiz practiceId="exam-warmup" items={EXAM_ITEMS} hints={EXAM_HINTS} /></Frame>;
}

/** Class question on the left, the thing it is about on the right. */
export function CheckPage({ slideId = "check", title, tone, children, ...q }: { slideId?: string; title: string; tone?: "canvas" | "night"; children: ReactNode } & Parameters<typeof ChoiceQuestion>[0]) {
  return (
    <Frame slideId={slideId} eyebrow="课堂提问" title={title} tone={tone}>
      <div className="split"><ChoiceQuestion {...q} /><div className="check-scene">{children}</div></div>
    </Frame>
  );
}

export type Watch = { href: string; title: string; note: string };
export function WrapPage({ title, cards, links, today, linksTitle = "课后看这个" }: {
  title: string; cards: { tone: string; name: string; text: string; icon: string }[]; links: Watch[]; today: string; linksTitle?: string;
}) {
  const step = useStep("wrap");
  const next = narration.summary.next.split(" · ");
  return (
    <Frame slideId="wrap" eyebrow="小结" title={title}>
      <div className="wrap3">{cards.map((c) => <article key={c.name} className={`rise tone-${c.tone}`}><Icon name={c.icon} /><b>{c.name}</b><p>{c.text}</p></article>)}</div>
      <div className="wrap-foot">
        <div className={`watch ${show(step, 1)}`}>
          <p className="watch-title">{linksTitle}<small>选看，不看也不耽误</small></p>
          {links.map((l) => <a key={l.href + l.title} href={l.href} target="_blank" rel="noopener noreferrer"><b>{l.title}</b><span>{l.note}</span></a>)}
        </div>
        <div className={`todo ${show(step, 2)}`}><p><b>今天就做</b>{today}</p><p><b>{next.length > 1 ? "明天" : "接下来"}</b>{next.at(-1)}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── shared controls ───────────── */

export function Dots({ count, now, ok, onPick, label = "第几个" }: { count: number; now: number; ok?: (i: number) => boolean; onPick: (i: number) => void; label?: string }) {
  return (
    <div className="dots" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => <button key={i} type="button" aria-current={i === now} className={`${i === now ? "now" : ""} ${ok?.(i) ? "ok" : ""}`} onClick={() => onPick(i)}>{i + 1}</button>)}
    </div>
  );
}

/** A labelled slider. The number the learner sets is shown large by the caller. */
export function Slide({ label, min, max, step = 1, value, onChange, ends }: { label: string; min: number; max: number; step?: number; value: number; onChange: (v: number) => void; ends?: [string, string] }) {
  return (
    <label className="slider"><span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
      {ends && <i><em>{ends[0]}</em><em>{ends[1]}</em></i>}
    </label>
  );
}

export function Pills<T extends string | number>({ label, options, value, onPick, disabled }: { label: string; options: { id: T; text: string; state?: string }[]; value: T | null | undefined; onPick: (id: T) => void; disabled?: boolean }) {
  return (
    <div className="pills" role="group" aria-label={label}>
      {options.map((o) => <button key={o.id} type="button" disabled={disabled} aria-pressed={value === o.id} className={`${value === o.id ? "on" : ""} ${o.state ?? ""}`} onClick={() => onPick(o.id)}>{o.text}</button>)}
    </div>
  );
}

/* ───────────── a map of boxes and arrows ───────────── */

export type MapNode = { id: string; icon: string; name: string; sub?: string; x: number; y: number; px: number; py: number };
/** Boxes placed by percent of the board (`px`/`py` on the phone); arrows follow the boxes. */
export function MapBoard({ nodes, links, look, onPick, height = 520, phoneHeight = 640, linkLook, children }: {
  nodes: MapNode[]; links: [string, string][]; look?: (id: string) => string; onPick?: (id: string) => void;
  height?: number; phoneHeight?: number; linkLook?: (from: string, to: string) => string; children?: ReactNode;
}) {
  const { phone } = useLesson();
  const pos = (id: string) => { const n = nodes.find((x) => x.id === id)!; return phone ? [n.px, n.py] : [n.x, n.y]; };
  return (
    <div className="map" style={{ height: phone ? phoneHeight : height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {links.map(([a, b]) => { const [x1, y1] = pos(a), [x2, y2] = pos(b); const cls = linkLook?.(a, b) ?? ""; return <g key={a + b} className={cls}><line x1={x1} y1={y1} x2={x2} y2={y2} className="wire-bg" /><line x1={x1} y1={y1} x2={x2} y2={y2} className="wire-run" /></g>; })}
      </svg>
      {nodes.map((n) => {
        const [x, y] = phone ? [n.px, n.py] : [n.x, n.y];
        const inside = <><Icon name={n.icon} /><b>{n.name}</b>{n.sub && <small>{n.sub}</small>}</>;
        const props = { className: `node ${look?.(n.id) ?? ""}`, style: { left: `${x}%`, top: `${y}%` } };
        return onPick ? <button key={n.id} type="button" {...props} aria-pressed={/\bpicked\b/.test(look?.(n.id) ?? "")} onClick={() => onPick(n.id)}>{inside}</button> : <div key={n.id} {...props}>{inside}</div>;
      })}
      {children}
    </div>
  );
}

/* ───────────── board 1 · put each card in a tray ───────────── */

export type SortItem = { id: string; text: string; sub?: string; bin: string | string[]; why: string; wrong: string };
export type Bin = { id: string; name: string; hint: string; tone: string; icon: string };
const fits = (item: SortItem, bin?: string) => (Array.isArray(item.bin) ? item.bin.includes(bin ?? "") : item.bin === bin);
const homeOf = (item: SortItem) => (Array.isArray(item.bin) ? item.bin[0] : item.bin);

export function SortBoard({ practiceId, items, bins, doneText, unit = "张" }: { practiceId: string; items: SortItem[]; bins: Bin[]; doneText: string; unit?: string }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [held, setHeld] = useState<string | null>(items[0].id);
  const [bad, setBad] = useState<string[]>([]);
  const [look, setLook] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  const binOf = (item: SortItem) => (done && !fits(item, placed[item.id]) ? homeOf(item) : placed[item.id]);
  const hand = items.find((i) => i.id === held);
  const left = items.filter((i) => !placed[i.id]).length;
  const put = (bin: string) => {
    if (done || !hand) return;
    const next = { ...placed, [hand.id]: bin };
    setPlaced(next);
    setBad((b) => b.filter((x) => x !== hand.id));
    setHeld(items.find((i) => !next[i.id])?.id ?? null);
  };
  const check = () => {
    if (left) return submit("other");
    const miss = items.filter((i) => !fits(i, placed[i.id]));
    setBad(miss.map((i) => i.id));
    if (miss.length) setHeld(miss[0].id);
    submit(miss.length ? `wrong:${miss[0].wrong}` : "correct");
  };
  const shown = items.find((i) => i.id === look) ?? items[0];
  return (
    <div className="sort">
      <div className="sort-hand">
        {done ? (
          <div className="hand-card why" key={shown.id}><small>点下面任意一{unit}，看为什么</small><b>{shown.text}</b><p>{shown.why}</p></div>
        ) : hand ? (
          <div className={`hand-card ${bad.includes(hand.id) ? "bad" : ""}`} key={hand.id}><small>{bad.includes(hand.id) ? "这一" + unit + "再想想" : `还有 ${left} ${unit}`}</small><b>{hand.text}</b>{hand.sub && <p>{hand.sub}</p>}</div>
        ) : (
          <div className="hand-card empty"><small>都放好了</small><b>看一眼，有没有想换的？</b><p>点盒子里的卡片，就能拿回来重放。</p></div>
        )}
        {done ? <p className="done-line pop">{revealed && outcome !== "correct" ? "答案都摆好了" : doneText}</p> : <button type="button" className="run-btn" onClick={check}>对一下（{items.length - left}/{items.length}）</button>}
      </div>
      <div className={`sort-bins n${bins.length}`}>
        {bins.map((b) => (
          <div key={b.id} className={`bin tone-${b.tone} ${hand && !done ? "open" : ""}`}>
            <button type="button" className="bin-head" disabled={done || !hand} onClick={() => put(b.id)}><Icon name={b.icon} /><b>{b.name}</b><small>{b.hint}</small></button>
            <div className="bin-cards">
              {items.filter((i) => binOf(i) === b.id).map((i) => (
                <button key={i.id} type="button" className={`bin-card ${bad.includes(i.id) && !done ? "bad" : ""} ${held === i.id || (done && shown.id === i.id) ? "on" : ""}`} onClick={() => (done ? setLook(i.id) : setHeld(i.id))}>{i.text}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── board 2 · one case at a time, a decision or two on each ───────────── */

export type Ask = { id: string; text: string; options: string[]; answer: number | number[]; wrong: string };
export type Case = { id: string; icon: string; tone: string; title: string; facts: string[]; asks: Ask[]; why: string };
const right = (a: Ask, v?: number) => (Array.isArray(a.answer) ? a.answer.includes(v ?? -1) : a.answer === v);

export function CaseBoard({ practiceId, cases, doneText, unit = "个" }: { practiceId: string; cases: Case[]; doneText: string; unit?: string }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const { phone } = useLesson();
  const [now, setNow] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [tried, setTried] = useState<string[]>([]);
  const c = cases[now];
  const done = outcome === "correct" || revealed;
  const key = (cs: Case, a: Ask) => `${cs.id}.${a.id}`;
  const okCase = (cs: Case) => cs.asks.every((a) => right(a, picks[key(cs, a)]));
  const full = c.asks.every((a) => picks[key(c, a)] !== undefined);
  const solved = done || (tried.includes(c.id) && okCase(c));
  const check = () => {
    if (!full) return submit("other");
    const seen = [...new Set([...tried, c.id])];
    setTried(seen);
    const miss = c.asks.find((a) => !right(a, picks[key(c, a)]));
    if (miss) return submit(`wrong:${miss.wrong}`);
    if (cases.every((x) => seen.includes(x.id) && okCase(x))) submit("correct");
  };
  const go = (i: number) => { setNow(i); if (phone) document.querySelector(".slide-slot:not([hidden]) .slide-body")?.scrollTo({ top: 0 }); };
  const rest = cases.findIndex((x, i) => i !== now && !(tried.includes(x.id) && okCase(x)));
  return (
    <div className="cases">
      <div className={`case-card tone-${c.tone} rise`} key={c.id}>
        <Icon name={c.icon} /><small>第 {now + 1} {unit}，共 {cases.length} {unit}</small><b>{c.title}</b>
        <ul>{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <Dots count={cases.length} now={now} ok={(i) => done || (tried.includes(cases[i].id) && okCase(cases[i]))} onPick={go} />
      </div>
      <div className="case-asks">
        {c.asks.map((a) => {
          const mine = picks[key(c, a)];
          const best = Array.isArray(a.answer) ? a.answer[0] : a.answer;
          return (
            <div key={a.id} className="ask"><p>{a.text}</p>
              <Pills label={a.text} value={done && !right(a, mine) ? best : mine} disabled={solved} onPick={(v) => { setPicks((p) => ({ ...p, [key(c, a)]: v })); setTried((t) => t.filter((x) => x !== c.id)); }}
                options={a.options.map((o, i) => ({ id: i, text: o, state: solved ? (right(a, i) && (i === mine || done) ? "yes" : "") : tried.includes(c.id) && mine === i && !right(a, i) ? "no" : "" }))} />
            </div>
          );
        })}
        <div className="case-foot" aria-live="polite">
          {solved ? <p className="done-line pop">{c.why}</p> : tried.includes(c.id) ? <p className="retry-line">标红的那一项，再想想</p> : null}
          {done || (solved && rest < 0) ? <span className="all-done">{doneText}</span>
            : solved ? <button type="button" className="run-btn" onClick={() => go(rest)}>下一{unit}</button>
              : <button type="button" className="run-btn" onClick={check}>对一下</button>}
        </div>
      </div>
    </div>
  );
}

/* ───────────── board 3 · put a list in order ───────────── */

export type RankItem = { id: string; text: string; sub: string; why: string };
/** `items` is the right order; `start` the order the learner sees. `accept` may allow swaps. */
export function RankBoard({ practiceId, items, start, doneText, top, bottom, wrong }: {
  practiceId: string; items: RankItem[]; start: string[]; doneText: string; top: string; bottom: string;
  /** Names what to look at for the first misplaced card. */
  wrong: (order: string[]) => string | null;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [order, setOrder] = useState(start);
  const [checked, setChecked] = useState(false);
  const done = outcome === "correct" || revealed;
  const list = revealed && outcome !== "correct" ? items.map((i) => i.id) : order;
  const move = (i: number, d: number) => { const n = [...order]; [n[i], n[i + d]] = [n[i + d], n[i]]; setOrder(n); setChecked(false); };
  const check = () => { setChecked(true); const w = wrong(order); submit(w ? `wrong:${w}` : "correct"); };
  return (
    <div className="rank">
      <p className="rank-end">{top}</p>
      <ol>
        {list.map((id, i) => {
          const it = items.find((x) => x.id === id)!;
          return (
            <li key={id}><b>{i + 1}</b><span>{it.text}<small>{done ? it.why : it.sub}</small></span>
              {!done && <span className="rank-btns"><button type="button" aria-label={`把“${it.text}”往前挪`} disabled={i === 0} onClick={() => move(i, -1)}>▲</button><button type="button" aria-label={`把“${it.text}”往后挪`} disabled={i === list.length - 1} onClick={() => move(i, 1)}>▼</button></span>}
            </li>
          );
        })}
      </ol>
      <div className="rank-foot"><p className="rank-end">{bottom}</p>{done ? <p className="done-line pop">{revealed && outcome !== "correct" ? "正确的顺序摆好了" : doneText}</p> : <>{checked && <p className="retry-line">顺序还差一点，听听老师的提示</p>}<button type="button" className="run-btn" onClick={check}>就按这个顺序</button></>}</div>
    </div>
  );
}

/* ───────────── board 4 · tap the places that are wrong ───────────── */

export type Spot = { id: string; text: string; bad?: boolean; why: string; code?: boolean };
/** Lines of a real document; the learner taps the ones with a problem. */
export function SpotBoard({ practiceId, head, lines, doneText, ask, missed, extra }: {
  practiceId: string; head: string; lines: Spot[]; doneText: string; ask: string;
  /** Feedback id for a problem not found, by line; and for a line that is fine. */
  missed: Record<string, string>; extra: string;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [marks, setMarks] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [look, setLook] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  const total = lines.filter((l) => l.bad).length;
  const toggle = (id: string) => { if (done) return setLook(id); setChecked(false); setMarks((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id])); };
  const check = () => {
    if (!marks.length) return submit("other");
    setChecked(true);
    const over = lines.find((l) => !l.bad && marks.includes(l.id));
    if (over) return submit(`wrong:${extra}`);
    const miss = lines.find((l) => l.bad && !marks.includes(l.id));
    submit(miss ? `wrong:${missed[miss.id]}` : "correct");
  };
  const found = lines.filter((l) => l.bad && marks.includes(l.id)).length;
  const shown = lines.find((l) => l.id === look) ?? lines.find((l) => l.bad)!;
  return (
    <div className="spots">
      <div className="paper-doc"><p className="doc-head">{head}</p>
        {lines.map((l) => <button key={l.id} type="button" aria-pressed={marks.includes(l.id)} className={`${l.code ? "code" : ""} ${done ? (l.bad ? "hit" : "") : marks.includes(l.id) ? (checked && !l.bad ? "over" : "mark") : ""} ${done && shown.id === l.id ? "on" : ""}`} onClick={() => toggle(l.id)}>{l.text}</button>)}
      </div>
      <div className="spot-side" aria-live="polite">
        {done ? <><p className="done-line pop">{revealed && outcome !== "correct" ? `${total} 处都标出来了` : doneText}</p><div className="spot-why" key={shown.id}><b>{shown.text}</b><p>{shown.why}</p></div><small>点左边任意一行，看它为什么行、为什么不行</small></>
          : <><p className="spot-ask">{ask}</p><p className="spot-count"><b>{marks.length}</b> 处圈好了，一共有 {total} 处</p>{checked && <p className="retry-line">{found < total ? `找对了 ${found} 处，还差 ${total - found} 处` : "有一行其实没问题，取消它"}</p>}<button type="button" className="run-btn" onClick={check}>对一下</button></>}
      </div>
    </div>
  );
}
