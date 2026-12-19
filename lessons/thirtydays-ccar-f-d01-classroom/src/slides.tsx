import { type CSSProperties, useEffect, useMemo, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ClassQuestion, ClosingSlide, NextButton, Reply, useStage } from "./components/lesson";
import { BLOCKS, DAYS, DOMAINS, ID_NAME, LINKS, MAILBOXES, PATH, PITS, SCENES, TYPED, blockOf } from "./content";
import { DAY_LABEL, Frame, lift, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ───────────── 1 · 封面 ───────────── */

const ORBIT = [{ text: "60 题" }, { text: "120 分钟" }, { text: "720 分" }, { text: "6 抽 4" }, { text: "5 个域" }, { text: "12 个月" }];

function MiniCalendar() {
  return (
    <div className="mini-cal">
      <div className="mini-cal-top"><b>我的备考日历</b><span>30 天</span></div>
      <div className="mini-cal-grid">
        {range(35).map((i) => {
          const mark = i === 0 ? "today" : i === 25 || i === 27 ? "mock" : i === 34 ? "exam" : "";
          return <span key={i} className={mark}>{i === 25 ? "A" : i === 27 ? "B" : i === 34 ? "考" : i + 1}</span>;
        })}
      </div>
    </div>
  );
}

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night" backdrop={
      <CoverScene orbit={ORBIT}><div className="cover-result float"><div className="shot"><MiniCalendar /></div></div></CoverScene>
    }>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先看清考场<br />再开始备考</h1>
        <p className="lead cover-in">下课时你手里有两样东西：一份自己的备考日历，一张报名清单。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li><li>2 次提问</li><li>动手做 2 件</li>
        </ul>
        <div className="cover-result-phone"><MiniCalendar /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · 三十天 ───────────── */

