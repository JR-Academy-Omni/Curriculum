import narration from "../narration/script.json";
import { ChoiceQuestion, Frame, Highlighted, TaskChecklist, show, usePractice, useTypewriter } from "./kit";
import type { PracticeOutcome } from "./classroomBridge";
import { useStep } from "./lessonContext";

// The slide shapes every Day of 30 天入门 AI 求职 uses. Each Day's slides.tsx holds only its own
// material (from the CareerOS lesson text) and picks these shapes; `at` is the narration segment
// (0-based) at which a part appears.

type Tone = "coral" | "sky" | "mint" | "sunshine";

export type Visual =
  | { kind: "table"; at?: number; caption?: string; head: string[]; rows: string[][]; rowAt?: number[]; focus?: number[]; focusAt?: number; drop?: number[]; dropAt?: number; size?: "compact" | "normal"; nowrap?: boolean }
  | { kind: "doc"; at?: number; label: string; title?: string; lines: string[]; marks?: string[]; markAt?: number; size?: "compact" | "normal" }
  | { kind: "cards"; at?: number; items: { title: string; text: string; tone: Tone; at?: number }[] }
  | { kind: "list"; at?: number; items: { text: string; note?: string; flag?: "good" | "bad"; at?: number }[] }
  | { kind: "vs"; at?: number; bad: { label: string; text: string; why: string }; good: { label: string; text: string; why: string } }
  | { kind: "note"; at?: number; text: string; tone?: Tone }
  | { kind: "file"; at?: number; tag: string; name: string; detail: string };

export type Layout = { title: string; eyebrow: string; split?: "even" | "wide-left" | "wide-right"; left: Visual[]; right?: Visual[] };

export type DeckSpec = {
  welcome: { title: string; lead: string; outcome: string; visual: Visual };
  explain: [Layout, Layout];
  check: { practiceId: string; question: string; options: { label: string; outcome: PracticeOutcome }[]; rightNote: string; retryNote: string; side: Visual[] };
  demo: { title: string; ask: string; marks: string[]; result: Visual[] };
  practice: { practiceId: string; task: string; checks: { id: string; text: string }[]; answer: Visual };
  verify: Layout;
  wrap: { transfer: string };
};

const at = (step: number, v: { at?: number }) => show(step, v.at ?? 0);

