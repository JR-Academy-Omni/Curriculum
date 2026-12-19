import { type CSSProperties, useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, Pills, QuizPage, WrapPage } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 13 · 选检索架构. One slide per narration section, same ids and order.

const Book = () => <span className="book13" aria-hidden><i /><i /><i /></span>;
const Cards = () => <span className="cards13" aria-hidden>{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span>;
const Trail = () => <svg className="trail13" viewBox="0 0 200 130" aria-hidden><path d="M14 112C50 112 44 66 82 66S112 26 148 26" /><circle cx="14" cy="112" r="11" /><circle cx="82" cy="66" r="11" /><circle cx="162" cy="30" r="20" className="lens" /><path className="stick" d="M176 46l18 20" /></svg>;

const WelcomeSlide = () => (
  <Cover title={<>资料还没看，<br />库先建了？</>} lead="下课的时候，给你一套资料，你能选出最合适的找法。" chips={["三种找法", "追一个超时"]}
    orbit={[{ text: "切块" }, { text: "索引" }, { text: "全放进去" }, { text: "关键词" }, { text: "兜底" }, { text: "线索" }]}>
    <div className="hero13"><div className="tone-coral"><Book /><b>整本端上来</b></div><div className="tone-sky"><Cards /><b>翻索引卡</b></div><div className="tone-mint"><Trail /><b>追线索</b></div></div></Cover>
);

/* ───────────── three ───────────── */

const WAYS = [
  { tone: "coral", art: <Book />, name: "整本端上来", en: "全量放进上下文", good: "资料小，问题要前后对照", cost: "放不下的时候，就不行了" },
  { tone: "sky", art: <Cards />, name: "翻索引卡", en: "预建 RAG", good: "资料成千上万，还要秒回", cost: "要养索引，切块会丢上下文" },
  { tone: "mint", art: <Trail />, name: "追线索", en: "agentic search", good: "要追好几步，资料天天变", cost: "慢一点，贵一点" }
];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [0, 2, 3][i]);
  return (
    <Frame slideId="three" eyebrow="讲解 · 三种检索架构" title="查一句话，有三种找法">
      <div className="three ways13">{WAYS.map((w, i) => { const on = open(i); return <button key={w.name} type="button" aria-pressed={on} className={`tone-${w.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}>{w.art}<b>{w.name}</b><small>{w.en}</small>{on ? <><p className="pop">{w.good}</p><p className="cost">{w.cost}</p></> : <p className="cost">什么时候用它？点开</p>}</button>; })}</div>
      <p className={`foot-line ${show(step, 1)}`}>官方的参考线：20 万 token 以内，约 500 页，可以整本放</p>
    </Frame>
  );
}

/* ───────────── pick ───────────── */

function PickSlide() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [size, setSize] = useState("big");
  const [change, setChange] = useState("slow");
  const [mine, setMine] = useState<string | null>(null);
  const hop = mine ?? (isClassroom && step === 1 ? "many" : "one");
  const w = hop === "many" ? 2 : size === "small" ? 0 : change === "fast" ? 2 : 1;
  const why = hop === "many" ? "下一步看哪儿，得边看边定" : size === "small" ? "放得下，就整本给它" : change === "fast" ? "索引追不上，让它直接去看最新的" : "资料大又稳定，一步就能找到";
  return (
    <Frame slideId="pick" eyebrow="讲解 · 怎么选" title="拨一拨，答案就变了" tone="night">
      <div className="two pick13"><div className="knobs13">
        <div><b>资料多大？</b><Pills label="资料多大" value={size} onPick={setSize} options={[{ id: "small", text: "几十页" }, { id: "big", text: "几十万篇" }]} /></div>
        <div><b>多久变一次？</b><Pills label="多久变一次" value={change} onPick={setChange} options={[{ id: "slow", text: "偶尔更新" }, { id: "fast", text: "一天几十次" }]} /></div>
        <div><b>问题要几步？</b><Pills label="问题要几步" value={hop} onPick={setMine} options={[{ id: "one", text: "找到那一处就行" }, { id: "many", text: "要一步步追" }]} /></div></div>
        <div className={`result13 tone-${WAYS[w].tone} flip`} key={w} aria-live="polite">{WAYS[w].art}<b>{WAYS[w].name}</b><small>{WAYS[w].en}</small><p>{why}</p></div></div>
    </Frame>
  );
}

/* ───────────── chunk ───────────── */

function ChunkSlide() {
  const step = useStep("chunk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const tag = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="chunk" eyebrow="讲解 · contextual retrieval" title="剪下来的纸片，丢了名字">
      <div className="search13"><Icon name="search" /><span>星河公司 第二季度 收入</span></div>
      <div className={`chunks13 ${tag ? "tagged" : ""}`}>
        <div className="scrap"><small>纸片 A</small><p>办公室搬到新地址，访客请走东门。</p></div>
        <div className="scrap hit">{tag && <em className="pop">来自：星河公司第二季度财报，收入部分</em>}<small>纸片 B</small><p>本季度收入增长 3%。</p><strong>{tag ? "找到了" : "没认出来"}</strong></div>
        <div className="scrap"><small>纸片 C</small><p>第二季度招聘计划，见附表。</p></div>
      </div>
      <div className="bar"><p className={tag ? "" : "miss13"}>{tag ? "补一句来历，就认得出了" : "答案就在 B，可它没写是哪家公司"}</p><button type="button" className="run-btn" onClick={() => setMine(!tag)}>{tag ? "把说明撕掉" : "给纸片补一句来历"}</button></div>
      <div className={`stat13 ${show(step, 3)}`}><span>没找到的比例</span><i><em style={{ width: "100%" }}>切完直接搜 5.7%</em></i><i><em className="good" style={{ width: "51%" }}>加说明和关键词 2.9%</em></i></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="没有一段像，怎么办？" practiceId="no-hit"
    question={inLang("检索相关度都很低，系统该怎么答？", "Every retrieved passage scores low. What should the system say?")}
    options={[
      { label: inLang("用最像的那一段来答", "Answer from the closest passage"), outcome: "wrong:best" },
      { label: inLang("直说没找到，请核对药名", "Say nothing was found and ask to check the name"), outcome: "correct" },
      { label: inLang("让模型凭常识说个剂量", "Let the model give a dose from memory"), outcome: "wrong:guess" }
    ]}
    rightNote="对，没找到就说没找到" retryNote="手里一份像样的资料都没有，能说剂量吗？">
    <div className="scores13"><small>查：某种药的成人剂量</small>{[["另一种药的说明", 22], ["药房营业时间", 14], ["用药登记表", 9]].map(([t, v]) => <div key={t}><b>{t}</b><i><em style={{ width: `${v}%` }} /></i></div>)}<p>及格线在这儿 <span aria-hidden>↑</span></p></div>
  </CheckPage>
);

/* ───────────── chase ───────────── */

const HOPS = [{ t: "接口入口", s: "它调用了库存服务", next: "去看库存服务" }, { t: "库存服务", s: "里面有一句查询", next: "这句什么时候写的？" }, { t: "提交记录", s: "三天前，去掉了一个缓存", next: "就是它" }];
function ChaseSlide() {
  const step = useStep("chase");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [rag, setRag] = useState<boolean | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const r = rag ?? (isClassroom && step >= 4);
  return (
    <Frame slideId="chase" eyebrow="老师演示" title="“这个接口，为什么偶尔超时？”" tone="night" compact>
      <div className="hops13">{HOPS.map((h, i) => <div key={h.t} className={`${i < n ? "seen" : ""} ${i === 2 && n > 2 ? "found" : ""}`}><span>{i + 1}</span>{i < n ? <><b className="pop">{h.t}</b><p>{h.s}</p><em>{h.next}</em></> : <b>？</b>}</div>)}</div>
      <div className="bar"><p>{n === 0 ? "第一步，你会去哪儿看？" : n < 3 ? "下一步去哪儿，上一步告诉你了" : "三步，追到了"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "重新追一遍" : "往下追一步"}</button></div>
      <div className="rag13"><button type="button" className="ghost-btn" onClick={() => setRag(!r)}>{r ? "收起来" : "要是用索引卡呢？"}</button>{r && <div className="pop"><span>接口入口</span><span>接口说明文档</span><span>另一个接口的入口</span><b>三天前那次改动，没在里面</b></div>}</div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const WAY = ["整本端上来", "翻索引卡", "追线索"];
const CASES: Case[] = [
  { id: "drug", icon: "shield", tone: "coral", title: "医院十年的药品说明书", facts: ["几万份，很少更新", "医生要马上查到用法用量"], why: "又大又稳定，一步就能找到。纸片上要写清是哪种药。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 1, wrong: "way" }, { id: "why", text: "建索引时，最该补什么？", options: ["每块写清是哪种药", "每块切得更碎"], answer: 0, wrong: "why" }, { id: "back", text: "没找到怎么办？", options: ["凭印象给个剂量", "说没找到，请核对药名"], answer: 1, wrong: "back" }] },
  { id: "post", icon: "flag", tone: "sunshine", title: "200 份事故复盘", facts: ["隔几周多一份", "“以前有没有类似的，怎么解决的？”"], why: "要先找像的，再打开细看，还可能顺着链接追下去。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 2, wrong: "way" }, { id: "why", text: "为什么？", options: ["要比对，还要顺着往下看", "因为文件名比较长"], answer: 0, wrong: "why" }, { id: "back", text: "追不到头怎么办？", options: ["一直找，直到找到", "到步数上限，交出已有线索"], answer: 1, wrong: "back" }] },
  { id: "faq", icon: "chat", tone: "mint", title: "15 页的产品 FAQ", facts: ["一个月改一两次", "客户反复来问"], why: "十五页，整本给它就好，再配上缓存。千万别建库。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 0, wrong: "way" }, { id: "why", text: "反复问，成本怎么办？", options: ["配上 prompt caching", "每次只给一半"], answer: 0, wrong: "why" }, { id: "back", text: "FAQ 里没写的呢？", options: ["说这里没写，转给人", "猜一个差不多的"], answer: 0, wrong: "back" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="三套资料，怎么找？" compact><CaseBoard practiceId="pick-search" cases={CASES} unit="套" doneText="三套都定好了" /></Frame>;

/* ───────────── exam ───────────── */

const MARKS = [{ tone: "coral", k: "多大", t: "20 份政策，十几万字" }, { tone: "sunshine", k: "多久变", t: "一年改一两次" }, { tone: "sky", k: "要几步", t: "一个问题，常要对照两三份" }];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const all = [0, 1, 2].every(on);
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场上怎么读" title="两个月没搞定，先圈三样">
      <div className="stem13">{MARKS.map((m, i) => <button key={m.k} type="button" aria-pressed={on(i)} className={`tone-${m.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((x) => [...x, i])}><em>{on(i) ? m.k : "点它，圈出来"}</em>{m.t}</button>)}</div>
      <div className="two end13"><div className={all ? "cut" : ""}><Cards /><p>切块，建库，调参数<br /><b>每次只捞到一部分</b></p></div><div className={all ? "win" : "dim"}><Book /><p>{all ? <>全放进去，配上缓存<br /><b>几份一起看得到</b></> : "圈完三样，答案就出来了"}</p></div></div>
      <p className={`foot-line ${show(step, 3)}`}>找对了，还要看最后答对没有</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先看资料，再选找法" today="看看手边那套资料，数一数到底有多少页"
    cards={[{ tone: "coral", name: "小", text: "整本给它，配上缓存", icon: "doc" }, { tone: "sky", name: "大，又稳定", text: "翻索引卡，写上来历，留好兜底", icon: "search" }, { tone: "mint", name: "要一步步追", text: "给工具，给上限", icon: "flag" }]}
    links={[{ href: "https://www.anthropic.com/engineering/contextual-retrieval", title: "Introducing Contextual Retrieval", note: "官方文章 · 先看讲长 prompt 的那一小节" }, { href: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", title: "Effective context engineering for AI agents", note: "官方文章 · 看讲 agentic search 的那一节" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ThreeSlide key="three" />, <PickSlide key="pick" />, <ChunkSlide key="chunk" />, <CheckSlide key="check" />,
  <ChaseSlide key="chase" />, <PracticeSlide key="practice" />, <ExamSlide key="exam" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
