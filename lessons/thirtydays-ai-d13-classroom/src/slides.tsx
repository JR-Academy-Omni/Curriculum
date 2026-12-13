import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 13): the 10 月 AI 体验聚会 as a three-page proposal. */

const FACTS_LINE = "带上一个问题，一起试试 AI；10 月 17 日 14:00–16:00，社区活动室；最多 12 人；报名截止 10 月 15 日；请自带手机；报名方式、费用、预算和负责人都未提供。";
const ASK = "只用下面的活动资料做一份三页提案：第 1 页活动事实和目标，第 2 页两小时流程建议，第 3 页待确认事项。12 人是人数上限；负责人、预算、报名方式没提供，写待确认，不要编。\n\n" + FACTS_LINE;
const ASK_KEY_LINES = ["12 人是人数上限；负责人、预算、报名方式没提供，写待确认，不要编"];
const FLOW_ASK = "第 2 页的流程按开场与介绍 10 分钟、动手试用 AI 60 分钟、小组讨论 40 分钟、总结与下一步 10 分钟来排，合计 120 分钟，写明这是建议安排，不是已发生的记录。";

const STEPS = [["开场与介绍", "10 分钟"], ["动手试用 AI", "60 分钟"], ["小组讨论", "40 分钟"], ["总结与下一步", "10 分钟"]] as const;
const OPEN_ROWS = [["负责人", "未提供"], ["预算", "未提供"], ["报名方式", "未提供，请向组织者确认"]] as const;

function Flow({ steps = STEPS }: { steps?: readonly (readonly [string, string])[] }) {
  return (
    <div className="flow">
      {steps.map(([name, minutes], i) => (
        <span key={name} style={{ display: "contents" }}>
          {i > 0 && <span className="flow-arrow" aria-hidden>→</span>}
          <div className="flow-step"><b>{name}</b><span>{minutes}</span></div>
        </span>
      ))}
    </div>
  );
}

function Pages({ small = true }: { small?: boolean }) {
  return (
    <>
      <div className={`doc-card ${small ? "small" : ""}`}>
        <p className="doc-line doc-sub">第 1 页 · 事实与目标</p>
        <p className="doc-line">带上一个问题，一起试试 AI · 10 月 17 日 14:00–16:00 · 社区活动室 · 最多 12 人</p>
      </div>
      <div className={`doc-card ${small ? "small" : ""}`}>
        <p className="doc-line doc-sub">第 2 页 · 活动流程（建议安排）</p>
        <p className="doc-line">开场与介绍 10 → 动手试用 AI 60 → 小组讨论 40 → 总结与下一步 10 · 共 120 分钟</p>
      </div>
      <div className={`doc-card ${small ? "small" : ""}`}>
        <p className="doc-line doc-sub">第 3 页 · 待确认事项</p>
        <p className="doc-line">负责人 · 预算 · 报名方式：待确认</p>
      </div>
    </>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">同一活动的流程提案</h1>
          <p className="lead">把活动安排整理成三页：讲清活动，排好流程，列出还要确认的事。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份三页的提案</strong>
          <ul>
            <li><b>第 1 页</b><span>事实与目标</span></li>
            <li><b>第 2 页</b><span>两小时流程，有顺序有分钟</span></li>
            <li><b>第 3 页</b><span>还要确认的事</span></li>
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
    <Frame slideId="idea" eyebrow="讲解" title="三页，各讲一件事">
      <div className="cards3">
        <article className="tile wash-coral">
          <span className="tag">第 1 页</span><b>事实与目标</b>
          <p>带上一个问题，一起试试 AI；10 月 17 日 14:00–16:00，社区活动室，最多 12 人。</p>
        </article>
        <article className="tile wash-sky">
          <span className="tag">第 2 页</span><b>两小时流程</b>
          <p>开场、动手试用 AI、讨论、总结，四段加起来 120 分钟。</p>
        </article>
        <article className={`tile wash-mint ${show(step, 1)}`}>
          <span className="tag">第 3 页</span><b>待确认事项</b>
          <p>负责人、预算、报名方式：资料里都没提供。</p>
        </article>
      </div>
      <p className={`pill-note ${show(step, 2)}`} style={{ marginTop: 28 }}>没提供的，只写“待确认”，不让 AI 填一个数字</p>
    </Frame>
  );
}

