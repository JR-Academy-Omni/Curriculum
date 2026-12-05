import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 4). */

const SOURCE = "资料 A：容纳 8 人，场地费 0 元，不允许饮食。\n资料 B：容纳 12 人，每小时 50 元，可带饮料。";
const ASK =
  "6 人用两小时，预算 100 元，饮料可以取消。请先别推荐，按容量、费用和饮食规则整理 A、B。资料没写的，请标为未知。\n\n" + SOURCE;
const ASK_KEY_LINES = ["请先别推荐，按容量、费用和饮食规则整理 A、B", "资料没写的，请标为未知"];
const ASK_FEE = "请把两小时的场地费和剩余预算写出来，附上算式；资料没写的额外费用标为未知。";
const ASK_UNKNOWN = "请逐项写明来自资料 A 还是 B；周六是否空闲、是否需要预约、有没有额外费用，如果没写就说没写。";

const ROWS = [
  ["容量", "8 人", "12 人"],
  ["场地费", "0 元", "每小时 50 元"],
  ["吃喝规则", "不允许饮食", "可带饮料"],
  ["周六空闲吗", "资料没写", "资料没写"]
] as const;

function CompareTable({ upTo = ROWS.length }: { upTo?: number }) {
  return (
    <table className="orders cmp compact">
      <thead><tr><th>项目</th><th>场地 A</th><th>场地 B</th></tr></thead>
      <tbody>
        {ROWS.map((row, i) => (
          <tr key={row[0]} className={i < upTo ? "" : "faded-row"}>
            <td>{row[0]}</td>
            <td className={row[1] === "资料没写" ? "unk" : ""}>{row[1]}</td>
            <td className={row[2] === "资料没写" ? "unk" : ""}>{row[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function VenueCard({ which, text }: { which: "A" | "B"; text: string }) {
  return (
    <div className="doc">
      <span className={`doc-tag ${which === "B" ? "b" : ""}`}>资料 {which}</span>
      <p className="doc-text">{text}</p>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">让 AI 帮你比较两个场地</h1>
          <p className="lead">用同样的项目比两份资料，自己再算一遍费用，没写的事先去问。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张对比表、算式和要问的事</strong>
          <CompareTable />
          <p className="calc">场地 B 两小时：50 × 2 = 100 元</p>
          <p className="calc ask">要去问：周六有没有空、要不要预约、有没有额外费用</p>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="比较时，话分三种">
      <div className="roles three">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">资料写的</span>
          <p>容量、价格、能不能带吃喝。</p>
          <span className="eg">场地 B：每小时 50 元</span>
        </article>
        <article className={`role wash-mint ${show(step, 2)}`}>
          <span className="role-who">算出来的</span>
          <p>两小时的场地费，剩下多少预算。</p>
          <span className="eg">50 × 2 = 100 元</span>
        </article>
        <article className={`role wash-coral ${show(step, 3)}`}>
          <span className="role-who">要去问的</span>
          <p>资料没写的事，不能猜。</p>
          <span className="eg">周六有没有空？</span>
        </article>
      </div>
      <p className="data-note">场地 A 免费，不等于周六有空。</p>
    </Frame>
  );
}

/* ───────────── 3 · sources ───────────── */

function SourcesSlide() {
  const step = useStep("sources");
  return (
    <Frame slideId="sources" eyebrow="讲解 · 第一步" title="先把两份资料摆在一起">
      <div className="doc-pair">
        <VenueCard which="A" text="容纳 8 人，场地费 0 元，不允许饮食。" />
        <div className={show(step, 1)}><VenueCard which="B" text="容纳 12 人，每小时 50 元，可带饮料。" /></div>
      </div>
      <div className={`cond-box ${show(step, 2)}`}>
        <span className="task-label">你的条件</span>
        <div className="chips">
          <span>6 人</span><span>用 2 小时</span><span>预算 100 元</span><span className="soft">饮料可以取消</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-fee");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-fee"
          question={inLang("场地 B 每小时 50 元，用两小时，场地费是多少？", "Venue B costs 50 per hour. What is the venue fee for two hours?")}
          options={[
            { label: inLang("50 元", "50"), outcome: "wrong:hourly" },
            { label: inLang("100 元", "100"), outcome: "correct" },
            { label: inLang("0 元", "0"), outcome: "other" }
          ]}
          rightNote="50 × 2 = 100 元，刚好是预算"
          retryNote="再看一眼：50 元是一个小时"
        />
        <div className="stack">
          <VenueCard which="B" text="容纳 12 人，每小时 50 元，可带饮料。" />
          <p className={`calc ${done ? "" : "ask"}`}>{done ? "50 × 2 = 100 元" : "两小时 = ？"}</p>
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
    <Frame slideId="demo" eyebrow="老师示范" title="把条件说在前面">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <CompareTable />
          <p className="draft-check">周六空闲吗：老老实实写了“资料没写”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "same", text: "两个场地按同一组项目比较：容量、费用、吃喝规则" },
  { id: "fee", text: "两小时费用有算式：B 是 50 × 2 = 100 元，额外费用仍写未知" },
  { id: "ask", text: "选择理由写清楚，周六空闲、预约、额外费用都标为“没写”，要去问" },
  { id: "keep", text: "对比表、算式和要问的问题都存下来，重新打开还在" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("venue-compare");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>按 ①②③ 顺序发给 AI，每次看完回复，再对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="venue-compare" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的对比，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <>
              <CompareTable />
              <p className="calc">A 场地费 0 元；B 两小时 50 × 2 = 100 元</p>
              <p className="calc ask">还要问：周六有没有空、要不要预约、有没有额外费用</p>
            </>
          ) : (
            <>
              <CopyBox label="① 摆成一张表" text={ASK} />
              <CopyBox label="② 算两小时的钱" text={ASK_FEE} />
              <CopyBox label="③ 找出资料没写的事" text={ASK_UNKNOWN} />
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
            <p>
              场地 A 免费，<span className={step >= 2 ? "struck" : ""}>周六直接去就行</span>；场地 B <span className={step >= 1 ? "struck" : ""}>两小时 50 元</span>。
            </p>
          </div>
          <div className="fixes">
            <p className={show(step, 1)}><b>“两小时 50 元”</b>每小时 50 元，两小时是 50 × 2 = 100 元</p>
            <p className={show(step, 2)}><b>“周六直接去”</b>资料没写周六有没有空，要先问</p>
          </div>
        </div>
        <div className="stack">
          <div className={`budget ${show(step, 3)}`}>
            <span className="task-label">预算 100 元</span>
            <div className="budget-track"><div className="budget-fill">场地 B 两小时 100 元</div></div>
            <p>饮料非带不可，就得另外算钱。</p>
          </div>
          <div className={`save-card ${show(step, 4)}`}>
            <span className="task-label">存下来</span>
            <p>对比表、算式和要问的问题，一起存进作品，下次接着用。</p>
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
          <p className="transfer">再练一次：换成 10 人、两小时、预算 150 元，饮料必须带。先自己判断，再让 AI 比较。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <SourcesSlide key="sources" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
