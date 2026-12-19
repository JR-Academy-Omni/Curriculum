import { type ReactNode, useState } from "react";

// Hands-on scenes shared by the 30 天突破 CCDV-P lessons: follow-the-teacher steps, cases, a flow map,
// dials and bars, sorting, ordering, finding the line that matters, lit code, and the sheet a learner fills in.

import narration from "../../narration/script.json";
import { DAY_LABEL, Frame, lift, useTypewriter, usePractice } from "../kit";
import { useLesson } from "../lessonContext";
import { LINKS, QUESTION } from "../content";
import CoverScene from "./CoverScene";
import { CopyButton, ExamQuestion, TeacherReply, WrapBody, useSaved } from "./cert";

export type Tone = "coral" | "sky" | "mint" | "sunshine" | "bubblegum";
const TONES: Tone[] = ["coral", "sky", "sunshine", "mint", "bubblegum"];
export const toneAt = (i: number): Tone => TONES[i % TONES.length];

/** The part the teacher is on, or the one the learner tapped. Opened on its own, it starts at the first. */
export function useFollow(step: number, last: number, from = 0): [number, (n: number) => void] {
  const { isClassroom } = useLesson();
  const spoken = !isClassroom ? 0 : Math.max(0, Math.min(last, step - from));
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  return [tap && tap.step === step ? tap.at : spoken, (at) => setTap({ at, step })];
}

/* ── cover ── */

