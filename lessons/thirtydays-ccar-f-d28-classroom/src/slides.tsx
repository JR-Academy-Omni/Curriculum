import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, vars } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 28 facts: cca-f-cert-pack/thirty-days/day-28.md; reschedule windows: CLAUDE_CERT_FAMILY.md.
// The two-mock table is written for teaching how to read one; the narration says so.

/* ───────────── 隔几天 ───────────── */

const MEMO = ["第 4 题选 C", "第 11 题选 A", "第 23 题选 D", "第 38 题选 B", "第 52 题选 C"];
function GapSlide() {
  const step = useStep("gap");
  const [mode, setMode] = useState("one");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "two" : "one"); }, [step]);
  const two = mode === "two";
  return (
    <Frame slideId="gap" eyebrow="讲解" title="隔几天再做">
      <div className="duo">
        <div className={`memory28${two ? " faded" : ""}`}><b>你还记得的答案</b><div>{MEMO.map((t, i) => <span key={t} data-free className={i > 0 ? "go" : ""} style={vars({ "--d": `${i * 70}ms` })}>{t}</span>)}</div></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "one", label: "只隔一天", good: false }, { id: "two", label: "隔满两天", good: true }]} /><Verdict good={two} big={two ? "这分，是你的" : "这分，是记性的"}>{two ? "忘掉答案，才看得出会不会。" : "好看，可是不能信。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 对比表 ───────────── */

const DOMAINS = [{ t: "第一域", w: 27, a: 48, b: 52 }, { t: "第二域", w: 18, a: 65, b: 70 }, { t: "第三域", w: 20, a: 55, b: 75 }, { t: "第四域", w: 20, a: 70, b: 68 }, { t: "第五域", w: 15, a: 60, b: 65 }];
const total = (key: "a" | "b") => Math.round(DOMAINS.reduce((sum, d) => sum + d.w * d[key], 0) / 100);
function TableSlide() {
  const step = useStep("table");
  const [mode, setMode] = useState("sum");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "each" : "sum"); }, [step]);
  const each = mode === "each";
  return (
    <Frame slideId="table" eyebrow="讲解" title="总分涨了，先别高兴" tone="night">
      {each ? <ol className="cmp">{DOMAINS.map((d, i) => <li key={d.t} className={i === 0 ? "bad28" : i === 2 ? "good28" : ""}><b>{d.t}<small>占 {d.w}</small></b><span data-free><i style={vars({ "--v": `${d.a}%`, "--d": `${i * 80}ms` })} /><i style={vars({ "--v": `${d.b}%`, "--d": `${i * 80 + 140}ms` })} /></span><em>{d.a} → {d.b}</em></li>)}</ol>
        : <div className="sum28"><div><em>模考 A</em><b>{total("a")}</b></div><span aria-hidden>→</span><div className="up28"><em>模考 B</em><b>{total("b")}</b></div></div>}
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "sum", label: "只看总分", good: false }, { id: "each", label: "一个域一个域看", good: true }]} /><Verdict good={each} big={each ? "第一域，没起来" : "涨了 6 分"}>{each ? "占分最多的，偏偏没动。" : "哪儿涨的？这里看不出来。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 叠一下 ───────────── */

const WRONG_A = ["hook 什么时候拦", "批处理怎么对上号", "工具说明怎么写", "规则放哪个文件"];
const WRONG_B = ["子 agent 看得到什么", "hook 什么时候拦", "误报太多怎么办", "工具说明怎么写"];
function TwiceSlide() {
  const step = useStep("twice");
  const [on, setOn] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setOn(step >= 1); }, [step]);
  const both = WRONG_A.filter((t) => WRONG_B.includes(t));
  return (
    <Frame slideId="twice" eyebrow="讲解" title="两次都错的，抄出来">
      <div className={`piles${on ? " merged" : ""}`}>{[WRONG_A, WRONG_B].map((pile, k) => <div key={k}><b>{k ? "模考 B 错的" : "模考 A 错的"}</b>{pile.map((t) => <p key={t} className={on ? (both.includes(t) ? "stay" : "fade28") : ""}>{t}</p>)}</div>)}</div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setOn(!on)}>{on ? "分开看" : "叠一下"}</button><p className="say">{on ? "这两个，两次都在。最后两天，就看它们。" : "哪几个，两边都有？"}</p></div>
    </Frame>
  );
}

