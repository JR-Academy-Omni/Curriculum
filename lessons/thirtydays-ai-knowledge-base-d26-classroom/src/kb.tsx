import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// 30 天入门 AI 知识库: the slide shapes every day of this series uses. Each day's slides.tsx only
// holds that day's material (from the CareerOS lesson text) and when each part appears.

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/** Paragraph IDs such as BOOK-02, BOOK-OLD-02, VISIT-01～03 or HOURS-01 are drawn as citation chips. */
const CITE = /([A-Z]{2,}(?:-[A-Z]+)*-\d{2}(?:～\d{2})?)/;

export function Cited({ text }: { text: string }) {
  const parts = text.split(CITE);
  return <>{parts.map((part, i) => (i % 2 === 1 ? <span key={i} className="cite">{part}</span> : <span key={i}>{part}</span>))}</>;
}

type At = { at?: number };
export type Block =
  | (At & { kind: "sources"; items: { id: string; text: string; at?: number; flag?: "key" | "old" | "dim"; tag?: string }[] })
  | (At & { kind: "md"; label?: string; text: string; hot?: number[]; hotAt?: number; small?: boolean })
  | (At & { kind: "vs"; bad: [string, string, string?]; good: [string, string, string?]; goodAt?: number })
  | (At & { kind: "steps"; items: { text: string; sub?: string; at?: number; flag?: boolean }[] })
  | (At & { kind: "note"; text: string; tone?: "ok" | "ask" })
  | (At & { kind: "chips"; label?: string; items: string[] })
  | (At & { kind: "card"; label: string; text: string; tone?: "save" | "doc" | "case"; pre?: boolean });

