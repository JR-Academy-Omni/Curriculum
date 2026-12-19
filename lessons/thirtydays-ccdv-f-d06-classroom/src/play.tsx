import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

// Hands-on pieces for CCDV-F days 3–30: sort, try a fix, read code line by line, play a run step by
// step, and the step-by-step exercise. Copied into each day like cert.tsx; change one, change them all.

import { CopyButton, teacherReply, useFollow, useOpened } from "./cert";
import { Frame, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** Lets the local click-through check find right and wrong answers; nothing is added to a build. */
const qa = (ok: boolean, order?: number): Record<string, string> =>
  (import.meta.env.DEV ? { "data-a": ok ? "1" : "0", ...(order === undefined ? {} : { "data-order": String(order) }) } : {});

const TONES = ["coral", "sky", "mint", "sunshine", "bubblegum"] as const;
export type Tone = (typeof TONES)[number] | "plain" | "night";
export const toneOf = (i: number): Tone => TONES[i % TONES.length];

/** A dark rounded stage for the thing the page is about. */
export function Stage({ children, className = "", tone }: { children: ReactNode; className?: string; tone?: "good" | "bad" | "warn" }) {
  return <div className={`pstage ${tone ?? ""} ${className}`}>{children}</div>;
}

export function Say({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`say ${className}`} role="status">{children}</p>;
}

/* ───────────── sort cards into bins ───────────── */

export type SortItem = { text: string; bin: string; why: string };

/** With `practiceId` it is the exercise and reports to the classroom; with `slideId` + `at` it is part of an explanation. */
export function Sorter({ practiceId, slideId, at: shownAt = Infinity, bins, items, miss = "再看一眼，线索在句子里", done: doneText }: {
  practiceId?: string; slideId?: string; at?: number; bins: { id: string; name: string; note?: string }[]; items: SortItem[]; miss?: string; done?: string;
}) {
  const { isClassroom } = useLesson();
  const step = useStep(slideId ?? "practice");
  const practice = usePractice(practiceId ?? "");
  const { outcome, revealed } = practice;
  const submit: typeof practice.submit = (what) => { if (practiceId) practice.submit(what); };
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const taught = slideId !== undefined && isClassroom && step >= shownAt;
  const finished = at >= items.length || taught || (practiceId !== undefined && revealed && outcome !== "correct");
  if (finished) {
    return (
      <div className="sorted">
        <div className="sorted-cols" style={{ "--n": bins.length } as CSSProperties}>
          {bins.map((bin, i) => (
            <section key={bin.id} className={`sorted-col g-${toneOf(i)}`}>
              <h2>{bin.name}</h2>
              {items.filter((item) => item.bin === bin.id).map((item) => <p key={item.text}>{item.text}</p>)}
            </section>
          ))}
        </div>
        <p className="reply right practice-done" role="status">{doneText ?? (isClassroom || !practiceId ? "都放对了" : teacherReply(practiceId, at >= items.length ? "correct" : "revealed"))}</p>
      </div>
    );
  }
  const item = items[at];
  const put = (bin: string) => {
    if (right) return;
    if (bin === item.bin) { setRight(true); setWrong(null); if (at === items.length - 1) submit("correct"); return; }
    setWrong(bin);
    submit("wrong:sort");
  };
  return (
    <div className="sorter" data-practice={practiceId ?? "sort"}>
      <div className="sort-card" key={at}><i>{at + 1} / {items.length}</i><b>{item.text}</b></div>
      <div className="sort-bins" style={{ "--n": bins.length } as CSSProperties}>
        {bins.map((bin, i) => (
          <button key={bin.id} type="button" {...qa(bin.id === item.bin)} disabled={right && bin.id !== item.bin}
            className={`sort-bin g-${toneOf(i)} ${right && bin.id === item.bin ? "hit" : ""} ${wrong === bin.id ? "missed" : ""}`} onClick={() => put(bin.id)}>
            <b>{bin.name}</b>{bin.note && <span>{bin.note}</span>}
          </button>
        ))}
      </div>
      <div className="row sort-foot">
        {right && <button type="button" className="big-btn go" onClick={() => { setAt(at + 1); setRight(false); }}>{at === items.length - 1 ? "看全部" : "下一个"}</button>}
        {right ? <p className="reply right" role="status">{item.why}</p> : wrong ? <p className="reply wrong" role="status">{isClassroom ? "再想想" : miss}</p> : null}
      </div>
    </div>
  );
}

/* ───────────── try a fix and watch what happens ───────────── */

export type Fix = { label: string; good?: boolean; title: string; text: string };

export function TryFix({ slideId, start, fixes, at }: { slideId: string; start: { title: string; text: string }; fixes: Fix[]; at: number }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [tried, setTried] = useState<number[]>([]);
  const last = tried.at(-1);
  const shown = last ?? (isClassroom && step >= at ? fixes.findIndex((f) => f.good) : undefined);
  const now = shown === undefined ? null : fixes[shown];
  return (
    <div className="tryfix">
      <div className="tryfix-list">
        {fixes.map((fix, i) => (
          <button key={fix.label} type="button" className={`patch ${shown === i ? (fix.good ? "root" : "now") : tried.includes(i) ? "tried" : ""}`} onClick={() => setTried((t) => [...t, i])}>{fix.label}</button>
        ))}
      </div>
      <Stage tone={!now ? "bad" : now.good ? "good" : "warn"} className="tryfix-stage">
        <div key={shown ?? "start"} className="pop-in"><b>{now ? now.title : start.title}</b><p>{now ? now.text : start.text}</p></div>
      </Stage>
    </div>
  );
}

/* ───────────── read code piece by piece ───────────── */

export type CodeLine = { t: string; k?: number };

/** Click a piece of the code (or a tab number) to see what it is for; in class it follows the teacher. */
export function CodeLens({ slideId, lines, notes, offset = 0, file }: {
  slideId: string; lines: CodeLine[]; notes: { title: string; text: string }[]; offset?: number; file?: string;
}) {
  const { now, pick } = useFollow(slideId, notes.length, offset);
  return (
    <div className="lens">
      <div className="lens-code">
        {file && <span className="lens-file">{file}</span>}
        {lines.map((line, i) => line.k === undefined
          ? <code key={i}>{line.t || " "}</code>
          : <button key={i} type="button" tabIndex={-1} className={line.k === now ? "on" : ""} onClick={() => pick(line.k!)}><code>{line.t}</code></button>)}
      </div>
      <div className="lens-side">
        <div className="lens-tabs">{notes.map((n, i) => <button key={n.title} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} aria-label={n.title} onClick={() => pick(i)}>{i + 1}</button>)}</div>
        <div className="lens-note" key={now}><h2>{notes[now].title}</h2><p>{notes[now].text}</p></div>
      </div>
    </div>
  );
}

