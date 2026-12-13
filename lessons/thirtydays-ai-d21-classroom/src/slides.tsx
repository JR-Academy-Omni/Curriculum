import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 21). */

const ASK =
  "请用下面的活动资料，写一个完整的单文件网页（从 doctype 写到 html 结束标签）：把“查看参加准备”做成跳到页内正文的链接；报名方式还没定，不要做假的报名按钮；不要编价格和网址；手机窄屏单列。";
const ASK_KEY_LINES = ["把“查看参加准备”做成跳到页内正文的链接", "不要做假的报名按钮"];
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

const FACTS = [
  { k: "日期", v: "10 月 17 日", state: "kept" },
  { k: "时间", v: "14:00–16:00", state: "kept" },
  { k: "对外写的地点", v: "社区活动室", state: "kept" },
  { k: "容量", v: "最多 12 人（不是已报名人数）", state: "kept" },
  { k: "带什么", v: "请自带手机", state: "kept" },
  { k: "报名截止", v: "10 月 15 日", state: "kept" },
  { k: "场地预订", v: "待确认，没有回执", state: "missing" },
  { k: "报名方式", v: "待确认", state: "missing" },
  { k: "活动费用", v: "待确认", state: "missing" }
] as const;

function PageMock({ signup = "honest", narrow = false }: { signup?: "honest" | "ask"; narrow?: boolean }) {
  return (
    <div className={`page-mock ${narrow ? "narrow" : ""}`}>
      <div className="pm-bar"><i /><i /><i /></div>
      <div className="pm-body">
        <h3>AI 体验聚会</h3>
        <p>带上一个问题，一起试试 AI</p>
        <ul className="pm-chips">
          <li>10 月 17 日 14:00–16:00</li><li>社区活动室</li><li>最多 12 人</li><li>请自带手机</li><li>10 月 15 日截止报名</li>
        </ul>
        <div className="pm-actions">
          <span className="pm-btn">查看参加准备</span>
          {signup === "honest" ? <span className="pm-tag">报名方式待确认</span> : <span className="pm-tag ask">报名入口？</span>}
        </div>
        {!narrow && <div className="pm-prep"><b>参加前准备</b>　请自带手机。</div>}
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
          <h1 className="hero-title">做一个按钮诚实的介绍页</h1>
          <p className="lead">用活动资料做页面：事实照资料写，没定的写待确认，按钮只做真能用的。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一个能打开、按钮不骗人的介绍页</strong>
          <PageMock />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="内容和按钮，都要是真的">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 0)}`}>
          <span className="role-who">事实</span>
          <p>日期、时间、容量，都来自你给 AI 的资料。</p>
          <div className="unknowns"><span>资料里没有的：写“待确认”</span></div>
        </article>
        <article className={`role wash-mint ${show(step, 1)}`}>
          <span className="role-who">按钮</span>
          <p>能点的，必须真的能用。</p>
          <div className="unknowns">
            <span>“查看参加准备”：跳到页内正文，能用</span>
            <span>“立即报名”：报名方式没定，不做</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · facts ───────────── */

function FactsSlide() {
  const step = useStep("facts");
  const rowStep = (i: number) => (i < 3 ? 0 : i < 6 ? 1 : 2);
  return (
    <Frame slideId="facts" eyebrow="讲解 · 第一步" title="先分清：哪些定了，哪些没定">
      <div className="split">
        <table className="orders compact facts">
          <thead><tr><th>项目</th><th>资料里怎么写</th></tr></thead>
          <tbody>
            {FACTS.map((row, i) => (
              <tr key={row.k} className={step >= rowStep(i) ? row.state : "faded-row"}>
                <td>{row.k}</td><td>{row.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <p className={`mini-note ${show(step, 1)}`}>12 是最多能来的人数，不是已经报名的人数</p>
          <p className={`mini-note sun ${show(step, 2)}`}>三样没定的，页面上只写“待确认”，不补、不猜</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-signup");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-signup"
          question={inLang("报名方式还没定，页面上的“报名”该怎么处理？", "The sign-up method is not decided yet. What should the page do about sign-up?")}
          options={[
            { label: inLang("做一个“立即报名”按钮，链接先空着。", "Add a “Sign up now” button and leave the link empty for now."), outcome: "wrong:fake" },
            { label: inLang("不做能报名的按钮，写“报名方式待确认”，另放“查看参加准备”链接。", "No sign-up button. Write “Sign-up method to be confirmed” and add a working “View preparation” link."), outcome: "correct" },
            { label: inLang("先编一个报名网址放上去。", "Make up a sign-up link for now."), outcome: "wrong:invented" }
          ]}
          rightNote="没定的事写“待确认”，能点的都真能用"
          retryNote="想一想：朋友点了这个按钮，会发生什么？"
        />
        <PageMock signup={done ? "honest" : "ask"} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 做页面">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 做出来的页面</span>
          <PageMock />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "fake-button", text: "页面没有假的报名按钮，报名方式写“待确认”" },
  { id: "facts", text: "日期、时间、容量 12、自带手机、截止日期和资料一样，没有价格和网址" },
  { id: "link", text: "点“查看参加准备”，真的跳到准备内容" },
  { id: "narrow", text: "缩到手机宽度，没有横向溢出，内容完整" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("page-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框），把 ① 和 ② 一起发给 AI；拿到网页贴进作品，对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="page-check" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的页面，对照四条核对</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <PageMock />
          ) : (
            <>
              <CopyBox label="① 要求" text={ASK} />
              <CopyBox label="② 活动资料" text={MATERIAL} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="自己打开看，别只听 AI 说">
      <div className="split">
        <div className="stack">
          <PageMock narrow />
          <p className={`mini-note sun ${show(step, 1)}`}>AI 说“适配好了”，不等于你看到了</p>
        </div>
        <div className="stack">
          <div className={`num-cards ${show(step, 2)}`}>
            <div className="num-card"><b>12</b><span>最多能来的人数<small>活动容量</small></span></div>
            <div className="num-card"><b>6</b><span>筹备小组的人数<small>不是活动总容量</small></span></div>
            <div className="num-card"><b>90</b><span>澳元，练习用的筹备费用<small>每人 15 澳元，6 人</small></span></div>
          </div>
          <span className={`no-price ${show(step, 3)}`}>三个都不是票价：活动费用还没定</span>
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
          <p className="transfer">再练一次：只把网页标题改成“从一个问题开始试 AI”，再检查手机宽度和准备链接。</p>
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
