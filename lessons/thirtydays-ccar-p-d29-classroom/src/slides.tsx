import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 29 · 第二套，只看三件事. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>第二套，<br />只盯三件事</>} lead="今天不讲新知识。把七块各用一句话想起来，再写一页纸。" chips={["七句话", "写一页纸"]}
    orbit={[{ text: "先看问什么" }, { text: "老长相！" }, { text: "第 35 题" }, { text: "别估分" }, { text: "晃了一题" }, { text: "明天见" }]}>
    <div className="hero29"><small>明天的一页纸</small>{[["search", "先看问什么"], ["flag", "见到老长相，停"], ["clock", "第 35 题，看表"]].map(([i, t]) => <p key={t}><Icon name={i as IconName} />{t}</p>)}<div aria-hidden><i /><i /><i /></div></div></Cover>
);

/* ───────────── recall ───────────── */

const SEVEN29: { d: string; w: number; say: string; tone: string; icon: IconName }[] = [
  { d: "Integration", w: 21, say: "有副作用，先幂等再重试", tone: "sky", icon: "server" }, { d: "Solution Design", w: 18, say: "硬约束，先定部署面", tone: "coral", icon: "cloud" }, { d: "Evaluation", w: 17, say: "坏结果，先查检索和工具", tone: "mint", icon: "chart" }, { d: "Governance", w: 16, say: "审批，放在不可逆那步前", tone: "sunshine", icon: "shield" },
  { d: "Models & Context", w: 13, say: "稳定的放前面，缓存才命中", tone: "bubblegum", icon: "box" }, { d: "Dev Productivity", w: 8, say: "底线集中管，提交的人负责", tone: "sky", icon: "code" }, { d: "Stakeholder", w: 7, say: "找做不到的承诺", tone: "mint", icon: "team" }
];
function RecallSlide() {
  const step = useStep("recall");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const [said, setSaid] = useState<Record<number, boolean>>({});
  const told = isClassroom && Number.isFinite(step) ? [0, 3, 5][Math.min(step, 2)] : 0;
  const n = Object.values(said).filter(Boolean).length;
  return (
    <Frame slideId="recall" eyebrow="讲解 · 七块各一句" title="先自己说，再点开" compact>
      <div className="recall29">{SEVEN29.map((s, i) => { const o = open.includes(i) || i < told; return <div key={s.d} className={`tone-${s.tone} ${o ? "open" : ""}`}><button type="button" aria-expanded={o} onClick={() => setOpen(open.includes(i) ? open : [...open, i])}><Icon name={s.icon} /><b>{s.d}</b><small>{s.w}%</small>{o ? <span className="pop">{s.say}</span> : <span className="ask">你先说一句</span>}</button>{o && <p>{[true, false].map((v) => <button key={String(v)} type="button" aria-pressed={said[i] === v} className={said[i] === v ? "on" : ""} onClick={() => setSaid({ ...said, [i]: v })}>{v ? "说出来了" : "没说出来"}</button>)}</p>}</div>; })}
        <div className="tally29"><strong key={n} className="pop">{n}</strong><span>{n === 7 ? "七块都在" : "块，说出来了"}</span></div></div>
    </Frame>
  );
}

/* ───────────── watch ───────────── */

const WATCH29: { t: string; icon: IconName; cure: string; say: string; tone: string }[] = [{ t: "先看问什么", icon: "eye", cure: "管读漏约束", say: "每道题，先读最后一句", tone: "sky" }, { t: "见到老长相，停", icon: "flag", cure: "管被带跑", say: "多问一句，要的是不是硬控制", tone: "coral" }, { t: "第 35 题，看表", icon: "clock", cure: "管时间", say: "表上，该是 60 分钟", tone: "sunshine" }];
function WatchSlide() {
  const step = useStep("watch");
  const [i, setI] = useFocus(step, Math.min(at(step, 0), 2));
  return (
    <Frame slideId="watch" eyebrow="讲解 · 考试的时候" title="三件事，管三种错">
      <div className="three watch29">{WATCH29.map((w, k) => <button key={w.t} type="button" aria-pressed={k === i} className={`tone-${w.tone} ${k === i ? "on" : ""}`} onClick={() => setI(k)}><Icon name={w.icon} /><b>{w.t}</b><span>{w.cure}</span></button>)}</div>
      <div className="say29 rise" key={i}><b>{WATCH29[i].say}</b>{i === 1 && <p>{["叮嘱模型", "换大模型", "调参数", "事后看日志", "模型说有把握"].map((t) => <span key={t}>{t}</span>)}</p>}</div>
    </Frame>
  );
}

