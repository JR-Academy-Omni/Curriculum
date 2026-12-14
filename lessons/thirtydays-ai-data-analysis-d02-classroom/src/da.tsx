import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// 30 天入门数据分析: the slide shapes every day of this series uses. Each day's slides.tsx only holds
// that day's material (tables, queries, the request sent to AI, checks) and hands it to buildSlides.

import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, asset, inLang, show, usePractice, useTypewriter } from "./kit";
import type { PracticeOutcome } from "./classroomBridge";
import { useStep } from "./lessonContext";

type Tone = "mint" | "warn" | "sun" | "sky";
type At = { at?: number };

/** One piece of slide content. `at` is the narration segment (0-based) that brings it on screen. */
export type Block = At & (
  | { kind: "table"; caption?: string; head: string[]; rows: string[][]; hl?: number[]; warn?: number[]; dim?: number[]; size?: "s" | "m" | "l"; mono?: boolean }
  | { kind: "sql"; label?: string; code: string; size?: "s" | "m" | "l" }
  | { kind: "cards"; items: [string, string][]; stagger?: boolean; marks?: ("ok" | "no" | "")[] }
  | { kind: "note"; text: string; tone?: Tone }
  | { kind: "big"; small?: string; text: string; hi?: string }
  | { kind: "bars"; caption?: string; items: [string, number, string][]; hl?: number[]; unit?: string }
  | { kind: "line"; caption?: string; points: [string, number, string][]; zero?: boolean; title?: string; foot?: string }
  | { kind: "doc"; label?: string; title?: string; lines: string[]; hl?: number[] }
  | { kind: "chips"; items: string[]; tone?: Tone }
  /** A real screenshot, with numbered dots (x, y in % of the picture) for what to click. */
  | { kind: "shot"; src: string; alt: string; caption?: string; dots?: { x: number; y: number; n: string }[] }
  /** Step-by-step screenshots the learner clicks through (used inside a panel). */
  | { kind: "shots"; items: { src: string; title: string; text: string }[] }
  | { kind: "text"; title?: string; lines: string[] }
);

/** A button on the slide that opens a full-window panel: reference material, or a web Lab. */
export type Panel = { label: string; title: string } & ({ blocks: Block[] } | { lab: string });

export type Spec = {
  welcome: { title: string; lead: string; outcome: string; show: Block[] };
  /** The two teaching slides after the welcome (ids idea and the second one). */
  teach: [ContentSlide, ContentSlide];
  check: {
    question: [string, string];
    options: [string, string, PracticeOutcome][];
    rightNote: string;
    retryNote: string;
    side: Block[];
  };
  demo: { title: string; ask: string; marks: string[]; result: Block[]; label?: string; panels?: Panel[] };
  practice: {
    task: string;
    /** Where the task happens (defaults to the AI assistant). */
    where?: string;
    /** Each check can say what to look at and when it counts as done. */
    checks: { id: string; text: string; how?: string }[];
    copies: [string, string][];
    answer: Block[];
    answerLabel: string;
    side?: Block[];
    panels?: Panel[];
  };
  verify: ContentSlide;
  transfer: string;
};

export type ContentSlide = { id: string; eyebrow: string; title: string; left: Block[]; right?: Block[]; wide?: boolean; panels?: Panel[] };

/* ───────────── blocks ───────────── */

const CJK = /[㐀-鿿]/;

/** SQL in the monospace face; a comment that holds Chinese switches to the body face. */
function Blanks({ text }: { text: string }) {
  return <>{text.split(/(____)/).map((part, i) => (part === "____" ? <b key={i}>____</b> : <Fragment key={i}>{part}</Fragment>))}</>;
}

function SqlLine({ line }: { line: string }) {
  const cut = line.indexOf("--");
  if (cut < 0) return <Blanks text={line} />;
  const comment = line.slice(cut);
  return <><Blanks text={line.slice(0, cut)} /><span className={CJK.test(comment) ? "sql-note zh" : "sql-note"}><Blanks text={comment} /></span></>;
}

