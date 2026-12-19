import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 14 facts: cca-f-cert-pack/thirty-days/day-14.md, Claude Code docs "Permission modes" (plan) and "Best practices".

/* ───────────── 四十五个文件 ───────────── */

const Wall = ({ mode, small }: { mode: string; small?: boolean }) => <div className={`wall45 ${mode}${small ? " small" : ""}`} data-free key={mode}>{range(45).map((i) => <i key={i} style={{ animationDelay: `${i * 0.03}s` }} className={mode === "none" ? "" : mode === "plan" ? "ok" : i < 20 ? "bad" : ""} />)}</div>;
function DominoSlide() {
  const step = useStep("domino");
  const [mode, setMode] = useState("rush");
  useEffect(() => { if (Number.isFinite(step)) setMode(step <= 0 ? "none" : step === 3 ? "plan" : step === 2 ? "none" : "rush"); }, [step]);
  return (
    <Frame slideId="domino" eyebrow="讲解" title="四十五个文件，都要改" tone="night">
      <div className="duo"><Wall mode={mode} /><div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "rush", label: "直接改", good: false }, { id: "plan", label: "先计划", good: true }]} />
        {mode === "none" ? <p className="wall-wait">一个字都还没改。</p> : <Verdict good={mode === "plan"} big={mode === "plan" ? "一次到底" : "白干二十个"}>{mode === "plan" ? "方案先定好，再一路改过去。" : "改到第 20 个，才发现做法对不上。"}</Verdict>}</div></div>
    </Frame>
  );
}

/* ───────────── 称一称 ───────────── */

const QS = ["动的地方多", "做法没想好", "牵得深"];
function ScaleSlide() {
  const step = useStep("scale");
  const [on, setOn] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setOn(step >= 3 ? [] : range(step + 1)); }, [step]);
  const heavy = on.length > 0;
  return (
    <Frame slideId="scale" eyebrow="讲解" title="三个问题，称一称">
      <div className="duo even">
        <div className={`seesaw${heavy ? " tip" : ""}`} data-free><div className="beam"><p>先计划</p><p>直接改</p></div><i /></div>
        <div className="side-col"><div className="weights">{QS.map((q, i) => <button key={q} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? "on" : ""} onClick={() => setOn((all) => all.includes(i) ? all.filter((x) => x !== i) : [...all, i])}>{q}<span>{on.includes(i) ? "是" : "不是"}</span></button>)}</div><p className="scale-say" key={String(heavy)}>{heavy ? "有一个是，就先计划。" : "三个都不是，直接改。"}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 越喊越大声 ───────────── */

const SHOUT = [["把日期统一一下。", "05/12/2026"], ["请务必统一！", "Dec 5, 2026"], ["我说了，统一！！", "2026年12月5号"]];
function LouderSlide() {
  const step = useStep("louder");
  const taught = !Number.isFinite(step) ? 0 : step <= 0 ? 0 : 2;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="louder" eyebrow="讲解" title="说得更大声，没有用" tone="night">
      <ol className="shout">{SHOUT.map(([say, out], i) => <li key={say} className={i <= at ? `in v${i}` : "out"}><b>{say}</b><span>{out}</span></li>)}</ol>
      <div className="stage-foot"><p>{at < 2 ? "再说一遍试试？" : "三次，三个样子。"}</p><button type="button" className="go-btn" onClick={() => setAt(at < 2 ? at + 1 : 0)}>{at < 2 ? "说得更狠一点" : "从头再看"}</button></div>
    </Frame>
  );
}

/* ───────────── 三轮收拾日期 ───────────── */

