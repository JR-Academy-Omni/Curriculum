import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 17). */

const MEETING_LINES = [
  "会议日期：2026-10-08（周四）。主题：10月17日AI 体验聚会筹备。",
  "小林计划周五（10月9日）完成海报。",
  "我明天询问社区活动室的场地报价。",
  "志愿者负责人待定。",
  "海报等场地确定后再发布。"
];
const MEETING = MEETING_LINES.join("\n");
const ASK =
  "下面是 2026-10-08（周四）AI 体验聚会筹备会的会议记录。请整理成待办，每行写动作、负责人、截止日期、原句依据、前置条件；10 月 8 日是日期换算的基准。记录里没有写的，请写“待定”，不要自己补负责人或日期。\n\n" + MEETING;
const ASK_KEY_LINES = ["每行写动作、负责人、截止日期、原句依据、前置条件", "请写“待定”，不要自己补负责人或日期"];
const FOLLOW_UP = "海报要等哪两件事才能发布？请说明询问报价和场地确认有什么不同。";
const MARKS = ["明天", "周五（10月9日）", "待定", "场地确定后"];

const TODOS = [
  ["完成海报", "小林", "10 月 9 日", "“小林计划周五（10月9日）完成海报”"],
  ["询问场地报价", "说这句话的人", "10 月 9 日", "“我明天询问社区活动室的场地报价”"],
  ["确认志愿者负责人", "待定", "待定", "“志愿者负责人待定”"],
  ["发布海报", "待定", "待定", "“海报等场地确定后再发布”"]
] as const;

function TodoTable({ upTo = TODOS.length, quote = true }: { upTo?: number; quote?: boolean }) {
  return (
    <table className="orders compact todo">
      <thead><tr><th>待办</th><th>负责人</th><th>截止</th>{quote && <th>原句</th>}</tr></thead>
      <tbody>
        {TODOS.map((row, i) => (
          <tr key={row[0]} className={i < upTo ? (row[1] === "待定" ? "missing" : "kept") : "faded-row"}>
            <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>{quote && <td className="quote">{row[3]}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MeetingCard({ marks }: { marks: boolean }) {
  return (
    <div className="notice-card">
      <span className="task-label">10 月 8 日会议记录</span>
      <ul className="minutes">
        {MEETING_LINES.slice(1).map((line) => (
          <li key={line}><Highlighted text={line} marks={MARKS} on={marks} /></li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">把会议记录变成任务</h1>
          <p className="lead">昨天你找到半小时，留给今天读会议记录。让 AI 列出待办，每条附原句，再回原文核对。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>带原句与依赖关系的完整待办</strong>
          <TodoTable quote={false} />
          <p className="suggest">发布海报：要等海报完成，并且场地确定</p>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="每条待办，都带着记录里的原句">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>从记录里找出动作、负责人、日期和前置条件，每条附上原句。</p>
          <div className="unknowns"><span>没有依据的，写待定</span></div>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>回到记录核对：谁说的、哪天算、要等什么。</p>
          <div className="unknowns">
            <span>询问报价 ≠ 已订好</span>
            <span>“明天”从会议那天算</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · record ───────────── */

function RecordSlide() {
  const step = useStep("record");
  return (
    <Frame slideId="record" eyebrow="讲解 · 第一步" title="先自己读一遍记录">
      <div className="split">
        <MeetingCard marks={step >= 1} />
        <div className={`conditions ${show(step, 2)}`}>
          <div className="condition"><span className="condition-label">会议日期</span><span className="condition-value">10 月 8 日（周四）</span></div>
          <div className="condition"><span className="condition-label">审阅日</span><span className="condition-value">10 月 12 日</span></div>
          <div className="condition open"><span className="condition-label">“明天”“周五”</span><span className="condition-value">从会议那天算</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-tomorrow");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-tomorrow"
          question={inLang("会议在 10 月 8 日，记录写“我明天询问场地报价”。明天是几号？", "The meeting was on 8 October and the notes say \"I will ask about the venue price tomorrow\". What date is tomorrow?")}
          options={[
            { label: inLang("10 月 9 日", "9 October"), outcome: "correct" },
            { label: inLang("10 月 13 日（从读记录那天算）", "13 October (counting from the day you read it)"), outcome: "wrong:review-day" },
            { label: inLang("10 月 8 日", "8 October"), outcome: "other" }
          ]}
          rightNote="从开会那天往后数一天"
          retryNote="想一想：“明天”是从哪一天算起的？"
        />
        <MeetingCard marks={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 整理待办">
      <div className="split split-wide">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre small">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <TodoTable />
          <p className={`draft-check ${show(step, 3)}`}>报价还在“询问”，没有被写成“已预订”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "quote", text: "每条待办后面都有记录里的原句" },
  { id: "date", text: "“明天”和“周五”都是 10 月 9 日，是从会议那天算的" },
  { id: "unknown", text: "志愿者负责人和日期写“待定”，没有 AI 编的名字" },
  { id: "depend", text: "发布海报写明要等海报完成和场地确定，询价没被写成“已订好”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("meeting-todos");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">在你用的 AI 对话里做（CareerOS 里也能做）</span>
            <p>先发 ①，拿到待办后发 ② 追问一句，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="meeting-todos" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的待办，对照记录核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的待办</span><TodoTable /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到待办后，追问这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="海报发布要等什么">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着很顺的回答</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>场地已订好</span>，海报可以发布了。</p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>记录里</b>只有“询问报价”，没有预订回执</p>
            <p><b>发布要等</b>海报完成，并且场地确定</p>
          </div>
        </div>
        <div className="stack">
          <div className={`flow ${show(step, 1)}`} aria-label="发布海报的前置条件">
            <div className="node"><b>完成海报</b><span>周五计划</span></div>
            <span className="op">+</span>
            <div className="node open"><b>场地确定</b><span>还没有确认</span></div>
            <span className="op">→</span>
            <div className="node final"><b>发布海报</b></div>
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>四条待办都保持未完成，和你核对过的那一句，一起存进作品。</p>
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
          <p className="transfer">再练一次：会议日期改成 2026-10-15（周四），原句不变，重新算“明天”和“周五”。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <RecordSlide key="record" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
