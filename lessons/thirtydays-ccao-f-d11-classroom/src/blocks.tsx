import { type ReactNode, useState } from "react";

// Page building blocks shared by Day 3–30 of the CCAO-F series (look: blocks.css). What a day is
// really about — its own hands-on piece — lives in that day's slides.tsx.

import type { PracticeOutcome } from "./classroomBridge";
import { ExamQuestion, TeacherReply } from "./cert";
import CoverScene from "./components/CoverScene";
import { parallax } from "./components/kit";
import { CopyButton, DAY_LABEL, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

export type Tint = "coral" | "sky" | "mint" | "sunshine" | "bubblegum" | "sky2";

/** The dark 3D cover: the day's title on the left, the thing the learner makes today on the right. */
export function Cover({ title, lead, orbit, art, children }: { title: ReactNode; lead: string; orbit: string[]; art: ReactNode; children?: ReactNode }) {
  return (
    <Frame slideId="welcome" eyebrow={DAY_LABEL} tone="night" backdrop={
      <CoverScene orbit={orbit.map((text) => ({ text }))}><div className="cover-result">{art}</div></CoverScene>
    }>
      <div className="cover-copy" {...parallax}>
        <h1 className="hero-title cover-in">{title}</h1>
        <p className="lead">{lead}</p>
        {children}
        <div className="cover-result-phone">{art}</div>
      </div>
    </Frame>
  );
}

/** The class question: the situation as one picture on the left, the English question on the right. */
export function Ask({ practiceId, title, scene, en, zh, options }: {
  practiceId: string; title: string; scene: ReactNode; en: string; zh: string; options: { en: string; zh: string; outcome: PracticeOutcome }[];
}) {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title={title} compact>
      <div className="b-ask">
        <div className="b-scene">{scene}</div>
        <ExamQuestion practiceId={practiceId} en={en} zh={zh} options={options} />
      </div>
    </Frame>
  );
}

/** One big choice between a few views of the same thing. */
export function Switch<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; text: string }[]; onChange: (id: T) => void; label: string }) {
  return (
    <div className="b-switch" role="group" aria-label={label}>
      {options.map((o) => <button key={o.id} type="button" aria-pressed={value === o.id} className={value === o.id ? "on" : ""} onClick={() => onChange(o.id)}>{o.text}</button>)}
    </div>
  );
}

/**
 * One card at a time is handed to the learner, who drops it into a box. A wrong box says why and the
 * card stays; a right one lands and the next card comes up. `onDone` runs once, with the number of misses.
 */
