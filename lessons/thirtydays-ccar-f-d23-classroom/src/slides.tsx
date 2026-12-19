import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Spot, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 23 facts: cca-f-cert-pack/thirty-days/day-23.md.

/* ───────────── 自己试 ───────────── */

function RetrySlide() {
  const step = useStep("retry");
  const [tries, setTries] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setTries(step === 0 ? 0 : 3); }, [step]);
  return (
    <Frame slideId="retry" eyebrow="讲解" title="小毛病，先自己试" tone="night">
      <div className="knocks">{["没通", "没通", "通了"].map((t, i) => <div key={i} className={`door23${i < tries ? (i === 2 ? " open" : " shut") : ""}`}><i /><b>{i < tries ? t : `第 ${i + 1} 次`}</b></div>)}</div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setTries(tries >= 3 ? 0 : tries + 1)}>{tries >= 3 ? "从头再看" : "敲一下"}</button><p className="say" key={tries}>{["超时了，先别急着上报。", "等一会儿，再敲。", "再等久一点。", "好了，上面都不用知道。"][tries]}</p></div>
    </Frame>
  );
}

/* ───────────── 四样东西 ───────────── */

const FOUR = [["哪一类", "暂时的，库超时", "sun"], ["试过什么", "三次，越等越久", "sky"], ["拿到多少", "八条摘要，有链接", "mint"], ["还能怎么办", "换备用的库", "pink"]];
const Slip = () => <ul className="slip23">{FOUR.map(([k, v, t]) => <li key={k} className={`c-${t}`}><span>{k}</span><b>{v}</b></li>)}</ul>;
function FourSlide() {
  const step = useStep("four");
  const [mode, setMode] = useState("bad");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "good" : "bad"); }, [step]);
  const good = mode === "good";
  return (
    <Frame slideId="four" eyebrow="讲解" title="上报，带四样东西">
      <div className="duo even">
        {good ? <Slip /> : <p className="failed23">failed</p>}
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "bad", label: "一个字", good: false }, { id: "good", label: "四样东西", good: true }]} /><Verdict good={good} big={good ? "马上能拍板" : "只能猜"}>{good ? "换个库再查，还是先往下走。" : "为什么？试过没有？还有救吗？"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 空手装没事 ───────────── */

function FakeSlide() {
  const step = useStep("fake");
  const [look, setLook] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setLook(step >= 2); }, [step]);
  return (
    <Frame slideId="fake" eyebrow="讲解" title="最危险的一种，空手装没事" tone="night">
      <div className="masks">
        <div className={`mask23${look ? " off" : ""}`}><span>交回来的</span><b>{look ? "库没连上" : "[ ]"}</b><em>{look ? "ECONNREFUSED" : "0 条结果"}</em></div>
        <i>→</i>
        <div className="paper23"><span>最后的报告</span><b>“没有相关研究。”</b><em className={look ? "wrong" : ""}>{look ? "根本没查过" : "看着很正常"}</em></div>
      </div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setLook(!look)}>{look ? "穿回去" : "扒开看看"}</button><p className="say" key={String(look)}>{look ? "错误穿了一身正常的衣服。" : "空单子，谁也不会多问一句。"}</p></div>
    </Frame>
  );
}

/* ───────────── 别全停 ───────────── */