/** Code with one bad line. The learner clicks the line they suspect. */
export function SpotLine({ slideId, at, lines, bad, hit, misses }: { slideId: string; at: number; lines: string[]; bad: number; hit: string; misses?: Record<number, string> }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const found = picked === bad || (isClassroom && step >= at);
  return (
    <div className="spot">
      <div className="spot-code">
        {lines.map((line, i) => (
          <button key={i} type="button" {...qa(i === bad)} disabled={!line.trim()} className={found && i === bad ? "hit" : picked === i ? "miss" : ""} onClick={() => setPicked(i)}><i>{i + 1}</i><code>{line || " "}</code></button>
        ))}
      </div>
      <Say>{found ? hit : picked === null ? "点一下你怀疑的那一行" : misses?.[picked] ?? "这一行没问题，再找找"}</Say>
    </div>
  );
}

/** Several short programs, each with one bad line. */
export function Spots({ slideId, cases }: { slideId: string; cases: { name: string; lines: string[]; bad: number; hit: string; misses?: Record<number, string> }[] }) {
  const { now, pick } = useFollow(slideId, cases.length);
  return <div className="col"><Tabs names={cases.map((c) => c.name)} now={now} pick={pick} /><SpotLine key={now} slideId={slideId} at={now} {...cases[now]} /></div>;
}

