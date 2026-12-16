import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, asset, inLang, show, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 2). */

const NOTICE = "聚餐周六 18:00 开始，预计 6 人，地址稍后通知。";
const ASK =
  "请只看下面这条通知，告诉我开始时间、人数、地址、结束时间和费用。每一项都写出对应的原句；通知没写的，请直接说没写。\n\n" + NOTICE;
const ASK_KEY_LINES = ["每一项都写出对应的原句", "通知没写的，请直接说没写"];
const FOLLOW_UP = "聚餐几点结束？请只根据刚才那条通知回答。";

const LIST = [
  ["什么时候开始", "周六 18:00", "“周六 18:00 开始”"],
  ["几个人", "预计 6 人", "“预计 6 人”"],
  ["地址", "稍后通知", "“地址稍后通知”"],
  ["什么时候结束", "没有写", "—"],
  ["费用", "没有写", "—"]
] as const;

function NoticeCard({ marks }: { marks: boolean }) {
  return (
    <div className="notice-card">
      <span className="task-label">朋友发在群里的通知</span>
      <p className="notice-text">
        聚餐周六 18:00 开始，<span className={marks ? "word on" : "word"}>预计</span> 6 人，地址<span className={marks ? "word on" : "word"}>稍后通知</span>。
      </p>
    </div>
  );
}

function ListTable({ upTo = LIST.length }: { upTo?: number }) {
  return (
    <table className="orders compact">
      <thead><tr><th>想知道什么</th><th>通知里怎么说</th><th>对应原文</th></tr></thead>
      <tbody>
        {LIST.map((row, i) => (
          <tr key={row[0]} className={i < upTo ? (row[2] === "—" ? "missing" : "kept") : "faded-row"}>
            <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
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
          <h1 className="hero-title">让 AI 帮你读一条聚餐通知</h1>
          <p className="lead">让 AI 找信息、附上原句，通知没写的就说没写；最后你回到原文亲手核对。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张有依据的信息清单</strong>
          <ListTable />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="让 AI 每一条都附上原句">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>从你给的通知里找信息，每一条都指出对应的原句。</p>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>读原文，盯住“预计”“稍后通知”这种说明事情还没定的词。</p>
          <div className="unknowns">
            <span>有原句：你能核对</span>
            <span>没原句：去问组织者</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · notice ───────────── */

function NoticeSlide() {
  const step = useStep("notice");
  return (
    <Frame slideId="notice" eyebrow="讲解 · 第一步" title="先自己读一遍">
      <div className="split">
        <figure className="notice-art"><img src={asset("images/notice.svg")} alt="聚餐周六 18:00 开始，预计 6 人，地址稍后通知。" /></figure>
        <div className="stack">
          <NoticeCard marks={step >= 1} />
          <div className={`conditions ${show(step, 1)}`}>
            <div className="condition"><span className="condition-label">开始时间</span><span className="condition-value">周六 18:00</span></div>
            <div className="condition"><span className="condition-label">人数</span><span className="condition-value">预计 6 人</span></div>
            <div className="condition open"><span className="condition-label">地址</span><span className="condition-value">稍后通知</span></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-headcount");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-headcount"
          question={inLang("通知里关于人数，到底说了什么？", "What does the notice say about the number of people?")}
          options={[
            { label: inLang("确定 6 个人", "Exactly 6 people"), outcome: "wrong:certain" },
            { label: inLang("大约 6 个人，还可能变", "About 6 people, and it may change"), outcome: "correct" },
            { label: inLang("通知里没写", "It does not say"), outcome: "other" }
          ]}
          rightNote="预计 6 人：大约六个人，还没定"
          retryNote="再看一眼原文，6 前面还有两个字"
        />
        <NoticeCard marks={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 读通知">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <ListTable />
          <p className="draft-check">结束时间和费用：老老实实写了“没有写”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "estimate", text: "人数写的是“预计 6 人”，没有变成“确定 6 人”" },
  { id: "invented", text: "结束时间和费用写“通知没写”，没有冒出 20:00" },
  { id: "misread", text: "时间是 18:00，没有被读成 8:00" },
  { id: "self-check", text: "你自己回到通知看过时间和人数，并写下一句" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("notice-list");
  const { isClassroom, phone } = useLesson();
  // In the website classroom the 动手区 beside the slide sends to 匠人 AI; nothing to copy out.
  const handsOn = isClassroom && !phone;
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>{handsOn ? "在右边动手区发 ①（已经帮你填好），拿到回复后再发 ② 追问一句，然后对照下面四条。" : "先发 ①，拿到回复后发 ② 追问一句，然后对照下面四条。"}</p>
          </div>
          <TaskChecklist practiceId="notice-list" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的清单，对照通知原文核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的清单</span><ListTable /></div>
          ) : (
            <>
              <CopyBox label={handsOn ? "① 动手区里已经填好这段，直接发送" : "① 先发这段"} text={ASK} />
              <CopyBox label={handsOn ? "② 拿到回复后，在动手区追问这句" : "② 拿到回复后，追问这句"} text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="读着顺，不代表对">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着很顺的回答</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>确定</span> 6 人，<span className={step >= 1 ? "struck" : ""}>20:00 结束</span>。</p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>“确定”</b>原文是“预计 6 人”，人数还没定</p>
            <p><b>“20:00 结束”</b>通知没写，这是昨天计划里的时间</p>
          </div>
        </div>
        <div className="stack">
          <NoticeCard marks={step >= 1} />
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>原文、清单和“我核对了开始时间和人数”这一句，一起存进备忘录。</p>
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
          <p className="transfer">再练一条：“周日 10:00 开始，最多 12 人，地址稍后公布。”最多 12 人和已经报了 12 人，差在哪？</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <NoticeSlide key="notice" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
