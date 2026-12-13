import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 26): a one-off plan and a hand-moved practice clock. */

const RECORD_ASK = "请整理我实际完成的内容和核对记录，我会保存到作品。";

function PlanTable({ upTo = 3, large }: { upTo?: number; large?: boolean }) {
  return (
    <table className={`orders ${large ? "large" : "compact"} facts-table`}>
      <thead><tr><th>这份计划</th><th>写的是</th></tr></thead>
      <tbody>
        <tr className={upTo >= 1 ? "" : "faded-row"}><td>什么时候</td><td>2026 年 10 月 19 日，布里斯班 20:30</td></tr>
        <tr className={upTo >= 2 ? "" : "faded-row"}><td>读进去</td><td>activities/event-notes.txt</td></tr>
        <tr className={upTo >= 2 ? "" : "faded-row"}><td>写出来</td><td>notes/scheduled-summary.md</td></tr>
        <tr className={upTo >= 3 ? "" : "faded-row"}><td>运行次数</td><td>只运行一次</td></tr>
      </tbody>
    </table>
  );
}

function ClockPanel({ time, runs, state }: { time: string; runs: number; state?: { text: string; kind: "idle" | "warn" | "ok" | "bad" } }) {
  return (
    <div className="panel" aria-label="练习时钟">
      <span className="panel-title">练习时钟（布里斯班当地时间）</span>
      <p className="clock-face">{time}</p>
      <div className="status-row"><b>计划</b><span className="sn">20:30 运行一次</span>{state ? <span className={`pill ${state.kind}`}>{state.text}</span> : <span />}</div>
      <div className={`status-row ${runs > 0 ? "is-ok" : ""}`}><b>运行次数</b><span className="sn">到点触发才算</span><span className={`pill ${runs > 0 ? "ok" : "idle"}`}>{runs} 次</span></div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">约好时间，<br />只跑一次</h1>
          <p className="lead">昨天修好了读取失败。今天给流程约一个时间：几点、哪个时区、暂停了怎么办。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>一份一次性计划</strong>
          <PlanTable />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="定时之前，先想清楚三件事">
      <div className="steps-col">
        <div className="flow-cards big" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <article className={`flow-card ${show(step, 1)}`}><span className="no">01</span><b>哪个时区</b><span>几点，是哪个时区的几点</span></article>
          <article className={`flow-card ${show(step, 2)}`}><span className="no">02</span><b>电脑开着吗</b><span>到点的时候，电脑是开着的吗</span></article>
          <article className={`flow-card ${show(step, 3)}`}><span className="no">03</span><b>错过了呢</b><span>错过了时间，要不要补</span></article>
        </div>
        <p className={`callout sky ${show(step, 0)}`}>定时不是写个钟点就完事。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · plan ───────────── */

function PlanSlide() {
  const step = useStep("plan");
  return (
    <Frame slideId="plan" eyebrow="讲解 · 先看计划" title="这份计划约好了什么">
      <div className="split" style={{ gridTemplateColumns: "1.5fr 1fr" }}>
        <PlanTable upTo={step + 1} large />
        <div className="stack">
          <p className={`callout mint ${show(step, 2)}`}>练习时钟里，直接填布里斯班当地时间。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-clock"
          question={inLang("计划定在 20:30。练习时钟拨到 20:29，点推进，会发生什么？", "The plan is set for 20:30. You set the practice clock to 20:29 and move on. What happens?")}
          options={[
            { label: inLang("已经运行了一次。", "It has already run once."), outcome: "wrong:early" },
            { label: inLang("还没到时间，次数仍是 0。", "It is not time yet, the count stays 0."), outcome: "correct" },
            { label: inLang("差一分钟也算到点。", "One minute early counts as on time."), outcome: "other" }
          ]}
          rightNote="还没到 20:30，不运行"
          retryNote="想一想：计划约好的是几点？"
        />
        <ClockPanel time="20:29" runs={0} state={{ text: "还没到时间", kind: "idle" }} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const times = ["20:29", "20:30", "20:30", "20:30"];
  const runs = [0, 0, 1, 1];
  const states = [
    { text: "还没到时间", kind: "idle" as const },
    { text: "已暂停", kind: "warn" as const },
    { text: "已运行", kind: "ok" as const },
    { text: "不重复", kind: "ok" as const }
  ];
  const at = Math.min(step, 3);
  const rows = [
    ["20:29", "推进一次：还没到时间", "0 次", "idle", ""],
    ["暂停后 20:30", "时间到了，但暂停着，不运行", "0 次", "warn", "hot"],
    ["恢复后", "再推进：运行一次", "1 次", "ok", "run"],
    ["再推进", "到点只触发一次，不重复", "1 次", "ok", "run"]
  ] as const;
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="拨一拨练习时钟">
      <div className="split">
        <div className="steps-col">
          {rows.map((row, i) => (
            <div key={row[0]} className={`clock-row ${row[4]} ${show(step, i)}`}>
              <span className="t">{row[0]}</span><span>{row[1]}</span><span className={`pill ${row[3]}`}>{row[2]}</span>
            </div>
          ))}
        </div>
        <ClockPanel time={times[at]} runs={runs[at]} state={states[at]} />
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "early", text: "拨到 20:29 时，显示还没到时间，运行次数是 0" },
  { id: "paused", text: "暂停时把时钟拨到 20:30，没有运行" },
  { id: "once", text: "恢复后运行了一次，再推进仍是 1 次" },
  { id: "missed", text: "电脑不可用时，到点显示错过，恢复后也不补跑" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("clock-flow");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>打开今天练习材料里的练习时钟拨一遍，再让 AI 整理记录。CareerOS 里也能做。</p>
          </div>
          <TaskChecklist practiceId="clock-flow" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的记录，对照四条看一遍</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="stack">
              <div className="clock-row"><span className="t">20:29</span><span>还没到时间</span><span className="pill idle">0 次</span></div>
              <div className="clock-row hot"><span className="t">暂停</span><span>到 20:30 也不运行</span><span className="pill warn">0 次</span></div>
              <div className="clock-row run"><span className="t">恢复后</span><span>运行一次，再推进不增加</span><span className="pill ok">1 次</span></div>
              <div className="clock-row miss"><span className="t">电脑不可用</span><span>到点记为错过，不补跑</span><span className="pill bad">错过</span></div>
            </div>
          ) : (
            <>
              <PlanTable />
              <CopyBox label="做完以后发给 AI 的话（复制）" text={RECORD_ASK} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 说清楚" title="练习时钟，不是真的后台任务">
      <div className="steps-col">
        <div className="versions">
          <article className={`version ${show(step, 0)}`}>
            <h3>练习时钟</h3>
            <p className="line">手动推进，不是系统当前时间</p>
            <p className="line hot">不会开启任何后台任务</p>
          </article>
          <article className={`version ${show(step, 2)}`}>
            <h3>真要开启的话</h3>
            <p className="line">先核对账号、模型、运行的设备和权限</p>
            <p className="line hot">创建之前，由你决定</p>
          </article>
        </div>
        <p className={`callout sky ${show(step, 1)}`}>今天，什么都没有在后台跑。</p>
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
          <p className="transfer">再练一次：换几个时间试试，提前一分钟、正好到点、到点后重复操作。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <PlanSlide key="plan" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