export function Sorter({ items, boxes, done, onDone, className = "", end }: {
  items: { text: string; small?: string; box: string; why: string; hint: string }[];
  boxes: { id: string; name: string; note?: string; tint: Tint }[];
  done?: boolean; onDone?: (misses: number) => void; className?: string; end: string;
}) {
  const [at, setAt] = useState(0);
  const [miss, setMiss] = useState(0);
  const [said, setSaid] = useState<{ ok: boolean; text: string } | null>(null);
  const finished = done || at >= items.length;
  const item = items[Math.min(at, items.length - 1)];
  const drop = (box: string) => {
    if (box !== item.box) { setMiss(miss + 1); setSaid({ ok: false, text: item.hint }); return; }
    setSaid({ ok: true, text: item.why });
    setAt(at + 1);
    if (at + 1 === items.length) onDone?.(miss);
  };
  return (
    <div className={`b-sorter ${className}`}>
      <div className="b-hand">
        {finished
          ? <div className="b-card-now done"><strong>{end}</strong></div>
          : <div className="b-card-now" key={at}><i>{at + 1} / {items.length}</i><strong>{item.text}</strong>{item.small && <span>{item.small}</span>}</div>}
        <p className={`b-say${said ? (said.ok ? " good" : " again") : ""}`} role="status">{said ? said.text : "看清楚这张，再点下面的盒子"}</p>
      </div>
      <div className={`b-boxes n${boxes.length}`} role="group" aria-label="放进哪一格">
        {boxes.map((b) => {
          const inside = items.filter((x, i) => x.box === b.id && (i < at || done));
          return (
            <button key={b.id} type="button" disabled={finished} className={`b-box tint-${b.tint}`} onClick={() => drop(b.id)}>
              <strong>{b.name}</strong>{b.note && <em>{b.note}</em>}
              <span className="b-dots" aria-label={`${inside.length} 张`}>{inside.map((x) => <i key={x.text} />)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Statements the learner judges one by one; each answer explains itself. */
export function Judge({ items, yes, no }: { items: { say: string; truth: boolean; why: string }[]; yes: string; no: string }) {
  const [picks, setPicks] = useState<Record<number, boolean>>({});
  return (
    <ul className="b-judge">
      {items.map((it, i) => {
        const picked = picks[i];
        const answered = picked !== undefined;
        return (
          <li key={it.say} className={answered ? (it.truth ? "true" : "false") : ""}>
            <p>{it.say}</p>
            {answered
              ? <div className="b-why" role="status"><b>{picked === it.truth ? "判对了" : "再想想"} · {it.truth ? yes : no}</b>{it.why}</div>
              : <div className="b-two"><button type="button" onClick={() => setPicks({ ...picks, [i]: true })}>{yes}</button><button type="button" onClick={() => setPicks({ ...picks, [i]: false })}>{no}</button></div>}
          </li>
        );
      })}
    </ul>
  );
}

/** Traps as three thoughts on the left; the one picked is crossed out and answered large on the right. */
export function Swaps({ items }: { items: { say: string; title: string; fix: string; tint: Tint }[] }) {
  const step = useStep("pitfalls");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const on = picked ?? (isClassroom ? Math.min(step, items.length - 1) : 0);
  const seen = (i: number) => i === on || (isClassroom ? step > i : false);
  return (
    <div className="b-swaps">
      <div className="b-thoughts" role="group" aria-label="三种想法">
        {items.map((it, i) => <button key={it.say} type="button" aria-pressed={i === on} className={`${i === on ? "on" : ""}${seen(i) ? " seen" : ""}`} onClick={() => setPicked(i)}>{it.say}</button>)}
      </div>
      <div key={on} className={`b-answer tint-${items[on].tint}`} role="status"><strong>{items[on].title}</strong><p>{items[on].fix}</p></div>
    </div>
  );
}

export type SheetField = { id: string; label: string; hint: string; tint: Tint; rows?: number };

/**
 * The learner's own work, written down: fields on the left, the finished piece on the right, ready to
 * copy. `check` decides what the teacher answers.
 */
export function Sheet({ practiceId, title, fields, pick, check, compose, empty, copy = "复制", steps }: {
  practiceId: string; title: string; fields: SheetField[];
  pick?: { ask: string; options: string[] };
  check: (values: Record<string, string>, picked: string | null) => PracticeOutcome;
  compose?: (values: Record<string, string>, picked: string | null) => string;
  empty: string; copy?: string; steps?: ReactNode;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [values, setValues] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
  const filled = fields.filter((f) => clean[f.id]);
  const text = compose ? compose(clean, picked) : filled.map((f) => `${f.label}：${clean[f.id]}`).join("\n");
  return (
    <Frame slideId="practice" eyebrow="你来做" title={title} compact>
      {steps}
      <div className="b-sheet">
        <div className={`b-fields n${fields.length}`}>
          {fields.map((f) => (
            <label key={f.id} className={`b-field tint-${f.tint}${clean[f.id] ? " on" : ""}`}><b>{f.label}</b>
              <textarea rows={f.rows ?? 2} value={values[f.id] ?? ""} disabled={done} placeholder={f.hint} onChange={(e) => { setChanged(true); setValues({ ...values, [f.id]: e.target.value }); }} /></label>
          ))}
        </div>
        <div className="b-out">
          <div className="b-paper">
            <div className="b-paper-text">{filled.length ? filled.map((f) => <p key={f.id} className={`tint-${f.tint}`}><b>{f.label}</b>{clean[f.id]}</p>) : <p className="waiting">{empty}</p>}</div>
            <CopyButton text={text} label={copy} disabled={!filled.length} />
          </div>
          {pick && <>
            <p className="b-pick-ask">{pick.ask}</p>
            <div className="b-pick" role="group" aria-label={pick.ask}>{pick.options.map((o) => <button key={o} type="button" disabled={done} aria-pressed={picked === o} className={picked === o ? "on" : ""} onClick={() => { setChanged(true); setPicked(o); }}>{o}</button>)}</div>
          </>}
          {!done && <button type="button" className="run-btn" onClick={() => { setChanged(false); submit(check(clean, picked)); }}>做完了</button>}
          {outcome && !changed && <TeacherReply practiceId={practiceId} outcome={outcome} />}
        </div>
      </div>
    </Frame>
  );
}

/** Shown once the teacher has said it (always shown when the lesson is opened on its own). */
export function At({ slide, at, className = "", children }: { slide: string; at: number; className?: string; children: ReactNode }) {
  const step = useStep(slide);
  return <div className={`${className} ${show(step, at)}`}>{children}</div>;
}

export type SeriesEntry = { text: Record<string, string>; pick: Record<string, string> };

/**
 * The learner's own pieces, one card at a time: fill it in, press on, and it joins the pile on the
 * right. Any card in the pile can be reopened. `check` sees all of them once the pile is full.
 */
export function Series({ practiceId, title, count, unit, fields, picks = [], pickFirst = false, check, children }: {
  practiceId: string; title: string; count: number; unit: string;
  fields: { id: string; label: string; hint: string; rows?: number }[];
  /** `multi`: several options may be on at once; they are kept joined with 、 */
  picks?: { id: string; ask: string; multi?: boolean; options: { name: string; tint: Tint }[] }[];
  pickFirst?: boolean;
  check: (entries: SeriesEntry[]) => PracticeOutcome; children?: ReactNode;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [entries, setEntries] = useState<SeriesEntry[]>(() => Array.from({ length: count }, () => ({ text: {}, pick: {} })));
  const [at, setAt] = useState(0);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const e = entries[at];
  const full = (x: SeriesEntry) => fields.every((f) => x.text[f.id]?.trim()) && picks.every((p) => x.pick[p.id]);
  const set = (next: SeriesEntry) => { setChanged(true); setEntries(entries.map((x, i) => (i === at ? next : x))); };
  const left = entries.findIndex((x, i) => i !== at && !full(x));
  const all = entries.every(full);
  const tintOf = (x: SeriesEntry) => picks.length ? picks[picks.length - 1].options.find((o) => o.name === x.pick[picks[picks.length - 1].id])?.tint ?? "mint" : "mint";
  const writing = fields.map((f) => (
    <label key={f.id} className="b-line"><b>{f.label}</b><textarea rows={f.rows ?? 1} value={e.text[f.id] ?? ""} disabled={done} placeholder={f.hint} onChange={(ev) => set({ ...e, text: { ...e.text, [f.id]: ev.target.value } })} /></label>
  ));
  const picking = picks.map((p) => (
    <div key={p.id} className="b-choice" role="group" aria-label={p.ask}><b>{p.ask}</b>
      <div>{p.options.map((o) => {
        const now = (e.pick[p.id] ?? "").split("、").filter(Boolean);
        const is = now.includes(o.name);
        const next = p.multi ? (is ? now.filter((x) => x !== o.name) : [...now, o.name]).join("、") : o.name;
        return <button key={o.name} type="button" disabled={done} aria-pressed={is} className={`tint-${o.tint}${is ? " on" : ""}`} onClick={() => set({ ...e, pick: { ...e.pick, [p.id]: next } })}>{o.name}</button>;
      })}</div></div>
  ));
  return (
    <Frame slideId="practice" eyebrow="你来做" title={title} compact>
      {children}
      <div className="b-series">
        <div className="b-entry" key={at}>
          <i>{unit.replace("#", String(at + 1))}</i>
          {pickFirst ? <>{picking}{writing}</> : <>{writing}{picking}</>}
        </div>
        <div className="b-pile" role="group" aria-label="已经写好的">
          {entries.map((x, i) => <button key={i} type="button" aria-pressed={i === at} aria-label={unit.replace("#", String(i + 1))} className={`${full(x) ? `full tint-${tintOf(x)}` : ""}${i === at ? " on" : ""}`} onClick={() => setAt(i)}><b>{full(x) ? "✓" : i + 1}</b><span>{x.text[fields[0].id]?.trim() || "还空着"}</span>{picks.length > 0 && full(x) && <em>{picks[picks.length - 1].multi ? `${x.pick[picks[picks.length - 1].id].split("、").length} 样` : x.pick[picks[picks.length - 1].id]}</em>}</button>)}
        </div>
      </div>
      <div className="b-series-end">
        {!done && (all || left < 0
          ? <button type="button" className="run-btn" disabled={!all} onClick={() => { setChanged(false); submit(check(entries)); }}>都写完了</button>
          : <button type="button" className="run-btn" disabled={!full(e)} onClick={() => setAt(left)}>写好了，下一张</button>)}
        {outcome && !changed && <TeacherReply practiceId={practiceId} outcome={outcome} />}
      </div>
    </Frame>
  );
}