/** A small Markdown reader for the lesson's own work files: headings, tables and plain lines. */
export function Md({ text, hot = [], hotOn = true, small = false }: { text: string; hot?: number[]; hotOn?: boolean; small?: boolean }) {
  const lines = text.split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i += 1; continue; }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const row = lines[i].trim();
        if (!/^\|\s*-{3}/.test(row)) rows.push(row.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
        i += 1;
      }
      const [head, ...body] = rows;
      out.push(
        <table key={`t${i}`} className={`orders md-table ${small ? "compact" : ""}`}>
          <thead><tr>{head.map((cell, c) => <th key={c} className={[...cell].length <= 6 ? "nw" : ""}>{cell}</th>)}</tr></thead>
          <tbody>
            {body.map((row, r) => (
              <tr key={r} className={hotOn && hot.includes(r) ? "focus" : ""}>
                {row.map((cell, c) => <td key={c} className={[...cell].length <= 6 ? "nw" : ""}><Cited text={cell} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      );
      continue;
    }
    if (line.startsWith("## ")) out.push(<h4 key={i} className="md-sub">{line.slice(3)}</h4>);
    else if (line.startsWith("# ")) out.push(<h3 key={i} className="md-title">{line.slice(2)}</h3>);
    else if (line.startsWith("### ")) out.push(<span key={i} className="cite">{line.slice(4)}</span>);
    else out.push(<p key={i} className="md-line"><Cited text={line.replace(/^[-*] /, "· ")} /></p>);
    i += 1;
  }
  return <div className="md">{out}</div>;
}

export function BlockView({ block, step }: { block: Block; step: number }) {
  const cls = show(step, block.at ?? 0);
  switch (block.kind) {
    case "sources":
      return (
        <div className={`sources ${cls}`}>
          {block.items.map((item) => (
            <article key={item.id + item.text} className={`src ${item.flag ?? ""} ${show(step, item.at ?? block.at ?? 0)}`}>
              <span className="cite">{item.id}</span>
              {item.tag && <span className="src-tag">{item.tag}</span>}
              <p><Cited text={item.text} /></p>
            </article>
          ))}
        </div>
      );
    case "md":
      return (
        <div className={`md-card ${cls}`}>
          {block.label && <span className="task-label">{block.label}</span>}
          <Md text={block.text} hot={block.hot} hotOn={step >= (block.hotAt ?? block.at ?? 0)} small={block.small} />
        </div>
      );
    case "vs":
      return (
        <div className={`vs ${cls}`}>
          <article className="vs-card bad">
            <span className="vs-label">{block.bad[0]}</span>
            <p><Cited text={block.bad[1]} /></p>
            {block.bad[2] && <span className="vs-why">{block.bad[2]}</span>}
          </article>
          <article className={`vs-card good ${show(step, block.goodAt ?? block.at ?? 0)}`}>
            <span className="vs-label">{block.good[0]}</span>
            <p><Cited text={block.good[1]} /></p>
            {block.good[2] && <span className="vs-why">{block.good[2]}</span>}
          </article>
        </div>
      );
    case "steps":
      return (
        <ol className={`rules kb-steps ${cls}`}>
          {block.items.map((item, i) => (
            <li key={item.text} className={`rule ${item.flag ? "flag" : ""} ${show(step, item.at ?? block.at ?? 0)}`}>
              <span className="rule-no">{i + 1}</span>
              <span><Cited text={item.text} />{item.sub && <span className="rule-note"><Cited text={item.sub} /></span>}</span>
            </li>
          ))}
        </ol>
      );
    case "note":
      return <p className={`calc ${block.tone === "ask" ? "ask" : ""} ${cls}`}><Cited text={block.text} /></p>;
    case "chips":
      return (
        <div className={`chip-row ${cls}`}>
          {block.label && <span className="task-label">{block.label}</span>}
          <div className="chips">{block.items.map((item) => <span key={item}><Cited text={item} /></span>)}</div>
        </div>
      );
    case "card":
      return (
        <div className={`kb-card ${block.tone ?? "doc"} ${cls}`}>
          <span className="task-label">{block.label}</span>
          <p className={block.pre ? "pre" : ""}><Cited text={block.text} /></p>
        </div>
      );
  }
}

function Blocks({ blocks, step }: { blocks: Block[]; step: number }) {
  return <>{blocks.map((block, i) => <BlockView key={i} block={block} step={step} />)}</>;
}

export type LessonSpec = {
  welcome: { title: string; lead: string; outcomeTitle: string; outcome: Block[] };
  idea: { title: string; eyebrow?: string; left: Block[]; right?: Block[]; wide?: "left" | "right" };
  method: { title: string; eyebrow?: string; left: Block[]; right?: Block[]; wide?: "left" | "right" };
  check: {
    id: string;
    question: [string, string];
    options: { label: [string, string]; outcome: PracticeOutcome }[];
    rightNote: string;
    retryNote: string;
    side: Block[];
  };
  demo: { title: string; ask: string; marks: string[]; result: Block[]; resultLabel?: string };
  practice: {
    id: string;
    task: string;
    /** This day works in the knowledge base: the slide opens the Lab on top of the deck. */
    lab?: boolean;
    checks: readonly { id: string; text: string }[];
    /** `preview` is shown instead of `text` when the text itself is for pasting, not reading. */
    copies: { label: string; text: string; preview?: string }[];
    finished: Block[];
  };
  verify: { title: string; eyebrow?: string; left: Block[]; right?: Block[]; wide?: "left" | "right" };
  wrap: { transfer: string };
};

function WelcomeSlide({ spec }: { spec: LessonSpec["welcome"] }) {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">{spec.title}</h1>
          <p className="lead">{spec.lead}</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>{spec.outcomeTitle}</strong>
          <Blocks blocks={spec.outcome} step={Number.POSITIVE_INFINITY} />
        </figure>
      </div>
    </Frame>
  );
}

function ContentSlide({ slideId, eyebrow, spec }: { slideId: string; eyebrow: string; spec: LessonSpec["idea"] }) {
  const step = useStep(slideId);
  return (
    <Frame slideId={slideId} eyebrow={spec.eyebrow ?? eyebrow} title={spec.title}>
      {spec.right ? (
        <div className={`split kb-split ${spec.wide ? `wide-${spec.wide}` : ""}`}>
          <div className="stack"><Blocks blocks={spec.left} step={step} /></div>
          <div className="stack"><Blocks blocks={spec.right} step={step} /></div>
        </div>
      ) : (
        <div className="stack"><Blocks blocks={spec.left} step={step} /></div>
      )}
    </Frame>
  );
}

function CheckSlide({ spec }: { spec: LessonSpec["check"] }) {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split kb-split">
        <ChoiceQuestion
          practiceId={spec.id}
          question={inLang(...spec.question)}
          options={spec.options.map((option) => ({ label: inLang(...option.label), outcome: option.outcome }))}
          rightNote={spec.rightNote}
          retryNote={spec.retryNote}
        />
        <div className="stack"><Blocks blocks={spec.side} step={Number.POSITIVE_INFINITY} /></div>
      </div>
    </Frame>
  );
}