/* ───────────── 三盏灯 ───────────── */

const LAMPS = [{ t: "两次都稳", no: "碰巧好一次，不算。" }, { t: "没有域塌下去", no: "先把塌的那个补起来。" }, { t: "还有时间回看", no: "先把节奏练出来。" }];
function ReadySlide() {
  const step = useStep("ready");
  const [lit, setLit] = useState([false, false, false]);
  useEffect(() => { if (Number.isFinite(step)) setLit([step >= 1, step >= 1, step === 2]); }, [step]);
  const n = lit.filter(Boolean).length, off = lit.indexOf(false);
  return (
    <Frame slideId="ready" eyebrow="讲解" title="三盏灯，决定去不去" tone="night">
      <div className="lamps">{LAMPS.map((one, i) => <button key={one.t} type="button" className={lit[i] ? "lit" : ""} aria-pressed={lit[i]} onClick={() => setLit((all) => all.map((v, k) => k === i ? !v : v))}><i aria-hidden /><b>{one.t}</b></button>)}</div>
      <div className="film-foot"><Verdict good={n === 3} big={n === 3 ? "按计划，去考" : n ? `还差 ${3 - n} 盏，挪几天` : "按按看，你亮几盏？"}>{n === 3 ? "状态是稳的。没人能打包票，但你准备好了。" : LAMPS[off].no}</Verdict></div>
    </Frame>
  );
}

const Duo28 = ({ up }: { up?: boolean }) => <div className="bars28"><div><i style={vars({ "--h": up ? "58%" : "48%" })} /><b>A</b></div><div><i className="b" style={vars({ "--h": up ? "78%" : "52%" })} /><b>B</b></div></div>;