const DATES: [string, string[]][] = [["2026年12月5日", ["05/12/2026", "2026-12-05", "2026-12-05"]], ["5 Dec 2026", ["Dec 5", "2026-12-05", "2026-12-05"]], ["2026年12月", ["12/2026", "2026-12-01", "2026-12"]], ["（空的）", ["1970-01-01", "空着", "空着"]]];
const OK = [[0, 0, 0, 0], [1, 1, 0, 1], [1, 1, 1, 1]];
const ROUND = ["只说一句", "给三组例子", "贴失败的测试"];
function DatesSlide() {
  const step = useStep("dates");
  const taught = Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 2)) : 0;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="dates" eyebrow="讲解" title="一堆乱日期，三轮收拾好">
      <div className="rounds">{ROUND.map((r, i) => <button key={r} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setAt(i)}><i>{i + 1}</i>{r}</button>)}</div>
      <ul className="dates">{DATES.map(([raw, outs], i) => <li key={raw} className={OK[at][i] ? "ok" : "no"}><b>{raw}</b><u aria-hidden>→</u><code key={at}>{outs[at]}</code><em>{OK[at][i] ? "对" : "不对"}</em></li>)}</ul>
    </Frame>
  );
}

const Pairs = () => <div className="inout"><p><b>5 Dec 2026</b><i>→</i><b>2026-12-05</b></p><p><b>（空的）</b><i>→</i><b>空着</b></p></div>;
const Tests = () => <div className="testrun">{["完整日期", "英文月份", "只有月份", "空格子"].map((t, i) => <p key={t} className={i === 2 ? "red" : ""}><b>{i === 2 ? "✕" : "✓"}</b>{t}</p>)}</div>;

