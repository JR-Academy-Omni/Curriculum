import { useState } from "react";

// Day 8 · 核实，别问它自己. One page per narration section, in the same order.

import { Ask, Cover, Swaps } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const STAMPS = [{ id: "ok", name: "核实了", tint: "mint" }, { id: "off", name: "对不上", tint: "coral" }, { id: "none", name: "查不到", tint: "sky" }] as const;
const Stamp = ({ id }: { id: string }) => { const s = STAMPS.find((x) => x.id === id)!; return <b className={`stamp tint-${s.tint}`} data-noclip>{s.name}</b>; };
const Pad = () => <div className="pad8" data-noclip><div>{["行业年增长 24.6%", "5 月 20 日开放", "首批 300 册"].map((t) => <p key={t}>{t}</p>)}</div><Stamp id="none" /><Stamp id="off" /><Stamp id="ok" /></div>;

/* ───────────── 2 · 你确定吗 ───────────── */

const SURE = ["是的，这个数据是准确的。", "我再次核对过，完全准确。", "确认无误，来自 2023 年的权威报告。", "百分之百确定，报告第 17 页有写。"];

function Mirror() {
  const step = useStep("mirror");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const n = Math.max(mine, isClassroom ? (step >= 2 ? 4 : step >= 1 ? 2 : 0) : 0);
  return (
    <Frame slideId="mirror" eyebrow="最顺手的那招" title="你问它：你确定吗？" tone="night">
      <div className="b-cols l mirror">
        <div className="chat8"><p className="b-ai claim8">市场规模年增长约 24.6%。</p>{SURE.slice(0, n).map((s, i) => <p key={s} className="b-ai sure" style={{ fontSize: 28 + i * 4 }}>{s}</p>)}
          <button type="button" className="run-btn" disabled={n >= 4} onClick={() => setMine(n + 1)}>{n >= 4 ? "再问也一样" : "你确定吗？"}</button></div>
        <div className="scales"><div><span>它的口气</span><div className="meter8"><i style={{ width: `${22 + n * 19}%` }} /></div></div><div><span>证据</span><p className="b-num">0 条</p></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 四种办法 ───────────── */

const WAYS = [
  { name: "查源", tint: "sky", did: "翻回你给它的那份文件", see: "第三条：试用期为三个月。" },
  { name: "核引用", tint: "coral", did: "去目录里搜，再翻开看", see: "书在，作者对。那句话呢？" },
  { name: "找第二个来源", tint: "mint", did: "官网、原始数据、懂行的同事", see: "两家抄同一篇，只算一个" },
  { name: "让它标依据", tint: "sunshine", did: "每条结论，注明出自哪一段", see: "标不出来的，先看它" }
] as const;

function Ways() {
  const step = useStep("ways");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(step, 3) : 0);
  const w = WAYS[at];
  return (
    <Frame slideId="ways" eyebrow="四种办法" title="证据，在它外面">
      <div className="drawers">
        <div className="chest" role="group" aria-label="四种办法">{WAYS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} className={`tint-${x.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><b>{x.name}</b><i aria-hidden /></button>)}</div>
        <div className={`found8 tint-${w.tint}`} key={at} role="status"><small>去哪儿</small><p>{w.did}</p><small>看到什么</small><p className="b-big">{w.see}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 两道门 ───────────── */

function Doors() {
  const step = useStep("doors");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const n = Math.max(mine, isClassroom ? Math.min(step, 2) : 0);
  const open = isClassroom ? Math.max(mine, step >= 1 ? 2 : 1) : n;
  return (
    <Frame slideId="doors" eyebrow="核引用" title="推开两道门，才能盖章">
      <div className="doors8">
        <blockquote>“书里说：好主管，一天只开一个会。”</blockquote>
        {[{ q: "这本书存在吗？", a: "在。作者也对。" }, { q: "真写了这句吗？", a: "翻遍那章，没有。" }].map((d, i) => (
          <button key={d.q} type="button" data-noclip disabled={open < i} className={`door8${open > i ? " open" : ""}`} onClick={() => setMine(Math.max(mine, i + 1))}><span className="behind" data-noclip><b>{d.a}</b></span><span className="leaf" data-noclip><i>{i + 1}</i><b>{d.q}</b><em>{open < i ? "先推第一道" : "推开"}</em></span></button>
        ))}
      </div>
      <p className={`b-moral ${isClassroom ? show(step, 2) : ""}`}>{open >= 2 ? <>书是真的，<span className="marker">话是补上的</span></> : "两道都过，才算核过"}</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="book-list" title="发给新主管的书单"
    scene={<div className="b-quote tint-mint shelf8"><div aria-hidden>{[1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div><footer>五本书，书名、作者、年份齐全<br />哪本是真的？看不出来</footer></div>}
    en="How should you verify the list?" zh="你怎么核这份书单？"
    options={[
      { en: "Ask Claude to confirm that all five books are real.", zh: "让 Claude 确认五本书都是真的。", outcome: "wrong:self" },
      { en: "Run the prompt again and keep the titles that repeat.", zh: "再生成一次，留下重复出现的。", outcome: "wrong:twice" },
      { en: "Look up each title in a library or bookstore catalogue.", zh: "每本去图书馆或书店目录里搜。", outcome: "correct" },
      { en: "Delete the years, since dates are the riskiest part.", zh: "把年份删掉，日期最容易错。", outcome: "wrong:hide" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const DEMO = [
  { say: "图书角将于 5 月 20 日开放。", where: "翻通知", see: "“图书角 5 月 2 日开放。”", stamp: "off", then: "按通知，改成 5 月 2 日" },
  { say: "周岚（2019）在《城市阅读学刊》中……", where: "搜文章，再搜刊名", see: "都没有", stamp: "none", then: "整句删掉" },
  { say: "首批图书约 300 册。", where: "翻通知", see: "“首批图书 300 册。”", stamp: "ok", then: "留着" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const [stamped, setStamped] = useState<number[]>([]);
  const at = picked ?? (isClassroom ? Math.min(2, Math.max(0, step - 1)) : 0);
  const d = DEMO[at];
  const done = (i: number) => stamped.includes(i) || (isClassroom && step > i);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把昨天的圈，核完" compact>
      <div className="b-cols l desk8">
        <div className="case8" key={at}><p className="said8">{d.say}</p><div className="went8"><small>{d.where}</small><p>{d.see}</p></div>{done(at) ? <><Stamp id={d.stamp} /><em>{d.then}</em></> : <button type="button" className="run-btn" onClick={() => { setPicked(at); setStamped([...stamped, at]); }}>盖章</button>}</div>
        <div className="b-stack log8"><b>核实记录</b>{DEMO.map((x, i) => <button key={x.say} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setPicked(i)}><span>{i + 1}</span>{done(i) ? STAMPS.find((s) => s.id === x.stamp)!.name : "还没核"}<small>{done(i) ? x.where : ""}</small></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 六个章 ───────────── */

const SIX = [
  { say: "员工试用期为三个月。", where: "员工手册 · 第三条", see: "“试用期为三个月。”", stamp: "ok", no: "你再念一遍手册上的字，是不是一样？" },
  { say: "入职满一年，年假 15 天。", where: "员工手册 · 第七条", see: "“满一年，年假 10 天。”", stamp: "off", no: "一个 15，一个 10，你看到原文了。" },
  { say: "推荐阅读：李铃《带新人的三十天》。", where: "图书馆目录", see: "搜书名，0 条。搜作者，0 条。", stamp: "none", no: "目录里一条都没有，能说明什么？" },
  { say: "《团队协作的五大障碍》，作者兰西奥尼。", where: "图书馆目录", see: "有这本书，作者：帕特里克·兰西奥尼。", stamp: "ok", no: "这回真搜到了，作者也对。" },
  { say: "新规 7 月 1 日生效，两家网站都这么写。", where: "两家网站", see: "都转自同一篇博客，博客没写出处。", stamp: "none", no: "两家抄的同一篇，那一篇也没出处。算有证据吗？" },
  { say: "这组数据已经过仔细检查，准确无误。", where: "谁检查的？", see: "Claude 自己。", stamp: "none", no: "它给自己点的头，外面有证据吗？" }
];

function Practice() {
  const { outcome, revealed, submit } = usePractice("six-stamps");
  const [at, setAt] = useState(0);
  const [looked, setLooked] = useState(false);
  const [miss, setMiss] = useState("");
  const done = revealed || at >= SIX.length;
  const c = SIX[Math.min(at, 5)];
  const press = (id: string) => {
    if (id !== c.stamp) return setMiss(c.no);
    setMiss(""); setLooked(false); setAt(at + 1);
    if (at + 1 === SIX.length) submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="六条，六个章" compact>
      <div className="b-cols l desk8">
        {done ? <div className="case8 alldone"><p className="b-big">六条，都有着落了</p></div> :
          <div className="case8" key={at}><i className="nth">{at + 1} / 6</i><p className="said8">{c.say}</p>
            {looked ? <div className="went8"><small>{c.where}</small><p>{c.see}</p></div> : <button type="button" className="run-btn" onClick={() => setLooked(true)}>去查</button>}
            {looked && <div className="b-row pads" role="group" aria-label="盖哪个章">{STAMPS.map((s) => <button key={s.id} type="button" className={`tint-${s.tint}`} onClick={() => press(s.id)}>{s.name}</button>)}</div>}
            <p className="miss8" role="status">{miss}</p></div>}
        <div className="wall8">{SIX.map((x, i) => <div key={x.say} className={i < at || revealed ? "done" : ""}>{i < at || revealed ? <Stamp id={x.stamp} /> : i + 1}</div>)}</div>
      </div>
      {outcome && <TeacherReply practiceId="six-stamps" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个差一点就信了" tone="night">
    <Swaps items={[
      { say: "它给了链接呢", title: "点进去，找到那一句", fix: "网址可能打不开，也可能打开了没有那句话。链接只是线索。", tint: "coral" },
      { say: "网上好几篇都这么说", title: "十篇没出处，等于零", fix: "顺着往回找：原报告、原始数据、官方页面。", tint: "mint" },
      { say: "说得这么具体，应该是真的", title: "具体，不是证据", fix: "没查到，就是没核实。删、改，或者标成待确认。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="证据，在它外面"
    keeps={[
      { big: "别照镜子", text: "让它再检查一遍，不算核实", tint: "coral" },
      { big: "两道门", text: "存在吗？真说了吗？", tint: "sky" },
      { big: "查不到", text: "删掉、改写，或者标成待确认", tint: "mint" }
    ]}
    next="每份都这么核，一天就不用干别的了。力气该花在哪儿？"
    read={{ title: "Can you trust what AI tells you?", why: "一段短片，讲怎么判断该信几分。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/can-you-trust-what-ai-tells-you", length: "5 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>核实<br />别问它自己</>} lead="三个章，盖给每一句话" orbit={["你确定吗？", "我很确定", "真的吗？", "百分之百"]} art={<Pad />} />,
  <Mirror />, <Ways />, <Doors />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