export const slides = [
  <Cover title={["模考 B", "来验货"]} lead="这两天补的，到底补上了没有？" chips={["2 次提问", "动手做 2 件"]} orbit={["第一域", "两次都错"]} art={<Duo28 up />} />,
  <GapSlide />, <TableSlide />,
  <Frame slideId="three" eyebrow="讲解" title="就看三件事"><Tabs slideId="three" follow={[0, 0, 1, 2]} panels={[
    { tab: "弱的两个", big: "起来了没有？", text: "没起来，别再读课文了，动手，做题。", tone: "coral", art: <Duo28 /> }, { tab: "两类错", big: "少了没有？", text: "选错、读漏没少，就回去练读题。", tone: "sun", art: <div className="tally28"><p><b>选错了</b><i>7 → 3</i></p><p><b>读漏了</b><i>4 → 1</i></p></div> }, { tab: "时间", big: "时间够了吗？", text: "没走完，找找是哪类题拖住了你。", tone: "sky", art: <div className="tally28 one"><b>100</b><i>分钟</i></div> }
  ]} /></Frame>,
  <TwiceSlide />, <ReadySlide />,
  <Check slideId="check" practiceId="ten-points-up" question="Mock B is ten points higher than mock A. A friend says you are ready. What do you look at first?" options={[
    ["Nothing. Go to the exam as planned.", "wrong:book"], ["How each domain changed, the weak ones first.", "correct"], ["What the mock score converts to.", "wrong:convert"], ["Where to find a third mock.", "wrong:third"]
  ]} art={<div className="bubble28"><b>+10</b><p>“稳了，去考吧！”</p></div>} />,
  <Check slideId="check2" practiceId="still-half" question="Domain 1 is still around 50%. Most causes in your table say “did not know”. What next?" options={[
    ["Practice reading questions faster.", "wrong:speed"], ["Hope for fewer Domain 1 questions.", "wrong:hope"], ["Redo those lessons and their tasks.", "correct"], ["Memorize the mock answers.", "wrong:memo"]
  ]} art={<Duo28 />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="我怎么读这张表"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "先找", v: "上次圈的：第一域、第三域", tone: "sun" }, { k: "第三域", v: "55 → 75，办法对了", tone: "mint", note: "接着用" }, { k: "第一域", v: "48 → 52，去翻原因", tone: "coral", note: "不知道？选错了？" }, { k: "再决定", v: "看看改期最晚是哪天", tone: "sky", note: "打开日历" }
  ]} says={["别先看总分。", "该涨的涨了，说明补对了。", "选错了多，就练场景题。", "看完表，再说去不去。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="去，还是挪几天" tone="night"><Sorter practiceId="go-or-wait" ask="他该怎么办？点下面的格子。" done="五个人，你都想清楚了" bins={[{ id: "go", label: "按计划去", sub: "三盏灯都亮", tone: "mint" }, { id: "wait", label: "往后挪几天", sub: "差一盏就挪", tone: "coral" }]} items={[
    { id: "steady", text: "两次都稳，五个域都不低，还剩二十分钟回头看", tag: "都稳", bin: "go", why: "对，三盏都亮。" }, { id: "half", text: "总分涨了不少，第一域还是一半对一半错", tag: "第一域一半", bin: "wait", why: "对，占分最多的还晃着。" }, { id: "once", text: "模考 A 特别好，模考 B 一下子掉下来", tag: "忽高忽低", bin: "wait", why: "对，还不稳。" }, { id: "late", text: "分数不错，可是第一遍做完，一分钟都不剩", tag: "没时间回看", bin: "wait", why: "对，先练节奏。" }, { id: "flat", text: "分数没涨多少，但两次都满意，没有弱域，时间也够", tag: "没涨但稳", bin: "go", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="写下最后那一页"><Builder practiceId="last-page" name="两次都错 · 考前只看这页" slots={[
    { id: "point", label: "考点", ask: "第一行，写什么？", right: "hook 什么时候拦", wrong: ["模考 A 第 12 题", "第一域很难"], seat: 1 },
    { id: "chose", label: "两次都选", ask: "那两次，你选的是？", right: "退款以后，再检查", wrong: ["我忘了", "不重要"], seat: 0 },
    { id: "why", label: "错在哪", ask: "为什么不对？", right: "钱已经退出去了", wrong: ["检查得不够仔细", "它跑得太慢"], seat: 2 },
    { id: "rule", label: "记住", ask: "一句话，记什么？", right: "要拦，用 PreToolUse", wrong: ["要拦，用 PostToolUse", "写进 prompt 就行"], seat: 1 }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看" play="flip" pits={[
    { short: "只看总分", wrong: "涨了，稳了。", right: "看弱的域", why: "总分会把没补上的盖住。" },
    { short: "隔一天", wrong: "昨天刚做完，今天再来。", right: "隔满两天", why: "你记得答案，分数是虚的。" },
    { short: "不抄", wrong: "考前从头再翻一遍。", right: "只看那一页", why: "最顽固的，就那么几条。" }
  ]} />,
  <Wrap lines={[["别看总分", "看该涨的地方，涨了没有"], ["抄成一页", "两次都错的，考前就看它"], ["三盏灯", "都亮再去，差一盏就挪"]]} tomorrow="约考。别让一张证件，把你挡在门外。" />,
  <ClosingSlide links={[
    { kind: "官方测验", title: "Course quiz · Claude Code in action", why: "第三域还不踏实，用它摸个底", time: "3 分钟", url: "https://academy.claude.com/courses/claude-code-in-action/course-quiz" },
    { kind: "官方文档", title: "Best practices for Claude Code", why: "哪一块还会错，就只看哪一节", time: "20 分钟", url: "https://code.claude.com/docs/en/best-practices" }
  ]} />
];
