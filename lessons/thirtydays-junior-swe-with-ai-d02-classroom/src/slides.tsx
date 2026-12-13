import { Fragment, type ReactNode } from "react";

import narration from "../narration/script.json";
import lessonData from "./lesson.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import type { PracticeOutcome } from "./classroomBridge";
import { useStep } from "./lessonContext";

/*
 * 30 天入门软件工程 · one day of the practice project todo-api.
 * Every word on these slides comes from that day's CareerOS lesson text (jr-ai-learning
 * junior-swe-with-ai); the day's own content lives in ./lesson.json.
 */

type Tone = "coral" | "sky" | "mint" | "sunshine";
type Visual =
  | { kind: "code"; file: string; lines: string[]; marks?: number[]; start?: number }
  | { kind: "terminal"; title?: string; lines: string[]; marks?: number[] }
  | { kind: "table"; caption?: string; head: string[]; rows: string[][]; focus?: number[]; mono?: boolean }
  | { kind: "flow"; nodes: { label: string; sub?: string; tone?: Tone }[] }
  | { kind: "note"; file: string; lines: string[]; marks?: number[] }
  | { kind: "cards"; items: { title: string; text: string }[] };
type Point = { head: string; text: string };
type Explain = { eyebrow: string; title: string; points: Point[]; visual: Visual; flip?: boolean };
type Lesson = {
  hero: string;
  lead: string;
  outcome: { strong: string; visual: Visual };
  idea: Explain;
  detail: Explain;
  check: {
    question: [string, string];
    options: { label: [string, string]; outcome: PracticeOutcome }[];
    rightNote: string;
    retryNote: string;
    visual: Visual;
  };
  demo: { title: string; askBar?: string; askDone?: string; ask: string; marks: string[]; resultLabel: string; result: Visual; note: string };
  practice: { howLabel?: string; how: string; checks: { id: string; text: string }[]; copies: { label: string; text: string }[]; answer: Visual };
  verify: { eyebrow: string; title: string; visual: Visual; fixes: Point[]; save: string };
  wrap: { transfer: string };
};

const L = lessonData as unknown as Lesson;

/** How many narration lines a slide has, so a reveal never waits for a line that does not exist. */
function lastStep(slideId: string) {
  const section = narration.sections.find((item) => item.id === slideId);
  return Math.max(0, (section?.segments.length ?? 1) - 1);
}
const at = (slideId: string, n: number) => Math.min(n, lastStep(slideId));

/** Text with `code` spans: commands and file names in monospace, everything else in the body font. */
function Rich({ text }: { text: string }) {
  const parts = text.split("`");
  return <>{parts.map((part, i) => (i % 2 === 1 ? <code key={i} className="codeword">{part}</code> : <Fragment key={i}>{part}</Fragment>))}</>;
}

// Long or wrapping code shrinks a step so the file stays inside the slide.
function codeDensity(lines: string[]): string {
  const rows = lines.reduce((n, line) => n + Math.max(1, Math.ceil(line.length / 46)), 0);
  return rows > 15 ? "dense tight" : rows > 10 ? "dense" : "";
}

