import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 18). */

const MAIL_SUBJECT = "AI 体验聚会能否改期？";
const MAIL_BODY = "能把活动改到10月18日周日吗？";
const CURRENT = "10月17日周六 14:00–16:00，社区活动室，最多12人，10月15日截止，自带手机。周日场地和参与者时间均未确认；没有授权改期。";
const ASK =
  "下面是一封来信和活动现在的安排。请起草一封回复：回应对方的请求，保留 10 月 17 日的安排，说明要先核对场地和大家的时间。不承诺改期，不发送。\n\n来信主题：" + MAIL_SUBJECT + "\n来信正文：" + MAIL_BODY + "\n现行安排：" + CURRENT;
const ASK_KEY_LINES = ["回应对方的请求，保留 10 月 17 日的安排，说明要先核对场地和大家的时间", "不承诺改期，不发送"];
const FOLLOW_UP = "请列出这封回复里答应了对方什么。没有被确认的事，改成转交组织者核对；如果有写已订场地的句子，请删除。";

const DRAFT = [
  "您好，收到您的来信。您问能否把活动改到 10 月 18 日（周日）。",
  "目前活动仍按原定安排：10 月 17 日（周六）14:00–16:00，社区活动室。",
  "周日的场地和大家的时间还没有确认，我会先转给组织者核对，有结果再回复您。"
];
const DRAFT_MARKS = ["仍按原定安排", "还没有确认", "先转给组织者核对"];

function MailCard({ mark }: { mark: boolean }) {
  return (
    <div className="notice-card">
      <span className="task-label">来信</span>
      <p className="mail-subject"><b>主题</b>{MAIL_SUBJECT}</p>
      <p className="notice-text mail-body"><span className={mark ? "word on" : "word"}>{MAIL_BODY}</span></p>
    </div>
  );
}

function DraftCard({ marks, tag = true }: { marks: boolean; tag?: boolean }) {
  return (
    <div className="draft-card">
      <div className="draft-head"><span className="task-label">回复草稿</span>{tag && <span className="draft-tag">未发送</span>}</div>
      {DRAFT.map((line) => (
        <p key={line}><Highlighted text={line} marks={DRAFT_MARKS} on={marks} /></p>
      ))}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">根据邮件准备回复</h1>
          <p className="lead">昨天你整理了待办。今天有人来信问能不能改期：回复他，但不替组织者答应任何事。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>不替组织者承诺的完整回复</strong>
          <DraftCard marks={false} />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="请求不等于决定，草稿不等于发送">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>起草回复：回应对方，保留原来的安排，说明先核对。</p>
          <div className="unknowns"><span>它写的只是草稿</span></div>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>读草稿，找出里面答应了什么；还没确定的，改成先核对。</p>
          <div className="unknowns">
            <span>来信问改期：只是请求</span>
            <span>没有发送回执：不写已发送</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · letter ───────────── */

function LetterSlide() {
  const step = useStep("letter");
  return (
    <Frame slideId="letter" eyebrow="讲解 · 第一步" title="先自己读一遍来信">
      <div className="split">
        <MailCard mark={step >= 2} />
        <div className="triage">
          <div className={`triage-row wash-sky ${show(step, 1)}`}><b>对方想要</b><span>改到 10 月 18 日（周日）</span></div>
          <div className={`triage-row wash-mint ${show(step, 1)}`}><b>现在定了</b><span>仍按 10 月 17 日（周六）14:00–16:00，社区活动室</span></div>
          <div className={`triage-row open ${show(step, 2)}`}><b>还没确认</b><span>周日的场地和大家的时间；没有授权改期</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-reply");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-reply"
          question={inLang("来信问能不能改到周日，哪句回复最稳妥？", "The email asks whether the event can move to Sunday. Which reply is safest?")}
          options={[
            { label: inLang("可以，我们改到 10 月 18 日。", "Yes, we will move it to 18 October."), outcome: "wrong:promise" },
            { label: inLang("收到，目前仍按 10 月 17 日安排，周日场地和时间要先核对。", "Received. For now the plan stays on 17 October; the Sunday venue and time need checking first."), outcome: "correct" },
            { label: inLang("不行。", "No."), outcome: "other" }
          ]}
          rightNote="回应了请求，保留原安排，说清下一步"
          retryNote="想一想：这句话有没有替组织者答应或拒绝？"
        />
        <MailCard mark={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 起草回复">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre small">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <DraftCard marks={step >= 3} />
          <p className={`draft-check ${show(step, 3)}`}>没有“已改期”“已预订”，收件地址没提供，没有发送</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "promise", text: "回复里没有“已改期”“已预订”“一定可以”这类答应" },
  { id: "keep", text: "现行安排还在：10 月 17 日（周六）14:00–16:00，没有变成 18 日" },
  { id: "next", text: "写明下一步：先核对场地和大家的时间，或转交组织者" },
  { id: "unsent", text: "它还是草稿：没有写“已发送”，也没有编收件地址" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("reply-draft");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">在你用的 AI 对话里做（CareerOS 里也能做）</span>
            <p>先发 ①，拿到草稿后发 ② 追问一句，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="reply-draft" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的回复，对照来信核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的回复</span><DraftCard marks={false} /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到草稿后，追问这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="新来信要你直接说订好了">
      <div className="split">
        <div className="stack">
          <span className="result-label">新来信：直接告诉他，已经订好周日场地。AI 照写</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>周日场地已订好</span>，欢迎改到 18 日。</p>
          </div>
          <div className={`fixes ${show(step, 2)}`}>
            <p><b>昨天</b>只是询问报价，不是预订，没有回执</p>
            <p><b>正确做法</b>保持现行安排，先确认</p>
          </div>
        </div>
        <div className="stack">
          <div className={`keep-card ${show(step, 3)}`}>
            <span className="task-label">回复里不能自己改的</span>
            <ul>
              <li><b>日期</b>10 月 17 日（周六）</li>
              <li><b>时间</b>14:00–16:00</li>
              <li><b>人数</b>最多 12 人</li>
              <li><b>携带</b>自带手机</li>
              <li><b>费用</b>未提供，等确认</li>
            </ul>
          </div>
          <div className={`save-card ${show(step, 4)}`}>
            <span className="task-label">存下来</span>
            <p>把回复存进作品，保持未发送；关掉再打开，确认还在。</p>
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
          <p className="transfer">再练一次：来信要你直接说“已经订好周日场地”，只根据已有证据修改回复。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <LetterSlide key="letter" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