function DemoSlide({ spec }: { spec: LessonSpec["demo"] }) {
  const step = useStep("demo");
  const typed = useTypewriter(spec.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师示范" title={spec.title}>
      <div className="split kb-split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={spec.ask} marks={spec.marks} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className="stack">
          <span className={`result-label ${show(step, 2)}`}>{spec.resultLabel ?? "AI 回来的结果"}</span>
          <Blocks blocks={spec.result} step={step} />
        </div>
      </div>
    </Frame>
  );
}

/** 登记表 docs/labs: llm-lab / knowledge-base. */
const LAB_URL = "https://jracademy.ai/learn/llm-lab/knowledge-base?embedded=1";

/**
 * Opens over the whole window: the classroom frame allows no new tabs, and the Lab is too dense to
 * share a scaled slide. The Lab keeps the learner's work in the browser, so closing loses nothing.
 */
function LabButton() {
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
      <button ref={openRef} type="button" className="lab-btn" onClick={() => setOpen(true)}>打开纸港知识库</button>
      {open && createPortal(
        <div className="lab-overlay" role="dialog" aria-modal="true" aria-label="纸港知识库">
          <div className="lab-bar">
            <strong>纸港知识库</strong>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}>回到课件</button>
          </div>
          <iframe src={LAB_URL} title="纸港知识库" allow="clipboard-write" />
        </div>,
        document.body
      )}
    </>
  );
}

function PracticeSlide({ spec }: { spec: LessonSpec["practice"] }) {
  const { revealed, outcome } = usePractice(spec.id);
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>{spec.task}</p>
            {spec.lab && <LabButton />}
          </div>
          <TaskChecklist practiceId={spec.id} checks={spec.checks} />
          {showFinished && <p className="verdict right">右边是做好的样子，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="outcome-card"><span className="task-label">做好的样子</span><Blocks blocks={spec.finished} step={Number.POSITIVE_INFINITY} /></div>
          ) : (
            spec.copies.map((copy) => <CopyBox key={copy.label} {...copy} />)
          )}
        </div>
      </div>
    </Frame>
  );
}

function WrapSlide({ spec }: { spec: LessonSpec["wrap"] }) {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p><Cited text={item} /></p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：{spec.transfer}</p>
          <p className="next-title">{narration.summary.next.startsWith("Day") ? `明天：${narration.summary.next}` : narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export function buildSlides(spec: LessonSpec) {
  return [
    <WelcomeSlide key="welcome" spec={spec.welcome} />,
    <ContentSlide key="idea" slideId="idea" eyebrow="讲解" spec={spec.idea} />,
    <ContentSlide key="method" slideId="method" eyebrow="讲解 · 做法" spec={spec.method} />,
    <CheckSlide key="check" spec={spec.check} />,
    <DemoSlide key="demo" spec={spec.demo} />,
    <PracticeSlide key="practice" spec={spec.practice} />,
    <ContentSlide key="verify" slideId="verify" eyebrow="讲解 · 核对" spec={spec.verify} />,
    <WrapSlide key="wrap" spec={spec.wrap} />
  ];
}