function Table({ b }: { b: Extract<Block, { kind: "table" }> }) {
  return (
    <table className={`orders da-table size-${b.size ?? "m"} ${b.mono ? "mono" : ""}`}>
      {b.caption && <caption>{b.caption}</caption>}
      <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {b.rows.map((row, i) => (
          <tr key={i} className={b.hl?.includes(i) ? "kept" : b.warn?.includes(i) ? "missing" : b.dim?.includes(i) ? "faded-row" : ""}>
            {row.map((cell, j) => <td key={j}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Bars({ b }: { b: Extract<Block, { kind: "bars" }> }) {
  const max = Math.max(...b.items.map((item) => item[1]));
  return (
    <figure className="bars">
      {b.caption && <figcaption>{b.caption}</figcaption>}
      {b.items.map(([name, value, text], i) => (
        <div key={name} className={`bar-row ${b.hl?.includes(i) ? "hl" : ""}`}>
          <span className="bar-name">{name}</span>
          <span className="bar-track"><span className="bar-fill" style={{ width: `${Math.max(2, (value / max) * 100)}%` }} /></span>
          <span className="bar-value">{text}</span>
        </div>
      ))}
    </figure>
  );
}

function Line({ b }: { b: Extract<Block, { kind: "line" }> }) {
  const W = 680, H = 300, L = 56, R = 40, T = 40, B = 40;
  const values = b.points.map((p) => p[1]);
  const lo = b.zero === false ? Math.min(...values) * 0.9 : 0;
  const hi = Math.max(...values) * 1.08;
  const x = (i: number) => L + (i * (W - L - R)) / (b.points.length - 1);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const path = b.points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
  return (
    <figure className="line-chart">
      {b.title && <figcaption className="chart-title">{b.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={b.caption ?? b.title ?? ""}>
        <line className="axis" x1={L} y1={H - B} x2={W - R} y2={H - B} />
        <line className="axis" x1={L} y1={T - 10} x2={L} y2={H - B} />
        <text className="tick-label" x={L - 8} y={H - B + 5} textAnchor="end">{Math.round(lo)}</text>
        <path className="series" d={path} />
        {b.points.map((p, i) => (
          <g key={p[0]}>
            <circle className="dot" cx={x(i)} cy={y(p[1])} r={6} />
            <text className="dot-label" x={x(i)} y={y(p[1]) - 14} textAnchor="middle">{p[2]}</text>
            <text className="tick-label" x={x(i)} y={H - 12} textAnchor="middle">{p[0]}</text>
          </g>
        ))}
      </svg>
      {b.foot && <p className="chart-foot">{b.foot}</p>}
    </figure>
  );
}

export function BlockView({ b, step }: { b: Block; step: number }) {
  const cls = b.at === undefined ? "" : show(step, b.at);
  const inner = (() => {
    switch (b.kind) {
      case "table": return <Table b={b} />;
      case "sql":
        return (
          <div className="sql-wrap">
            {b.label && <span className="result-label">{b.label}</span>}
            <pre className={`code da-sql size-${b.size ?? "m"}`}>{b.code.split("\n").map((line, i) => <Fragment key={i}><SqlLine line={line} />{"\n"}</Fragment>)}</pre>
          </div>
        );
      case "cards":
        return (
          <div className="claims">
            {b.items.map(([head, text], i) => (
              <div key={head + i} className={`claim ${b.marks?.[i] ?? ""} ${b.stagger ? show(step, (b.at ?? 0) + i) : ""}`}>
                <i>{b.marks?.[i] === "ok" ? "✓" : b.marks?.[i] === "no" ? "✕" : i + 1}</i>
                <div><span>{head}</span>{text && <small>{text}</small>}</div>
              </div>
            ))}
          </div>
        );
      case "note": return <p className={`mini-note ${b.tone === "mint" || !b.tone ? "" : b.tone}`}>{b.text}</p>;
      case "big": return <div className="formula">{b.small && <small>{b.small}</small>}{b.text}{b.hi && <> <span>{b.hi}</span></>}</div>;
      case "bars": return <Bars b={b} />;
      case "line": return <Line b={b} />;
      case "doc":
        return (
          <div className="draft da-doc">
            {b.label && <span className="task-label">{b.label}</span>}
            {b.title && <strong className="doc-title">{b.title}</strong>}
            <ul>{b.lines.map((line, i) => <li key={i} className={b.hl?.includes(i) ? "checked" : ""}>{line}</li>)}</ul>
          </div>
        );
      case "chips": return <div className={`da-chips ${b.tone ?? "sky"}`}>{b.items.map((item) => <span key={item}>{item}</span>)}</div>;
      case "shot":
        return (
          <figure className="shot">
            <div className="shot-frame">
              <img src={asset(b.src)} alt={b.alt} />
              {b.dots?.map((dot) => <i key={dot.n} className="shot-dot" style={{ left: `${dot.x}%`, top: `${dot.y}%` }}>{dot.n}</i>)}
            </div>
            {b.caption && <figcaption>{b.caption}</figcaption>}
          </figure>
        );
      case "shots": return <Shots items={b.items} />;
      case "text":
        return (
          <div className="ref-text">
            {b.title && <strong>{b.title}</strong>}
            {b.lines.map((line, i) => <p key={i}>{line}</p>)}
          </div>
        );
    }
  })();
  return <div className={`block ${cls}`}>{inner}</div>;
}

const Blocks = ({ list, step }: { list: Block[]; step: number }) => <>{list.map((b, i) => <BlockView key={i} b={b} step={step} />)}</>;

function Shots({ items }: { items: Extract<Block, { kind: "shots" }>["items"] }) {
  const [at, setAt] = useState(0);
  const shot = items[at]!;
  return (
    <div className="shots">
      <ol className="shots-steps">
        {items.map((item, i) => (
          <li key={item.src}>
            <button type="button" aria-current={i === at} onClick={() => setAt(i)}>{i + 1}. {item.title}</button>
          </li>
        ))}
      </ol>
      <figure className="shots-view">
        <figcaption><b>第 {at + 1} 步</b>{shot.text}</figcaption>
        <img src={asset(shot.src)} alt={shot.title} />
      </figure>
      <div className="shots-nav">
        <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)}>上一步</button>
        <button type="button" disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>下一步</button>
      </div>
    </div>
  );
}

/**
 * Opens over the whole window: the classroom frame allows no new tabs, and a Lab or a long reference
 * is too dense for a scaled slide. Closing it comes straight back to the same slide.
 */
function PanelButton({ panel, primary }: { panel: Panel; primary?: boolean }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const back = openRef.current;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); back?.focus(); };
  }, [open]);
  return (
    <>
      <button ref={openRef} type="button" className={`panel-btn ${primary ? "primary" : ""}`} onClick={() => setOpen(true)}>{panel.label}</button>
      {open && createPortal(
        <div className="panel-overlay" role="dialog" aria-modal="true" aria-label={panel.title}>
          <div className="panel-bar">
            <strong>{panel.title}</strong>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}>回到课件</button>
          </div>
          {"lab" in panel ? (
            <iframe src={panel.lab} title={panel.title} allow="clipboard-write" />
          ) : (
            <div className="panel-body"><div className="panel-inner"><Blocks list={panel.blocks} step={Number.POSITIVE_INFINITY} /></div></div>
          )}
        </div>,
        document.body
      )}
    </>
  );
}

const Panels = ({ list }: { list?: Panel[] }) =>
  list?.length ? <div className="panel-row">{list.map((panel, i) => <PanelButton key={panel.label} panel={panel} primary={i === 0 && "lab" in panel} />)}</div> : null;

/* ───────────── slides ───────────── */

function Welcome({ spec }: { spec: Spec["welcome"] }) {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">{spec.title.split("｜").map((line, i) => <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>)}</h1>
          <p className="lead">{spec.lead}</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>{spec.outcome}</strong>
          <Blocks list={spec.show} step={Number.POSITIVE_INFINITY} />
        </figure>
      </div>
    </Frame>
  );
}

function Content({ spec }: { spec: ContentSlide }) {
  const step = useStep(spec.id);
  return (
    <Frame slideId={spec.id} eyebrow={spec.eyebrow} title={spec.title}>
      {spec.right ? (
        <div className={`split ${spec.wide ? "wide-left" : ""}`}>
          <div className="stack"><Blocks list={spec.left} step={step} /></div>
          <div className="stack"><Blocks list={spec.right} step={step} /></div>
        </div>
      ) : (
        <div className="stack"><Blocks list={spec.left} step={step} /></div>
      )}
      <Panels list={spec.panels} />
    </Frame>
  );
}

function Check({ spec }: { spec: Spec["check"] }) {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-class"
          question={inLang(spec.question[0], spec.question[1])}
          options={spec.options.map(([zh, en, outcome]) => ({ label: inLang(zh, en), outcome }))}
          rightNote={spec.rightNote}
          retryNote={spec.retryNote}
        />
        <div className="stack"><Blocks list={spec.side} step={Number.POSITIVE_INFINITY} /></div>
      </div>
    </Frame>
  );
}

