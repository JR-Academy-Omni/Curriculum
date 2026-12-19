import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ExamQuiz, FlipCard } from "./components/play";
import { CALENDAR, CONTROLS, DOMAINS, EXAM_HINTS, EXAM_ITEMS, MAILBOXES, MOCK_DAYS, OFFICIAL_LINKS, REFUND_LOG, REG_STEPS, STUDY_TIMES } from "./content";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 1 · 这门考试到底考什么. One slide per narration section, same ids and order.

/** The item in focus: the teacher's in class, the learner's own pick as soon as they tap one. */
function useFocus(step: number, spoken: number) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  return [picked ?? spoken, setPicked] as const;
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "70 道题" }, { text: "120 分钟" }, { text: "720 量表分" }, { text: "7 个 domain" }, { text: "CCAR-P" }, { text: "30 天" }];

function RatingPreview() {
  return (
    <div className="preview">
      <span className="preview-title">我的自评表</span>
      {DOMAINS.map((d, i) => (
        <p key={d.no}><span>{d.short}</span><i className={`bar tone-${d.tone}`} data-level={[3, 4, 2, 3, 3, 4, 2][i]} /></p>
      ))}
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-result float ${step >= 2 ? "lit" : ""}`}><div className="shot preview-card"><RatingPreview /></div></div></CoverScene>}
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先把这门考试<br />看清楚</h1>
        <p className="lead cover-in">考什么、怎么算分、怎么报名。看清了，后面 29 天才知道劲往哪儿使。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>只讲一件事</li>
          <li>带走一张自评表</li>
        </ul>
        <div className="cover-result-phone"><div className="preview-card"><RatingPreview /></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · numbers：70 / 120 / 720 ───────────── */

function NumbersSlide() {
  const step = useStep("numbers");
  const spoken = !Number.isFinite(step) ? 0 : step <= 1 ? 0 : step === 2 ? 1 : 2;
  const [now, pick] = useFocus(step, spoken);
  return (
    <Frame slideId="numbers" eyebrow="讲解 · 怎么考，怎么算分" title="三个数字，先搞明白">
      <div className={`nums at-${now}`}>
        <button type="button" className={`num n-coral ${now === 0 ? "on" : ""}`} aria-expanded={now === 0} onClick={() => pick(0)}>
          <span className="num-unit">道题</span>
          <strong>70</strong>
          {now === 0 && <span className="num-more"><span className="dots" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} />)}</span><span className="num-line">60 道计分，10 道不计分。哪 10 道？考场上没有标记，每道都当真的做。</span></span>}
        </button>
        <button type="button" className={`num n-sky ${now === 1 ? "on" : ""}`} aria-expanded={now === 1} onClick={() => pick(1)}>
          <span className="num-unit">分钟</span>
          <strong>120</strong>
          {now === 1 && (
            <span className="num-more">
              <span className="clock">
                <svg viewBox="0 0 120 120" aria-hidden><circle cx="60" cy="60" r="50" className="clock-bg" /><circle cx="60" cy="60" r="50" className="clock-run" pathLength={100} /></svg>
                <span><b>1 分 42 秒</b>一道题平均只有这么多</span>
              </span>
              <span className="num-line">还得先读材料：架构图、日志、评估结果。时间是真的紧。</span>
            </span>
          )}
        </button>
        <button type="button" className={`num n-sun ${now === 2 ? "on" : ""}`} aria-expanded={now === 2} onClick={() => pick(2)}>
          <span className="num-unit">量表分</span>
          <strong>720</strong>
          {now === 2 && (
            <span className="num-more">
              <span className="scale"><span className="scale-bar"><i className="scale-pass" /><i className="scale-pin"><b>720 及格</b></i></span><span className="scale-ends"><span>100</span><span>1000</span></span></span>
              <span className="num-line"><s>答对 72%</s>　它是一条固定的线，过线就行，不跟别人抢名额。</span>
            </span>
          )}
        </button>
      </div>
      <div className={`report-strip ${show(step, 4)}`}>
        <p><b>决定过不过</b>总的量表分，到没到 720</p>
        <p><b>只帮你看弱项</b>每个 domain 答对了百分之多少</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · weights：七根柱子 ───────────── */

function WeightsSlide() {
  const step = useStep("weights");
  const spoken = !Number.isFinite(step) ? 0 : [0, 0, 2, 5, 0, 0][step] ?? 0;
  const [now, pick] = useFocus(step, spoken);
  const lit = (i: number) => (!Number.isFinite(step) || step === 0 || step >= 4 ? true : step === 1 ? i <= 1 : step === 2 ? i >= 2 && i <= 4 : i >= 5);
  const d = DOMAINS[now];
  return (
    <Frame slideId="weights" eyebrow="讲解 · 七个 domain" title="越高的柱子，越值得花时间" tone="night">
      <div className="weights">
        <div className="bars" role="group" aria-label="七个 domain 的权重">
          {DOMAINS.map((x, i) => (
            <button key={x.no} type="button" className={`tower tone-${x.tone} w${x.weight} ${i === now ? "on" : ""} ${lit(i) ? "" : "dim"}`} aria-pressed={i === now} onClick={() => pick(i)}>
              <b>{x.weight}%</b>
              <span className="prism" aria-hidden><i className="top" /><i className="side" /></span>
              <span className="tower-name">{x.short}</span>
            </button>
          ))}
        </div>
        <div className={`domain-panel tone-${d.tone}`} aria-live="polite">
          <span className="domain-no">Domain {d.no} · {d.weight}%</span>
          <h2>{d.zh}</h2>
          <p className="domain-en">{d.en}</p>
          <p className="domain-about">{d.about}</p>
          <p className="domain-days"><b>{d.dayCount} 天</b>{d.days}</p>
        </div>
      </div>
      <p className={`ground ${show(step, 5)}`}><b>地基</b>Foundations 不用先考，但里面的内容默认你都会。明天补。</p>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="他真的挂了吗？">
      <div className="split">
        <ChoiceQuestion
          practiceId="domain-six"
          question={inLang("同事说：“Domain 6 我只答对了 40%，肯定挂了。”他说得对吗？", "A colleague says, \"I only got 40% in Domain 6, so I must have failed.\" Is that right?")}
          options={[
            { label: inLang("对，有一个 domain 没过线，就算挂", "Yes. One weak domain means a fail"), outcome: "wrong:fail" },
            { label: inLang("对，每个 domain 都要答对 72%", "Yes. Every domain needs 72%"), outcome: "wrong:seventy-two" },
            { label: inLang("还说不准，要看总的量表分", "Not yet known. The overall scaled score decides"), outcome: "correct" }
          ]}
          rightNote="对：过不过，只看总的量表分到没到 720"
          retryNote="看看右边那张成绩单，还缺哪个关键的数？"
        />
        <div className="sheet-wrap">
          <div className="score-sheet flip">
            <p className="sheet-name">同事的成绩单</p>
            <div className="sheet-total"><span>总的量表分</span><b>？</b><em>他没说</em></div>
            <div className="sheet-row weak"><span>Domain 6</span><i><u /></i><b>40%</b></div>
            <div className="sheet-row rest"><span>其他六个</span><i /><b>他也没说</b></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：四个选项，一个一个划掉 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [opened, setOpened] = useState<number[]>([]);
  const taught = isClassroom ? (step < 2 ? 0 : step === 2 ? 2 : step === 3 ? 3 : 4) : 0;
  const isOpen = (i: number) => i < taught || opened.includes(i);
  return (
    <Frame slideId="demo" eyebrow="老师演示 · 匠人练习题" title="同一笔退款，执行了两次" compact>
      <div className="demo-grid">
        <div className="log-card">
          <p className="log-head">客服 agent 的日志</p>
          <ol>
            {REFUND_LOG.map((row, i) => (
              <li key={i} className={`${row.hot && step >= 1 ? "hot" : ""} ${i === 4 ? "bad" : ""}`}>
                <span className="log-at">{row.at}</span><code>{row.text}</code><em>{row.note}</em>
              </li>
            ))}
          </ol>
          <p className={`log-sum ${isOpen(3) ? "ok" : ""}`}>{isOpen(3) ? "带上同一个键，钱只退一次" : "钱退了两次"}</p>
        </div>
        <div className="stack">
          <p className="demo-q">Which control should be added first?<small>最该加的控制是哪个？点一个试试</small></p>
          <div className="controls">
            {CONTROLS.map((c, i) => (
              <button key={c.en} type="button" className={`control ${isOpen(i) ? (c.right ? "right" : "out") : ""}`} aria-expanded={isOpen(i)} onClick={() => setOpened((o) => (o.includes(i) ? o : [...o, i]))}>
                <b>{"ABCD"[i]}</b>
                <span><strong>{c.en}</strong><small>{c.zh}</small>{isOpen(i) && <em>{c.why}</em>}</span>
              </button>
            ))}
          </div>
          <p className={`rule-line ${isOpen(3) ? "reveal on" : "reveal"}`}>记住这个套路：<span className="marker">找出起决定作用的那个约束，接受它的代价</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · register：一道门，五步路 ───────────── */

function RegisterSlide() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [box, setBox] = useState<number | null>(null);
  const tried = box === null ? (isClassroom && step >= 2 ? MAILBOXES[3] : null) : MAILBOXES[box];
  return (
    <Frame slideId="register" eyebrow="讲解 · 报名" title="哪个邮箱推得开门？" tone="night">
      <div className="register">
        <div className="gate-side">
          <div className={`gate ${tried ? (tried.open ? "open" : "shut") : ""}`}>
            <div className="gate-in"><b>进来吧</b><span>下面五步，你自己走</span></div>
            <i className="leaf left" aria-hidden /><i className="leaf right" aria-hidden />
            <span className="gate-sign">Partner Academy</span>
          </div>
          <div className="mailboxes" role="group" aria-label="试一个邮箱">
            {MAILBOXES.map((m, i) => <button key={m.label} type="button" className={`mailbox ${tried === m ? (m.open ? "yes" : "no") : ""}`} aria-pressed={tried === m} onClick={() => setBox(i)}>{m.label}</button>)}
          </div>
          <p className="gate-note" aria-live="polite">{!tried ? "点一个邮箱，推一下试试" : tried.open ? "门开了。走匠人通道的同学，我们给你开一个 jiangren.com.au 的邮箱。" : "推不开。个人邮箱注册不了。"}</p>
        </div>
        <ol className="path">
          {REG_STEPS.map((s, i) => (
            <li key={s.title} className={lift(step, 2)}>
              <span className="path-no">{i + 1}</span>
              <p><b>{s.title}</b>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className={`ground ${show(step, 3)}`}><b>说在前头</b>考试费不在课程包价里，你本人在 Pearson 付。过不过，靠你自己。</p>
    </Frame>
  );
}

/* ───────────── 7 · practice：自评表 ───────────── */

const DAYS_TO_AGAIN = 30;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("self-rating");
  const [scores, setScores] = useState<Record<number, number>>({});
  const [time, setTime] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const filled = DOMAINS.filter((d) => scores[d.no]).length;
  const ready = outcome === "correct" || revealed;
  // Weight × distance from 5: the domain where a point of improvement is worth most comes first.
  const order = [...DOMAINS].sort((a, b) => b.weight * (5 - (scores[b.no] ?? 3)) - a.weight * (5 - (scores[a.no] ?? 3)));
  const first = DOMAINS.find((d) => !scores[d.no]) ?? DOMAINS[0];

  const rate = (no: number, n: number) => setScores((s) => ({ ...s, [no]: n }));
  const check = () => {
    if (filled < DOMAINS.length) return submit("wrong:missing");
    if (!time) return submit("wrong:time");
    if (new Set(Object.values(scores)).size === 1 && outcome !== "wrong:same") return submit("wrong:same");
    submit("correct");
  };
  const copy = async () => {
    const today = new Date().toLocaleDateString("zh-CN");
    const text = [`CCAR-P 自评表 · ${today}`, ...DOMAINS.map((d) => `Domain ${d.no} ${d.zh}（${d.weight}%）：${scores[d.no] ?? "-"} 分`), `每天学习的时间：${time ?? "-"}`, `先补：${order.slice(0, 3).map((d) => d.zh).join("、")}`, `${DAYS_TO_AGAIN} 天后再填一次`].join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="给七个 domain 打个分" compact>
      <div className="rating">
        <div className="rate-list">
          <p className="rate-legend"><span><b>1</b>词都不太懂</span><span><b>3</b>碰过，讲着有点虚</span><span><b>5</b>能给同事讲半小时</span></p>
          {DOMAINS.map((d) => (
            <div key={d.no} className={`rate-row tone-${d.tone} ${scores[d.no] ? "done" : ""}`}>
              <p><b>{d.zh}</b><small>{d.ask}</small></p>
              <div className="rate-btns" role="group" aria-label={d.zh}>
                {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={n <= (scores[d.no] ?? 0) ? "on" : ""} aria-pressed={scores[d.no] === n} aria-label={`${d.zh} ${n} 分`} onClick={() => rate(d.no, n)}>{n}</button>)}
              </div>
            </div>
          ))}
        </div>
        <div className="rate-side">
          <p className="side-title">每天几点学？</p>
          <div className="times" role="group" aria-label="每天几点学">
            {STUDY_TIMES.map((t) => <button key={t} type="button" className={time === t ? "on" : ""} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}
          </div>
          {ready ? (
            <>
              <p className="side-title">先补这三个</p>
              <ol className="order">
                {order.slice(0, 3).map((d, i) => <li key={d.no} className={`tone-${d.tone} pop`}><b>{i + 1}</b><span>{d.zh}<small>{d.days} · 权重 {d.weight}%</small></span></li>)}
              </ol>
              <button type="button" className="run-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制我的自评表"}</button>
            </>
          ) : (
            <>
              <p className="rate-count"><b>{filled}</b>/ {DOMAINS.length}</p>
              <button type="button" className="run-btn" onClick={check}>排出我的顺序</button>
              {outcome && <p className="verdict wrong">{outcome === "wrong:missing" ? `还差：${first.zh}` : outcome === "wrong:time" ? "挑一个每天学习的时间" : "全一样就排不出先后，挑一个最怕被追问的调低一分"}</p>}
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · traps ───────────── */

const TRAPS = [
  { tone: "coral", myth: "720 就是答对 72%", truth: "它是量表分", text: "别拿模考正确率去硬算，看总体趋势就行。" },
  { tone: "sky", myth: "每个 domain 都要过线", truth: "只看总分", text: "7% 的 Domain 6，会就行，别花一个礼拜。" },
  { tone: "mint", myth: "考过 Foundations 才能报", truth: "不用先考", text: "但里面的内容你得会，这是两回事。" }
];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  return (
    <Frame slideId="traps" eyebrow="讲解 · 常见的坑" title="这三句话，你信过吗？" tone="night">
      <div className="flips three">
        {TRAPS.map((t, i) => (
          <FlipCard key={t.myth} tone={t.tone} flipped={isClassroom && step >= i}
            front={<><span className="flip-no">{i + 1}</span><span className="flip-big">“{t.myth}”</span><span className="flip-tip">点一下翻过来</span></>}
            back={<><span className="flip-tip">其实</span><span className="flip-big">{t.truth}</span><span className="flip-text">{t.text}</span></>} />
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 9 · quiz ───────────── */

function QuizSlide() {
  return (
    <Frame slideId="quiz" eyebrow="小测 · 匠人练习题" title="三道英文题，热热身" compact>
      <ExamQuiz practiceId="exam-warmup" items={EXAM_ITEMS} hints={EXAM_HINTS} />
    </Frame>
  );
}

/* ───────────── 10 · wrap：30 天日历 ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const [day, setDay] = useState(1);
  const toneOf = (domain: number) => DOMAINS.find((d) => d.no === domain)?.tone ?? "plain";
  const now = CALENDAR[day - 1];
  const domain = DOMAINS.find((d) => d.no === now.domain);
  return (
    <Frame slideId="wrap" eyebrow="小结" title="今天就记三件事">
      <div className="wrap-grid">
        <div className="month">
          <div className="month-days" role="group" aria-label="30 天安排">
            {CALENDAR.map((d, i) => (
              <button key={d.title} type="button" className={`day tone-${toneOf(d.domain)} ${MOCK_DAYS.includes(i + 1) ? "mock" : ""} ${day === i + 1 ? "on" : ""}`} aria-pressed={day === i + 1} aria-label={`第 ${i + 1} 天 ${d.title}`} onClick={() => setDay(i + 1)}>{i + 1}</button>
            ))}
          </div>
          <p className="month-now" aria-live="polite"><b>第 {day} 天</b>{now.title}{domain && <small>{domain.zh}</small>}{MOCK_DAYS.includes(day) && <small>空出两个小时</small>}</p>
          <div className={`official ${show(step, 2)}`}>
            <span>官方原话</span>
            {OFFICIAL_LINKS.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<small>{l.from}</small></a>)}
          </div>
        </div>
        <div className="stack">
          <ol className="recap">
            <li><b>720 不是百分比</b>过不过，只看总的量表分</li>
            <li><b>时间跟着权重走</b>先 Integration，再方案设计</li>
            <li><b>账号今天就去办</b>公司域名邮箱，本人约考，本人付费</li>
          </ol>
          <p className={`tomorrow ${show(step, 2)}`}><b>明天</b>{narration.summary.next.split(" · ")[1]}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />, <NumbersSlide key="numbers" />, <WeightsSlide key="weights" />, <CheckSlide key="check" />, <DemoSlide key="demo" />,
  <RegisterSlide key="register" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizSlide key="quiz" />, <WrapSlide key="wrap" />
];
