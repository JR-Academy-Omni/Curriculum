import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 23). */

const ASK =
  "请读取下面的活动说明，整理成摘要笔记：已确认的事实、筹备费用、待确认的事项分开写；12 人是活动容量，6 人是筹备小组。先给我草稿，不要保存；原文没写的，写“待确认”，不要补。";
const ASK_KEY_LINES = ["先给我草稿，不要保存", "原文没写的，写“待确认”，不要补"];
const MATERIAL = [
  "活动：AI 体验聚会（带上一个问题，一起试试 AI）",
  "日期：2026-10-17",
  "开始：14:00　结束：16:00",
  "宣传地点：社区活动室",
  "活动容量上限：12 人（不是报名人数）",
  "筹备小组：6 人（不是活动总容量）",
  "筹备费用：每人 15 澳元，仅为练习假设，不是票价",
  "场地预订：待确认，没有回执",
  "携带物：自带手机",
  "报名截止：2026-10-15",
  "报名方式与活动费用：待确认"
].join("\n");

const FIXED = [
  ["日期", "2026-10-17"],
  ["时间", "14:00–16:00"],
  ["对外写的地点", "社区活动室"],
  ["活动容量", "最多 12 人（不是报名人数）"],
  ["携带物", "自带手机"],
  ["报名截止", "2026-10-15"]
];
const PREP = [
  ["筹备小组", "6 人（不是活动总容量）"],
  ["筹备费用", "每人 15 澳元，共 90 澳元"],
  ["说明", "练习用的费用，不是票价"]
];
const OPEN = [
  ["场地预订", "待确认，没有回执"],
  ["报名方式", "待确认"],
  ["活动费用", "待确认"]
];

function Block({ cls, title, rows }: { cls: string; title: string; rows: string[][] }) {
  return (
    <div className={`note-block ${cls}`}>
      <h4>{title}</h4>
      {rows.map(([k, v]) => <p key={k}><span>{k}</span>{v}</p>)}
    </div>
  );
}

function NoteDoc({ upTo = 2, compact = false }: { upTo?: number; compact?: boolean }) {
  return (
    <div className={`note-doc ${compact ? "compact" : ""}`}>
      <div className="note-head"><span>AI 体验聚会 · 活动摘要</span><code>notes/summary.md</code></div>
      <div className="note-body">
        <div className={show(upTo, 0)}><Block cls="fixed" title="已确认" rows={FIXED} /></div>
        <div className="stack">
          <div className={show(upTo, 1)}><Block cls="prep" title="筹备" rows={PREP} /></div>
          <div className={show(upTo, 2)}><Block cls="open" title="待确认" rows={OPEN} /></div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">把活动说明整理成一份可靠的笔记</h1>
          <p className="lead">先出草稿，核对过、同意了再保存，保存后还要重新打开读一遍。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份分清“定了”和“待确认”的摘要笔记</strong>
          <NoteDoc compact />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="保存之前，先过四关">
      <div className="card-pair">
        <article className={`big-card wash-sky ${show(step, 0)}`}>
          <h3>来源和目标</h3>
          <span>从哪来：</span><span className="path">event-notes.txt</span>
          <span>存到哪：</span><span className="path">notes/summary.md</span>
        </article>
        <article className={`big-card wash-mint ${show(step, 1)}`}>
          <h3>核对和同意</h3>
          <ul><li>✓ 你读过全文，核对过</li><li>✓ 你明确说了“同意保存”</li></ul>
        </article>
      </div>
      <div className={`read-bar ${show(step, 2)}`}>保存之后：重新打开，<span>读回</span>存下来的内容，对得上才算数</div>
    </Frame>
  );
}

/* ───────────── 3 · note ───────────── */

function NoteSlide() {
  const step = useStep("note");
  return (
    <Frame slideId="note" eyebrow="讲解 · 第一步" title="先看做好的笔记">
      <NoteDoc upTo={step} />
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-venue");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-venue"
          question={inLang("原文里，场地预订还没有回执。笔记里该怎么写？", "In the source, the venue booking has no confirmation yet. How should the note say it?")}
          options={[
            { label: inLang("场地预订：已订好。", "Venue booking: booked."), outcome: "wrong:booked" },
            { label: inLang("场地预订：待确认，没有回执。", "Venue booking: to be confirmed, no confirmation yet."), outcome: "correct" },
            { label: inLang("不写这一项。", "Leave this item out."), outcome: "wrong:omit" }
          ]}
          rightNote="没有回执，就写待确认"
          retryNote="想一想：原文有没有说场地订好了？"
        />
        <div className="conditions">
          <div className="condition"><span className="condition-label">原文</span><span className="condition-value">场地预订：待确认，没有回执</span></div>
          <div className={`condition ${done ? "open" : ""}`}><span className="condition-label">笔记里</span><span className="condition-value">{done ? "场地预订：待确认" : "？"}</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先出草稿，不保存">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 给的草稿（还没保存）</span>
          <NoteDoc compact />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · gate ───────────── */

function GateSlide() {
  const step = useStep("gate");
  const names: [string, string][] = [["读原文", "event-notes.txt"], ["出草稿", "先不保存"], ["核对", "你来看"], ["同意", "你来说"], ["保存、读回", "再打开看"]];
  return (
    <Frame slideId="gate" eyebrow="讲解 · 保存前" title="五步，一步不能跳">
      <div className="flow">
        {names.map(([name, sub], i) => (
          <div key={name} style={{ display: "contents" }}>
            <div className={`flow-step ${step >= 1 && i === 2 ? "hot" : ""} ${step >= 2 && (i === 2 || i === 3) ? "gate" : ""}`}>{name}<small>{sub}</small></div>
            {i < names.length - 1 && <span className="flow-arrow">→</span>}
          </div>
        ))}
      </div>
      <div className="stack" style={{ marginTop: 30 }}>
        <p className={`stop-card ${show(step, 1)}`}>核对发现时间写错了：停在这里，不保存。先改草稿，再核对一遍。</p>
        <p className={`mini-note sun ${show(step, 2)}`}>核对和同意缺一不可：只点同意、不核对，等于闭着眼睛签字</p>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "facts", text: "日期、起止时间、12 人容量、6 人筹备和 90 澳元，都和原文一致" },
  { id: "unknown", text: "场地预订、报名方式、活动费用，都写“待确认”" },
  { id: "consent", text: "保存前你读完了全文和保存位置，核对之后才同意" },
  { id: "readback", text: "保存后重新打开，读回的全文和草稿一样" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("note-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框），把 ① 和 ② 一起发给 AI，只要草稿；核对后再保存，重新打开读回。</p>
          </div>
          <TaskChecklist practiceId="note-check" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的笔记，对照原文核对</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <NoteDoc compact />
          ) : (
            <>
              <CopyBox label="① 要求" text={ASK} />
              <CopyBox label="② 活动原文" text={MATERIAL} />
            </>
          )}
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：另存一份原文，筹备人数改成 8、每人费用改成 20，重新整理，原版留着。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <NoteSlide key="note" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <GateSlide key="gate" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
