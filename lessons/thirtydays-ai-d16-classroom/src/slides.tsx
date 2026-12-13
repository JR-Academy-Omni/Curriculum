import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 16). */

const SCHEDULE_TEXT = "09:00–10:00 忙\n10:00–11:00 未知\n11:00–12:00 明确空闲";
const ASK =
  "下面是我 2026-10-12（周一，Australia/Brisbane）的日程。请只在明确空闲的 11:00–12:00 里，找一段连续 30 分钟，用来读活动筹备资料。请列出每个候选的开始和结束，比较它们是否都在空档内；只给建议，不要创建事件。\n\n" + SCHEDULE_TEXT;
const ASK_KEY_LINES = ["只在明确空闲的 11:00–12:00 里", "只给建议，不要创建事件"];
const FOLLOW_UP = "如果空闲只缩成 11:00–11:20，仍然需要连续 30 分钟，排得下吗？请不要改我的需求。另外请核对：同一天布里斯班 11:00，悉尼是几点？";

const SLOTS = [
  ["09:00–10:00", "忙", "busy"],
  ["10:00–11:00", "未知", "unknown"],
  ["11:00–12:00", "明确空闲", "free"]
] as const;

function ScheduleTable({ focusUnknown = false }: { focusUnknown?: boolean }) {
  return (
    <table className="orders compact slots">
      <thead><tr><th>时间</th><th>状态</th></tr></thead>
      <tbody>
        {SLOTS.map(([time, label, kind]) => (
          <tr key={time} className={`${kind} ${focusUnknown && kind === "unknown" ? "focus-slot" : ""}`}>
            <td>{time}</td><td>{label}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const CANDIDATES = [
  ["11:00–11:30", "11:00", "11:30", true],
  ["11:30–12:00", "11:30", "12:00", true],
  ["11:45–12:15", "11:45", "12:15", false]
] as const;

function CandidateTable({ upTo }: { upTo: number }) {
  return (
    <table className="orders compact">
      <thead><tr><th>候选</th><th>开始</th><th>结束</th><th>两头都在空档里</th></tr></thead>
      <tbody>
        {CANDIDATES.map(([label, start, end, ok], i) => (
          <tr key={label} className={i < upTo ? (ok ? "kept" : "missing") : "faded-row"}>
            <td>{label}</td><td>{start}</td><td>{end}</td><td>{ok ? "是" : "否：结束超出 12:00"}</td>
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
          <h1 className="hero-title">连接日历找可用时间</h1>
          <p className="lead">昨天你核对了三张活动卡片。今天找半小时：只用确定有空的时间，开始和结束都要在里面。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份只用确定空档的审阅安排</strong>
          <ScheduleTable />
          <p className="suggest">建议：11:00–11:30（布里斯班时间）</p>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="已知空闲，和还不知道的，要分开">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>在已经确定空着的时间里，找一段连续的半小时。</p>
          <div className="unknowns">
            <span>忙</span>
            <span>未知：不能当空闲</span>
            <span>明确空闲：可以用</span>
          </div>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>检查两头：开始在空档里，结束也得在空档里。</p>
          <div className="unknowns"><span>只看起点：不够</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · schedule ───────────── */

function ScheduleSlide() {
  const step = useStep("schedule");
  return (
    <Frame slideId="schedule" eyebrow="讲解 · 第一步" title="先自己读一遍日程">
      <div className="split">
        <div className="stack">
          <ScheduleTable focusUnknown={step >= 1} />
          <p className={`data-note tight ${show(step, 2)}`}>海报上的 10 月 17 日是活动日期，不是你的空闲时间。</p>
        </div>
        <div className="conditions">
          <div className="condition"><span className="condition-label">日期</span><span className="condition-value">2026-10-12（周一）</span></div>
          <div className="condition"><span className="condition-label">时区</span><span className="condition-value">Australia/Brisbane</span></div>
          <div className="condition"><span className="condition-label">要找</span><span className="condition-value">连续 30 分钟，读筹备资料</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-unknown");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-unknown"
          question={inLang("10:00–11:00 这一段日历上没写任何安排，你能把半小时排在这里吗？", "Nothing is written in the calendar for 10:00–11:00. Can you schedule the half hour there?")}
          options={[
            { label: inLang("能，没写就是空着", "Yes, nothing written means free"), outcome: "wrong:unknown" },
            { label: inLang("先别排，不知道有没有空", "Not yet, we do not know if it is free"), outcome: "correct" },
            { label: inLang("能，只要 10:30 前结束", "Yes, if it ends before 10:30"), outcome: "other" }
          ]}
          rightNote="未知不是空闲，要先确认"
          retryNote="再看一眼日程，这一段写的是什么状态？"
        />
        <ScheduleTable focusUnknown={done} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 找半小时">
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
          <CandidateTable upTo={step >= 3 ? 3 : 2} />
          <p className={`draft-check ${show(step, 3)}`}>起点在空档里还不够，终点也得在</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "unknown", text: "10:00–11:00 没有被当成空闲，只在 11:00–12:00 里找" },
  { id: "edge", text: "每个候选的开始和结束，你都对过，两头都在空档里" },
  { id: "short", text: "空档缩成 20 分钟后，AI 说排不下，没有硬挤到 11:30" },
  { id: "zone", text: "日期和时区还在：2026-10-12，布里斯班 11:00 是悉尼 12:00" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("review-slot");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">在你用的 AI 对话里做（CareerOS 里也能做）</span>
            <p>先发 ①，拿到回复后发 ② 缩短空档再问一句，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="review-slot" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的审阅安排，对照日程核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap">
              <span className="result-label">做好的审阅安排</span>
              <ScheduleTable />
              <p className="suggest">建议：11:00–11:30（布里斯班时间），只存建议，不创建日程</p>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到回复后，追问这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="排不下，就说排不下">
      <div className="split">
        <div className="stack">
          <span className="result-label">空闲只剩 11:00–11:20，AI 却这样回答</span>
          <div className="wrong-answer">
            <p>那就 <span className={step >= 1 ? "struck" : ""}>11:00–11:30</span> 吧，差一点而已。</p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>20 分钟</b>比 30 分钟少 10 分钟，不叫差一点</p>
            <p><b>正确回答</b>没有合适的时段，请另找已知空档</p>
          </div>
        </div>
        <div className="stack">
          <div className={`zone-card ${show(step, 2)}`}>
            <span className="task-label">两地时间</span>
            <p className="zone-line"><b>布里斯班 11:00</b><span>→</span><b>悉尼 12:00</b></p>
            <p className="zone-note">2026-10-12 同一天；换了日期要重新核对</p>
          </div>
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">存下来</span>
            <p>你的版本和“我核对了开始和结束”这一句，一起存进作品。只存建议，不创建日程。</p>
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
          <p className="transfer">再练一次：空档缩成 11:00–11:20，仍要连续 30 分钟；再换到 2026-12-14，核对两地时间。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ScheduleSlide key="schedule" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