export function Cover({ step, orbit, title, lead, pts, art }: {
  step: number; orbit: string[]; title: ReactNode; lead: string; pts: [string, string][]; art: ReactNode;
}) {
  return (
    <Frame slideId="welcome" eyebrow={`${DAY_LABEL} · 约 ${narration.durationMin} 分钟`} tone="night"
      backdrop={<CoverScene orbit={orbit.map((text) => ({ text }))}><div className={`cover-art float ${step >= 1 ? "lit" : ""}`}>{art}</div></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">{title}</h1>
        <p className="lead cover-in">{lead}</p>
        <ul className={`cover-pts ${lift(step, 1)}`}>{pts.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}</ul>
        <div className="cover-art-flat">{art}</div>
      </div>
    </Frame>
  );
}

/** A sheet of paper with a coloured head: the thing the learner will have made by the end. */
export function Sheet({ head, tag, rows, stamp, tone = "coral" }: { head: string; tag?: string; rows: [string, ReactNode][]; stamp?: string; tone?: Tone }) {
  return (
    <div className={`sheet t-${tone}`}>
      <div className="sheet-head"><span>{head}</span>{tag && <b>{tag}</b>}</div>
      {rows.map(([name, value]) => <p key={name}><small>{name}</small><strong>{value}</strong></p>)}
      {stamp && <em className="sheet-stamp">{stamp}</em>}
    </div>
  );
}

/* ── follow the teacher ── */

export type TrackItem = { short: string; big: ReactNode; text?: ReactNode; list?: [string, string][]; art?: ReactNode };
/** Numbered steps along one line; the current one opens underneath. */
export function Track({ step, items, from = 0 }: { step: number; items: TrackItem[]; from?: number }) {
  const [at, pick] = useFollow(step, items.length - 1, from);
  const now = items[at];
  return (
    <div className="tracker">
      <div className={`track n${items.length}`} role="group" aria-label="步骤">
        {items.map((item, i) => <button key={item.short} type="button" className={`${i === at ? "on" : ""} ${i < at ? "past" : ""}`} aria-current={i === at ? "step" : undefined} onClick={() => pick(i)}><b>{i + 1}</b><span>{item.short}</span></button>)}
      </div>
      <section className={`path-now ${now.art ? "with-art" : ""}`} key={at}>
        <div>
          <strong>{now.big}</strong>
          {now.text && <p>{now.text}</p>}
          {now.list && <ul>{now.list.map(([name, find]) => <li key={name}><b>{name}</b><span>{find}</span></li>)}</ul>}
        </div>
        {now.art && <div className="path-art">{now.art}</div>}
      </section>
    </div>
  );
}

export type CaseItem = { tab: string; big: ReactNode; text?: ReactNode; tag?: string; art?: ReactNode; tone?: Tone };
/** Big choices on the left, what each one means on a full-colour stage on the right. */
export function Cases({ step, items, ask, from = 0 }: { step: number; items: CaseItem[]; ask?: string; from?: number }) {
  const [at, pick] = useFollow(step, items.length - 1, from);
  const now = items[at];
  return (
    <div className="caser">
      <div className={`caser-tabs n${items.length}`}>
        {ask && <p className="cases-ask">{ask}</p>}
        {items.map((item, i) => <button key={item.tab} type="button" className={`case-btn ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}>{item.tab}</button>)}
      </div>
      <section key={at} className={`caser-stage t-${now.tone ?? toneAt(at)}`} role="status">
        {now.tag && <em>{now.tag}</em>}
        <strong>{now.big}</strong>
        {now.text && <p>{now.text}</p>}
        {now.art}
      </section>
    </div>
  );
}

/* ── flow map ── */

export type FlowNode = { id: string; x: number; y: number; t: string; sub?: string; tone?: Tone | "night" | "plain"; w?: number };
/** Boxes and arrows on a 1456-wide board. `on` lights nodes, `run` is the one moving edge. On the phone it becomes a list. */
export function Flow({ nodes, edges, h, on, run, onPick, bad }: {
  nodes: FlowNode[]; edges: [string, string, string?][]; h: number; on?: string[]; run?: string; onPick?: (id: string) => void; bad?: string[];
}) {
  const { phone } = useLesson();
  const at = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const cls = (n: FlowNode) => `fnode f-${n.tone ?? "plain"} ${on && !on.includes(n.id) ? "dim" : ""} ${bad?.includes(n.id) ? "bad" : ""}`;
  const body = (n: FlowNode) => <><b>{n.t}</b>{n.sub && <small>{n.sub}</small>}</>;
  const box = (n: FlowNode, style?: object) => onPick
    ? <button key={n.id} type="button" className={cls(n)} style={style} onClick={() => onPick(n.id)}>{body(n)}</button>
    : <div key={n.id} className={cls(n)} style={style}>{body(n)}</div>;
  if (phone) return <div className="flow-list">{nodes.map((n) => box(n))}</div>;
  return (
    <div className="flow-map" style={{ height: h }}>
      <svg viewBox={`0 0 1456 ${h}`} aria-hidden>
        <defs><marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" /></marker></defs>
        {edges.map(([a, b, label]) => {
          const p = at[a], q = at[b], pw = (p.w ?? 240) / 2, qw = (q.w ?? 240) / 2;
          const side = Math.abs(q.x - p.x) > (pw + qw);
          const dx = Math.sign(q.x - p.x), dy = Math.sign(q.y - p.y);
          const x1 = side ? p.x + dx * (pw + 4) : p.x, y1 = side ? p.y : p.y + dy * 54, x2 = side ? q.x - dx * (qw + 12) : q.x, y2 = side ? q.y : q.y - dy * 62;
          const d = side ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}` : `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
          const key = `${a}>${b}`;
          return <g key={key} className={`fedge ${run === key ? "run" : ""} ${on && !(on.includes(a) && on.includes(b)) ? "dim" : ""}`}><path d={d} markerEnd="url(#fa)" />{label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 14}>{label}</text>}</g>;
        })}
      </svg>
      {nodes.map((n) => box(n, { left: n.x, top: n.y, width: n.w ?? 240 }))}
    </div>
  );
}

/* ── numbers ── */

export function Dial({ label, unit, min, max, stepBy = 1, value, onChange, show }: { label: string; unit?: string; min: number; max: number; stepBy?: number; value: number; onChange: (n: number) => void; show?: string }) {
  return (
    <label className="dial"><span className="dial-top">{label}<b>{show ?? value}</b>{unit}</span>
      <input type="range" min={min} max={max} step={stepBy} value={value} aria-label={label} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Bars({ rows, max, className = "" }: { rows: { name: string; value: number; text: string; tone?: Tone; off?: boolean }[]; max: number; className?: string }) {
  return (
    <div className={`bars ${className}`}>
      {rows.map((row, i) => (
        <div key={row.name} className={`bar t-${row.tone ?? toneAt(i)} ${row.off ? "off" : ""}`}>
          <span>{row.name}</span>
          <i><u style={{ width: `${Math.max(1.5, Math.min(100, (row.value / max) * 100))}%` }} /></i>
          <b>{row.text}</b>
        </div>
      ))}
    </div>
  );
}

/** A large table; a lit row or cell follows the lesson. */
export function Grid({ head, rows, lit, onPick, className = "" }: { head: ReactNode[]; rows: ReactNode[][]; lit?: number[]; onPick?: (row: number) => void; className?: string }) {
  return (
    <div className={`gridder ${className}`}>
      <table><thead><tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((row, r) => <tr key={r} className={`${lit ? (lit.includes(r) ? "lit" : "dim") : ""} ${onPick ? "tap" : ""}`} onClick={onPick ? () => onPick(r) : undefined}>
          {row.map((c, i) => <td key={i}>{i === 0 && onPick ? <button type="button">{c}</button> : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/* ── sort into bins ── */

export type Bin = { id: string; name: string; tone?: Tone };
export type SortItem = { text: ReactNode; sub?: ReactNode; to: string; why: string; no?: string | Record<string, string>; chip?: string };
/** One thing at a time, dropped into the right bin. With a practiceId it is the day's task. */
export function Sorter({ items, bins, practiceId, end, label = "放哪儿？" }: { items: SortItem[]; bins: Bin[]; practiceId?: string; end: ReactNode; label?: string }) {
  const practice = usePractice(practiceId ?? "none");
  const [at, setAt] = useState(0);
  const [say, setSay] = useState<{ ok: boolean; text: string } | null>(null);
  const [miss, setMiss] = useState<string | null>(null);
  const over = at >= items.length || Boolean(practiceId && practice.revealed);
  const now = items[Math.min(at, items.length - 1)];
  const drop = (bin: string) => {
    if (bin === now.to) {
      setSay({ ok: true, text: now.why }); setMiss(null); setAt(at + 1);
      if (practiceId && at + 1 === items.length) practice.submit("correct");
    } else {
      setMiss(bin); setSay({ ok: false, text: (typeof now.no === "string" ? now.no : now.no?.[bin]) ?? "不是这一格，再看一眼它的关键词。" });
      if (practiceId) practice.submit(`wrong:${bin}`);
    }
  };
  return (
    <div className="sorter" data-sorter data-want={over ? undefined : now.to}>
      {!over ? (
        <div className="sort-card" key={at}><small>{label}<i>{at + 1} / {items.length}</i></small><strong>{now.text}</strong>{now.sub && <p>{now.sub}</p>}</div>
      ) : <div className="sort-card sort-end" role="status">{end}</div>}
      <div className={`bins n${bins.length}`}>
        {bins.map((bin, b) => (
          <button key={bin.id} type="button" data-bin={bin.id} className={`bin t-${bin.tone ?? toneAt(b)} ${miss === bin.id ? "miss" : ""}`} disabled={over} onClick={() => drop(bin.id)}>
            <b>{bin.name}</b>
            <span>{items.slice(0, over ? items.length : at).filter((item) => item.to === bin.id).map((item, i) => <i key={i}>{item.chip ?? "✓"}</i>)}</span>
          </button>
        ))}
      </div>
      {say && !(over && practiceId && practice.revealed) && <p className={`reply ${say.ok ? "good" : ""}`} role="status"><b>{say.ok ? "对" : "再想想"}</b>{say.text}</p>}
    </div>
  );
}

/* ── put in order ── */

export type OrderItem = { text: string; no?: string };
/** Tap the pieces in the right order. `items` is the right order, `deal` the order they are laid out in. */
export function Order({ items, deal, practiceId, end, top, bottom }: { items: OrderItem[]; deal: number[]; practiceId?: string; end: string; top?: string; bottom?: string }) {
  const practice = usePractice(practiceId ?? "none");
  const [placed, setPlaced] = useState(0);
  const [say, setSay] = useState<string | null>(null);
  const all = practiceId && practice.revealed ? items.length : placed;
  const tap = (i: number) => {
    if (i === placed) { setPlaced(placed + 1); setSay(null); if (practiceId && placed + 1 === items.length) practice.submit("correct"); }
    else { setSay(items[i].no ?? "还没轮到它，前面还缺一步。"); if (practiceId) practice.submit("wrong:order"); }
  };
  return (
    <div className="order-game" data-order={all < items.length ? placed : undefined}>
      <ol className="order-slots">
        {top && <li className="order-edge">{top}</li>}
        {items.map((item, i) => <li key={item.text} className={i < all ? "in" : i === all ? "next" : ""}><b>{i + 1}</b><span>{i < all ? item.text : ""}</span></li>)}
        {bottom && <li className="order-edge">{bottom}</li>}
      </ol>
      <div className="order-deal">
        {all < items.length ? deal.map((i) => <button key={i} type="button" data-i={i} className={`order-chip t-${toneAt(i)}`} disabled={i < all} onClick={() => tap(i)}>{items[i].text}</button>) : <p className="order-end">{end}</p>}
        {say && <p className="reply" role="status"><b>先等等</b>{say}</p>}
      </div>
    </div>
  );
}

/* ── find the line ── */

export type SpotLine = { t: ReactNode; hit?: string; miss?: string };
/** A dark panel of lines; tap the ones that matter. */
export function Spotter({ title, lines, ask, done, mono = true }: { title: string; lines: SpotLine[]; ask: string; done: string; mono?: boolean }) {
  const [open, setOpen] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const need = lines.filter((l) => l.hit).length;
  const found = open.filter((i) => lines[i].hit).length;
  const now = last === null ? null : lines[last];
  return (
    <div className="spotter" data-spotter>
      <div className={`spot-panel ${mono ? "mono" : ""}`}><p className="spot-bar"><i /><i /><i /><span>{title}</span></p>
        {lines.map((line, i) => <button key={i} type="button" data-hit={line.hit ? 1 : undefined} className={`spot-line ${open.includes(i) ? (line.hit ? "hit" : "miss") : ""}`} onClick={() => { setOpen(open.includes(i) ? open : [...open, i]); setLast(i); }}>{line.t}</button>)}
      </div>
      <div className="spot-side" role="status">
        <p className="spot-count"><b>{found}</b> / {need}</p>
        <p className="spot-say">{now ? (now.hit ?? now.miss ?? "这一行正常，线索不在这儿。") : ask}</p>
        {found === need && <p className="spot-done">{done}</p>}
      </div>
    </div>
  );
}

/* ── lit code ── */

/** Code with the lines the teacher is talking about lit, and one large sentence about them. */
export function CodeStage({ step, code, notes, title, from = 0 }: { step: number; code: string; notes: { lines: [number, number]; big: string; text?: string }[]; title: string; from?: number }) {
  const [at, pick] = useFollow(step, notes.length - 1, from);
  const note = notes[at];
  return (
    <div className="codestage">
      <div className="code-panel"><p className="spot-bar"><i /><i /><i /><span>{title}</span></p>
        <pre>{code.split("\n").map((line, i) => <span key={i} className={i + 1 >= note.lines[0] && i + 1 <= note.lines[1] ? "lit" : ""}>{line || " "}</span>)}</pre>
      </div>
      <div className="code-side">
        <div className="code-dots" role="group" aria-label="讲到哪一段">{notes.map((_, i) => <button key={i} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{i + 1}</button>)}</div>
        <div key={at} className="code-note"><strong>{note.big}</strong>{note.text && <p>{note.text}</p>}</div>
      </div>
    </div>
  );
}

/* ── say it wrong, say it right ── */

/** Things colleagues really say; tap one and the teacher answers under it. */
export function Traps({ step, items }: { step: number; items: { say: string; fix: string; note: string }[] }) {
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  return (
    <div className={`traps n${items.length}`}>
      {items.map((item, i) => {
        const on = open.includes(i) || (isClassroom && step >= i);
        return (
          <button key={item.say} type="button" className={`trap ${on ? "on" : ""}`} aria-expanded={on} onClick={() => setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i])}>
            <span className="trap-say">“{item.say}”</span>
            <span className={`trap-fix t-${toneAt(i + 1)}`}>{on ? <><b>{item.fix}</b>{item.note}</> : <i>点一下，老师接话</i>}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── the learner's own sheet ── */

export type Field = {
  id: string; name: string; ask: string; hint?: string;
  /** Choices: those without `no` are fine; `no` says why a choice fails. */
  picks?: { t: string; no?: string }[];
  /** Pick this many (choices only). */
  many?: number;
  /** Free text instead of choices, with the fewest characters that say something. */
  min?: number; place?: string; optional?: boolean;
};
type Answers = Record<string, string[]>;
/** One question at a time on the right, the sheet filling up on the left; the teacher checks the whole sheet. */
export function SheetMaker({ practiceId, storeKey, fields, title, doneTitle, sample, next }: {
  practiceId: string; storeKey: string; fields: Field[]; title: string; doneTitle: string; sample: Record<string, string>; next?: string;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [answers, setAnswers] = useSaved<Answers>(`ccdv-p:${storeKey}`, {});
  const [at, setAt] = useState(0);
  const [fresh, setFresh] = useState(false);
  const [redo, setRedo] = useState(false);
  const done = outcome === "correct" && !redo;
  const field = fields[at];
  const of = (f: Field) => answers[f.id] ?? [];
  const problem = (f: Field): string | null => {
    const got = of(f);
    if (f.picks) {
      if (got.length < (f.many ?? 1)) return "blank";
      return got.some((g) => f.picks!.find((p) => p.t === g)?.no) ? f.id : null;
    }
    return !f.optional && (got[0] ?? "").trim().length < (f.min ?? 4) ? "blank" : null;
  };
  const set = (value: string[]) => { setFresh(false); setAnswers({ ...answers, [field.id]: value }); };
  const choose = (t: string) => {
    const got = of(field);
    if (field.many) { set(got.includes(t) ? got.filter((g) => g !== t) : [...got, t].slice(-field.many)); return; }
    set([t]);
    const open = fields.findIndex((f, i) => i > at && of(f).length === 0);
    if (open > 0) window.setTimeout(() => setAt(open), 260);
  };
  const check = () => {
    const bad = fields.findIndex((f) => problem(f));
    setFresh(true); setRedo(false);
    if (bad < 0) { submit("correct"); return; }
    setAt(bad);
    submit(`wrong:${problem(fields[bad])}`);
  };
  const shown = (f: Field) => (revealed && !done ? sample[f.id] : of(f).join("；"));
  const finished = done || revealed;
  const copy = [title, ...fields.map((f) => `${f.name}：${shown(f) || "（还没写）"}`)].join("\n");
  const wrongPick = fresh && field.picks ? field.picks.find((p) => p.no && of(field).includes(p.t))?.no : undefined;
  return (
    <div className={`maker2 ${finished ? "finished" : ""}`} data-maker>
      <section className="mk-paper" aria-label={title}>
        <h2>{finished ? doneTitle : title}</h2>
        {fields.map((f, i) => (
          <button key={f.id} type="button" className={`mk-row ${!finished && i === at ? "on" : ""} ${shown(f) ? "full" : ""}`} disabled={finished} onClick={() => setAt(i)}><span>{f.name}</span><b>{shown(f) || "…"}</b></button>
        ))}
      </section>
      {finished ? (
        <section className="mk-side mk-done">
          <TeacherReply practiceId={practiceId} outcome={outcome} />
          {next && <p className="mk-next">{next}</p>}
          <div className="done-row"><CopyButton text={copy} label="复制这一页" />{done && <button type="button" className="ghost-btn" onClick={() => setRedo(true)}>再改改</button>}</div>
        </section>
      ) : (
        <section className="mk-side" key={field.id}>
          <p className="mk-ask"><b>{at + 1}</b>{field.ask}</p>
          {field.hint && <p className="mk-hint">{field.hint}</p>}
          {field.picks ? (
            <div className={`mk-picks p${field.picks.length}`} role="group" aria-label={field.ask}>
              {field.picks.map((p) => <button key={p.t} type="button" data-ok={p.no ? undefined : 1} className={`mk-pick ${of(field).includes(p.t) ? "on" : ""} ${fresh && p.no && of(field).includes(p.t) ? "bad" : ""}`} aria-pressed={of(field).includes(p.t)} onClick={() => choose(p.t)}>{p.t}</button>)}
            </div>
          ) : (
            <textarea className="mk-text" value={of(field)[0] ?? ""} placeholder={field.place} aria-label={field.ask} onChange={(e) => set([e.target.value])} />
          )}
          {fresh && <div className="mk-say">{wrongPick ? <p className="reply" role="status"><b>小飞老师</b>{wrongPick}</p> : <TeacherReply practiceId={practiceId} outcome={outcome} />}</div>}
          <div className="mk-go">{at < fields.length - 1 && <button type="button" className="ghost-btn" onClick={() => setAt(at + 1)}>下一条</button>}<button type="button" className="big-btn" onClick={check}>老师，帮我看看</button></div>
        </section>
      )}
    </div>
  );
}

/* ── the class question and the last page, the same on every day ── */

/** Long stems and options drop one type size, so the teacher's reply always stays on screen. */
const stemLines = Math.ceil(String(QUESTION.en).length / 66);
const TIGHT = stemLines * 51 + QUESTION.options.reduce((h, o) => h + Math.max(99, Math.ceil(String(o.en).length / 80) * 39 + 34), 0) > 575;

export function Check({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <Frame slideId="check" eyebrow="考考你" title={title} compact>
      <div className={aside ? "check-page" : TIGHT ? "exam-solo tight" : "exam-solo"}><ExamQuestion {...QUESTION} />{aside}</div>
    </Frame>
  );
}

export function Wrap({ step, title = "今天就带走这三句" }: { step: number; title?: string }) {
  return <Frame slideId="wrap" eyebrow="小结" title={title}><WrapBody taught={step >= 1} links={LINKS} /></Frame>;
}

/** Text that types itself out once the teacher gets there. */
export function Typed({ text, on, perTick = 2 }: { text: string; on: boolean; perTick?: number }) {
  const { isClassroom } = useLesson();
  return <>{useTypewriter(text, on, !isClassroom, perTick)}</>;
}
