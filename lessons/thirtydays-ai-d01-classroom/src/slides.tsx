import { type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { useLesson, useStep } from "./lessonContext";

/** The site language the classroom opened this lesson in (`?lang=`); a lesson opened on its own is Chinese. */
const LANG: "zh" | "en" = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "zh";
/** Picks the text for the learner's language. */
const inLang = (zh: string, en: string) => (LANG === "en" ? en : zh);

const asset = (path: string) => new URL(path, window.location.href).href;

function Frame({ slideId, eyebrow, title, tone = "canvas", children }: {
  slideId: string; eyebrow: string; title?: string; tone?: "canvas" | "coral" | "sky" | "mint" | "sunshine"; children: ReactNode;
}) {
  return (
    <main className={`slide tone-${tone}`} data-deck-page data-slide={slideId}>
      <header className="slide-head">
        <img className="brand-logo" src={asset("brand/logo-zh-full.svg")} alt="匠人学院" />
        <span className="course-chip">{narration.course} · Day 1</span>
      </header>
      <section className="slide-body">
        <span className="eyebrow">{eyebrow}</span>
        {title && <h1 className="slide-title">{title}</h1>}
        {children}
      </section>
    </main>
  );
}

const show = (step: number, at: number) => (step >= at ? "reveal on" : "reveal");

/* The lesson's own material: the practice conditions, the two requests, and the finished plan. */

const CONDITIONS = [
  { label: "什么时候吃", value: "周六 18:00–20:00" },
  { label: "几个人", value: "你和 5 位朋友，一共 6 人" },
  { label: "预算", value: "100 澳元（食材、饮料和餐具）" },
  { label: "在哪里", value: "在家，已有基本调味料" },
  { label: "饮食要求", value: "1 人不吃肉；过敏情况还没确认", open: true }
];

const ASK_DRAFT =
  "周六 18:00–20:00，我想和 5 位朋友在家吃饭，一共 6 人。聚餐预算 100 澳元（包括食材、饮料和餐具），其中 1 人不吃肉，家里有基本调味料，过敏情况还没问。请按 6 位用餐者给我一个简单菜单、购物清单和准备时间表。把需要我确认的事情列出来；价格请标为估算。";
const ASK_KEY_LINES = ["把需要我确认的事情列出来", "价格请标为估算"];
const ASK_REVISE =
  "想做容易准备的家常菜：米饭、豆腐蘑菇炒蔬菜，鸡肉单独做。请按这个方向修改清单。过敏情况我还没确认；不吃肉的朋友是否接受其他食材，也要先问。";

const SHOPPING = [
  ["大米", "1 千克", 3],
  ["豆腐", "800 克", 8],
  ["蘑菇", "500 克", 12],
  ["混合蔬菜", "约 1 千克", 14],
  ["鸡肉", "500 克", 15],
  ["饮料", "2 升", 12],
  ["纸杯等餐具", "一包", 6],
  ["备用", "—", 30]
] as const;

const TIMETABLE = [
  ["17:15 前", "买齐食材，确认饮食要求和过敏情况"],
  ["17:15–18:00", "洗菜、煮饭，素菜和鸡肉分开做"],
  ["18:00–19:00", "开饭"],
  ["19:00–19:45", "一起聊天"],
  ["19:45–20:00", "一起收拾"]
] as const;

function Highlighted({ text, marks, on }: { text: string; marks: string[]; on: boolean }) {
  if (!on) return <>{text}</>;
  const pattern = new RegExp(`(${marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return <>{text.split(pattern).map((part, i) => (marks.includes(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>))}</>;
}

/** Copies through the Clipboard API when allowed, otherwise by selecting a hidden field. */
function CopyBox({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="copy-box">
      <div className="copy-head">
        <span className="task-label">{label}</span>
        <button type="button" className="copy-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制"}</button>
      </div>
      <p className="copy-text">{text}</p>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">用 AI 帮你安排一顿朋友聚餐</h1>
          <p className="lead">把条件告诉 AI，让它排出菜单、购物清单和时间表；再由你核对价格、饮食要求和时间。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份可以照着准备的朋友聚餐计划</strong>
          <ul>
            <li><b>吃什么</b>米饭、豆腐蘑菇炒蔬菜，鸡肉单独做</li>
            <li><b>买什么</b>8 项清单，合计 100 澳元</li>
            <li><b>几点做什么</b>17:15 开始准备，18:00 开饭</li>
            <li><b>先问朋友</b>过敏、饮食要求、饮料口味</li>
          </ul>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · roles ───────────── */

function RolesSlide() {
  const step = useStep("roles");
  return (
    <Frame slideId="roles" eyebrow="讲解" title="AI 出草稿，你来拍板">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">AI 来做</span>
          <p>根据人数、预算和饮食要求，排出菜单、购物清单和时间表。</p>
        </article>
        <article className={`role wash-coral ${show(step, 2)}`}>
          <span className="role-who">你来做</span>
          <p>确认朋友的饮食限制，核对商品价格，决定最后买什么。</p>
          <div className="unknowns">
            <span>AI 不知道：朋友有没有过敏</span>
            <span>AI 不知道：你家附近的实际价格</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · conditions ───────────── */

function ConditionsSlide() {
  const step = useStep("conditions");
  return (
    <Frame slideId="conditions" eyebrow="讲解 · 第一步" title="先把条件写下来">
      <div className="conditions">
        {CONDITIONS.map((item) => (
          <div key={item.label} className={`condition ${item.open && step >= 2 ? "open" : ""}`}>
            <span className="condition-label">{item.label}</span>
            <span className={`condition-value ${show(step, 1)}`}>{item.value}</span>
          </div>
        ))}
      </div>
      <p className={`data-note ${show(step, 2)}`}>不知道的事写“还没确认”，别替朋友编答案。</p>
    </Frame>
  );
}

/* ───────────── exercise state shared by the question and the task ───────────── */

function usePractice(practiceId: string) {
  const { practiceCommand, reportPractice } = useLesson();
  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState<PracticeOutcome | null>(null);
  const revealed = practiceCommand?.practiceId === practiceId && practiceCommand.state === "revealed";
  const submit = (next: PracticeOutcome) => {
    const nextAttempt = attempt + 1;
    setAttempt(nextAttempt);
    setOutcome(next);
    reportPractice(practiceId, next, nextAttempt);
  };
  return { attempt, outcome, revealed, submit };
}

/* ───────────── 4 · check (课堂提问) ───────────── */

function CheckSlide() {
  const { outcome, revealed, submit, attempt } = usePractice("check-servings");
  const [picked, setPicked] = useState<number | null>(null);
  const options = [
    { people: 5, outcome: "wrong:forgot-self" as const },
    { people: 6, outcome: "correct" as const },
    { people: 7, outcome: "other" as const }
  ];
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <div className="stack">
          <p className="question">{inLang("你请 5 位朋友来家里吃饭，菜要按几个人准备？", "You are having 5 friends over for dinner. How many people should the plan cover?")}</p>
          <div className="choices" role="group" aria-label={inLang("菜要按几个人准备？", "How many people should the plan cover?")}>
            {options.map((option) => {
              const state = done && option.outcome === "correct" ? "right" : picked === option.people ? (option.outcome === "correct" ? "right" : "wrong") : "";
              return (
                <button key={option.people} type="button" className={`choice ${state}`} disabled={done}
                  onClick={() => { setPicked(option.people); submit(option.outcome); }}>
                  {inLang(`${option.people} 个人`, `${option.people} people`)}
                </button>
              );
            })}
          </div>
          {attempt > 0 && !done && <p className="verdict wrong">还不对，再数一遍：朋友，加上谁？</p>}
          {done && <p className="verdict right">6 人：5 位朋友 + 你自己</p>}
        </div>
        <div className="people" aria-hidden>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={`person ${i === 5 ? "you" : ""} ${done || i < 5 ? "on" : ""}`}>{i === 5 ? "你" : `朋友 ${i + 1}`}</span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (老师演示) ───────────── */

function useTypewriter(text: string, active: boolean, instant: boolean) {
  const [count, setCount] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) { setCount(text.length); return; }
    if (!active) { setCount(0); return; }
    setCount(0);
    const timer = window.setInterval(() => setCount((n) => (n >= text.length ? n : n + 2)), 45);
    return () => window.clearInterval(timer);
  }, [active, instant, text]);
  return text.slice(0, count);
}

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK_DRAFT, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把条件发给 AI">
      <div className="split">
        <div className="stack">
          <div className="chat">
            <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
            <p className="chat-text">
              {step >= 1 ? <Highlighted text={ASK_DRAFT} marks={ASK_KEY_LINES} on={step >= 1} /> : typed}
              <i className={step === 0 ? "caret" : "caret off"} />
            </p>
          </div>
          <div className={`tips ${show(step, 1)}`}>
            <p><b>列出要我确认的事</b>它不知道的，交还给你</p>
            <p><b>价格标为估算</b>不是报价，买前看实际价格</p>
          </div>
        </div>
        <div className={`draft ${show(step, 2)}`}>
          <span className="result-label">AI 的草稿 · 先看这一处</span>
          <ul>
            <li>主食：米饭</li>
            <li className="checked">大家一起吃：豆腐、蘑菇和时蔬炒菜</li>
            <li>另做：鸡肉单独准备</li>
            <li>饮料：2 升</li>
          </ul>
          <p className="draft-check">不吃肉的朋友：有米饭 + 一道完整的素菜，不是只有配菜</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (你来做) ───────────── */

const CHECKS = [
  { id: "servings", text: "按 6 人份准备，菜单和人数对得上" },
  { id: "veg-side", text: "不吃肉的朋友有主食和一道完整的素菜" },
  { id: "over-budget", text: "金额加上备用金不超过 100 澳元，价格标为估算" },
  { id: "allergy", text: "过敏情况写成“待确认”，没有写成“没有过敏”" }
] as const;

function PracticeSlide() {
  const { isClassroom, phone } = useLesson();
  // In the website classroom the 动手区 beside the slide sends to 匠人 AI; nothing to copy out.
  const handsOn = isClassroom && !phone;
  const { outcome, revealed, submit } = usePractice("dinner-plan");
  const [ticked, setTicked] = useState<string[]>([]);
  const [missed, setMissed] = useState<string | null>(null);
  const passed = outcome === "correct";
  const done = passed || revealed;

  const tick = (id: string) => {
    if (done) return;
    const next = ticked.includes(id) ? ticked.filter((item) => item !== id) : [...ticked, id];
    setTicked(next);
    if (missed === id) setMissed(null);
    if (next.length === CHECKS.length) submit("correct");
  };
  const notYet = (id: string) => {
    if (done) return;
    setTicked((previous) => previous.filter((item) => item !== id));
    setMissed(id);
    submit(`wrong:${id}`);
  };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>{handsOn ? "在右边动手区发 ①（已经帮你填好），拿到回复后再发 ②，然后对照下面四条。" : "先发 ①，拿到回复后再发 ②，然后对照下面四条。"}</p>
          </div>
          <ul className="checklist" aria-label="检查四条">
            {CHECKS.map((item) => {
              const isTicked = done || ticked.includes(item.id);
              return (
                <li key={item.id} className={`${isTicked ? "ticked" : ""} ${missed === item.id ? "missed" : ""}`}>
                  <button type="button" className="tick" aria-pressed={isTicked} disabled={done} onClick={() => tick(item.id)}>
                    {isTicked ? "✓" : ""}
                  </button>
                  <span>{item.text}</span>
                  {!isTicked && <button type="button" className="not-yet" onClick={() => notYet(item.id)}>没做到</button>}
                </li>
              );
            })}
          </ul>
          {missed && !done && <p className="verdict wrong">按老师说的让 AI 改一次，改好了再打勾{isClassroom ? "" : ""}</p>}
          {passed && <p className="verdict right">四条都做到了，这份计划可以用了</p>}
          {revealed && !passed && <p className="verdict right">右边是做好的计划，照着四条练习核对</p>}
        </div>
        <div className="stack">
          {revealed && !passed ? (
            <div className="result-wrap">
              <span className="result-label">做好的计划 · 购物清单</span>
              <ShoppingTable compact />
            </div>
          ) : (
            <>
              <CopyBox label={handsOn ? "① 动手区里已经填好这段，直接发送" : "① 先发这段"} text={ASK_DRAFT} />
              <CopyBox label={handsOn ? "② 拿到回复后，在动手区再发这段" : "② 拿到回复后，再发这段"} text={ASK_REVISE} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function ShoppingTable({ compact, upTo = SHOPPING.length }: { compact?: boolean; upTo?: number }) {
  const total = SHOPPING.slice(0, upTo).reduce((sum, row) => sum + row[2], 0);
  return (
    <table className={`orders ${compact ? "compact" : ""}`}>
      <thead><tr><th>商品</th><th>数量</th><th>估算</th></tr></thead>
      <tbody>
        {SHOPPING.map((row, i) => (
          <tr key={row[0]} className={i < upTo ? "kept" : ""}>
            <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]} 澳元</td>
          </tr>
        ))}
        <tr className="total"><td>合计</td><td /><td>{total} 澳元</td></tr>
      </tbody>
    </table>
  );
}

function useCount(target: number, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) { setN(0); return; }
    setN(0);
    const timer = window.setInterval(() => setN((v) => (v >= target ? v : v + 1)), 380);
    return () => window.clearInterval(timer);
  }, [active, target]);
  return n;
}

function VerifySlide() {
  const step = useStep("verify");
  const added = useCount(SHOPPING.length, step === 0);
  const upTo = step >= 1 ? SHOPPING.length : added;
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="AI 算的，你来核对">
      <div className="split">
        <div className="stack">
          <span className="result-label">① 用计算器加一遍</span>
          <ShoppingTable compact upTo={upTo} />
          <p className={`sum ${upTo === SHOPPING.length ? "on" : ""}`}>3 + 8 + 12 + 14 + 15 + 12 + 6 + 30 = 100</p>
        </div>
        <div className="stack">
          <div className={show(step, 1)}>
            <span className="result-label">② 从开饭时间倒着排</span>
            <ol className="timeline">
              {TIMETABLE.map(([time, what]) => (
                <li key={time} className={time.startsWith("18:00") ? "anchor" : ""}><b>{time}</b><span>{what}</span></li>
              ))}
            </ol>
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">③ 存下来</span>
            <p>存进备忘录，末尾写一句你检查过什么；关掉再打开，确认还在。</p>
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
          <p className="transfer">再练一次：8 个人，预算 140 澳元，2 人不吃肉，请 AI 改计划。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <RolesSlide key="roles" />,
  <ConditionsSlide key="conditions" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
