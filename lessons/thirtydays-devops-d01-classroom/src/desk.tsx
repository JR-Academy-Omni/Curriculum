import type { ReactNode } from "react";

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { PanelButton, RefText, type ShotItem, Shots } from "./panels";

// 30 天入门 DevOps: the Status Desk visuals every day uses, and the eight-slide lesson built from one
// day's data (src/slides.tsx). The words come from the CareerOS lesson text; this file only lays them out.

type Tone = "coral" | "sky" | "mint" | "sunshine" | "plain";
type Mark = "ok" | "bad" | "warn" | "muted" | "";

export type Block =
  | { kind: "flow"; at?: number; caption?: string; chains: { nodes: { t: string; s?: string; tone?: Tone }[]; edges?: string[]; muted?: boolean; at?: number }[] }
  | { kind: "versions"; at?: number; items: { name: string; role: string; pct: number; note?: string; tone?: Tone; at?: number }[] }
  | { kind: "table"; at?: number; caption?: string; head: string[]; rows: { cells: string[]; mark?: Mark; at?: number }[] }
  | { kind: "formula"; at?: number; small?: string; text: string; hi?: string }
  | { kind: "cards"; at?: number; cols?: number; items: { k: string; v: string; tone?: Tone; at?: number }[] }
  | { kind: "code"; at?: number; caption?: string; text: string }
  | { kind: "note"; at?: number; tone?: "mint" | "warn" | "sun"; text: string }
  /** Real screenshots of the console, clicked through step by step (used inside a panel). */
  | { kind: "shots"; at?: number; items: ShotItem[] }
  | { kind: "text"; at?: number; title?: string; lines: string[] };

/** A button that opens the whole window; the first one on the practice slide is the main one. */
export type Panel = { label: string; title: string; blocks: Block[] };

export type Day = {
  welcome: { hero: string; lead: string; outcome: string; items: [string, string][] };
  idea: { title: string; left: Block[]; right?: Block[] };
  rows: { title: string; caption: string; items: { field: string; ev: string; result: string; at: number }[] };
  check: { q: [string, string]; options: { label: [string, string]; outcome: PracticeOutcome }[]; right: string; retry: string; side: Block[] };
  demo: { title: string; ask: string; marks: string[]; reply: { text: string; at: number }[]; panels?: Panel[] };
  practice: { where?: string; task: string; checks: { id: string; text: string }[]; copyLabel: string; copy: string; side?: Block[]; panels?: Panel[] };
  verify: { title: string; mistakes: [string, string][]; note: string };
  wrap: { transfer: string };
};

/* ───────────── visuals ───────────── */

const reveal = (step: number, at?: number) => (at === undefined ? "" : show(step, at));