function Demo({ spec }: { spec: Spec["demo"] }) {
  const step = useStep("demo");
  const typed = useTypewriter(spec.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title={spec.title}>
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={spec.ask} marks={spec.marks} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">{spec.label ?? "AI 给的东西"}</span>
          <Blocks list={spec.result} step={step} />
        </div>
      </div>
      <Panels list={spec.panels} />
    </Frame>
  );
}

function Practice({ spec }: { spec: Spec["practice"] }) {
  const { revealed, outcome } = usePractice("task");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">{spec.where ?? "做法 · 在 AI 助手里（CareerOS 里也能做）"}</span>
            <p>{spec.task}</p>
          </div>
          <TaskChecklist practiceId="task" checks={spec.checks} />
        </div>
        <div className="stack">
          {showAnswer ? (
            <div className="result-wrap"><span className="result-label">{spec.answerLabel}</span><Blocks list={spec.answer} step={Number.POSITIVE_INFINITY} /></div>
          ) : (
            <>
              {spec.copies.map(([label, text]) => <CopyBox key={label} label={label} text={text} />)}
              {spec.side && <Blocks list={spec.side} step={Number.POSITIVE_INFINITY} />}
            </>
          )}
          <Panels list={spec.panels} />
        </div>
      </div>
    </Frame>
  );
}

function Wrap({ transfer }: { transfer: string }) {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">{transfer}</p>
          <p className="next-title">{narration.summary.next.startsWith("Day") ? `明天：${narration.summary.next}` : narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export function buildSlides(spec: Spec): ReactNode[] {
  return [
    <Welcome key="welcome" spec={spec.welcome} />,
    <Content key={spec.teach[0].id} spec={spec.teach[0]} />,
    <Content key={spec.teach[1].id} spec={spec.teach[1]} />,
    <Check key="check" spec={spec.check} />,
    <Demo key="demo" spec={spec.demo} />,
    <Practice key="practice" spec={spec.practice} />,
    <Content key={spec.verify.id} spec={spec.verify} />,
    <Wrap key="wrap" transfer={spec.transfer} />
  ];
}