function RoadSlide() {
  const step = useStep("road");
  const taught = step === 1 ? 2 : step === 2 ? 24 : 1;
  const [day, setDay] = useState(1);
  useEffect(() => setDay(taught), [taught]);
  const block = blockOf(day);
  return (
    <Frame slideId="road" eyebrow="讲解" title="三十天，先把路看清楚">
      <div className="road">
        {DAYS.map((title, i) => {
          const own = blockOf(i + 1);
          return (
            <button key={title} type="button" aria-label={`第 ${i + 1} 天`} aria-pressed={day === i + 1}
              className={`tile b-${own.id}${own.id === block.id ? " same" : ""}${day === i + 1 ? " on" : ""}`} onClick={() => setDay(i + 1)}>{i + 1}</button>
          );
        })}
      </div>
      <div className={`road-now b-${block.id}`} key={day}>
        <span>Day {day}</span><p>{DAYS[day - 1]}</p><em>{block.name}，{block.from === block.to ? "1 天" : `${block.to - block.from + 1} 天`}</em>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 几个数 ───────────── */

function NumbersSlide() {
  const step = useStep("numbers");
  const [score, setScore] = useState(640);
  const passed = score >= 720;
  return (
    <Frame slideId="numbers" eyebrow="讲解" title="先把考试的几个数记住" tone="night">
      <div className="big-numbers">
        <p className="rise"><b>60</b><span>道题</span></p>
        <p className="rise"><b>120</b><span>分钟</span></p>
        <p className="per rise"><b>2</b><span>分钟一题</span></p>
      </div>
      <div className={`score ${lift(step, 2)} ${passed ? "pass" : "fail"}`}>
        <div className="score-top">
          <output>{score}</output>
          <strong>{passed ? "通过" : "还没过线"}</strong>
          <p>量表分，从 100 到 1000。<br />720 不是答对 72%。</p>
        </div>
        <div className="score-bar">
          <input type="range" min={100} max={1000} step={10} value={score} aria-label="拖动分数" onChange={(e) => setScore(Number(e.target.value))}
            style={vars({ "--at": `${((score - 100) / 900) * 100}%` })} />
          <i className="score-line" aria-hidden><span>720</span></i>
        </div>
      </div>
      <p className={`score-note ${lift(step, 4)}`}>成绩单上每个域的百分比，<span className="marker-night">只做诊断</span>，不决定过没过。</p>
    </Frame>
  );
}

/* ───────────── 4 · 六个场景抽四个 ───────────── */

function ScenesSlide() {
  const [bets, setBets] = useState<string[]>([]);
  const [drawn, setDrawn] = useState<string[]>([]);
  const [round, setRound] = useState(0);
  const toggle = (id: string) => {
    if (drawn.length) { setDrawn([]); setBets([id]); return; }
    setBets((all) => all.includes(id) ? all.filter((item) => item !== id) : all.length < 4 ? [...all, id] : all);
  };
  const draw = () => {
    const pool: string[] = SCENES.map((scene) => scene.id);
    const four: string[] = [];
    while (four.length < 4) four.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    setDrawn(four);
    setRound((n) => n + 1);
  };
  const missed = SCENES.filter((scene) => drawn.includes(scene.id) && !bets.includes(scene.id));
  return (
    <Frame slideId="scenes" eyebrow="讲解" title="六个场景，考试抽四个">
      <div className="scenes">
        {SCENES.map((scene, i) => {
          const isDrawn = drawn.includes(scene.id);
          return (
            <button key={scene.id} type="button" onClick={() => toggle(scene.id)} aria-pressed={bets.includes(scene.id)}
              className={`scene-card s${i + 1}${bets.includes(scene.id) ? " bet" : ""}${drawn.length ? (isDrawn ? " drawn" : " out") : ""}`}>
              <svg viewBox="0 0 48 48" aria-hidden><path d={scene.icon} /></svg>
              <b>{scene.name}</b>
              {drawn.length > 0 && isDrawn && <span className="scene-tag" key={round}>抽中</span>}
              {!drawn.length && bets.includes(scene.id) && <span className="scene-tag mine">我押</span>}
            </button>
          );
        })}
      </div>
      <div className="draw-row">
        <p aria-live="polite">
          {!drawn.length
            ? bets.length < 4 ? <>先押四个，<b>还差 {4 - bets.length} 个</b></> : <>押好了，<b>看看手气</b></>
            : missed.length ? <>漏了 <b>{missed.map((scene) => scene.name).join("、")}</b></> : <><b>这次全押中了。</b>再抽一次试试？</>}
        </p>
        <button type="button" className="go-btn" disabled={!drawn.length && bets.length < 4} onClick={draw}>{drawn.length ? "再抽一次" : "抽一次"}</button>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 五个域 ───────────── */

function WeightsSlide() {
  const step = useStep("weights");
  const taught = step === 2 ? 2 : step === 3 ? 4 : 0;
  const [at, setAt] = useState(0);
  useEffect(() => setAt(taught), [taught]);
  const domain = DOMAINS[at];
  const block = BLOCKS.find((item) => item.id === domain.id)!;
  return (
    <Frame slideId="weights" eyebrow="讲解" title="五个域，先啃最重的那块">
      <div className="weights">
        <div className="bars">
          {DOMAINS.map((item, i) => (
            <button key={item.id} type="button" className={`bar b-${item.id}${at === i ? " on" : ""}`} aria-pressed={at === i} onClick={() => setAt(i)}
              aria-label={`${item.name} ${item.weight}%`}>
              <i style={vars({ "--h": item.weight / 27 })}><b>{item.weight}%</b></i><span>{["一", "二", "三", "四", "五"][i]}</span>
            </button>
          ))}
        </div>
        <div className={`domain b-${domain.id}`} key={domain.id}>
          <p className="domain-en">{domain.name}</p>
          <h2>{domain.zh}</h2>
          <p className="domain-days">Day {block.from}–{block.to}，{block.to - block.from + 1} 天</p>
          <ol>{range(block.to - block.from + 1).map((i) => <li key={i}>{DAYS[block.from - 1 + i]}</li>)}</ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 报名的门 ───────────── */

function GateSlide() {
  const step = useStep("gate");
  const [tried, setTried] = useState<string | null>(null);
  const mailbox = MAILBOXES.find((item) => item.id === tried);
  const inClass = Number.isFinite(step);
  useEffect(() => { if (inClass && step === 2) setTried("gmail"); if (inClass && step >= 4) setTried("jr"); }, [inClass, step]);
  return (
    <Frame slideId="gate" eyebrow="讲解" title="个人邮箱，进不了这道门" tone="night">
      <div className="gate">
        <div className="mailboxes">
          <p className="gate-ask">拿一个邮箱，去试试门</p>
          {MAILBOXES.map((item) => (
            <button key={item.id} type="button" aria-pressed={tried === item.id}
              className={`mailbox${tried === item.id ? (item.ok ? " ok" : " no") : ""}${item.ok ? " team" : ""}`} onClick={() => setTried(item.id)}>{item.text}</button>
          ))}
        </div>
        <div className={`door-wrap ${mailbox ? (mailbox.ok ? "open" : "shut") : ""}`} key={mailbox && !mailbox.ok ? mailbox.id : "door"}>
          <p className="door-sign">Anthropic Partner Academy</p>
          <div className="door"><div className="door-in"><span>可以注册了</span></div><i className="leaf left" /><i className="leaf right" /></div>
          <p className="door-say" role="status">{!mailbox ? "只认伙伴组织名下的公司邮箱" : mailbox.ok ? "域名登记在伙伴组织名下，门开了" : "个人邮箱，不认"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 进门以后 ───────────── */

function PathSlide() {
  const step = useStep("path");
  const taught = !Number.isFinite(step) || step < 1 ? 0 : step === 1 ? 1 : step === 2 ? 3 : 4;
  const [at, setAt] = useState(0);
  useEffect(() => setAt(taught), [taught]);
  const now = PATH[at];
  return (
    <Frame slideId="path" eyebrow="讲解" title="进门以后，每一步都要你本人点">
      <div className="stairs">
        {PATH.map((item, i) => (
          <button key={item.title} type="button" className={`stair p${i + 1}${i === at ? " on" : i < at ? " done" : ""}`} aria-pressed={i === at} onClick={() => setAt(i)}>
            <b>{i + 1}</b><span>{item.title}</span>
          </button>
        ))}
      </div>
      <div className="stair-now" key={at}>
        <span className={now.where === "Pearson" ? "where pearson" : "where"}>{now.where}</span>
        <p>{now.text}</p>
        <NextButton atEnd={at === PATH.length - 1} onClick={() => setAt((n) => (n + 1) % PATH.length)} />
      </div>
    </Frame>
  );
}

/* ───────────── 8 · 名字 ───────────── */

function NameSlide() {
  const [at, setAt] = useState<number | null>(null);
  const typed = at === null ? null : TYPED[at];
  const ok = typed?.text === ID_NAME;
  return (
    <Frame slideId="name" eyebrow="讲解" title="名字，一个字母都不能差">
      <div className="names">
        <div className="id-card"><i className="id-photo" aria-hidden><svg viewBox="0 0 60 60"><circle cx="30" cy="23" r="11" /><path d="M8 56c2-14 11-20 22-20s20 6 22 20z" /></svg></i>
          <div><span>证件上的名字</span><p className="letters">{[...ID_NAME].map((letter, i) => <b key={i} className={letter === " " ? "gap" : ""}>{letter}</b>)}</p></div></div>
        <div className={`typed ${typed ? (ok ? "ok" : "no") : ""}`}>
          <span>报名时填的</span>
          <p className="letters" key={at}>{typed
            ? [...typed.text].map((letter, i) => <b key={i} className={letter === " " ? "gap" : letter === ID_NAME[i] ? "same" : "diff"}>{letter}</b>)
            : [...ID_NAME].map((letter, i) => <b key={i} className={letter === " " ? "gap" : "empty"} />)}</p>
        </div>
      </div>
      <div className="name-picks">{TYPED.map((item, i) => (
        <button key={item.text} type="button" className={`name-pick${at === i ? (item.text === ID_NAME ? " ok" : " no") : ""}`} aria-pressed={at === i} onClick={() => setAt(i)}>{item.text}</button>
      ))}</div>
      <p className="name-say" role="status">{typed ? typed.note : "点一种写法，看看对不对得上。"}<span className="marker">姓名你自己只能改一次，确认后就锁定。</span></p>
    </Frame>
  );
}

/* ───────────── 9 · 证书十二个月 ───────────── */

function CertSlide() {
  const [month, setMonth] = useState(3);
  const left = 12 - month;
  const expired = left < 0;
  return (
    <Frame slideId="cert" eyebrow="讲解" title="证书管十二个月" tone="night">
      <div className={`cert ${expired ? "expired" : left <= 2 ? "soon" : ""}${left === 0 ? " due" : ""}`}>
        <div className="cert-ring">
          <svg viewBox="0 0 400 400" aria-hidden><circle cx="200" cy="200" r="176" /><circle className="left" cx="200" cy="200" r="176" pathLength={12} strokeDasharray={`${Math.max(left, 0)} 12`} /></svg>
          <p><b>{expired ? "过期" : left === 0 ? "到期" : left}</b><span>{expired ? "没赶上" : left === 0 ? "就是这个月" : "个月后到期"}</span></p>
        </div>
        <div className="cert-side">
          <h2 key={String(expired)}>{expired ? "重考，再付一次全价" : "回来续证，免费"}</h2>
          <p>{expired ? "证书一过期，续证这条路就关了。" : "在 Partner Academy 做一次不监考的评估就行。"}</p>
          <label>拿证后第 <b>{month}</b> 个月
            <input type="range" min={0} max={14} value={month} aria-label="拿证后第几个月" onChange={(e) => setMonth(Number(e.target.value))} style={vars({ "--at": `${(month / 14) * 100}%` })} /></label>
          <p className="cert-mail">报名用的邮箱别弃掉，续证还要用它登录。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 10–11 · 课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问">
      <ClassQuestion practiceId="score-report" question="Your colleague scored 742 overall, with 55% correct in one domain. What is the result?" options={[
        { label: "Not passed. Every domain needs its own pass mark.", outcome: "wrong:each-domain" },
        { label: "Not passed. The weak domain must be retaken.", outcome: "wrong:retake" },
        { label: "Passed. Only the total scaled score counts.", outcome: "correct" },
        { label: "Passed, because 74% of the items were right.", outcome: "wrong:percent" }
      ]}>
        <div className="report">
          <p className="report-total"><span>总分</span><b>742</b></p>
          <ul>{[["一", 84, "d1"], ["二", 78, "d2"], ["三", 81, "d3"], ["四", 76, "d4"], ["五", 55, "d5"]].map(([name, value, id]) => (
            <li key={id}><span>第{name}域</span><i className={`b-${id}`} style={vars({ "--w": `${value}%` })} /><b>{value}%</b></li>
          ))}</ul>
        </div>
      </ClassQuestion>
    </Frame>
  );
}

function Check2Slide() {
  return (
    <Frame slideId="check2" eyebrow="课堂提问">
      <ClassQuestion practiceId="which-route" question="Your company is not in the Claude Partner Network. Which route gets you registered?" options={[
        { label: "Use an Outlook address instead of Gmail.", outcome: "wrong:personal" },
        { label: "Use a mailbox on a partner organization's domain.", outcome: "correct" },
        { label: "Skip Partner Academy and book on Pearson directly.", outcome: "wrong:pearson" },
        { label: "Ask someone to buy the exam for you.", outcome: "wrong:buy" }
      ]}>
        <div className="signpost" aria-hidden>
          <span className="sp-a">Outlook</span><span className="sp-b">Partner mailbox</span><span className="sp-c">Pearson</span><span className="sp-d">Buy for me</span><i />
        </div>
      </ClassQuestion>
    </Frame>
  );
}

/* ───────────── 12 · 演示：倒着排 ───────────── */

const DEMO = [
  { title: "先定考试日", text: "放在第 35 天，学完还有几天余地。" },
  { title: "占住考前冲刺", text: "考试前两三天，不学新东西。" },
  { title: "放模考 B", text: "错的题，还来得及补。" },
  { title: "往前隔两天，放模考 A", text: "隔天就做，你会记得题，分数虚高。" },
  { title: "把五个域填进去", text: "每天固定一个时间听课，练习都写在同一个文档里。" },
  { title: "最前面写一行", text: "开通账号不一定当天就好，天天都能看见它。" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { at, next, go, atEnd } = useStage(step, DEMO.length - 1);
  const cell = (day: number) => {
    if (day === 35) return { cls: "exam", text: "考试" };
    if (at >= 1 && (day === 33 || day === 34)) return { cls: "sprint", text: "冲刺" };
    if (at >= 2 && day === 28) return { cls: "mock", text: "模考 B" };
    if (at >= 3 && day === 26) return { cls: "mock", text: "模考 A" };
    if (at >= 3 && day === 27) return { cls: "rest", text: "复盘" };
    if (at >= 4 && day <= 25) return { cls: `b-${blockOf(day).id}`, text: "" };
    return { cls: "", text: "" };
  };
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="日历要倒着排" compact>
      <div className="plan">
        <div className="plan-board">
          <p className={`plan-line ${at >= 5 ? "on" : ""}`}>报名链路走到哪了：<b>邮箱开好了，还没登录过</b></p>
          <div className="plan-grid">{range(35).map((i) => { const c = cell(i + 1); return <span key={i} className={c.cls}><i>{i + 1}</i>{c.text && <b>{c.text}</b>}</span>; })}</div>
        </div>
        <div className="plan-side">
          <ol>{DEMO.map((item, i) => (
            <li key={item.title} className={i === at ? "on" : i < at ? "done" : ""}><button type="button" onClick={() => go(i)}><i>{i + 1}</i>{item.title}</button>{i === at && <p>{item.text}</p>}</li>
          ))}</ol>
          <NextButton atEnd={atEnd} onClick={next} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 13 · 你来做：日历 ───────────── */

type Pins = { exam?: number; a?: number; b?: number; time?: string };
const PIN_KINDS = [{ id: "exam", name: "考试日" }, { id: "a", name: "模考 A" }, { id: "b", name: "模考 B" }] as const;
const TIMES = ["上班路上", "午饭后", "晚饭后", "睡觉前"];
const SAVED = "ccar-f-d01-calendar";
const DAY_MS = 86_400_000;
const WEEKS = 6;

/** The learner's own draft, kept on this device so a reload does not lose it. */
function loadPins(today: number): Pins {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED) ?? "null") as { start: number; pins: Pins } | null;
    return saved && saved.start === today ? saved.pins : {};
  } catch { return {}; }
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("my-calendar");
  const { today, first } = useMemo(() => {
    const now = new Date(); now.setHours(12, 0, 0, 0);
    const t = now.getTime();
    return { today: t, first: t - ((now.getDay() + 6) % 7) * DAY_MS };
  }, []);
  const [pins, setPins] = useState<Pins>(() => loadPins(today));
  const [kind, setKind] = useState<(typeof PIN_KINDS)[number]["id"]>("exam");
  const [copied, setCopied] = useState(false);
  useEffect(() => { try { localStorage.setItem(SAVED, JSON.stringify({ start: today, pins })); } catch { /* private window: the draft lives in memory only */ } }, [pins, today]);
  useEffect(() => { if (revealed) setPins({ exam: 34, a: 25, b: 27, time: TIMES[0] }); }, [revealed]);

  // Offsets are days from today (0 = today = Day 1).
  const offsetToday = Math.round((today - first) / DAY_MS);
  const dateOf = (offset: number) => new Date(today + offset * DAY_MS);
  const label = (offset?: number) => offset === undefined ? "还没放" : `${dateOf(offset).getMonth() + 1} 月 ${dateOf(offset).getDate()} 日`;
  const place = (offset: number) => {
    setCopied(false);
    setPins((old) => {
      const rest = { ...old };
      for (const item of PIN_KINDS) if (rest[item.id] === offset) delete rest[item.id];
      return { ...rest, [kind]: offset };
    });
    const order = PIN_KINDS.map((item) => item.id);
    const nextKind = order[order.indexOf(kind) + 1];
    if (nextKind && pins[nextKind] === undefined) setKind(nextKind);
  };
  const check = () => {
    const { exam, a, b, time } = pins;
    if (exam === undefined || a === undefined || b === undefined || !time) return submit("wrong:missing");
    if (!(a < b && b < exam)) return submit("wrong:order");
    if (b - a < 2) return submit("wrong:gap");
    if (exam - b < 3) return submit("wrong:sprint");
    submit("correct");
  };
  const copy = async () => {
    const text = `CCAR-F 备考日历\n报名链路走到哪了：\n模考 A：${label(pins.a)}\n模考 B：${label(pins.b)}\n考试日：${label(pins.exam)}\n每天听课：${pins.time}`;
    try { await navigator.clipboard.writeText(text); } catch {
      const field = document.createElement("textarea"); field.value = text; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove();
    }
    setCopied(true);
  };
  const passed = outcome === "correct" || revealed;
  return (
    <Frame slideId="practice" eyebrow="你来做" title="排出你的备考日历" compact>
      <div className="make">
        <div className="make-board">
          <div className="make-week" aria-hidden>{["一", "二", "三", "四", "五", "六", "日"].map((d) => <span key={d}>{d}</span>)}</div>
          <div className="make-grid">
            {range(WEEKS * 7).map((i) => {
              const offset = i - offsetToday;
              const pin = PIN_KINDS.find((item) => pins[item.id] === offset);
              const date = dateOf(offset);
              return (
                <button key={i} type="button" disabled={offset < 1} className={pin ? `pin-${pin.id}` : offset === 0 ? "today" : ""} aria-label={`${label(offset)}${pin ? ` ${pin.name}` : ""}`} onClick={() => place(offset)}>
                  {pin ? <b>{pin.name}</b> : offset === 0 ? <b>今天</b> : <i>{date.getDate() === 1 ? `${date.getMonth() + 1}月` : date.getDate()}</i>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="make-side">
          <p className="make-how">先选一张，再点日历上的日子</p>
          <div className="pins">{PIN_KINDS.map((item) => (
            <button key={item.id} type="button" aria-pressed={kind === item.id} className={`pin pin-${item.id}${kind === item.id ? " on" : ""}`} onClick={() => setKind(item.id)}><b>{item.name}</b><span>{label(pins[item.id])}</span></button>
          ))}</div>
          {pins.exam === undefined && <p className="make-like">老师自己的：考试第 35 天，模考 A 第 26 天，模考 B 第 28 天</p>}
          <p className="make-how">每天什么时候听课</p>
          <div className="times">{TIMES.map((time) => <button key={time} type="button" aria-pressed={pins.time === time} className={pins.time === time ? "on" : ""} onClick={() => { setCopied(false); setPins((old) => ({ ...old, time })); }}>{time}</button>)}</div>
          <div className="make-go">
            <button type="button" className="go-btn" onClick={check}>检查我的日历</button>
            {passed && <button type="button" className="soft-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制带走"}</button>}
          </div>
          <Reply practiceId="my-calendar" outcome={outcome} revealed={revealed} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · 你来做：报名清单 ───────────── */

const STEPS = [
  { id: "mail", text: "有能用的公司邮箱，或者匠人开的邮箱", todo: "去问邮箱：公司在不在伙伴网络里" },
  { id: "login", text: "能登录 Partner Academy", todo: "用那个邮箱，登录一次 Partner Academy" },
  { id: "read", text: "读过考试指南和考试政策", todo: "把考试指南和考试政策读完" },
  { id: "name", text: "看过证件，名字的拼写记下来了", todo: "拿出证件，把名字一个字母一个字母抄下来" }
];

function Practice2Slide() {
  const { outcome, revealed, submit } = usePractice("my-registration");
  const { isClassroom } = useLesson();
  const [marks, setMarks] = useState<Record<string, "yes" | "no">>({});
  const answered = STEPS.every((item) => marks[item.id]);
  const first = STEPS.find((item) => marks[item.id] === "no");
  const set = (id: string, value: "yes" | "no") => {
    const next = { ...marks, [id]: value };
    setMarks(next);
    if (STEPS.every((item) => next[item.id]) && outcome !== "correct") submit("correct");
  };
  return (
    <Frame slideId="practice2" eyebrow="你来做" title="报名还差哪一步">
      <ol className="reg">
        {STEPS.map((item, i) => (
          <li key={item.id} className={marks[item.id] ?? ""}>
            <b>{i + 1}</b><span>{item.text}</span>
            <div><button type="button" aria-pressed={marks[item.id] === "yes"} className="yes" onClick={() => set(item.id, "yes")}>走到了</button>
              <button type="button" aria-pressed={marks[item.id] === "no"} className="no" onClick={() => set(item.id, "no")}>还没</button></div>
          </li>
        ))}
      </ol>
      <div className={`reg-next ${answered ? "on" : ""}`} role="status">
        <span>{answered ? "明天先办这件" : "四行都点一下"}</span>
        <p>{answered ? (first ? first.todo : "四步都走到了，可以去选考试日期了") : "没走到就点“还没”，这不是考试。"}</p>
      </div>
      {!isClassroom && answered && <Reply practiceId="my-registration" outcome={outcome} revealed={revealed} />}
    </Frame>
  );
}

/* ───────────── 15 · 三个坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setOpen(range(Math.min(Math.max(step, 0), PITS.length))); }, [step]);
  return (
    <Frame slideId="verify" eyebrow="常见错误" title="三个坑，别踩" tone="night">
      <div className="pits">
        {PITS.map((pit, i) => (
          <button key={pit.short} type="button" className={`pit t${i + 1}${open.includes(i) ? " open" : ""}`} aria-expanded={open.includes(i)}
            onClick={() => setOpen((all) => all.includes(i) ? all.filter((n) => n !== i) : [...all, i])}>
            <span className="pit-face front"><em>{pit.short}</em><b>“{pit.wrong}”</b><i>点开看</i></span>
            <span className="pit-face back"><em>应该这样</em><b>{pit.right}</b><span>{pit.why}</span></span>
          </button>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 16 · 小结 ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="今天就记三句">
      <ol className="three">
        <li className="rise"><b>60 · 120 · 720</b><p>题数、分钟、量表分，再加六个场景抽四个</p></li>
        <li className={lift(step, 1)}><b>你本人</b><p>个人邮箱报不了名，考试费在 Pearson 由你自己付</p></li>
        <li className={lift(step, 2)}><b>12 个月</b><p>证书到期前续证免费，过期就全价重考</p></li>
      </ol>
      <p className={`tomorrow ${lift(step, 3)}`}><span>明天</span>agent 的那个循环，到底靠什么停下来？</p>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide />, <RoadSlide />, <NumbersSlide />, <ScenesSlide />, <WeightsSlide />, <GateSlide />, <PathSlide />, <NameSlide />, <CertSlide />,
  <CheckSlide />, <Check2Slide />, <DemoSlide />, <PracticeSlide />, <Practice2Slide />, <VerifySlide />, <WrapSlide />, <ClosingSlide links={LINKS} />
];
