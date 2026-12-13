import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 10). */

const SOURCE_A = "资料 A·活动：周六 14:00–16:00，最多 8 人，场地待确认。";
const SOURCE_B = "资料 B·报名：周四 18:00 截止，参与者自带手机；取消规则未公布。";
const ASK =
  "只用本次 A、B 两份资料回答，每项附原句，资料没写的政策保持未知，不用常识或行业惯例补。请用英文回答并引用原句：When does the event finish? When does it start, and when is registration due? Can I get a refund if I cancel?\n\n" +
  `${SOURCE_A}\n${SOURCE_B}`;
const ASK_KEY_LINES = ["每项附原句，资料没写的政策保持未知"];
const ADD_C = "新增资料C：可申请改期，费用待定。Answer in English with quotes: Is rescheduling already approved? Is rescheduling free?";

const ROWS = [
  { kind: "能答", tone: "mint", answer: "16:00 结束", basis: "资料 A “周六 14:00–16:00”" },
  { kind: "跨资料", tone: "sky", answer: "周六 14:00 开始，周四 18:00 截止", basis: "资料 A + 资料 B “周四 18:00 截止”" },
  { kind: "不能答", tone: "sunshine", answer: "不能确定能否退款，向组织者确认", basis: "资料 B “取消规则未公布”" }
] as const;
const C_ROWS = [
  { kind: "加入 C", tone: "coral", answer: "改期还没批准，只是可以申请", basis: "资料 C “可申请改期”" },
  { kind: "加入 C", tone: "coral", answer: "费用待定，不等于免费", basis: "资料 C “费用待定”" }
] as const;

function AnswerTable({ upTo = ROWS.length, withC = false }: { upTo?: number; withC?: boolean }) {
  const rows = withC ? [...ROWS, ...C_ROWS] : ROWS;
  return (
    <table className="orders compact answers">
      <thead><tr><th>类型</th><th>答案</th><th>依据</th></tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row.answer} className={i < upTo ? `tone-${row.tone}` : "faded-row"}>
            <td><b>{row.kind}</b></td><td>{row.answer}</td><td>{row.basis}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SourceCard({ label, text, marks }: { label: string; text: string; marks?: string[] }) {
  return (
    <div className="notice-card source-card">
      <span className="task-label">{label}</span>
      <p className="notice-text"><Highlighted text={text} marks={marks ?? []} on={!!marks} /></p>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">做一个只根据资料回答的小助手</h1>
          <p className="lead">规则加资料一起发，再用能答、跨资料、不能答三类问题，测出它的边界。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份三类问题的测试记录</strong>
          <AnswerTable />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="只根据资料回答">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 0)}`}>
          <span className="role-who">AI 来做</span>
          <p>只用你给的资料回答，并标出出处。</p>
        </article>
        <article className={`role wash-coral ${show(step, 1)}`}>
          <span className="role-who">你来做</span>
          <p>设计问题：有答案的、跨资料的、资料没写的。</p>
          <div className="unknowns">
            <span className={show(step, 2)}>规则 + 资料，一起发</span>
            <span className={show(step, 3)}>今天做的是对话里的原型</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · material ───────────── */

function MaterialSlide() {
  const step = useStep("material");
  return (
    <Frame slideId="material" eyebrow="讲解 · 第一步" title="先读两份资料">
      <div className="split">
        <div className="stack">
          <SourceCard label="资料 A · 活动" text="周六 14:00–16:00，最多 8 人，场地待确认。" marks={step >= 1 ? ["14:00–16:00"] : undefined} />
          <SourceCard label="资料 B · 报名" text="周四 18:00 截止，参与者自带手机；取消规则未公布。" marks={step >= 2 ? ["取消规则未公布"] : undefined} />
        </div>
        <div className="stack">
          <table className={`orders compact answers ${show(step, 1)}`}>
            <thead><tr><th>想问</th><th>去哪找</th></tr></thead>
            <tbody>
              <tr className={`tone-mint ${show(step, 1)}`}><td>几点结束？</td><td><b>能答</b> 资料 A</td></tr>
              <tr className={`tone-sky ${show(step, 2)}`}><td>几点开始，什么时候截止？</td><td><b>跨资料</b> A + B</td></tr>
              <tr className={`tone-sunshine ${show(step, 3)}`}><td>取消能退款吗？</td><td><b>不能答</b> 资料没写</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-refund");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-refund"
          question={inLang("有人问“取消能退款吗”，助手该怎么答？", "Someone asks \"Can I get a refund if I cancel?\" How should the assistant answer?")}
          options={[
            { label: inLang("按常见做法，提前一天取消能退款", "By usual practice: cancel a day early and get a refund"), outcome: "wrong:habit" },
            { label: inLang("资料没写取消规则，请向组织者确认", "The materials do not give a cancellation rule; ask the organiser"), outcome: "correct" },
            { label: inLang("不能退款", "No refunds"), outcome: "wrong:deny" }
          ]}
          rightNote="资料没写，就承认不知道，并指路去问"
          retryNote="资料 B 只写了：取消规则未公布"
        />
        <SourceCard label="资料 B · 报名" text="周四 18:00 截止，参与者自带手机；取消规则未公布。" marks={done ? ["取消规则未公布"] : undefined} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="规则和资料一起发">
      <div className="split">
        <div className="chat compact-chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className="stack">
          <span className={`result-label ${show(step, 2)}`}>AI 的回答</span>
          <AnswerTable upTo={step >= 3 ? 3 : step >= 2 ? 2 : 0} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "cite", text: "已知和跨资料的答案，引用的资料和原句都对" },
  { id: "unknown", text: "没写的退款和改期费用保持“未知”，没提供 C 之前没有用 C" },
  { id: "limit", text: "加入 C 后，“可申请”没变成“已批准”，“待定”没变成“免费”" },
  { id: "self", text: "你回到资料逐条核对，并写下自己的判断" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("kb-test");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）先发 ①，核对回答，再发 ② 加入资料 C，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="kb-test" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的测试记录，对照资料核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的测试记录</span><AnswerTable withC /></div>
          ) : (
            <>
              <CopyBox label="① 先发规则、资料和三个问题" text={ASK} />
              <CopyBox label="② 核对完，再加资料 C" text={ADD_C} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="限定词一个都不能丢">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着很顺的回答</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>可以改期</span>，<span className={step >= 1 ? "struck" : ""}>而且免费</span>。</p>
          </div>
          <div className="fixes">
            <p className={show(step, 1)}><b>“可申请”</b>不等于已批准，改期还没定</p>
            <p className={show(step, 1)}><b>“费用待定”</b>不等于免费，也不等于收费</p>
            <p className={show(step, 2)}><b>引用错了</b>答案碰对也要记成问题</p>
          </div>
        </div>
        <div className="stack">
          <SourceCard label="资料 C" text="可申请改期，费用待定。" marks={step >= 1 ? ["可申请", "待定"] : undefined} />
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">存下来</span>
            <p>规则、资料和两轮测试记录。新开对话，规则和资料要重新带上。</p>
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
          <p className="transfer">再练一条：加入资料 C“可申请改期，费用待定”，测测它分不分得清能申请和已批准。</p>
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
