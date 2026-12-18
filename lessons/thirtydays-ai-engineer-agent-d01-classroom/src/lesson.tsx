import { Fragment, type ReactNode } from "react";

// 30 天入门 AI Engineer / Agent: the slide shapes every day of this series uses, in the
// talk-deck-3d look (night cover, 3D entrances). Each day's slides.tsx only holds that day's
// material and when each part appears; the format is written up in DECK_FORMAT.md.

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/** Order numbers (QY-1043) and policy clauses (第 1 条) are drawn as citation chips. */
const CITE = /(QY-\d{4}|第\s?\d+\s?条)/;

export function Cited({ text }: { text: string }) {
  const parts = text.split(CITE);
  return <>{parts.map((part, i) => (i % 2 === 1 ? <span key={i} className="cite">{part}</span> : <Fragment key={i}>{part}</Fragment>))}</>;
}

type At = { at?: number };
export type CodeLang = "terminal" | "js" | "json" | "md";
export type Block =
  | (At & { kind: "sources"; items: { id: string; text: string; at?: number; flag?: "key" | "old" | "dim"; tag?: string }[] })
  | (At & { kind: "md"; label?: string; text: string; hot?: number[]; hotAt?: number; small?: boolean })
  | (At & { kind: "vs"; bad: [string, string, string?]; good: [string, string, string?]; goodAt?: number })
  | (At & { kind: "steps"; items: { text: string; sub?: string; at?: number; flag?: boolean }[] })
  | (At & { kind: "note"; text: string; tone?: "ok" | "ask" })
  | (At & { kind: "chips"; label?: string; items: string[] })
  | (At & { kind: "card"; label: string; text: string; tone?: "save" | "doc" | "case"; pre?: boolean })
  /**
   * Code, a terminal, a JSON file or a Markdown file. `hot` lists line numbers (1-based, or as
   * numbered from `from` when the block is an excerpt) that light up once the teacher reaches `hotAt`.
   */
  | (At & { kind: "code"; label?: string; lang: CodeLang; text: string; hot?: number[]; hotAt?: number; from?: number });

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
    else out.push(<p key={i} className={`md-line${small ? " small" : ""}`}><Cited text={line.replace(/^[-*] /, "· ")} /></p>);
    i += 1;
  }
  return <div className="md">{out}</div>;
}

/* ───────────── code ───────────── */

const KEYWORDS = new Set(["const", "let", "var", "await", "async", "import", "from", "export", "function", "return", "if", "else", "for", "of", "in", "while", "break", "continue", "new", "null", "true", "false", "undefined", "throw", "try", "catch"]);
/** One token at a time: a comment, a string, a number or a word. Enough to tint code, not to parse it. */
const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;

