import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, range, vars } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 27 facts: cca-f-cert-pack/thirty-days/day-27.md; domain weights: CLAUDE_CERT_FAMILY.md, SYLLABUS_OFFICIAL.md.

/* ───────────── 丢了多少 ───────────── */

const LOSS = [{ t: "第一域", w: 27, lost: 13.5, rate: "错一半" }, { t: "第五域", w: 15, lost: 10, rate: "错三分之二" }];
function LostSlide() {
  const step = useStep("lost");
  const [mode, setMode] = useState("rate");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "cost" : "rate"); }, [step]);
  const cost = mode === "cost";
  return (
    <Frame slideId="lost" eyebrow="讲解" title="看丢了多少" tone="night">
      <div className="duo">
        <div className={`cakes${cost ? " cost" : ""}`}>{LOSS.map((d, i) => <div key={d.t} className={cost === (i === 0) ? "pick27" : ""}><b>{d.t}</b><span className="cake" style={vars({ "--h": cost ? `${d.w * 12}px` : "200px", "--l": cost ? `${(d.lost / d.w) * 100}%` : i ? "66.7%" : "50%" })} data-free><i /></span><em>{cost ? `占 ${d.w}，丢 ${d.lost}` : d.rate}</em></div>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "rate", label: "看错得多不多", good: false }, { id: "cost", label: "看丢了多少", good: true }]} /><Verdict good={cost} big={cost ? "先补第一域" : "先补第五域？"}>{cost ? "它块头大，丢一半就很多。" : "别急，它们不一样大。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 漏掉的词 ───────────── */

const STEM = ["退款流程里，", "每次都必须", "先验证身份。", "团队想要", "最合适的做法。"];
const NOPE: Record<number, string> = { 0: "这是背景，说的是在哪。", 2: "这是要做的事，还差一点。", 3: "这句没有线索。", 4: "四个选项，个个都说自己合适。" };
function WordSlide() {
  const step = useStep("word");
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => { if (Number.isFinite(step)) setAt(step >= 3 ? 1 : null); }, [step]);
  const found = at === 1;
  return (
    <Frame slideId="word" eyebrow="讲解" title="明明都懂，还是选错了">
      <p className="stem27">{STEM.map((t, i) => <button key={t} type="button" className={at === i ? (i === 1 ? "hit" : "nope") : ""} aria-pressed={at === i} onClick={() => setAt(i)}>{t}</button>)}</p>
      <div className="pickrow"><p className={found ? "out" : ""}><em>你选的</em>在 prompt 里写一句提醒</p><p className={found ? "in27" : ""}><em>正确的</em>退款之前，用 hook 拦</p></div>
      <p className="say big-say" key={String(at)}>{at === null ? "哪几个字，本来能把你拉回来？" : found ? "就是它。把这五个字，写进复盘表。" : NOPE[at]}</p>
    </Frame>
  );
}

/* ───────────── 抛硬币 ───────────── */

const TOSS = [true, false, true, true, false, false, true, false];
function CoinSlide() {
  const step = useStep("coin");
  const [n, setN] = useState(1);
  useEffect(() => { if (Number.isFinite(step)) setN(step === 0 ? 1 : 2); }, [step]);
  const up = TOSS[(n - 1) % TOSS.length];
  return (
    <Frame slideId="coin" eyebrow="讲解" title="蒙对的，也算错题" tone="night">
      <div className="duo even">
        <div className="coinbox" data-free><div key={n} className={`coin${up ? "" : " tail"}`}><b>{up ? "对" : "错"}</b></div></div>
        <div className="side-col"><button type="button" className="solid-btn" onClick={() => setN(n + 1)}>再抛一次</button><ol className="tosses">{range(Math.min(n, 8)).map((i) => { const v = TOSS[(n - Math.min(n, 8) + i) % TOSS.length]; return <li key={i} className={v ? "ok" : ""}>{v ? "✓" : "✕"}</li>; })}</ol><Verdict good={up} big={up ? "这次蒙对了" : "这次没蒙对"}>{up ? "说得出另外三个错在哪吗？" : "同一道题，运气换了一边。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 一壶水 ───────────── */

function WaterSlide() {
  const step = useStep("water");
  const [mode, setMode] = useState("five");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "two" : "five"); }, [step]);
  const two = mode === "two";
  return (
    <Frame slideId="water" eyebrow="讲解" title="两天，一壶水，浇几盆">
      <div className={`pots${two ? " two" : ""}`}>{["第一域", "第二域", "第三域", "第四域", "第五域"].map((d, i) => <div key={d} className={two && (i === 0 || i === 3) ? "grow" : two ? "rest" : ""}><span className="leaf" data-free><i /><i /><u /></span><b>{d}</b></div>)}</div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "five", label: "五盆都浇一点", good: false }, { id: "two", label: "只浇最干的两盆", good: true }]} /><Verdict good={two} big={two ? "两盆都活了" : "每盆湿了个皮"}>{two ? "回看，动手，做题，三件都做。" : "两天过去，一盆也没起来。"}</Verdict></div>
    </Frame>
  );
}

const Table27 = () => <div className="sheet27">{["第 12 题", "第 31 题", "第 47 题"].map((t, i) => <p key={t}><b>{t}</b><i className={`m${i}`}>{["选错", "不知道", "没时间"][i]}</i></p>)}</div>;