function View({ v, step }: { v: Visual; step: number }) {
  switch (v.kind) {
    case "table":
      return (
        <table className={`orders js-table ${v.size === "compact" ? "compact" : ""} ${v.nowrap ? "nowrap" : ""} ${at(step, v)}`}>
          {v.caption && <caption>{v.caption}</caption>}
          <thead><tr>{v.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {v.rows.map((row, i) => {
              const shown = step >= (v.rowAt?.[i] ?? 0);
              const focused = v.focus?.includes(i) && step >= (v.focusAt ?? 0);
              const dropped = v.drop?.includes(i) && step >= (v.dropAt ?? 0);
              return (
                <tr key={i} className={`${shown ? "" : "faded-row"} ${focused ? "focus" : ""} ${dropped ? "dropped" : ""}`}>
                  {row.map((cell, j) => <td key={j} className={[...cell].length <= 6 ? "nw" : ""}>{cell}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    case "doc":
      return (
        <div className={`js-doc ${v.size === "compact" ? "compact" : ""} ${at(step, v)}`}>
          <span className="js-doc-label">{v.label}</span>
          {v.title && <strong className="js-doc-title">{v.title}</strong>}
          {v.lines.map((line, i) => (
            <p key={i} className="js-doc-line"><Highlighted text={line} marks={v.marks ?? []} on={!!v.marks && step >= (v.markAt ?? 0)} /></p>
          ))}
        </div>
      );
    case "cards":
      return (
        <div className={`js-cards n${v.items.length} ${at(step, v)}`}>
          {v.items.map((item) => (
            <article key={item.title} className={`js-card wash-${item.tone} ${show(step, item.at ?? 0)}`}>
              <b>{item.title}</b>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      );
    case "list":
      return (
        <ol className={`js-list ${at(step, v)}`}>
          {v.items.map((item, i) => (
            <li key={i} className={`${item.flag ?? ""} ${show(step, item.at ?? 0)}`}>
              <i>{i + 1}</i>
              <div><span>{item.text}</span>{item.note && <small>{item.note}</small>}</div>
            </li>
          ))}
        </ol>
      );
    case "vs":
      return (
        <div className={`js-vs ${at(step, v)}`}>
          {([["bad", v.bad], ["good", v.good]] as const).map(([cls, side]) => (
            <div key={cls} className={`js-vs-card ${cls}`}>
              <span className="js-vs-label">{side.label}</span>
              <p>{side.text}</p>
              <small>{side.why}</small>
            </div>
          ))}
        </div>
      );
    case "note":
      return <p className={`js-note tone-${v.tone ?? "sunshine"} ${at(step, v)}`}>{v.text}</p>;
    case "file":
      return <div className={`file-card js-file ${at(step, v)}`}><i>{v.tag}</i><div>{v.name}<small>{v.detail}</small></div></div>;
  }
}

function Views({ list, step }: { list: Visual[]; step: number }) {
  return <>{list.map((v, i) => <View key={i} v={v} step={step} />)}</>;
}

function LayoutSlide({ slideId, layout }: { slideId: string; layout: Layout }) {
  const step = useStep(slideId);
  return (
    <Frame slideId={slideId} eyebrow={layout.eyebrow} title={layout.title}>
      {layout.right ? (
        <div className={`split js-split ${layout.split ?? "even"}`}>
          <div className="stack"><Views list={layout.left} step={step} /></div>
          <div className="stack"><Views list={layout.right} step={step} /></div>
        </div>
      ) : (
        <div className="stack js-full"><Views list={layout.left} step={step} /></div>
      )}
    </Frame>
  );
}

function WelcomeSlide({ spec }: { spec: DeckSpec["welcome"] }) {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome js-welcome">
        <div className="welcome-copy">
          <h1 className="hero-title js-hero">{spec.title}</h1>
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
          <View v={spec.visual} step={Number.POSITIVE_INFINITY} />
        </figure>
      </div>
    </Frame>
  );
}

function CheckSlide({ spec }: { spec: DeckSpec["check"] }) {
  const step = useStep("check");
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split js-split wide-left">
        <ChoiceQuestion practiceId={spec.practiceId} question={spec.question} options={spec.options} rightNote={spec.rightNote} retryNote={spec.retryNote} />
        <div className="stack"><Views list={spec.side} step={step} /></div>
      </div>
    </Frame>
  );
}

function DemoSlide({ spec }: { spec: DeckSpec["demo"] }) {
  const step = useStep("demo");
  const typed = useTypewriter(spec.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师来做" title={spec.title}>
      <div className="split js-split even">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre js-ask">
            {step >= 1 ? <Highlighted text={spec.ask} marks={spec.marks} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className="stack">
          <span className={`result-label ${show(step, 1)}`}>AI 回来的</span>
          <Views list={spec.result} step={step} />
        </div>
      </div>
    </Frame>
  );
}

/** The practice is made in the classroom's 动手区, which starts with the first message already written (practice.spec). */
const PRACTICE_STEPS: Visual = {
  kind: "list",
  items: [
    { text: "发出第一条消息", note: "材料和要求都写好了，有空格的先填上，也可以改成你自己的话" },
    { text: "对着材料核一遍，自己动手改", note: "匠人 AI 写的是第一版，留给你填的那一行由你来写" },
    { text: "交给小飞老师看看", note: "每一条都会说做到没有、差在哪里，改好可以再交" }
  ]
};

function PracticeSlide({ spec }: { spec: DeckSpec["practice"] }) {
  const { revealed, outcome } = usePractice(spec.practiceId);
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice js-practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">这一步要做</span>
            <p>{spec.task}</p>
          </div>
          <TaskChecklist practiceId={spec.practiceId} checks={spec.checks} />
        </div>
        <div className="stack">
          {showAnswer ? (
            <div className="result-wrap"><span className="result-label">做好的样子</span><View v={spec.answer} step={Number.POSITIVE_INFINITY} /></div>
          ) : (
            <div className="result-wrap"><span className="result-label">怎么做 · 就在动手区</span><View v={PRACTICE_STEPS} step={Number.POSITIVE_INFINITY} /></div>
          )}
        </div>
      </div>
    </Frame>
  );
}

function WrapSlide({ spec }: { spec: DeckSpec["wrap"] }) {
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
          <p className="transfer">再练一次：{spec.transfer}</p>
          <p className="next-title">{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

/** Slide ids follow narration order: welcome, idea, <second explain>, check, demo, practice, verify, wrap. */
export function buildSlides(spec: DeckSpec) {
  const ids = narration.sections.map((section) => section.id);
  return [
    <WelcomeSlide key="welcome" spec={spec.welcome} />,
    <LayoutSlide key={ids[1]} slideId={ids[1]} layout={spec.explain[0]} />,
    <LayoutSlide key={ids[2]} slideId={ids[2]} layout={spec.explain[1]} />,
    <CheckSlide key="check" spec={spec.check} />,
    <DemoSlide key="demo" spec={spec.demo} />,
    <PracticeSlide key="practice" spec={spec.practice} />,
    <LayoutSlide key="verify" slideId="verify" layout={spec.verify} />,
    <WrapSlide key="wrap" spec={spec.wrap} />
  ];
}