/* ───────────── mood ───────────── */

const MOOD29 = [{ b: "考得不错", feel: "一放松，题就读快了", risk: "读漏的，反而多了", fix: "每道题，还是先看问什么" }, { b: "考得不理想", feel: "一紧张，就卡在难题上", risk: "越卡越慌，后面没时间", fix: "拿不准的标记，会做的先拿" }];
function MoodSlide() {
  const step = useStep("mood");
  const [i, setI] = useFocus(step, at(step, 0) >= 2 ? 1 : 0);
  const m = MOOD29[i];
  return (
    <Frame slideId="mood" eyebrow="讲解 · 心态" title="考得好，考砸了，各有各的坑">
      <Pills label="第一套" value={i} onPick={setI} options={MOOD29.map((x, id) => ({ id, text: `第一套${x.b}` }))} />
      <div className="mood29" key={i}><div className="rise"><Icon name="user" /><b>{m.feel}</b></div><i aria-hidden>→</i><div className="bad rise"><Icon name="lock" /><b>{m.risk}</b></div><i aria-hidden>→</i><div className="ok rise"><Icon name="check" /><b>{m.fix}</b></div></div>
      <p className="foot-line">别在心里估分，分数等考完再看</p>
    </Frame>
  );
}

/* ───────────── compare ───────────── */

const TWO29: [string, number, number, number][] = [["Integration", 15, 8, 11], ["Solution Design", 13, 8, 9], ["Evaluation", 12, 7, 8], ["Governance", 11, 8, 8], ["Models & Context", 9, 6, 7], ["Dev Productivity", 6, 4, 5], ["Stakeholder", 4, 3, 2]];
const pct = (a: number, n: number) => Math.round((a / n) * 100);
function CompareSlide() {
  const step = useStep("compare");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const split = (mine ?? (isClassroom && step < 1 ? 0 : 1)) === 1;
  const look = zoom || (isClassroom && step >= 2 && Number.isFinite(step));
  return (
    <Frame slideId="compare" eyebrow="讲解 · 假设有位同学考了两次" title="总分涨了，有一格却掉了">
      <Pills label="怎么看" value={split ? 1 : 0} onPick={setMine} options={[{ id: 0, text: "看总分" }, { id: 1, text: "分开看" }]} />
      {split ? <div className="cmp29">{TWO29.map(([d, n, a, b]) => { const x = pct(a, n), y = pct(b, n); return <div key={d} className={y < x ? "down" : ""}><b>{d}</b><p><i style={{ left: `${Math.min(x, y)}%`, width: `${Math.abs(y - x)}%` }} /><em className="a" style={{ left: `${x}%` }} /><em className="b" style={{ left: `${y}%` }} /></p><span>{x}% → {y}%</span></div>; })}</div>
        : <div className="two tot29"><div><small>第一次</small><strong>63%</strong><span>70 题对 44</span></div><div className="up"><small>第二次</small><strong>71%</strong><span>70 题对 50</span></div></div>}
      <div className={`bar ${split ? "" : "hid"}`}><p aria-live="polite">{look ? "一共 4 题，上次对 3 题，这次对 2 题。只差一题" : "Stakeholder 掉了 25 个点，要紧吗？"}</p><button type="button" className="run-btn" onClick={() => setZoom(!look)}>{look ? "收起来" : "看看那一格"}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="从 80% 掉到 60%" practiceId="dropped"
    question={inLang("他该怎么办？", "What should this student do?")}
    options={[
      { label: inLang("熬夜把这一整块重学", "Relearn the whole domain tonight"), outcome: "wrong:relearn" },
      { label: inLang("不用管，反正是波动", "Ignore it, it is only noise"), outcome: "wrong:ignore" },
      { label: inLang("先看错的题，有共性再补", "Check the misses, fix a shared cause"), outcome: "correct" }
    ]}
    rightNote="对，题少，一题就是 20 个点" retryNote="这一块，一共才五题">
    <div className="five29"><b>Dev Productivity</b>{[4, 3].map((n, r) => <p key={n}><small>{r ? "第二次" : "第一次"}</small>{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < n ? "ok" : "bad"}><Icon name={i < n ? "check" : "cross"} /></i>)}<strong>{n * 20}%</strong></p>)}</div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

