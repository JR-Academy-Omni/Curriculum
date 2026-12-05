import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 6). */

const SOURCE = "活动说明 v1：AI 体验聚会在周六 14:00–16:00 举行，最多 8 人。参与者自带手机。场地尚未确认。报名截止周四 18:00。";
const ASK =
  "只根据活动说明提取截止、活动时段、携带物和停车费用。已知附原句；资料没写的标未提及，不搜索、不补常识。\n\n" + SOURCE;
const ASK_KEY = ["已知附原句", "资料没写的标未提及，不搜索、不补常识"];
const ASK_WRONG = "有人把周四当成活动日。请用两条原句纠正；另外列出资料没写的停车安排，不作推测。";

const ANSWERS = [
  ["报名截止", "周四 18:00", "“报名截止周四 18:00。”"],
  ["活动时段", "周六 14:00–16:00，最多 8 人", "“周六 14:00–16:00 举行，最多 8 人”"],
  ["要带什么", "自己的手机", "“参与者自带手机。”"],
  ["停车费用", "未知", "资料没说，要问组织者"]
] as const;

const SHORT = [ANSWERS[0], ANSWERS[2], ANSWERS[3]] as const;

function AnswerTable({ list = ANSWERS }: { list?: readonly (readonly [string, string, string])[] }) {
  return (
    <table className="orders cmp three compact">
      <thead><tr><th>问</th><th>答</th><th>原句</th></tr></thead>
      <tbody>
        {list.map((row) => (
          <tr key={row[0]}>
            <td>{row[0]}</td>
            <td className={row[1] === "未知" ? "unk" : ""}>{row[1]}</td>
            <td className="q">{row[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Notice({ marks }: { marks: boolean }) {
  return (
    <div className="doc">
      <span className="doc-tag">活动说明 v1</span>
      <div className="doc-lines">
        <p>AI 体验聚会在<span className={marks ? "mk on" : "mk"}>周六 14:00–16:00</span> 举行，最多 8 人。</p>
        <p>参与者自带手机。场地尚未确认。</p>
        <p><span className={marks ? "mk on" : "mk"}>报名截止周四 18:00</span>。</p>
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
          <h1 className="hero-title">让 AI 只看你给它的资料</h1>
          <p className="lead">只给一份选定的资料，让 AI 每个答案都附上原句，资料没写的就说不知道。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>三组问答，答案都附原句</strong>
          <AnswerTable list={SHORT} />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先划范围，再要原句">
      <div className="roles three">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">① 划范围</span>
          <p>只给这次要用的一两份；有密码、证件号的不放。</p>
          <span className="eg">只给：活动说明 v1</span>
        </article>
        <article className={`role wash-mint ${show(step, 2)}`}>
          <span className="role-who">② 要原句</span>
          <p>每个确定的答案，都附上资料里的原句。</p>
          <span className="eg">“报名截止周四 18:00。”</span>
        </article>
        <article className={`role wash-coral ${show(step, 3)}`}>
          <span className="role-who">③ 没写就说没写</span>
          <p>资料没提的事，回答“资料未提及”。</p>
          <span className="eg">停车费用：资料未提及</span>
        </article>
      </div>
      <p className="data-note">AI 想帮忙的心很强，资料外的事它也想补。</p>
    </Frame>
  );
}

/* ───────────── 3 · material ───────────── */

function MaterialSlide() {
  const step = useStep("material");
  return (
    <Frame slideId="material" eyebrow="讲解 · 第一步" title="先自己读一遍活动说明">
      <div className="stack">
        <Notice marks={step >= 1} />
        <div className={`chips ${show(step, 2)}`}>
          <span>最多 8 人：是上限，不是已报名人数</span>
          <span>参与者自带手机</span>
          <span className="soft">场地：尚未确认</span>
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
          question={inLang("活动说明里，周四 18:00 是什么？", "In the event note, what is Thursday 18:00?")}
          options={[
            { label: inLang("活动开始的时间", "When the event starts"), outcome: "wrong:event-day" },
            { label: inLang("报名截止的时间", "The registration deadline"), outcome: "correct" },
            { label: inLang("场地确认的时间", "When the venue will be confirmed"), outcome: "other" }
          ]}
          rightNote="周四是报名截止，活动在周六"
          retryNote="回原文找一找：周四那一句写了什么？"
        />
        <Notice marks={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="让 AI 附上原句">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <AnswerTable />
          <p className="draft-check">停车费用：没有编，写了“资料没说”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "deadline", text: "截止时间写的是周四 18:00，不是活动开始时间" },
  { id: "quote", text: "每个确定的答案都附了资料原句" },
  { id: "unknown", text: "停车这类资料没写的事，回答“资料未提及”，没有编" },
  { id: "three", text: "留下三组问答，其中一组的答案是“不知道”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("source-only");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>先发 ①，回原文核对；再发 ② 故意说错，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="source-only" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的问答，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <>
              <span className="result-label">做好的问答</span>
              <AnswerTable list={SHORT} />
            </>
          ) : (
            <>
              <CopyBox label="① 只根据活动说明回答" text={ASK} />
              <CopyBox label="② 故意把活动日说错" text={ASK_WRONG} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="有原句，也要再看一眼">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着很顺的回答</span>
          <div className="wrong-answer">
            <p><span className="struck">停车免费</span>，<span className="struck">活动在图书馆</span>。</p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>改成</b>停车费用未知，需要向组织者确认</p>
          </div>
          <div className={`fixes ${show(step, 2)}`}>
            <p><b>别全信</b>原句是真的，不等于它回答了这个问题</p>
          </div>
        </div>
        <div className="stack">
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">换一份资料，答案重新来</span>
            <p>手工体验须知：周五 17:00 截止，带围裙，地点和费用没写。别把上一份的周四和手机带过来。</p>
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
          <p className="transfer">再练一次：社团通知“周五报名截止，每人带水，地点待定”。自己问三个问题，其中一个原文答不了。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <MaterialSlide key="material" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