function StopSlide() {
  const step = useStep("stop");
  const [mode, setMode] = useState("all");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "go" : "all"); }, [step]);
  const go = mode === "go";
  return (
    <Frame slideId="stop" eyebrow="讲解" title="一个没回来，别全停">
      <div className={`lanes23${go ? " go" : ""}`} key={mode}>{["政府网站", "行业报告", "新闻", "论文库"].map((t, i) => <p key={t} className={i === 3 ? "lost" : ""}><b>{t}</b><span>{i === 3 ? (go ? "报告里写明：没有覆盖" : "超时") : go ? "用上了" : "扔了"}</span></p>)}</div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "all", label: "全部重来", good: false }, { id: "go", label: "带着三份走", good: true }]} /><Verdict good={go} big={go ? "缺口写明白" : "三份白查了"}>{go ? "看报告的人，心里有数。" : "好好的材料，也跟着扔了。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 门 ───────────── */

const DOORS = [{ id: "shut", name: "门没敲开", sub: "没连上", again: ["等会儿再敲。", "又敲了一次，开了！"], good: true }, { id: "bare", name: "屋里没有", sub: "连上了，真没有", again: ["这就是答案。", "还是没有。别敲了。"], good: false }];
function EmptySlide() {
  const step = useStep("empty");
  const [hits, setHits] = useState([0, 0]);
  return (
    <Frame slideId="empty" eyebrow="讲解" title="没敲开门，还是屋里没人" tone="night">
      <div className="rooms">{DOORS.map((d, i) => (
        <div key={d.id} className={`room ${d.id}${hits[i] ? " hit" : ""} ${lift(step, i)}`}>
          <div className="frame23"><i className="leaf" /><span>{range(3).map((n) => <u key={n} />)}</span></div>
          <div><b>{d.name}</b><em>{d.sub}</em><p key={hits[i]}>{d.again[Math.min(hits[i], 1)]}</p><button type="button" onClick={() => setHits(hits.map((h, k) => k === i ? (h + 1) % 3 : h))}>再试一次</button></div>
        </div>
      ))}</div>
    </Frame>
  );
}

/* ───────────── 出处 ───────────── */

const HANDS = ["查的人", "分析的人", "写的人"];
function TagSlide() {
  const step = useStep("tag");
  const [mode, setMode] = useState("drop");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "keep" : "drop"); }, [step]);
  const keep = mode === "keep";
  return (
    <Frame slideId="tag" eyebrow="讲解" title="话传三遍，出处就丢了">
      <div className="relay23" key={mode}>{HANDS.map((h, i) => { const has = keep || i === 0; return <div key={h} style={{ animationDelay: `${i * 0.35}s` }}><em>{h}</em><b>成本降了 12%</b><span className={has ? "" : "gone"}>{has ? "来源 A，第 14 页" : i === 1 ? "来源……？" : "谁说的？"}</span></div>; })}</div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "drop", label: "最后再补", good: false }, { id: "keep", label: "一路带着", good: true }]} /><Verdict good={keep} big={keep ? "翻得回去" : "你敢信吗？"}>{keep ? "哪份资料，第几页，都在。" : "到最后想补，也找不着了。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 十二和八 ───────────── */

const WAYS = [{ id: "mid", label: "取个中间", text: "成本降了大约 10%。", good: false, big: "没人说过这个数" }, { id: "pick", label: "挑一个", text: "成本降了 12%。", good: false, big: "另一个被你藏了" }, { id: "both", label: "都写上", text: "来源 A 说 12%，来源 B 说 8%。统计的范围不一样。", good: true, big: "读的人自己能判断" }];
function ClashSlide() {
  const step = useStep("clash");
  const [at, setAt] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setAt(step >= 2 ? 2 : 0); }, [step]);
  const now = WAYS[at];
  return (
    <Frame slideId="clash" eyebrow="讲解" title="一个说十二，一个说八" tone="night">
      <div className="versus"><p><b>12%</b><span>来源 A</span></p><i>?</i><p><b>8%</b><span>来源 B</span></p></div>
      <div className="three-ways">{WAYS.map((w, i) => <button key={w.id} type="button" aria-pressed={i === at} className={i === at ? (w.good ? "on good" : "on") : ""} onClick={() => setAt(i)}>{w.label}</button>)}</div>
      <div className={`written ${now.good ? "good" : ""}`} key={now.id}><p>“{now.text}”</p><b>{now.big}</b></div>
    </Frame>
  );
}

/* ───────────── 少一块 ───────────── */