/* ───────────── play a run, one step at a time ───────────── */

export type RunFrame = { on: number; say: string; log?: string; tone?: "good" | "bad" | "warn" };
export type RunTrack = { name: string; frames: RunFrame[] };

/**
 * Nodes in a row with a light moving between them. Several tracks let the learner replay the same
 * machine with something changed. `follow` = [track, frame] for each narration line.
 */
export function Runner({ slideId, nodes, tracks, follow = [] }: { slideId: string; nodes: string[]; tracks: RunTrack[]; follow?: [number, number][] }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[number, number] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) && follow.length ? follow[Math.min(step, follow.length - 1)] : ([0, 0] as [number, number]);
  const [track, at] = own ?? taught;
  const frames = tracks[track].frames;
  const frame = frames[at];
  const end = at === frames.length - 1;
  const logs = frames.slice(0, at + 1).map((f) => f.log).filter(Boolean).slice(-4);
  return (
    <div className="runner">
      {tracks.length > 1 && <div className="runner-tabs">{tracks.map((t, i) => <button key={t.name} type="button" className={i === track ? "on" : ""} aria-pressed={i === track} onClick={() => setOwn([i, 0])}>{t.name}</button>)}</div>}
      <div className="runner-nodes" style={{ "--n": nodes.length } as CSSProperties}>
        {nodes.map((node, i) => <div key={node} className={`rnode ${frame.on === i ? `on ${frame.tone ?? ""}` : ""}`}><b>{node}</b></div>)}
      </div>
      <div className={`runner-body ${logs.length ? "" : "solo"}`}>
        <p className="runner-say" key={`${track}-${at}`} role="status">{frame.say}</p>
        {logs.length > 0 && <div className="runner-log">{logs.map((l, i) => <code key={i} className={i === logs.length - 1 ? "new" : ""}>{l}</code>)}</div>}
      </div>
      <div className="row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn([track, end ? 0 : at + 1])}>{end ? "再看一遍" : "下一步"}</button>
        <span className="runner-count">{at + 1} / {frames.length}</span>
      </div>
    </div>
  );
}

/* ───────────── agree or not ───────────── */

/** Three claims. The learner says 行 or 不行 before seeing why. */
export function Verdicts({ slideId, items }: { slideId: string; items: { say: string; ok: boolean; why: string }[] }) {
  const { isOpen, open } = useOpened(slideId);
  const [said, setSaid] = useState<Record<number, boolean>>({});
  return (
    <div className="verdicts">
      {items.map((item, i) => {
        const opened = isOpen(String(i), i);
        const mine = said[i];
        return (
          <div key={item.say} className={`verdict ${opened ? (item.ok ? "yes" : "no") : ""}`}>
            <b>{item.say}</b>
            {opened
              ? <p>{mine !== undefined && <i>{mine === item.ok ? "你说对了。" : "没想到吧？"}</i>}{item.why}</p>
              : <div className="row">{[true, false].map((v) => <button key={String(v)} type="button" onClick={() => { setSaid((s) => ({ ...s, [i]: v })); open(String(i)); }}>{v ? "行" : "不行"}</button>)}</div>}
          </div>
        );
      })}
    </div>
  );
}

/* ───────────── the exercise: one question at a time, then a page to keep ───────────── */

type Base = { label: string; ask: string; hint?: string; outcome?: `wrong:${string}`; show?: ReactNode };
export type StepDef =
  /** One right answer, or any answer when none is marked `ok`. */
  | (Base & { kind: "pick"; options: { text: string; note?: string; ok?: boolean; keep?: string }[] })
  | (Base & { kind: "multi"; options: { text: string; ok: boolean }[]; keep?: string })
  /** `options` are in the right order; they are shown shuffled. */
  | (Base & { kind: "order"; options: string[]; mix: number[] })
  | (Base & { kind: "write"; like: string; min?: number; mustNot?: string[] });