export const slides = [
  <Cover title={["先想清楚", "还是先动手"]} lead="改到一半发现走错了，最亏。改出来不对，也别只会加感叹号。" chips={["2 次提问", "动手做 2 件"]} orbit={["plan mode", "Explore", "测试", "例子"]} art={<Wall mode="rush" small />} />,
  <DominoSlide />, <ScaleSlide />,
  <Frame slideId="relay" eyebrow="讲解" title="不是二选一，是接力" tone="night"><Steps slideId="relay" look="path" follow={[0, 0, 1, 2]} rows={[
    { k: "翻", v: "几百个文件，留在它那边", tone: "sky", note: "Explore subagent" }, { k: "想", v: "只出方案，一个字不改", tone: "sun", note: "plan mode" }, { k: "改", v: "改一类，跑一遍测试", tone: "mint", note: "直接执行" }
  ]} says={["你只收一页摘要。", "你来读，看哪里它在猜。", "红了就把失败的贴回去。"]} /></Frame>,
  <LouderSlide />,
  <Frame slideId="four" eyebrow="讲解" title="四种卡法，四句话"><Tabs slideId="four" follow={[0, 1, 2]} panels={[
    { tab: "它老理解错", big: "给两三组例子", text: "这个进来，那个出去。", tone: "sun", art: <Pairs /> }, { tab: "情况太多", big: "先写测试", text: "把红的那几条，贴给它。", tone: "mint", art: <Tests /> }, { tab: "我也没想全", big: "让它问你", text: "先别写，把要知道的一个个问我。", tone: "sky", art: <div className="askme"><p>旧数据能放多久？</p><p>数据源挂了呢？</p></div> }, { tab: "互相牵着", big: "一条消息说完", text: "互不相干的，才一个一个修。", tone: "coral", art: <div className="knots"><b>问题一</b><i /><b>问题二</b></div> }
  ]} /></Frame>,
  <DatesSlide />,
  <Check slideId="check" practiceId="plan-approved" question="Claude has written a plan. You have read it and you agree with it. What comes next?" options={[
    ["Ask for a second plan.", "wrong:again"], ["Stay in plan mode.", "wrong:stay"], ["Start over without the plan.", "wrong:drop"], ["Switch to execution and follow it.", "correct"]
  ]} art={<div className="stamp"><p>方案</p><i /><i /><i /><b>同意</b></div>} />,
  <Check slideId="check2" practiceId="flooded" question="Claude is searching hundreds of files for an old library, and the output fills your main conversation. What helps most?" options={[
    ["Hand the search to an Explore subagent.", "correct"], ["Clear the whole conversation.", "wrong:clear"], ["Look at only ten of the files.", "wrong:fewer"], ["Write more tests.", "wrong:tests"]
  ]} art={<div className="flood">{range(9).map((i) => <i key={i} />)}<b>你的问题</b></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="先别写，来问我" tone="night"><Steps slideId="demo" look="chat" follow={[0, 0, 2, 3]} rows={[
    { k: "老师", v: "我想做个缓存。先别写，把你要知道的一个个问我。" }, { k: "Claude", v: "旧数据最多能放多久？", tone: "mint" }, { k: "老师", v: "五分钟。" }, { k: "Claude", v: "数据源挂了，给旧的，还是报错？", tone: "mint" }
  ]} says={["不说帮我写一个。", "它先问。", "你照实答。", "这一句，我根本没想到。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="先计划，还是直接改"><Sorter practiceId="plan-or-do" ask="怎么做？点下面的格子。" done="该快的快，该慢的慢" bins={[{ id: "do", label: "直接改", sub: "清清楚楚的小改动", tone: "mint" }, { id: "plan", label: "先计划", sub: "多，没定，或者牵得深", tone: "sun" }]} items={[
    { id: "null", text: "报错指着第 42 行，少一个空值判断", tag: "空值判断", bin: "do", why: "对，直接改。" }, { id: "model", text: "换掉共用的数据结构，十几个服务都在用", tag: "换数据结构", bin: "plan", why: "对，牵得太深。" }, { id: "copy", text: "把按钮上的“提交”改成“保存”", tag: "改文案", bin: "do", why: "对，两个字的事。" }, { id: "param", text: "给接口加一个必填参数，几十个文件在调用", tag: "加必填参数", bin: "plan", why: "对，动的地方太多。" }, { id: "date", text: "给报名表加一条日期检查", tag: "日期检查", bin: "do", why: "对，范围很清楚。" }, { id: "split", text: "把一个大服务拆成几个小的", tag: "拆服务", bin: "plan", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="下一句，说什么" tone="night"><Sorter practiceId="next-line" ask="下一句？点下面的格子。" done="不用喊，也听得懂" bins={[{ id: "ex", label: "给例子", sub: "它没懂你要的样子", tone: "sun" }, { id: "test", label: "先写测试", sub: "情况多，老有漏", tone: "mint" }, { id: "ask", label: "让它问你", sub: "你也没想全", tone: "sky" }, { id: "one", label: "一条说完", sub: "互相牵着", tone: "coral" }]} items={[
    { id: "names", text: "让它规整姓名，三次三个样子", tag: "规整姓名", bin: "ex", why: "对，看两组就懂了。" }, { id: "formats", text: "要处理十几种输入，每次都漏一两种", tag: "十几种输入", bin: "test", why: "对，让测试替你盯着。" }, { id: "cache", text: "要做缓存，可团队里没人做过", tag: "第一次做缓存", bin: "ask", why: "对，先把坑问出来。" }, { id: "tangled", text: "修好折扣，税就错；修好税，折扣又错", tag: "折扣和税", bin: "one", why: "对，一起说，它才会一起想。" }, { id: "tone", text: "“回信友好一点”，它写得像在撒娇", tag: "回信语气", bin: "ex", why: "对，写两句给它看。" }, { id: "pay", text: "第一次接付款，不知道会出什么岔子", tag: "第一次接付款", bin: "ask", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "都计划", wrong: "改个按钮，也先写两页计划。", right: "小改动，直接做", why: "计划比改动还长，就是走过场。" },
    { short: "直接冲", wrong: "四十多个文件，先改起来再说。", right: "先定方案", why: "省下十分钟，赔进去一下午。" },
    { short: "拆开发", wrong: "两个互相牵着的问题，分两条发。", right: "一条消息说完", why: "不然修好这个，碰坏那个。" }
  ]} />,
  <Wrap lines={[["称一称", "动得多、没想好、牵得深，先计划"], ["翻东西", "交给 Explore subagent，只收摘要"], ["别加嗓门", "给例子，写测试，让它来问你"]]} tomorrow="没有人盯着的时候，它怎么跑，怎么停？" />,
  <ClosingSlide links={[
    { kind: "推荐观看", title: "The Explore → Plan → Code → Commit workflow in Claude Code", why: "Anthropic 官方 YouTube，从头走一遍，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=xJQuF02NAK8", pick: true },
    { kind: "推荐观看", title: "Building verification loops in Claude Code", why: "Anthropic 官方 YouTube，让它自己查对不对，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=mQZB0l-rhxE", pick: true }
  ]} />
];