export const slides = [
  <Cover title={["翻错题", "找为什么"]} lead="先把分数盖住。今天最值钱的，是那几道错的。" chips={["2 次提问", "动手做 2 件"]} orbit={["四种原因", "判据卡"]} art={<Table27 />} />,
  <LostSlide />,
  <Frame slideId="four" eyebrow="讲解" title="每道错题，只有四种原因"><Tabs slideId="four" follow={[0, 0, 1, 3]} panels={[
    { tab: "不知道", big: "没见过它", text: "回到那一天的课，学会它。", tone: "sky", art: <div className="why27"><b>？</b></div> }, { tab: "选错了", big: "都懂，没对上", text: "找出题目里漏掉的那个词。", tone: "coral", art: <div className="why27 two"><b>也行</b><b>最合适</b></div> }, { tab: "读漏了", big: "看错了问什么", text: "先读最后一句，再圈约束。", tone: "sun", art: <div className="why27"><b className="blur27">第一步？</b></div> }, { tab: "没时间", big: "来不及了", text: "改节奏，三分钟就走。", tone: "pink", art: <div className="why27"><b>0:00</b></div> }
  ]} /></Frame>,
  <WordSlide />, <CoinSlide />, <WaterSlide />,
  <Check slideId="check" practiceId="ran-out-of-time" question="You guessed the last six mock questions in one minute and got all six wrong. What should you work on?" options={[
    ["Re-learn the topics of those six.", "wrong:relearn"], ["Leave them out of the review.", "wrong:drop"], ["Pacing: find what slowed you down earlier.", "correct"], ["Reading every question twice as fast.", "wrong:speed"]
  ]} art={<div className="last6">{range(6).map((i) => <b key={i}>{55 + i}</b>)}<span>一分钟，全蒙的</span></div>} />,
  <Check slideId="check2" practiceId="all-did-not-know" question="A friend’s review table has 20 wrong answers, and every cause says “did not know”. What would you tell them?" options={[
    ["Go through the causes again, honestly.", "correct"], ["Start the whole course from Day 1.", "wrong:start"], ["The table is fine as it is.", "wrong:fine"], ["Take another mock first.", "wrong:mock"]
  ]} art={<div className="sheet27">{range(5).map((i) => <p key={i}><b>第 {[3, 9, 14, 22, 37][i]} 题</b><i className="m1">不知道</i></p>)}</div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="填一行复盘表" tone="night"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "哪一题", v: "第 12 题，第一域，选了 B，该选 C", tone: "sun" }, { k: "为什么错", v: "知道，但选错了", tone: "coral", note: "选项都懂" }, { k: "漏了哪个词", v: "“每次都必须”", tone: "pink", note: "写具体的字" }, { k: "回看哪里", v: "第 5 天，哪些步骤要强制", tone: "mint", note: "马上能做" }
  ]} says={["先把事实写下来。", "诚实一点，四种里挑一个。", "别写“没注意”。", "一行，就知道下一步干什么。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="它是哪一种"><Sorter practiceId="which-cause" ask="哪一种原因？点下面的格子。" done="原因对了，力气才花得对" bins={[{ id: "know", label: "不知道", tone: "sky" }, { id: "judge", label: "选错了", sub: "都懂，没对上", tone: "coral" }, { id: "read", label: "读漏了", tone: "sun" }, { id: "time", label: "没时间", tone: "pink" }]} items={[
    { id: "newword", text: "custom_id？这个词我头一回见", tag: "custom_id", bin: "know", why: "对，回到第 19 天。" }, { id: "either", text: "两个办法我都懂，没理会题目写的“成本敏感”", tag: "成本敏感", bin: "judge", why: "对，把这个词记下来。" }, { id: "first", text: "人家问第一步，我答成了最好的办法", tag: "问第一步", bin: "read", why: "对，先读最后一句。" }, { id: "rush", text: "第 58 题，还剩二十秒，随手点的", tag: "第 58 题", bin: "time", why: "对，改节奏。" }, { id: "config", text: "不清楚 --max-turns 是管什么的", tag: "max-turns", bin: "know", why: "对，回到第 15 天。" }, { id: "never", text: "hook 和 prompt 我都会，见了“绝不能”还是选了 prompt", tag: "绝不能", bin: "judge", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="写一张判据卡" tone="night"><Builder practiceId="write-criteria" name="我的判据卡 · 第一域" slots={[
    { id: "when", label: "遇到", ask: "遇到什么情况？", right: "“每次都必须”“绝不能”", wrong: ["第 5 天的内容", "比较难的题"], seat: 1 },
    { id: "pick", label: "就选", ask: "选哪个？", right: "hook，或者权限规则", wrong: ["prompt 里加粗", "更大的模型"], seat: 2 },
    { id: "why", label: "另一个不行", ask: "prompt 为什么不行？", right: "它多半会听，可还是会漏", wrong: ["因为老师说不行", "它太长了"], seat: 0 },
    { id: "from", label: "来自", ask: "这句从哪儿来？", right: "我自己错的第 12 题", wrong: ["网上抄的总结", "别人的笔记"], seat: 1 }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "答对不看", wrong: "答对的，就不用看了。", right: "不对，蒙对的要看", why: "说不出另外三个错在哪，就不算会。" },
    { short: "都补", wrong: "五个域，都补一补。", right: "不对，只补两个", why: "两个补透，胜过五个沾边。" },
    { short: "过几天", wrong: "过几天有空，再来复盘。", right: "不对，趁今天", why: "当时在犹豫什么，过两天就忘了。" }
  ]} />,
  <Wrap lines={[["看丢了多少", "权重大的，先补"], ["四种原因", "写下漏掉的那个词"], ["只补两个域", "蒙对的，也要看"]]} tomorrow="模考 B。这两天，到底补上了没有？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Extend Claude Code", why: "看 Compare similar features，分不清的两样放一起比", time: "10 分钟", url: "https://code.claude.com/docs/en/features-overview" },
    { kind: "官方文章", title: "Building effective agents", why: "第一域错得多，就通读这一篇", time: "25 分钟", url: "https://www.anthropic.com/engineering/building-effective-agents" }
  ]} />
];
