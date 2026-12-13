import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 15): one event, three cards that read the same date. */

const CHANGE_ASK = "只改一个日期输入，让三张卡都变成 18 日；报名截止 15 日不变。然后恢复成 17 日，再核对三张卡。";

function Cards({ day, small = false }: { day: number; small?: boolean }) {
  return (
    <div className={`cards3 ${small ? "compact" : ""}`}>
      <article className="tile wash-coral">
        <span className="tag">封面</span><b>带上一个问题，一起试试 AI</b>
        <p>10 月 <em className="date">{day}</em> 日 · 14:00–16:00 · 社区活动室 · 最多 12 人</p>
      </article>
      <article className="tile wash-sky">
        <span className="tag">提醒</span><b>怎样准备参加</b>
        <p>活动日 10 月 <em className="date">{day}</em> 日；<span className="fixed">10 月 15 日报名截止</span>；请自带手机</p>
      </article>
      <article className="tile wash-mint">
        <span className="tag">流程卡</span><b>两小时怎么安排</b>
        <p>10 月 <em className="date">{day}</em> 日 · 10 → 60 → 40 → 10 · 共 120 分钟（建议安排）</p>
      </article>
    </div>
  );
}

const TRACE = [
  ["封面", "第 11 天的海报", "说明活动主题"],
  ["提醒", "第 12 天的参加准备", "说明要准备什么"],
  ["流程卡", "第 13 天的流程（也是第 14 天短片的第 2 个镜头）", "说明时间怎么安排"]
] as const;

const FACT_ROWS = [["活动日", "10 月 17 日"], ["时间", "14:00–16:00"], ["地点", "社区活动室"], ["报名截止", "10 月 15 日"]] as const;

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">封面、提醒与流程卡套装</h1>
          <p className="lead">把前面几天的成果放在一起：三张卡共用一份信息，改一处全跟着变。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>三张信息一致的卡</strong>
          <ul>
            <li><b>封面</b><span>说活动主题</span></li>
            <li><b>提醒</b><span>说要准备什么</span></li>
            <li><b>流程卡</b><span>说时间怎么安排</span></li>
          </ul>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一份信息，三张卡">
      <div className="stack" style={{ gap: 26 }}>
        <article className="tile wash-sunshine">
          <span className="tag">共用的信息源</span>
          <b>10 月 17 日 · 14:00–16:00 · 社区活动室 · 最多 12 人 · 10 月 15 日报名截止 · 请自带手机</b>
        </article>
        <div className={`cards3 short ${show(step, 1)}`}>
          <article className="tile wash-coral"><span className="tag">封面</span><b>传递主题</b></article>
          <article className="tile wash-sky"><span className="tag">提醒</span><b>说明准备</b></article>
          <article className="tile wash-mint"><span className="tag">流程卡</span><b>说明时间安排</b></article>
        </div>
        <p className={`pill-note ${show(step, 2)}`}>信息源只有一份，改一处，三张卡才能一起变</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · trace ───────────── */

function TraceSlide() {
  const step = useStep("trace");
  return (
    <Frame slideId="trace" eyebrow="讲解" title="每张卡回到哪里">
      <table className="matrix trace">
        <thead><tr><th>卡片</th><th>回到哪一份成果</th><th>用来做什么</th></tr></thead>
        <tbody>
          {TRACE.map(([card, from, job], i) => (
            <tr key={card} className={step >= (i === 0 ? 0 : 1) ? "row-on" : "row-off"}><td><b>{card}</b></td><td>{from}</td><td>{job}</td></tr>
          ))}
        </tbody>
      </table>
      <p className={`pill-note mint ${show(step, 2)}`} style={{ marginTop: 28 }}>不是重新编三张无关的卡：每一张都有出处</p>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-deadline"
          question={inLang("只把活动日改成 18 日，报名截止该跟着变吗？", "You change only the event date to the 18th. Should the sign-up deadline change too?")}
          options={[
            { label: inLang("该变，也改成 16 日", "Yes, move it to the 16th too"), outcome: "wrong:deadline" },
            { label: inLang("不变，仍然是 15 日", "No, it stays the 15th"), outcome: "correct" },
            { label: inLang("不确定，让 AI 决定", "Not sure, let the AI decide"), outcome: "other" }
          ]}
          rightNote="只改了活动日，截止日是另一条信息"
          retryNote="再想想：你改的只有哪一项？"
        />
        <div className="stack">
          <span className="result-label">资料里的这几项</span>
          <div className="fact-list">
            {FACT_ROWS.map(([k, v]) => (
              <div key={k} className={`fact ${k === "活动日" ? "open on" : ""}`}><span className="k">{k}</span><span>{v}</span></div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const day = step === 1 ? 18 : 17;
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="改一个日期，三张卡一起变">
      <div className="stack" style={{ gap: 26 }}>
        <div className={`num-input ${step === 1 ? "changed" : ""}`}>
          <span>活动日（唯一的日期输入）</span><b>10 月 {day} 日</b>
          <span className="fixed-note">报名截止 10 月 15 日，不跟着变</span>
        </div>
        <Cards day={day} />
        <p className={`pill-note mint ${show(step, 2)}`}>恢复成 17 日，三张卡都回来了，没有一张残留 18 日</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "trace", text: "三张卡各有各的用途，每一张都能回到前面一份成果" },
  { id: "change", text: "只改一个日期输入，三张卡一起变成 18 日，报名截止仍是 15 日" },
  { id: "restore", text: "恢复成 17 日后，三张卡都回来了，没有一张残留 18 日" },
  { id: "source", text: "你逐项对过日期、时间、地点，发现不一致先改信息源" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("card-set");
  const day = 17;
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法（用今天的练习材料，CareerOS 这节课里也能做）</span>
            <p>下载三张卡，用浏览器打开，改一次日期再恢复，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="card-set" checks={CHECKS} />
          {showAnswer && <p className="verdict right">下面是做好的三张卡，对照资料核对</p>}
        </div>
        <div className="stack">
          {showAnswer ? <Cards day={day} small /> : (
            <>
              <CopyBox label="这样改" text={CHANGE_ASK} />
              <span className="result-label">这节课准备的活动资料</span>
              <div className="fact-list">
                {FACT_ROWS.map(([k, v]) => <div key={k} className="fact"><span className="k">{k}</span><span>{v}</span></div>)}
              </div>
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const OUTPUTS = [["第 11 天", "海报"], ["第 12 天", "三渠道文案"], ["第 13 天", "流程提案"], ["第 14 天", "图解短片"], ["第 15 天", "三张卡"]] as const;

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="整套对一遍">
      <div className="stack" style={{ gap: 24 }}>
        <article className="tile wash-sunshine"><span className="tag">同一份信息源</span><b>10 月 17 日 · 14:00–16:00 · 社区活动室 · 最多 12 人 · 10 月 15 日截止</b></article>
        <div className="outputs">
          {OUTPUTS.map(([day, name]) => <div key={day} className="output"><span>{day}</span><b>{name}</b></div>)}
        </div>
        <p className={`pill-note ${show(step, 1)}`}>不一致：先改信息源，再重开所有受影响的输出</p>
        <div className={`save-card ${show(step, 2)}`}>
          <span className="task-label">存下来</span>
          <p>三张卡存好，关掉再打开确认还在；参考成品不会自动变成你的作品。</p>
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
          <p className="transfer">再练一条：改成线上 19:00–21:00（Australia/Brisbane），删掉实体地点，其余事实不变。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <TraceSlide key="trace" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
