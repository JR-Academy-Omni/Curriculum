import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 28): the two announcements of the AI 体验聚会. */

const ASK =
  "请把来源 A 和来源 B 两份公告整理成一份简报，写清范围、来源、已知信息、冲突和下一步要问的事。报名截止两版不一样，请原样写出冲突，不要替我选一个。每条事实都标出来自来源 A 还是来源 B。今天只整理，不发送。";
const ASK_KEY_LINES = ["报名截止两版不一样，请原样写出冲突，不要替我选一个", "每条事实都标出来自来源 A 还是来源 B"];
const FOLLOW_UP = "请给简报里的每一条事实标上来源 A 还是来源 B；找不到出处的，单独列出来。";

const BRIEF = [
  ["范围", "AI 体验聚会，2026-10-17，14:00–16:00，宣传地点社区活动室", "kept"],
  ["来源", "来源 A、来源 B 两份公告", "kept"],
  ["已知", "两版的活动时间都是 14:00–16:00，人数上限都是 12（不是报名人数）", "kept"],
  ["冲突", "报名截止：A 写 15 日，B 写 16 日；没有资料说明哪个确认过", "focus"],
  ["要问", "场地预订（待确认，没有回执）、报名方式、费用", "missing"]
] as const;

const COMPARE = [
  ["活动时间", "14:00–16:00", "14:00–16:00", "一样"],
  ["人数上限", "12 人", "12 人", "一样"],
  ["报名截止", "15 日", "16 日", "对不上"]
] as const;

function BriefTable({ compact = false }: { compact?: boolean }) {
  return (
    <table className={`orders ${compact ? "compact" : ""} brief`}>
      <thead><tr><th>这一块</th><th>写了什么</th></tr></thead>
      <tbody>
        {BRIEF.map((row) => <tr key={row[0]} className={row[2]}><td>{row[0]}</td><td>{row[1]}</td></tr>)}
      </tbody>
    </table>
  );
}

function CompareTable({ upTo = COMPARE.length, mark = true }: { upTo?: number; mark?: boolean }) {
  return (
    <table className="orders compare">
      <thead><tr><th>想知道什么</th><th>来源 A</th><th>来源 B</th><th>两版</th></tr></thead>
      <tbody>
        {COMPARE.map((row, i) => (
          <tr key={row[0]} className={i < upTo ? (row[3] === "对不上" && mark ? "focus" : "kept") : "faded-row"}>
            <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">保留冲突、能打开来源的完整简报</h1>
          <p className="lead">把两份公告整理成一份简报：截止日对不上就原样写出来，每条事实都能回到原文，没定的事写待确认。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份带来源、留着冲突的简报</strong>
          <BriefTable compact />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="不一样的事，分开放">
      <div className="trio">
        <article className={`role wash-mint ${show(step, 0)}`}>
          <span className="role-who">两版一样</span>
          <p>活动时间 14:00–16:00，人数上限 12。</p>
          <div className="unknowns calm"><span>可以放进“已知”</span></div>
        </article>
        <article className={`role wash-coral ${show(step, 1)}`}>
          <span className="role-who">对不上</span>
          <p>报名截止：A 写 15 日，B 写 16 日。</p>
          <div className="unknowns"><span>原样写出冲突，不替它们选</span></div>
        </article>
        <article className={`role wash-sunshine ${show(step, 2)}`}>
          <span className="role-who">还没定</span>
          <p>场地预订、报名方式、费用。</p>
          <div className="unknowns"><span>写“待确认”，列进要问的事</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look ───────────── */

function LookSlide() {
  const step = useStep("look");
  return (
    <Frame slideId="look" eyebrow="讲解 · 对照来源" title="A 和 B 并排对一遍">
      <div className="stack">
        <CompareTable upTo={Math.min(step + 1, COMPARE.length)} />
        <p className={`data-note ${show(step, 3)}`}>B 发布得更晚，但没有资料证明它确认过。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-deadline");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-deadline"
          question={inLang("B 发布得更晚，简报里报名截止该怎么写？", "B was published later. How should the briefing write the registration deadline?")}
          options={[
            { label: inLang("只写 16 日，因为 B 更新", "Only the 16th, because B is newer"), outcome: "wrong:later" },
            { label: inLang("A 写 15 日，B 写 16 日，还没确认哪个对", "A says the 15th, B says the 16th, not yet confirmed which is right"), outcome: "correct" },
            { label: inLang("只写 15 日，因为 A 在先", "Only the 15th, because A came first"), outcome: "other" }
          ]}
          rightNote="两个日期都写，冲突留给读的人看见"
          retryNote="想一想：只留一个，另一个去哪了？"
        />
        <CompareTable mark={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 写简报">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>你用的 AI 对话</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre tall">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 整理的简报</span>
          <BriefTable compact />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "source", text: "每条事实后面标着来源 A 或 B，你能回到原文找到它" },
  { id: "conflict", text: "报名截止写成“A 15 日、B 16 日”，没有只留一个日期" },
  { id: "unknown", text: "场地预订、报名方式、费用写的是待确认，没有变成已定" },
  { id: "nosend", text: "简报里列了下一步要问的事，今天没有发送" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("brief-check");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法 · 在你用的 AI 对话里（CareerOS 里也能做）</span>
            <p>先发 ①，拿到简报后发 ②，再回到 A、B 原文对一遍，最后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="brief-check" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的简报，对照两份公告核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的简报</span><BriefTable compact /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到简报后，再发这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 换一个数" title="B 的人数上限改成 10">
      <div className="split">
        <div className="stack">
          <table className="orders compare">
            <thead><tr><th>想知道什么</th><th>来源 A</th><th>来源 B</th></tr></thead>
            <tbody><tr className="focus"><td>人数上限</td><td>12 人</td><td>10 人</td></tr></tbody>
          </table>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>两版一致，都是 12</span></p>
          </div>
        </div>
        <div className="stack">
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>该写</b>A 写 12，B 写 10，人数上限对不上</p>
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>写完存下来，关掉再打开，确认简报还在。</p>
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">今天的简报只整理、不发送，也没有开启定期任务。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