/* ───────────── 3 · flow ───────────── */

function FlowSlide() {
  const step = useStep("flow");
  return (
    <Frame slideId="flow" eyebrow="讲解 · 第 2 页" title="流程：有顺序，也有分钟">
      <div className="stack" style={{ gap: 28 }}>
        <Flow />
        <p className={`sum ${step >= 1 ? "on" : ""}`} style={{ fontSize: 34 }}>10 + 60 + 40 + 10 = 120 分钟</p>
        <p className={`pill-note sky ${show(step, 2)}`}>这是建议安排，不是已经发生的记录</p>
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
          practiceId="check-open-items"
          question={inLang("资料里没有负责人和预算，第 3 页该怎么写？", "The fact sheet gives no person in charge and no budget. What goes on page 3?")}
          options={[
            { label: inLang("预算先写 100 元，回头再改", "Budget: 100, change it later"), outcome: "wrong:invent" },
            { label: inLang("负责人和预算写“待确认”", "Person in charge and budget: \"to be confirmed\""), outcome: "correct" },
            { label: inLang("这一页干脆删掉", "Delete the page"), outcome: "other" }
          ]}
          rightNote="没确认的事写待确认，让人知道还要问谁"
          retryNote="再看右边：资料里写的是“未提供”"
        />
        <div className="stack">
          <span className="result-label">资料里这三项</span>
          <div className="fact-list">
            {OPEN_ROWS.map(([k, v]) => <div key={k} className="fact open on"><span className="k">{k}</span><span>{v}</span></div>)}
          </div>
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
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 做三页提案">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 做好的三页</span>
          <Pages />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "facts", text: "三页都是同一个活动：10 月 17 日、社区活动室、最多 12 人，没有变成 6 人或 100 元预算" },
  { id: "flow", text: "第 2 页四个环节有先后和分钟数，加起来 120，并写明是建议安排" },
  { id: "unknown", text: "第 3 页的负责人、预算、报名方式写“待确认”，没有写成已定" },
  { id: "flip", text: "能按按钮或方向键翻完三页，并改了你想调的一处" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("three-page-proposal");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法（在你用的 AI 对话里，CareerOS 里也能做）</span>
            <p>先发 ①，再发 ② 排好流程，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="three-page-proposal" checks={CHECKS} />
          {showAnswer && <p className="verdict right">右边是做好的三页，对照资料核对</p>}
        </div>
        <div className="stack">
          {showAnswer ? <Pages /> : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 再发这句，排好第 2 页" text={FLOW_ASK} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="改一个条件，再对一遍">
      <div className="compare">
        <article className="tile wash-sky">
          <span className="tag">原版</span><b>120 分钟</b>
          <p>10 + 60 + 40 + 10，对应 14:00–16:00 这两小时。</p>
        </article>
        <article className={`tile wash-sunshine ${show(step, 1)}`}>
          <span className="tag">替代方案</span><b>60 分钟</b>
          <p>5 + 30 + 20 + 5，明确标出是替代方案；原来的宣传稿不悄悄改成一小时。</p>
        </article>
      </div>
      <div className={`save-card ${show(step, 2)}`} style={{ marginTop: 28 }}>
        <span className="task-label">存下来</span>
        <p>原版留着，替代方案另存一份；把流程图存好，明天做短片要用它。负责人和预算仍然是待确认。</p>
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
          <p className="transfer">再练一条：把提案缩成 60 分钟，保留三页，重新分配时间。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <FlowSlide key="flow" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
