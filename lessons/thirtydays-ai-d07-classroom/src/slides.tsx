import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 7). */

const SOURCE = "通知 A（周二收到）：周六 14:00 开始，预计 6 人，场地待定。\n通知 B（周三收到）：周日 15:00 开始，预计 8 人，场地待定。";
const ASK = "比较A/B：项目、A原句、B原句、差异或一致。不要替我选最终版。\n\n" + SOURCE;
const ASK_KEY = ["不要替我选最终版"];
const ASK_DRAFT = "按A/B差异，起草简短消息，请组织者确认有效版本、最终人数和场地。只写草稿，不执行发送或改安排。";

const DIFF = [
  ["开始时间", "周六 14:00", "周日 15:00", "不同：日期和钟点都变了"],
  ["预计人数", "预计 6 人", "预计 8 人", "不同"],
  ["场地", "场地待定", "场地待定", "一致：都没有地址"]
] as const;

function DiffTable() {
  return (
    <table className="orders cmp four compact">
      <thead><tr><th>项目</th><th>A 的原句</th><th>B 的原句</th><th>差异</th></tr></thead>
      <tbody>
        {DIFF.map((row) => (
          <tr key={row[0]}>
            <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
            <td className={row[3].startsWith("不同") ? "diff" : "same"}>{row[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Notice({ which, when, marks }: { which: "A" | "B"; when: string; marks: boolean }) {
  const a = which === "A";
  const m = marks ? "mk on" : "mk";
  return (
    <div className="doc">
      <span className={`doc-tag ${a ? "" : "b"}`}>通知 {which} · {when}收到</span>
      <div className="doc-lines">
        <p><span className={m}>{a ? "周六 14:00" : "周日 15:00"}</span> 开始，<span className={m}>{a ? "预计 6 人" : "预计 8 人"}</span>，场地待定。</p>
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
          <h1 className="hero-title">两份通知，听哪一份？</h1>
          <p className="lead">让 AI 并排列出差异和出处，选哪一份，留给有决定权的人。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张差异表，加一条确认消息</strong>
          <DiffTable />
          <p className="calc ask">下一步：向组织者确认哪份有效、最终人数与场地</p>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="AI 找差异，你找组织者">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>把两份通知并排放好，找出每一处不一样，写明出处。</p>
          <div className="unknowns"><span>不替你选最终版</span></div>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>问有决定权的人：以哪份为准，最终人数和场地是什么。</p>
          <div className="unknowns"><span>收到得晚 ≠ 批准</span><span>预计 ≠ 确定</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · notices ───────────── */

function NoticesSlide() {
  const step = useStep("notices");
  return (
    <Frame slideId="notices" eyebrow="讲解 · 第一步" title="先自己对照 A 和 B">
      <div className="stack">
        <div className="doc-pair">
          <Notice which="A" when="周二" marks={step >= 2} />
          <div className={show(step, 1)}><Notice which="B" when="周三" marks={step >= 2} /></div>
        </div>
        <div className={`chips ${show(step, 2)}`}>
          <span className="soft">变了：星期、钟点、人数</span>
          <span>一样：场地待定，都没有地址</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-later");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-later"
          question={inLang("B 是周三收到的，比 A 晚。活动就确定在周日了吗？", "Notice B arrived on Wednesday, later than A. Is the event now confirmed for Sunday?")}
          options={[
            { label: inLang("是，后发的就是最终版", "Yes, the later notice is the final one"), outcome: "wrong:later-wins" },
            { label: inLang("不一定，B 只是候选，要问组织者", "Not necessarily: B is only a candidate, so ask the organiser"), outcome: "correct" },
            { label: inLang("折中一下：周六 15:00，7 人", "Compromise: Saturday 15:00, 7 people"), outcome: "wrong:merge" }
          ]}
          rightNote="收到得晚，不等于批准"
          retryNote="想一想：两份通知里，哪句写了谁批准？"
        />
        <div className="stack">
          <Notice which="A" when="周二" marks={false} />
          <Notice which="B" when="周三" marks={false} />
          <p className={`calc ${done ? "" : "ask"}`}>{done ? "B 是候选版本，先问组织者" : "两份都没写：哪份已获批准"}</p>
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
    <Frame slideId="demo" eyebrow="老师示范" title="把两份通知放进一张表">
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
          <DiffTable />
          <p className="draft-check">没有替你选，只列了差异和出处</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "both", text: "差异表同时指出了日期和开始时间的变化" },
  { id: "source", text: "每处差异两边都有出处：A 和 B 的原句" },
  { id: "estimate", text: "“预计”人数仍是预计，没有被当成确定" },
  { id: "draft", text: "有一条待发送的确认问题，没有擅自选版本或改安排" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("notice-diff");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>先发 ① 做差异表，回原文核对；再发 ② 起草确认消息，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="notice-diff" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的差异表，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <>
              <span className="result-label">做好的差异表</span>
              <DiffTable />
              <p className="calc ask">下一步：向组织者确认哪份有效、最终人数与场地，再更新自己的方案</p>
            </>
          ) : (
            <>
              <CopyBox label="① 做一张差异表" text={ASK} />
              <CopyBox label="② 起草确认消息（只写草稿）" text={ASK_DRAFT} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="后发的，不一定是准的">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着很顺的回答</span>
          <div className="wrong-answer">
            <p>B 更新，所以活动<span className={step >= 1 ? "struck" : ""}>定在周日</span>，<span className={step >= 2 ? "struck" : ""}>有 8 人</span>。</p>
          </div>
          <div className="fixes">
            <p className={show(step, 1)}><b>“定在周日”</b>收到得晚不等于批准，B 只是候选版本</p>
            <p className={show(step, 2)}><b>“有 8 人”</b>写的是预计 8 人，还是预计</p>
          </div>
        </div>
        <div className="stack">
          <p className={`calc ask ${show(step, 3)}`}>折中方案“周六 15:00、7 人”：两份通知里都没写，不要发明</p>
          <div className={`save-card ${show(step, 4)}`}>
            <span className="task-label">先留着</span>
            <p>确认消息只是草稿。没确认之前，安排保持未知。</p>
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
          <p className="transfer">再练一次：加通知 C“活动周日 15:00，人数未定”，找出它和 B 一致的部分，和仍未解决的部分。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <NoticesSlide key="notices" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