function tint(line: string, lang: CodeLang): ReactNode {
  if (lang === "md") return /^#{1,4} /.test(line) ? <b className="tk-head">{line}</b> : line;
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const [whole, comment, string, number, word] = match;
    const start = match.index ?? 0;
    if (start > last) out.push(line.slice(last, start));
    let kind = "";
    if (comment) kind = "tk-comment";
    else if (string) kind = lang === "json" && /^\s*:/.test(line.slice(start + whole.length)) ? "tk-key" : "tk-string";
    else if (number) kind = "tk-number";
    else if (word && KEYWORDS.has(word)) kind = "tk-keyword";
    out.push(kind ? <span key={start} className={kind}>{whole}</span> : whole);
    last = start + whole.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/** Terminal lines: "$ " starts a command (shown with its prompt), every other line is what it printed. */
function TermLine({ line }: { line: string }) {
  if (line.startsWith("$ ")) return <><span className="tk-prompt">$</span> <span className="tk-cmd">{line.slice(2)}</span></>;
  return <><Cited text={line} /></>;
}

const LANG_LABEL: Record<CodeLang, string> = { terminal: "终端", js: "JavaScript", json: "JSON", md: "Markdown" };

export function CodeView({ block, step, className = "" }: { block: Extract<Block, { kind: "code" }>; step: number; className?: string }) {
  const lines = block.text.replace(/\n+$/, "").split("\n");
  const first = block.from ?? 1;
  const hotOn = step >= (block.hotAt ?? block.at ?? 0);
  const numbered = block.lang === "js" || block.lang === "json";
  // Long files get a smaller size so a whole file fits on the slide; long lines wrap.
  const size = lines.length > 20 ? "xs" : lines.length > 12 ? "sm" : "";
  return (
    <figure className={`code-card lang-${block.lang} ${size} ${className}`}>
      <figcaption className="code-bar">
        <span className="code-dots" aria-hidden><i /><i /><i /></span>
        <span className="code-name">{block.label ?? LANG_LABEL[block.lang]}</span>
        {block.label && <span className="code-lang">{LANG_LABEL[block.lang]}</span>}
      </figcaption>
      <pre className="code-body"><code>
        {lines.map((line, i) => (
          <span key={i} className={`code-line${numbered ? " numbered" : ""}${hotOn && block.hot?.includes(first + i) ? " hot" : ""}`}>
            {numbered && <span className="ln" aria-hidden>{first + i}</span>}
            <span className="lc">{block.lang === "terminal" ? <TermLine line={line} /> : tint(line, block.lang)}</span>
          </span>
        ))}
      </code></pre>
    </figure>
  );
}

/* ───────────── blocks ───────────── */

export function BlockView({ block, step }: { block: Block; step: number }) {
  const cls = lift(step, block.at ?? 0);
  switch (block.kind) {
    case "sources":
      return (
        <div className="sources">
          {block.items.map((item) => (
            <article key={item.id + item.text} className={`src ${item.flag ?? ""} ${lift(step, item.at ?? block.at ?? 0)}`}>
              <span className="cite">{item.id}</span>
              {item.tag && <span className="src-tag">{item.tag}</span>}
              <p><Cited text={item.text} /></p>
            </article>
          ))}
        </div>
      );
    case "md":
      return (
        <div className={`md-card flat ${cls}`}>
          {block.label && <span className="task-label">{block.label}</span>}
          <Md text={block.text} hot={block.hot} hotOn={step >= (block.hotAt ?? block.at ?? 0)} small={block.small} />
        </div>
      );
    case "code":
      return <CodeView block={block} step={step} className={`flat ${cls}`} />;
    case "vs":
      return (
        <div className={`vs ${cls}`}>
          <article className="vs-card bad">
            <span className="vs-label">{block.bad[0]}</span>
            <p><Cited text={block.bad[1]} /></p>
            {block.bad[2] && <span className="vs-why">{block.bad[2]}</span>}
          </article>
          <article className={`vs-card good ${lift(step, block.goodAt ?? block.at ?? 0, "flip")}`}>
            <span className="vs-label">{block.good[0]}</span>
            <p><Cited text={block.good[1]} /></p>
            {block.good[2] && <span className="vs-why">{block.good[2]}</span>}
          </article>
        </div>
      );
    case "steps":
      return (
        <ol className="rules kb-steps">
          {block.items.map((item, i) => (
            <li key={item.text} className={`rule ${item.flag ? "flag" : ""} ${lift(step, item.at ?? block.at ?? 0, "flip")}`}>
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

/* ───────────── the lesson spec ───────────── */

type Content = {
  title: string;
  eyebrow?: string;
  left: Block[];
  right?: Block[];
  wide?: "left" | "right";
  /** Dark 3D page or warm canvas. Defaults: idea and method canvas, verify night. */
  tone?: "canvas" | "night";
  /** Title on the eyebrow's row: about 80 px more height for long code. */
  compact?: boolean;
};

export type LessonSpec = {
  welcome: {
    title: string;
    lead: string;
    /** The cards circling the day's result on the night cover; `code` sets a chip in the code font. */
    orbit: { text: string; code?: boolean }[];
    outcomeTitle: string;
    outcome: Block[];
  };
  idea: Content;
  method: Content;
  check: {
    id: string;
    question: [string, string];
    options: { label: [string, string]; outcome: PracticeOutcome }[];
    rightNote: string;
    retryNote: string;
    side: Block[];
  };
  demo: {
    title: string;
    /** `chat`: the teacher types a message to an AI. `terminal`: the teacher types commands ("$ " lines) and runs them. */
    mode: "chat" | "terminal";
    ask: string;
    marks: string[];
    result: Block[];
    resultLabel?: string;
  };
  practice: {
    id: string;
    task: string;
    checks: readonly { id: string; text: string }[];
    /** `preview` is shown instead of `text` when the text itself is for pasting; `code` for commands and code. */
    copies: { label: string; text: string; preview?: string; code?: boolean }[];
    finished: Block[];
  };
  verify: Content;
  wrap: { transfer: string };
};

/* ───────────── slides ───────────── */

function Outcome({ spec }: { spec: LessonSpec["welcome"] }) {
  return (
    <figure className="outcome-card" aria-label="下课时你会有的成果">
      <span className="task-label">下课时你会有</span>
      <strong>{spec.outcomeTitle}</strong>
      <Blocks blocks={spec.outcome} step={Number.POSITIVE_INFINITY} />
    </figure>
  );
}

function WelcomeSlide({ spec }: { spec: LessonSpec["welcome"] }) {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={spec.orbit}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><Outcome spec={spec} /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">{spec.title}</h1>
        <p className="lead cover-in">{spec.lead}</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className="cover-result-phone"><Outcome spec={spec} /></div>
      </div>
    </Frame>
  );
}

function ContentSlide({ slideId, eyebrow, spec, tone }: { slideId: string; eyebrow: string; spec: Content; tone: "canvas" | "night" }) {
  const step = useStep(slideId);
  return (
    <Frame slideId={slideId} eyebrow={spec.eyebrow ?? eyebrow} title={spec.title} tone={spec.tone ?? tone} compact={spec.compact}>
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
  const terminal = spec.mode === "terminal";
  const typed = useTypewriter(spec.ask, step === 0, step >= 1, terminal ? 1 : 2);
  const labelAt = Math.min(...spec.result.map((block) => block.at ?? 0));
  const caret = <i className={step === 0 ? "caret" : "caret off"} />;
  return (
    <Frame slideId="demo" eyebrow="老师示范" title={spec.title} tone="night" compact>
      <div className="split kb-split demo-split">
        {terminal ? (
          <div className="term">
            <div className="code-bar">
              <span className="code-dots" aria-hidden><i /><i /><i /></span>
              <span className="code-name">终端 · qingyou-agent</span>
              <span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已运行" : "老师正在输入"}</span>
            </div>
            <pre className="code-body term-body"><code>
              {typed.split("\n").map((line, i, all) => (
                <span key={i} className="code-line"><span className="lc"><TermLine line={line} />{i === all.length - 1 && caret}</span></span>
              ))}
            </code></pre>
          </div>
        ) : (
          <div className="chat">
            <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
            <p className="chat-text pre">
              {step >= 1 ? <Highlighted text={spec.ask} marks={spec.marks} on /> : typed}
              {caret}
            </p>
          </div>
        )}
        <div className="stack">
          <span className={`result-label ${lift(step, labelAt)}`}>{spec.resultLabel ?? (terminal ? "终端打印出来的" : "AI 回来的结果")}</span>
          <Blocks blocks={spec.result} step={step} />
        </div>
      </div>
    </Frame>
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
            <p><Cited text={spec.task} /></p>
          </div>
          <TaskChecklist practiceId={spec.id} checks={spec.checks} />
          {showFinished && <p className="verdict right">右边是做好的样子，对照 {spec.checks.length} 条检查</p>}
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
            <article key={item} className={`goal wash-${tones[i % tones.length]} ${lift(step, 0)}`}><span className="goal-no">0{i + 1}</span><p><Cited text={item} /></p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：<Cited text={spec.transfer} /></p>
          <p className="next-title">{narration.summary.next.startsWith("Day") ? `明天：${narration.summary.next}` : narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export function buildSlides(spec: LessonSpec) {
  return [
    <WelcomeSlide key="welcome" spec={spec.welcome} />,
    <ContentSlide key="idea" slideId="idea" eyebrow="讲解" spec={spec.idea} tone="canvas" />,
    <ContentSlide key="method" slideId="method" eyebrow="讲解 · 做法" spec={spec.method} tone="canvas" />,
    <CheckSlide key="check" spec={spec.check} />,
    <DemoSlide key="demo" spec={spec.demo} />,
    <PracticeSlide key="practice" spec={spec.practice} />,
    <ContentSlide key="verify" slideId="verify" eyebrow="讲解 · 核对" spec={spec.verify} tone="night" />,
    <WrapSlide key="wrap" spec={spec.wrap} />
  ];
}