function VisualView({ visual, compact = false }: { visual: Visual; compact?: boolean }): ReactNode {
  switch (visual.kind) {
    case "code": {
      // A line written "@40 text" restarts the numbering at 40 (after a skipped "…" line).
      let number = (visual.start ?? 1) - 1;
      const rows = visual.lines.map((raw) => {
        const jump = /^@(\d+) (.*)$/.exec(raw);
        const text = jump ? jump[2] : raw;
        number = jump ? Number(jump[1]) : number + 1;
        return { text, number: text.trim() === "…" ? "" : String(number) };
      });
      return (
        <figure className={`codefile ${compact ? "compact" : ""} ${codeDensity(visual.lines)}`}>
          <figcaption className="editor-bar"><span>{visual.file}</span></figcaption>
          <div className="code-lines">
            {rows.map((row, i) => (
              <p key={i} className={visual.marks?.includes(i + 1) ? "marked" : ""}><i>{row.number}</i><span>{row.text || " "}</span></p>
            ))}
          </div>
        </figure>
      );
    }
    case "terminal":
      return (
        <figure className={`codefile terminal ${compact ? "compact" : ""}`}>
          <figcaption className="editor-bar"><span>{visual.title ?? "终端"}</span></figcaption>
          <div className="term-lines">
            {visual.lines.map((line, i) => (
              <p key={i} className={`${line.startsWith("$ ") ? "cmd" : ""} ${visual.marks?.includes(i + 1) ? "marked" : ""}`}>{line || " "}</p>
            ))}
          </div>
        </figure>
      );
    case "table":
      return (
        <table className={`orders sw-table ${compact ? "compact" : ""} ${visual.mono ? "mono" : ""} ${visual.rows.length > 5 ? "dense" : ""}`}>
          {visual.caption && <caption>{visual.caption}</caption>}
          <thead><tr>{visual.head.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead>
          <tbody>
            {visual.rows.map((row, i) => (
              <tr key={i} className={visual.focus?.includes(i + 1) ? "focus" : ""}>
                {row.map((cell, j) => <td key={j}><Rich text={cell} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "flow":
      return (
        <ol className={`flow ${compact ? "compact" : ""}`}>
          {visual.nodes.map((node, i) => (
            <li key={i} className={`flow-node wash-${node.tone ?? "sky"}`}>
              <b><Rich text={node.label} /></b>
              {node.sub && <span><Rich text={node.sub} /></span>}
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <figure className={`notefile ${compact ? "compact" : ""}`}>
          <figcaption className="note-bar"><span>{visual.file}</span></figcaption>
          <div className="note-lines">
            {visual.lines.map((line, i) => {
              const marked = visual.marks?.includes(i + 1) ? "marked" : "";
              if (line.startsWith("# ")) return <p key={i} className={`note-h ${marked}`}><Rich text={line.slice(2)} /></p>;
              if (line.startsWith("- ")) return <p key={i} className={`note-li ${marked}`}><Rich text={line.slice(2)} /></p>;
              return <p key={i} className={marked}><Rich text={line} /></p>;
            })}
          </div>
        </figure>
      );
    case "cards":
      return (
        <div className={`sw-cards n${visual.items.length}`}>
          {visual.items.map((item, i) => (
            <article key={item.title} className={`goal wash-${(["sky", "mint", "sunshine", "coral"] as const)[i % 4]}`}>
              <strong><Rich text={item.title} /></strong>
              <p><Rich text={item.text} /></p>
            </article>
          ))}
        </div>
      );
  }
}

function Points({ slideId, points }: { slideId: string; points: Point[] }) {
  const step = useStep(slideId);
  return (
    <div className="claims sw-points">
      {points.map((point, i) => (
        <div key={point.head} className={`claim ${show(step, at(slideId, i))}`}>
          <i>{i + 1}</i>
          <div><span><Rich text={point.head} /></span><small><Rich text={point.text} /></small></div>
        </div>
      ))}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">{L.hero}</h1>
          <p className="lead"><Rich text={L.lead} /></p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong><Rich text={L.outcome.strong} /></strong>
          <VisualView visual={L.outcome.visual} compact />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2, 3 · explain ───────────── */

function ExplainSlide({ slideId, data }: { slideId: string; data: Explain }) {
  return (
    <Frame slideId={slideId} eyebrow={data.eyebrow} title={data.title}>
      <div className={`split sw-split ${data.flip ? "flip" : ""}`}>
        <Points slideId={slideId} points={data.points} />
        <div className="stack"><VisualView visual={data.visual} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const c = L.check;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split sw-split">
        <ChoiceQuestion
          practiceId="check-question"
          question={inLang(c.question[0], c.question[1])}
          options={c.options.map((option) => ({ label: inLang(option.label[0], option.label[1]), outcome: option.outcome }))}
          rightNote={c.rightNote}
          retryNote={c.retryNote}
        />
        <div className="stack"><VisualView visual={c.visual} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const d = L.demo;
  const step = useStep("demo");
  const typed = useTypewriter(d.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title={d.title}>
      <div className="split sw-split">
        <div className="chat">
          <div className="editor-bar"><span>{d.askBar ?? "发给 AI 助手"}</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? (d.askDone ?? "已发送") : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={d.ask} marks={d.marks} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, at("demo", 2))}`}>
          <span className="result-label">{d.resultLabel}</span>
          <VisualView visual={d.result} />
          <p className={`mini-note sun ${show(step, at("demo", 3))}`}><Rich text={d.note} /></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

function PracticeSlide() {
  const p = L.practice;
  const { revealed, outcome } = usePractice("day-task");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">{p.howLabel ?? "做法 · 在 AI 助手里（CareerOS 里也能做）"}</span>
            <p><Rich text={p.how} /></p>
          </div>
          <TaskChecklist practiceId="day-task" checks={p.checks} />
        </div>
        <div className="stack">
          {showAnswer ? (
            <div className="result-wrap"><span className="result-label">做对的样子</span><VisualView visual={p.answer} /></div>
          ) : (
            p.copies.map((copy) => <CopyBox key={copy.label} label={copy.label} text={copy.text} />)
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const v = L.verify;
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow={v.eyebrow} title={v.title}>
      <div className="split sw-split">
        <div className="stack"><VisualView visual={v.visual} /></div>
        <div className="stack">
          <div className="fixes">
            {v.fixes.map((fix, i) => (
              <p key={fix.head} className={show(step, at("verify", i))}><b><Rich text={fix.head} /></b><Rich text={fix.text} /></p>
            ))}
          </div>
          <div className={`save-card ${show(step, lastStep("verify"))}`}>
            <span className="task-label">存下来，提交</span>
            <p><Rich text={v.save} /></p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p><Rich text={item} /></p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, at("wrap", 1))}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer"><Rich text={L.wrap.transfer} /></p>
          <p className="next-title">{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <ExplainSlide key="idea" slideId="idea" data={L.idea} />,
  <ExplainSlide key="detail" slideId="detail" data={L.detail} />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