function Flow({ block, step }: { block: Extract<Block, { kind: "flow" }>; step: number }) {
  return (
    <div className="flow">
      {block.caption && <span className="result-label">{block.caption}</span>}
      {block.chains.map((chain, c) => (
        <div key={c} className={`flow-chain ${chain.muted ? "muted" : ""} ${reveal(step, chain.at)}`}>
          {chain.nodes.map((node, n) => (
            <div key={n} className="flow-part">
              {n > 0 && <span className="flow-edge">{chain.edges?.[n - 1] ?? ""}<i>→</i></span>}
              <div className={`flow-node tone-${node.tone ?? "plain"}`}><b>{node.t}</b>{node.s && <small className={/[\u4e00-\u9fff]/.test(node.s) ? "zh" : ""}>{node.s}</small>}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Versions({ block, step }: { block: Extract<Block, { kind: "versions" }>; step: number }) {
  return (
    <div className="versions">
      {block.items.map((item) => (
        <article key={item.name + item.role} className={`version tone-${item.tone ?? "plain"} ${reveal(step, item.at)}`}>
          <div className="version-head"><b>{item.name}</b><span>{item.role}</span></div>
          <div className="weight"><i style={{ width: `${item.pct}%` }} /></div>
          <div className="version-foot"><strong>{item.pct}%</strong>{item.note && <small>{item.note}</small>}</div>
        </article>
      ))}
    </div>
  );
}

function Table({ block, step }: { block: Extract<Block, { kind: "table" }>; step: number }) {
  return (
    <table className="orders desk-table">
      {block.caption && <caption>{block.caption}</caption>}
      <thead><tr>{block.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {block.rows.map((row, i) => (
          <tr key={i} className={`row-${row.mark ?? ""} ${row.at !== undefined && step < row.at ? "faded-row" : ""}`}>
            {row.cells.map((cell, j) => <td key={j}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Cards({ block, step }: { block: Extract<Block, { kind: "cards" }>; step: number }) {
  return (
    <div className="desk-cards" style={{ gridTemplateColumns: `repeat(${block.cols ?? 1}, 1fr)` }}>
      {block.items.map((item) => (
        <article key={item.k} className={`desk-card tone-${item.tone ?? "plain"} ${reveal(step, item.at)}`}>
          <b>{item.k}</b><p>{item.v}</p>
        </article>
      ))}
    </div>
  );
}

function Visual({ blocks, step }: { blocks: Block[]; step: number }) {
  const parts: ReactNode[] = blocks.map((block, i) => {
    const cls = reveal(step, block.at);
    switch (block.kind) {
      case "flow": return <div key={i} className={cls}><Flow block={block} step={step} /></div>;
      case "versions": return <div key={i} className={cls}><Versions block={block} step={step} /></div>;
      case "table": return <div key={i} className={cls}><Table block={block} step={step} /></div>;
      case "cards": return <div key={i} className={cls}><Cards block={block} step={step} /></div>;
      case "formula": return <div key={i} className={`formula ${cls}`}>{block.small && <small>{block.small}</small>}{block.text}{block.hi && <span> {block.hi}</span>}</div>;
      case "code": return <div key={i} className={`stack ${cls}`}>{block.caption && <span className="result-label">{block.caption}</span>}<pre className="desk-code">{block.text}</pre></div>;
      case "shots": return <div key={i} className={cls}><Shots items={block.items} /></div>;
      case "text": return <div key={i} className={cls}><RefText title={block.title} lines={block.lines} /></div>;
      case "note": return <p key={i} className={`mini-note ${block.tone ?? "mint"} ${cls}`}>{block.text}</p>;
    }
  });
  return <div className="stack">{parts}</div>;
}

const Panels = ({ list, primary }: { list?: Panel[]; primary?: boolean }) =>
  list?.length ? (
    <div className="panel-row">
      {list.map((panel, i) => (
        <PanelButton key={panel.label} label={panel.label} title={panel.title} primary={primary && i === 0}>
          <Visual blocks={panel.blocks} step={Number.POSITIVE_INFINITY} />
        </PanelButton>
      ))}
    </div>
  ) : null;

/* ───────────── the eight slides ───────────── */

function WelcomeSlide({ day }: { day: Day }) {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title desk-hero">{day.welcome.hero}</h1>
          <p className="lead">{day.welcome.lead}</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>{day.welcome.outcome}</strong>
          <ul>
            {day.welcome.items.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
          </ul>
        </figure>
      </div>
    </Frame>
  );
}

function IdeaSlide({ day }: { day: Day }) {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title={day.idea.title}>
      {day.idea.right ? (
        <div className="split"><Visual blocks={day.idea.left} step={step} /><Visual blocks={day.idea.right} step={step} /></div>
      ) : (
        <Visual blocks={day.idea.left} step={step} />
      )}
    </Frame>
  );
}

function RowsSlide({ day }: { day: Day }) {
  const step = useStep("rows");
  return (
    <Frame slideId="rows" eyebrow="讲解 · 练习资料" title={day.rows.title}>
      <div className="sheet" aria-label={day.rows.caption}>
        <div className="sheet-head"><span>工作稿</span><span>资料</span><span>写成</span></div>
        {day.rows.items.map((row) => (
          <div key={row.field} className={`sheet-row ${step >= row.at ? "on" : ""}`}>
            <b>{row.field}</b>
            <code>{row.ev}</code>
            <p className={show(step, row.at)}>{row.result}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function CheckSlide({ day }: { day: Day }) {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-q"
          question={inLang(day.check.q[0], day.check.q[1])}
          options={day.check.options.map((o) => ({ label: inLang(o.label[0], o.label[1]), outcome: o.outcome }))}
          rightNote={day.check.right}
          retryNote={day.check.retry}
        />
        <Visual blocks={day.check.side} step={Number.POSITIVE_INFINITY} />
      </div>
    </Frame>
  );
}

function DemoSlide({ day }: { day: Day }) {
  const step = useStep("demo");
  const typed = useTypewriter(day.demo.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title={day.demo.title}>
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={day.demo.ask} marks={day.demo.marks} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className="stack">
          <span className={`result-label ${show(step, 2)}`}>AI 的回复</span>
          {day.demo.reply.map((line) => <p key={line.text} className={`ai-line ${show(step, line.at)}`}>{line.text}</p>)}
        </div>
      </div>
      <Panels list={day.demo.panels} />
    </Frame>
  );
}

function PracticeSlide({ day }: { day: Day }) {
  const { revealed, outcome } = usePractice("worksheet");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">{day.practice.where ?? "做法 · 用今天的练习材料（CareerOS 里也能做）"}</span>
            <p>{day.practice.task}</p>
          </div>
          <TaskChecklist practiceId="worksheet" checks={day.practice.checks} />
        </div>
        <div className="stack">
          {showAnswer ? (
            <div className="answer-card">
              <span className="task-label">做好的工作稿</span>
              {day.rows.items.map((row) => <p key={row.field}><b>{row.field}</b>{row.result}</p>)}
            </div>
          ) : (
            <>
              <CopyBox label={day.practice.copyLabel} text={day.practice.copy} />
              {day.practice.side && <Visual blocks={day.practice.side} step={Number.POSITIVE_INFINITY} />}
            </>
          )}
          <Panels list={day.practice.panels} primary />
        </div>
      </div>
    </Frame>
  );
}

function VerifySlide({ day }: { day: Day }) {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title={day.verify.title}>
      <div className="stack">
        {day.verify.mistakes.map(([problem, fix], i) => (
          <div key={problem} className={`fix-row ${show(step, i)}`}>
            <p className="fix-bad"><span>常见错误</span>{problem}</p>
            <p className="fix-good"><span>改成</span>{fix}</p>
          </div>
        ))}
        <div className={`save-card handover ${show(step, day.verify.mistakes.length)}`}>
          <span className="task-label">交接说明</span>
          <p>{day.verify.note}</p>
        </div>
      </div>
    </Frame>
  );
}

function WrapSlide({ day }: { day: Day }) {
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
          <p className="transfer">换个条件再做：{day.wrap.transfer}</p>
          <p className="next-title">{narration.summary.next.startsWith("Day ") ? `明天：${narration.summary.next}` : narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export function buildSlides(day: Day) {
  return [
    <WelcomeSlide key="welcome" day={day} />,
    <IdeaSlide key="idea" day={day} />,
    <RowsSlide key="rows" day={day} />,
    <CheckSlide key="check" day={day} />,
    <DemoSlide key="demo" day={day} />,
    <PracticeSlide key="practice" day={day} />,
    <VerifySlide key="verify" day={day} />,
    <WrapSlide key="wrap" day={day} />
  ];
}