function HoleSlide() {
  const step = useStep("hole");
  const [up, setUp] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setUp(step >= 1); }, [step]);
  return (
    <Frame slideId="hole" eyebrow="讲解" title="谁都没错，就是少一块">
      <div className="tree23">
        <div className={`row23 top${up ? " lit" : ""}`}><em>派工单</em>{["房租", "交通", "安全"].map((t) => <b key={t}>{t}</b>)}<b className="none">{up ? "学区？没派" : ""}</b></div>
        <div className="row23"><em>查资料</em>{range(3).map((i) => <b key={i}>✓</b>)}<b className="none" /></div>
        <div className="row23"><em>报告</em>{["房租", "交通", "安全"].map((t) => <b key={t}>{t}</b>)}<b className="none miss">学区呢？</b></div>
      </div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setUp(!up)}>{up ? "从头再看" : "往上查"}</button><p className="say" key={String(up)}>{up ? "拆任务的时候，就漏了。" : "没人报错，没人交空单子。"}</p></div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["没查到？", "是没连上"]} lead="出了错怎么往上说，写报告怎么不藏着掖着。" chips={["2 次提问", "动手做 2 件"]} orbit={["coordinator", "timeout", "出处"]} art={<div className="paper23 cover23"><span>最后的报告</span><b>“没有相关研究。”</b><em className="wrong">根本没查过</em></div>} />,
  <RetrySlide />, <FourSlide />, <FakeSlide />, <StopSlide />, <EmptySlide />, <TagSlide />, <ClashSlide />, <HoleSlide />,
  <Check slideId="check" practiceId="one-of-four" question="Three of four research agents are done. The fourth has retried three times and its database is still down. What should the coordinator do?" options={[
    ["Restart all four agents.", "wrong:restart"], ["Publish it and say nothing.", "wrong:hush"], ["Use the three, and state the gap.", "correct"], ["Keep retrying until it works.", "wrong:forever"]
  ]} art={<div className="lanes23 go mini">{range(4).map((i) => <p key={i} className={i === 3 ? "lost" : ""}><b>{i === 3 ? "✕" : "✓"}</b></p>)}</div>} />,
  <Check slideId="check2" practiceId="no-source" question="The report says “most employers have added remote work”. You cannot find any source that said it. What do you do?" options={[
    ["Remove it, or mark it as unsupported.", "correct"], ["Add “probably” to the sentence.", "wrong:soft"], ["Attach the closest source you have.", "wrong:cite"], ["Keep it, because it sounds reasonable.", "wrong:keep"]
  ]} art={<div className="paper23"><b>“多数雇主都增加了……”</b><em className="wrong">谁说的？</em></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="一张上报单" tone="night"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "哪一类毛病", v: "暂时的，论文库超时", tone: "sun", note: "再试可能有救" }, { k: "试过什么", v: "三次，一次比一次等得久", tone: "sky", note: "别再让我试" }, { k: "拿到多少", v: "前两页，八条摘要，带链接", tone: "mint", note: "能先用" }, { k: "还能怎么办", v: "换备用的库，或者晚点再试", tone: "coral", note: "给一条路" }
  ]} says={["先说清楚，有没有救。", "省得上面让你重来一遍。", "别藏着，这些有用。", "coordinator 看一眼，就能定。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="填一张上报单"><Builder practiceId="fill-the-report" name="查学费的那一路" slots={[
    { id: "kind", label: "哪一类", ask: "什么毛病？", right: "暂时的，网站打不开", wrong: ["出错了", "没有学费信息"], seat: 1 },
    { id: "tried", label: "试过什么", ask: "你都试了什么？", right: "三次，每次多等一会儿", wrong: ["试过了", "没试，直接上报"], seat: 2 },
    { id: "got", label: "拿到多少", ask: "手里有什么？", right: "两所学校的学费，带链接", wrong: ["没查全，就不提了", "估一个大概的数"], seat: 0 },
    { id: "next", label: "还能怎么办", ask: "给上面指条路。", right: "改查招生手册，或晚点再试", wrong: ["你看着办", "整个任务停掉"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这份报告，哪里不老实"><Spot practiceId="dishonest-lines" ask="点出不老实的三句。" lines={[
    { id: "source", text: "协会的调查显示，六成会员增加了远程岗位。（来源 A）" }, { id: "nosrc", text: "大家普遍认为，远程办公效率更高。", fault: "谁说的？" }, { id: "both", text: "成本，来源 B 说降 12%，来源 C 说降 8%，范围不同。" }, { id: "avg", text: "综合来看，离职率下降大约两成。", fault: "两个数取了平均" }, { id: "gap", text: "论文库当时打不开，学术研究这部分没有覆盖。" }, { id: "fake", text: "没有发现相关的政府规定。（其实网站没连上）", fault: "没连上，不是没有" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "空单子", wrong: "没连上，交一张空单子。", right: "说没连上", why: "不然报告会写成“没有”。" },
    { short: "全重来", wrong: "一路没回来，全部重来。", right: "带着有的走", why: "缺的那块，写明白就好。" },
    { short: "挑一个", wrong: "两个数不一样，挑一个写上。", right: "都写上", why: "谁说的，为什么不一样。" }
  ]} />,
  <Wrap lines={[["上报带四样", "哪一类，试过什么，拿到多少，怎么办"], ["没连上，真没有", "没连上能再试，真没有就是答案"], ["老实写报告", "带出处，摆分歧，写缺口"]]} tomorrow="题目长长一大段，四步就能拆开。" />,
  <ClosingSlide links={[
    { kind: "官方文章", title: "Our multi-agent research system", why: "看 Production reliability，官方踩过的坑", time: "10 分钟", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { kind: "官方文档", title: "Citations", why: "看 How citations work，出处长什么样", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/citations" },
    { kind: "官方 Prompt", title: "citations_agent.md", why: "专门补引用，看它怎么不改原文", time: "10 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/prompts/citations_agent.md" }
  ]} />
];