type Kind29 = "rule" | "face" | "day" | "big" | "new" | "safe";
const NOTE29: { t: string; k: Kind29; why: string }[] = [{ t: "复习 Domain 3", k: "big", why: "太大了，从哪儿下手？" }, { t: "有副作用，先幂等再重试", k: "rule", why: "一句话，能直接用" }, { t: "证件姓名和报名一致", k: "day", why: "考场上改不了" }, { t: "刚买的新题库，刷一遍", k: "new", why: "考前一天，不开新的" }, { t: "见到叮嘱模型，停一下", k: "face", why: "这是你的老长相" }, { t: "全对的那块，再抄一遍", k: "safe", why: "时间留给不稳的" }, { t: "看到驻留，先定部署面", k: "rule", why: "一句话，能直接用" }, { t: "线上监考的设备，测过", k: "day", why: "开考才发现，就晚了" }, { t: "没见过的新框架，看看", k: "new", why: "只会多出焦虑" }, { t: "换大模型？先问病在哪", k: "face", why: "见到就多问一句" }];
const GROUP29: { k: Kind29; name: string; tone: string }[] = [{ k: "rule", name: "具体规则", tone: "sky" }, { k: "face", name: "我的老长相", tone: "bubblegum" }, { k: "day", name: "当天核对", tone: "sunshine" }];
const GOOD29 = NOTE29.flatMap((n, i) => (["rule", "face", "day"].includes(n.k) ? [i] : []));
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("one-page");
  const [pick, setPick] = useState<number[]>([]);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const tap = (i: number) => { setNote(""); setPick(pick.includes(i) ? pick.filter((x) => x !== i) : pick.length < 6 ? [...pick, i] : pick); };
  const make = () => {
    if (pick.length < 6) { setNote(`还差 ${6 - pick.length} 张`); return submit("other"); }
    const off = pick.find((i) => !GOOD29.includes(i));
    if (off === undefined) return submit("correct");
    setNote(`“${NOTE29[off].t}”，${NOTE29[off].why}`);
    submit(NOTE29[off].k === "new" ? "wrong:new" : "wrong:big");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做 · 一页纸" title={done ? "明天的一页纸" : "挑六张，放上那一页"} compact>
      {done ? <div className="three page29 rise">{GROUP29.map((g) => <div key={g.k} className={`tone-${g.tone}`}><small>{g.name}</small>{NOTE29.filter((n) => n.k === g.k).map((n) => <p key={n.t}><b>{n.t}</b><span>{n.why}</span></p>)}</div>)}</div>
        : <div className="slips29">{NOTE29.map((n, i) => <button key={n.t} type="button" aria-pressed={pick.includes(i)} className={pick.includes(i) ? "on" : ""} onClick={() => tap(i)}><b>{n.t}</b><Icon name={pick.includes(i) ? "check" : "doc"} /></button>)}</div>}
      <div className="bar">{done ? <p className="done-line pop">照着它过两遍，就够了</p> : note ? <p className="retry-line">{note}</p> : <p>已放 {pick.length}／6。明天拿到手，能直接用吗？</p>}{!done && <button type="button" className="run-btn" onClick={make}>生成这一页</button>}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="一页纸，过两遍，就睡觉" today="把你自己的一页纸写出来，只写六行"
    cards={[{ tone: "sky", name: "想起来", text: "七块，各说得出一句话", icon: "chat" }, { tone: "coral", name: "盯三件", text: "问什么，老长相，第 35 题", icon: "eye" }, { tone: "mint", name: "别慌", text: "小格子晃一题，看大块的趋势", icon: "chart" }]}
    links={[{ href: "https://academy.claude.com/courses/introduction-to-evals/course-quiz", title: "Introduction to evals · 课程测验", note: "官方 · 约 10 分钟，评估还不稳就做这份" }, { href: "https://academy.claude.com/courses/introduction-to-model-context-protocol/final-assessment-on-mcp", title: "Final assessment on MCP", note: "官方 · 约 5 分钟，MCP 还不稳就做这份" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <RecallSlide key="recall" />, <WatchSlide key="watch" />, <MoodSlide key="mood" />, <CompareSlide key="compare" />, <CheckSlide key="check" />,
  <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
