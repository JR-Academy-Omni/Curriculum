import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 11): the October AI meetup. */

const MAKE = "用这些事实做一张海报：标题、时间地点、报名提醒分三层，以后还能改上面的字。不编链接、费用或额外承诺。请做成一个能直接打开的网页文件发给我下载，不要只贴代码。";
const FACT_LINES =
  "活动主张：带上一个问题，一起试试 AI\n活动日期：10 月 17 日\n时间：14:00–16:00\n地点：社区活动室\n人数上限：最多 12 人，不是已报名人数\n报名截止：10 月 15 日\n携带物：请自带手机\n报名方式：未提供，请向组织者确认\n费用、预算：未提供";
const ASK_SHOWN = `${MAKE}\n\n（后面附上这场活动的全部事实）`;
const ASK_KEY_LINES = ["不编链接、费用或额外承诺"];
const ASK_FULL = `${MAKE}\n\n${FACT_LINES}`;
const TWEAK = "只改报名截止提醒的醒目程度，其他事实都不动，改好后重新发一个文件给我。不要用画图的方式写日期和文字。";
const PHONE = "使 375px 宽也可完整阅读，时间和截止不小于 16px；列出下一课必须保留的事实。";

function Poster({ mini = false }: { mini?: boolean }) {
  return (
    <div className={mini ? "poster mini" : "poster"} role="img" aria-label="10 月 AI 体验聚会海报">
      <span className="poster-kicker">10 月 AI 体验聚会</span>
      <h2 className="poster-title">带上一个问题，一起试试 AI</h2>
      <div className="poster-when">
        <b>10 月 17 日</b>
        <span>14:00–16:00</span>
        <span>社区活动室</span>
      </div>
      <div className="poster-note">
        <span>报名截止 10 月 15 日</span>
        <span>最多 12 人</span>
        <span>请自带手机</span>
      </div>
      <p className="poster-foot">报名方式请向组织者确认</p>
    </div>
  );
}

const FACTS = [
  ["活动主张", "带上一个问题，一起试试 AI"],
  ["活动日期", "10 月 17 日"],
  ["时间", "14:00–16:00"],
  ["地点", "社区活动室"],
  ["人数上限", "最多 12 人（不是已报名人数）"],
  ["报名截止", "10 月 15 日"],
  ["携带物", "请自带手机"]
] as const;

function FactsTable({ upTo = FACTS.length, focus = [] as number[] }: { upTo?: number; focus?: number[] }) {
  return (
    <table className="orders compact facts">
      <thead><tr><th>事实</th><th>内容</th></tr></thead>
      <tbody>
        {FACTS.map(([label, value], i) => (
          <tr key={label} className={i >= upTo ? "faded-row" : focus.includes(i) ? "focus" : ""}><td>{label}</td><td>{value}</td></tr>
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
          <h1 className="hero-title">给一场活动做一张能改字的海报</h1>
          <p className="lead">用同一份活动事实，让 AI 排出三层信息，你来核对日期、时间、地点和人数。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card poster-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <Poster />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="海报不是一张图">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 0)}`}>
          <span className="role-who">AI 来做</span>
          <p>安排视觉重点：标题、时间地点、报名提醒，分成三层。</p>
        </article>
        <article className={`role wash-coral ${show(step, 1)}`}>
          <span className="role-who">你来做</span>
          <p>核对事实：日期、时间、地点、人数，回到资料去看。</p>
          <div className={`unknowns ${show(step, 2)}`}>
            <span>要能改字的网页，不要一张图</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · facts ───────────── */

function FactsSlide() {
  const step = useStep("facts");
  return (
    <Frame slideId="facts" eyebrow="讲解 · 第一步" title="先读活动事实">
      <div className="split">
        <FactsTable upTo={step >= 1 ? FACTS.length : 4} focus={step >= 3 ? [4, 5] : []} />
        <div className="stack">
          <div className={`conditions ${show(step, 2)}`}>
            <span className="task-label">资料里没有写</span>
            <div className="condition open"><span className="condition-label">报名方式</span><span className="condition-value">请向组织者确认</span></div>
            <div className="condition open"><span className="condition-label">费用、预算</span><span className="condition-value">未提供</span></div>
            <div className="condition open"><span className="condition-label">负责人</span><span className="condition-value">未提供</span></div>
          </div>
          <div className={`fixes ${show(step, 3)}`}>
            <p><b>15 日</b>是报名截止，不是活动日</p>
            <p><b>12 人</b>是人数上限，不是已报名</p>
          </div>
        </div>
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
          question={inLang("海报上要写“10 月 15 日”，它是什么日子？", "The poster must show \"15 October\". What day is it?")}
          options={[
            { label: inLang("活动日期", "The event date"), outcome: "wrong:date" },
            { label: inLang("报名截止日期", "The registration deadline"), outcome: "correct" },
            { label: inLang("报名开始日期", "The day registration opens"), outcome: "other" }
          ]}
          rightNote="15 日是报名截止，活动在 17 日"
          retryNote="再看一眼事实表里的那一行"
        />
        <table className="orders compact facts">
          <thead><tr><th>事实</th><th>内容</th></tr></thead>
          <tbody>
            <tr className={done ? "" : "focus"}><td>活动日期</td><td>10 月 17 日</td></tr>
            <tr className={done ? "kept" : ""}><td>报名截止</td><td>10 月 15 日</td></tr>
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK_SHOWN, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="做一张海报">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK_SHOWN} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack poster-wrap ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <Poster />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "facts", text: "日期、时间、地点、人数都和事实一致：17 日活动、15 日截止、最多 12 人" },
  { id: "invented", text: "没有编出报名链接、费用或额外承诺，没写的就写请向组织者确认" },
  { id: "edit", text: "海报文件能打开；你请 AI 改过一处文字并保存" },
  { id: "phone", text: "缩到手机宽度，时间和截止依然读得清" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("poster-make");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）发 ①，下载它给你的海报文件，双击打开看。它要是只贴了一大段代码，别去复制，直接说“请做成文件发给我”。再发 ②、③，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="poster-make" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的海报，对照事实核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的海报</span><Poster /></div>
          ) : (
            <>
              <CopyBox label="① 先发要求和活动事实" text={ASK_FULL} />
              <CopyBox label="② 再调整报名截止这一块" text={TWEAK} />
              <CopyBox label="③ 最后检查手机宽度" text={PHONE} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="发出去之前再读一遍">
      <div className="split">
        <div className="stack">
          <span className="result-label">一句读着很顺的话</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>10 月 15 日活动</span>，<span className={step >= 1 ? "struck" : ""}>已报名 12 人</span>，<span className={step >= 1 ? "struck" : ""}>免费</span></p>
          </div>
          <div className="fixes">
            <p className={show(step, 1)}><b>15 日</b>是报名截止；活动在 17 日</p>
            <p className={show(step, 1)}><b>12 人</b>是上限，不是已报名</p>
            <p className={show(step, 1)}><b>免费</b>资料里没有提供费用</p>
          </div>
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">存下来</span>
            <p>保存后关掉再打开，看海报文件本身。</p>
          </div>
        </div>
        <div className={`phone ${show(step, 2)}`}>
          <span className="task-label">手机宽度</span>
          <Poster mini />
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
          <p className="transfer">再练一条：改成线上，19:00–21:00，布里斯班时区，删掉实体地点；日期、截止、人数上限和自带手机不变。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <FactsSlide key="facts" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