export function Steps({ practiceId, steps, title, file, teacher, foot, eyebrow = "你来做" }: {
  practiceId: string; steps: StepDef[]; title: string; file: string; teacher: string[]; foot?: ReactNode; eyebrow?: string;
}) {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [at, setAt] = useState(0);
  const [kept, setKept] = useState<string[]>([]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [text, setText] = useState("");
  const [bad, setBad] = useState("");
  const shown = revealed && outcome !== "correct";

  if (at >= steps.length || shown) {
    const rows = steps.map((s, i) => [s.label, shown ? teacher[i] : kept[i]] as const);
    const copy = [file, ...rows.map(([k, v]) => `${k}：${v}`)].join("\n");
    return (
      <Frame slideId="practice" eyebrow={eyebrow} title={title} compact>
        <ol className={`kept rise n${rows.length}`}>{rows.map(([k, v], i) => <li key={k}><i className={`g-${toneOf(i)}`}>{i + 1}</i><span>{k}</span><b>{v}</b></li>)}</ol>
        <div className="row sheet-actions practice-done">
          <CopyButton text={copy} label="复制带走" />
          {!shown && <button type="button" className="big-btn ghost" onClick={() => { setAt(0); setKept([]); setChosen([]); setText(""); }}>再做一遍</button>}
          <p className="reply right" role="status">{isClassroom ? foot ?? "存好，明天接着用" : teacherReply(practiceId, shown ? "revealed" : "correct")}</p>
        </div>
      </Frame>
    );
  }

  const s = steps[at];
  const advance = (value: string) => {
    setKept((k) => { const n = [...k]; n[at] = value; return n; });
    setChosen([]); setText(""); setBad("");
    if (at === steps.length - 1) submit("correct");
    setAt(at + 1);
  };
  const fail = (hint: string) => { const how = s.outcome ?? "other"; setBad(isClassroom ? hint : (s.outcome ? teacherReply(practiceId, how) : hint)); submit(how); };
  const toggle = (i: number) => { setBad(""); setChosen((c) => (s.kind === "pick" ? [i] : c.includes(i) ? c.filter((x) => x !== i) : [...c, i])); };
  const hint = s.hint ?? "再想想";
  const judge = () => {
    if (s.kind === "pick") {
      const free = s.options.every((o) => o.ok === undefined), o = s.options[chosen[0]];
      return free || o.ok ? advance(o.keep ?? o.text) : fail(o.note && s.outcome === undefined ? o.note : hint);
    }
    if (s.kind === "multi") {
      const right = s.options.every((o, i) => o.ok === chosen.includes(i));
      return right ? advance(s.keep ?? s.options.filter((o) => o.ok).map((o) => o.text).join("、")) : fail(hint);
    }
    if (s.kind === "order") return chosen.every((c, i) => c === i) ? advance(s.options.join(" → ")) : fail(hint);
    const value = text.trim();
    return value.length < (s.min ?? 6) || s.mustNot?.some((w) => value === w) ? fail(hint) : advance(value);
  };
  const ready = s.kind === "write" ? text.trim().length > 0 : s.kind === "order" ? chosen.length === s.options.length : chosen.length > 0;

  return (
    <Frame slideId="practice" eyebrow={eyebrow} title={`第 ${at + 1} 步，共 ${steps.length} 步`} compact>
      <div className="fill-card pstep" key={at} data-practice={practiceId}>
        <h2>{s.ask}</h2>
        {s.show}
        {s.kind === "pick" && (
          <div className={`choices c${s.options.length}`}>{s.options.map((o, i) => (
            <button key={o.text} type="button" {...qa(o.ok ?? true)} className={chosen.includes(i) ? "on" : ""} aria-pressed={chosen.includes(i)} onClick={() => toggle(i)}>{o.text}{o.note && s.options.every((x) => x.ok === undefined) && <small>{o.note}</small>}</button>))}</div>
        )}
        {s.kind === "multi" && (
          <div className={`choices many c${s.options.length}`}>{s.options.map((o, i) => (
            <button key={o.text} type="button" {...qa(o.ok)} className={chosen.includes(i) ? "on" : ""} aria-pressed={chosen.includes(i)} onClick={() => toggle(i)}><i>{chosen.includes(i) ? "✓" : ""}</i>{o.text}</button>))}</div>
        )}
        {s.kind === "order" && (
          <div className={`choices many c${s.options.length}`}>{s.mix.map((i) => (
            <button key={i} type="button" {...qa(true, i)} className={chosen.includes(i) ? "on" : ""} aria-pressed={chosen.includes(i)} onClick={() => toggle(i)}><i>{chosen.includes(i) ? chosen.indexOf(i) + 1 : ""}</i>{s.options[i]}</button>))}</div>
        )}
        {s.kind === "write" && (
          <><p className="fill-like">{s.like}</p>
            <textarea rows={2} value={text} aria-label={s.ask} placeholder="写在这里" onChange={(e) => { setText(e.target.value); setBad(""); }} /></>
        )}
        <div className="row">
          <button type="button" className="big-btn go" disabled={!ready} onClick={judge}>{at === steps.length - 1 ? "完成" : "下一步"}</button>
          {bad ? <p className="fill-hint" role="status">{bad}</p> : s.kind === "multi" ? <p className="fill-hint calm">可以选好几个</p> : s.kind === "order" ? <p className="fill-hint calm">按先后顺序点</p> : null}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── small controls ───────────── */

export function Range({ label, min, max, step, value, onChange }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  return <input className="range" type="range" aria-label={label} min={min} max={max} step={step} value={value} style={{ "--at": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />;
}

export function Switch({ on, onChange, children }: { on: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return <button type="button" role="switch" aria-checked={on} className={`pswitch ${on ? "on" : ""}`} onClick={() => onChange(!on)}><i /><span>{children}</span></button>;
}

export function Tabs({ names, now, pick }: { names: string[]; now: number; pick: (i: number) => void }) {
  return <div className="ptabs" style={{ "--n": names.length } as CSSProperties}>{names.map((n, i) => <button key={n} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} onClick={() => pick(i)}>{n}</button>)}</div>;
}

/* ───────────── cover objects ───────────── */

/** Slabs stacked in the air, one per idea. */
export const CoverStack = ({ items }: { items: string[] }) => (
  <div className="cv cv-stack float">{items.map((t, i) => <div key={t} className={`g-${toneOf(i)}`} style={{ "--i": items.length - 1 - i } as CSSProperties}><b>{t}</b></div>)}</div>
);
/** One thick block with a big word, and a stamp. */
export const CoverSlab = ({ big, stamp, tone = "sky" }: { big: ReactNode; stamp?: string; tone?: Tone }) => (
  <div className="cv cv-slab float"><div className={`g-${tone}`}><b>{big}</b></div>{stamp && <i>{stamp}</i>}</div>
);
/** Three cards fanned out. */
export const CoverFan = ({ items }: { items: string[] }) => (
  <div className="cv cv-fan float">{items.map((t, i) => <div key={t} className={`g-${toneOf(i)}`} style={{ "--i": i - (items.length - 1) / 2 } as CSSProperties}><b>{t}</b></div>)}</div>
);
/** A ring that keeps turning, with a word in the middle. */
export const CoverRing = ({ items, children }: { items: string[]; children: ReactNode }) => (
  <div className="cv cv-ring"><svg viewBox="0 0 460 460" aria-hidden><circle cx="230" cy="230" r="180" /><circle className="run" cx="230" cy="230" r="180" /></svg>
    {items.map((t, i) => { const a = (i / items.length) * Math.PI * 2 - Math.PI / 2; return <span key={t} className={`g-${toneOf(i)}`} style={{ left: 230 + Math.cos(a) * 180, top: 230 + Math.sin(a) * 180 }}>{t}</span>; })}
    <b>{children}</b></div>
);
