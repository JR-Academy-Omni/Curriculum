import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Runner, Say, Sorter, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 19 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["第几条？", "原文呢？", "找不到", "去问财务"].map((text) => ({ text }))}><CoverSlab big={<>“一般<br />可以报”</>} stamp="谁说的？" tone="bubblegum" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">找不到，<br />就说找不到</h1>
        <p className="lead cover-in">让它只说<br />资料里有的</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一份<b>老实的 prompt</b></p>
      </div>
    </Frame>
  );
}


/* 它为什么敢答：制度里有，照着答；制度里没有，常识补上 */
const why = (
  <Frame key="why" slideId="why" eyebrow="同一个助手，两个问题" title="缺的那块，谁来补" compact>
    <Runner slideId="why" nodes={["问题", "制度三页", "它的常识", "回答"]} follow={[[0, 1], [1, 1], [1, 2], [1, 3], [1, 3]]} tracks={[
      { name: "制度里有", frames: [
        { on: 0, say: "问：住宿标准是多少？", log: "question: 住宿标准？" },
        { on: 1, say: "翻到第四条，找到了", log: "第 4 条：每晚不超过 220 元", tone: "good" },
        { on: 3, say: "照着答，还标了条款", log: "每晚最多 220 元（第 4 条）", tone: "good" }
      ] },
      { name: "制度里没有", frames: [
        { on: 0, say: "问：洗衣费能报吗？", log: "question: 洗衣费能报吗？" },
        { on: 1, say: "三页翻遍，没有这一条", tone: "warn" },
        { on: 2, say: "常识里，别家公司写过类似的规定", log: "别家的规定：长期出差，洗衣费可报", tone: "warn" },
        { on: 3, say: "拼成一句肯定的话，没有来源", log: "洗衣费，超过 7 天可以报。", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

const SAYS = [
  { name: "只说回答", prompt: "回答下面的问题。", t: "bad", a: "可以报。", b: "出差超过七天，洗衣费凭小票报销。" },
  { name: "只根据制度", prompt: "只根据下面的制度回答。", t: "warn", a: "制度里没有直接写。", b: "不过一般来说，出差久一点是可以报的。" },
  { name: "不用常识", prompt: "只根据下面的制度回答，不要用你对其他公司差旅制度的了解。", t: "good", a: "制度三页里没有洗衣费这一项。", b: "我没有拿别处的规定来补。" }
];

function OnlySlide() {
  const step = useStep("only");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? [0, 1, 2, 2][Math.min(step, 3)] : 0);
  const w = SAYS[now];
  return (
    <Frame slideId="only" eyebrow="同一个问题：洗衣费能报吗？" title="这一条，怎么写" tone="night" compact>
      <Tabs names={SAYS.map((x) => x.name)} now={now} pick={setOwn} />
      <p className="promptline"><span>prompt</span>{w.prompt}</p>
      <div className={`reply3 ${w.t}`} key={now}><b>{w.a}</b><p>{w.b}</p></div>
    </Frame>
  );
}

const EXITS = [
  { label: "找不到就说找不到", tone: "warn" as const, title: "制度里找不到这一条。", text: "只有一句，同事不知道该问谁。" },
  { label: "尽量回答，实在不行再说找不到", tone: "bad" as const, title: "一般情况下，出差超过七天可以报。", text: "后面才补一句：制度没有明确规定。" },
  { label: "不确定就别回答", tone: "warn" as const, title: "我不确定。", text: "连住宿标准，也只答了这一句。" },
  { label: "没有就说固定的一句，并告诉人去问谁", tone: "good" as const, title: "制度里找不到这一条，请咨询财务部。", text: "没有半句常识，同事也知道下一步。" }
];

function ExitSlide() {
  const step = useStep("exit");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? [-1, 0, 1, 2, 3][Math.min(step, 4)] : -1);
  const e = now >= 0 ? EXITS[now] : null;
  return (
    <Frame slideId="exit" eyebrow="洗衣费能报吗？制度里没写" title="出口，四种写法" compact>
      <div className="tryfix">
        <div className="tryfix-list">{EXITS.map((x, i) => <button key={x.label} type="button" data-a={import.meta.env.DEV ? (i === 3 ? "1" : "0") : undefined} className={`patch ${now === i ? (x.tone === "good" ? "root" : "now") : ""}`} onClick={() => setOwn(i)}>{x.label}</button>)}</div>
        <Stage tone={e ? e.tone : "warn"} className="tryfix-stage"><div key={now} className="pop-in"><b>{e ? e.title : "同一个问题"}</b><p>{e ? e.text : "洗衣费能报吗？点一种写法"}</p></div></Stage>
      </div>
    </Frame>
  );
}

const quote = (
  <Frame key="quote" slideId="quote" eyebrow="很厚的手册，两步走" title="先摘原话，再回答" compact>
    <Runner slideId="quote" nodes={["长手册", "摘原句", "回答", "反查"]} follow={[[0, 0], [0, 2], [0, 3], [0, 3], [1, 2], [1, 3]]} tracks={[
      { name: "先摘再答", frames: [
        { on: 0, say: "手册放在最上面，问题放在最后", log: "<document> 手册全文 </document>" },
        { on: 1, say: "第一步：逐字抄出相关的句子，编号", log: "quotes: [1] 原句，一字不改" },
        { on: 1, say: "一句都找不到，就老实说", log: "No relevant quotes found.", tone: "warn" },
        { on: 2, say: "第二步：只根据这些原句回答，引用编号", log: "答案……（见 [1]）", tone: "good" }
      ] },
      { name: "答完反查", frames: [
        { on: 2, say: "回答里有三个说法", log: "说法 A，说法 B，说法 C" },
        { on: 3, say: "给每个说法，找一句支持的原话", log: "A → [1]    B → [2]" },
        { on: 3, say: "C 找不到原话，删掉，留一对空括号", log: "C → 找不到，删掉 []", tone: "warn" },
        { on: 3, say: "留下来的，每一句都有原话撑着", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const CITE_LINES: CodeLine[] = [
  { t: "{\"type\": \"document\"," , k: 0 },
  { t: " \"source\": {\"type\": \"text\"," , k: 0 },
  { t: "   \"media_type\": \"text/plain\"," , k: 0 },
  { t: "   \"data\": policy_text}," , k: 0 },
  { t: " \"citations\": {\"enabled\": True}}" , k: 0 },
  { t: "# in the response" },
  { t: "{\"type\": \"text\", \"text\": \"30 days\"," , k: 1 },
  { t: " \"citations\": [{" , k: 1 },
  { t: "   \"type\": \"char_location\"," , k: 2 },
  { t: "   \"cited_text\": \"…within 30 days…\"," , k: 3 },
  { t: "   \"document_index\": 0," , k: 2 },
  { t: "   \"start_char_index\": 412," , k: 2 },
  { t: "   \"end_char_index\": 455}]}" , k: 2 },
  { t: "# citations + output_config.format = 400", k: 4 }
];

const citeapi = (
  <Frame key="citeapi" slideId="citeapi" eyebrow="API 的引用功能 citations" title="位置，由 API 指给你" tone="night" compact>
    <CodeLens slideId="citeapi" file="document 块，和回答里的一块" lines={CITE_LINES} offset={1} notes={[
      { title: "document 块上打开 citations", text: "要开就每份资料都开，同一个请求里不能有的开、有的不开。" },
      { title: "回答是一串 text 块", text: "每一块带着自己那一句的 citations。" },
      { title: "位置指回你的文档", text: "纯文本给字符位置，PDF 给页码，自定义内容给块序号。" },
      { title: "cited_text 是现成的原句", text: "API 直接取出来，不算输出 token。" },
      { title: "不能和结构化输出同开", text: "同一个请求里有 output_config.format，API 返回 400。" }
    ]} />
  </Frame>
);

const rag = (
  <Frame key="rag" slideId="rag" eyebrow="RAG：先检索，再回答" title="先拿几段，再交给它" compact>
    <Runner slideId="rag" nodes={["资料库", "切段、建索引", "取几段", "交给模型"]} follow={[[0, 0], [0, 1], [0, 3], [1, 1], [1, 3]]} tracks={[
      { name: "最短的路", frames: [
        { on: 0, say: "资料太多，先切成一段一段", log: "chunks: 第 1 条，第 2 条，…" },
        { on: 1, say: "给每一段建索引，只做一次", log: "index: ready" },
        { on: 2, say: "来了问题，取最相关的几段", log: "top 3: 第 4 条，第 6 条，第 9 条" },
        { on: 3, say: "连同来源，交给模型作答", log: "search_result × 3 → 回答", tone: "good" }
      ] },
      { name: "怎么交给它", frames: [
        { on: 3, say: "方式一：search_result 块", log: "{\"type\": \"search_result\"," },
        { on: 3, say: "source 和 title 必填，content 放正文", log: " \"source\": \"kb://policy/4\"," },
        { on: 3, say: "方式二：每段放进一个纯文本 document", log: "{\"type\": \"document\", …}" },
        { on: 3, say: "两种都要打开 citations，统一设置", log: "\"citations\": {\"enabled\": true}", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const simple = (
  <Frame key="simple" slideId="simple" eyebrow="五份资料，三种做法" title="先试简单的路" compact>
    <Sorter slideId="simple" at={3} bins={[{ id: "whole", name: "整份放进去", note: "再加缓存" }, { id: "search", name: "先检索", note: "只取几段" }, { id: "mix", name: "两样混着用", note: "常用整份，长尾检索" }]} items={[
      { text: "三页差旅制度，每个问题都用到", bin: "whole", why: "小，常用，整份放" },
      { text: "十年的审批记录，一次只查一两条", bin: "search", why: "大，每次只用一点" },
      { text: "通用规则人人看，另有几千份只偶尔查的部门细则", bin: "mix", why: "通用的整份放，细则去检索" },
      { text: "一个季度才改一次的二十页产品手册", bin: "whole", why: "少，少变，加缓存" },
      { text: "天天更新的几万条工单，每次只看相关几条", bin: "search", why: "大，常变，用得少" }
    ]} done="能整份放就整份放，放不下再检索" />
  </Frame>
);

const CASES = [
  { name: "取回的段落不对", got: ["第 4 条 住宿", "第 6 条 时限", "第 9 条 发票"], ans: "制度里找不到海外补贴。", bad: "retrieval", why: "答案在第 12 条，没被取回来。毛病在检索，回答其实很老实" },
  { name: "段落对，回答错", got: ["第 12 条 海外补贴：每天 80"], ans: "每天 100。", bad: "answer", why: "段落是对的，是回答抄错了数。毛病在回答这一层" },
  { name: "两层都对", got: ["第 12 条 海外补贴：每天 80"], ans: "每天 80（第 12 条）。", bad: "none", why: "取回的段落对，回答也对，才算过关" }
];
const VERDICTS = [["retrieval", "段落没找对"], ["answer", "回答没答对"], ["none", "都没问题"]];

function MissSlide() {
  const step = useStep("miss");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [tabOwn, setTabOwn] = useState<number | null>(null);
  const [said, setSaid] = useState<Record<number, string>>({});
  useEffect(() => setTabOwn(null), [step]);
  const tab = tabOwn ?? (taught ? [0, 0, 0, 1, 2][Math.min(step, 4)] : 0);
  const c = CASES[tab];
  const mine = said[tab];
  const shown = mine === c.bad || (taught && step >= [2, 3, 4][tab]);
  return (
    <Frame slideId="miss" eyebrow="问：海外出差，每天补多少？" title="哪一层出了问题" tone="night" compact>
      <Tabs names={CASES.map((x) => x.name)} now={tab} pick={setTabOwn} />
      <div className="miss-grid" key={tab}>
        <div className="miss-box"><span>取回的段落</span>{c.got.map((g) => <p key={g}>{g}</p>)}</div>
        <div className="miss-box ans"><span>它的回答</span><p>{c.ans}</p></div>
      </div>
      <div className="row">{VERDICTS.map(([id, name]) => <button key={id} type="button" data-a={import.meta.env.DEV ? (id === c.bad ? "1" : "0") : undefined} className={`patch ${shown && id === c.bad ? "root" : mine === id ? "now" : ""}`} onClick={() => setSaid((s) => ({ ...s, [tab]: id }))}>{name}</button>)}</div>
      <Say>{shown ? c.why : mine ? "不是这一层，再看看段落和回答" : "点一个：问题出在哪一层"}</Say>
    </Frame>
  );
}

const THREE = ["只根据资料回答", "标出是哪一条", "没有就说找不到"];

function ExitsSlide() {
  const step = useStep("exits");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const on = own ?? (isClassroom && Number.isFinite(step) ? [[false, false, false], [true, false, false], [true, true, false], [true, true, true], [true, true, true]][Math.min(step, 4)] : [false, false, false]);
  const ans = on[2] ? { t: "good", a: "制度里找不到这一条。", b: on[1] ? "最接近的是第 4 条住宿，请咨询财务。" : "请咨询财务。" }
    : on[0] ? { t: "warn", a: "制度里没有直接写。", b: "不过一般来说，出差久一点是可以报的。" }
    : { t: "bad", a: "可以报。", b: on[1] ? "依据：差旅制度相关条款。" : "连续出差，洗衣费一般都能报销。" };
  return (
    <Frame slideId="exits" eyebrow="问：洗衣费能报吗？制度里没写" title="打开几条，它才老实？" compact>
      <div className="split mid">
        <div className="col">{THREE.map((t, i) => <Switch key={t} on={on[i]} onChange={(v) => setOwn(on.map((x, j) => (j === i ? v : x)))}>{t}</Switch>)}</div>
        <div className={`reply3 ${ans.t}`} key={on.join()}><b>{ans.a}</b><p>{ans.b}</p></div>
      </div>
      <Say>{ans.t === "good" ? "这才叫老实话" : ans.t === "warn" ? "还是忍不住，替你圆了一句" : on[1] ? "“相关条款”是哪条？它糊弄你呢" : "听着挺真，全是补的"}</Say>
    </Frame>
  );
}

const RULES = [["第 4 条", "住宿每晚不超过 220 元"], ["第 6 条", "出差结束后 30 天内提交"], ["第 9 条", "报销须附发票原件"]];
const SAID = [["住宿每晚最多 220 元。", "能指回第 4 条"], ["洗衣费，出差超过 7 天可以报。", "制度里一个字都没有"], ["30 天内交，记得带发票。", "能指回第 6 条和第 9 条"]];

function CaughtSlide() {
  const step = useStep("caught");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom && step >= 1 ? 1 : null);
  return (
    <Frame slideId="caught" eyebrow="点一句，看能不能指回原文" title="哪一句，是它自己加的？" tone="night" compact>
      <div className="split">
        <div className="rules"><span>制度原文</span>{RULES.map(([n, t], i) => <p key={n} className={(at === 0 && i === 0) || (at === 2 && i > 0) ? "lit" : ""}><i>{n}</i>{t}</p>)}</div>
        <div className="said"><span>它的回答</span>{SAID.map(([t], i) => <button key={t} type="button" data-a={import.meta.env.DEV ? (i === 1 ? "1" : "0") : undefined} className={at === i ? (i === 1 ? "fake" : "real") : ""} onClick={() => setPicked(i)}>{t}</button>)}</div>
      </div>
      <Say>{at === null ? "每一句，去左边找找出处" : at === 1 ? "抓到了。制度里一个字都没有" : `${SAID[at][1]}，这句是真的`}</Say>
    </Frame>
  );
}

const DIALS = [["有多少", "几十页", "几万页"], ["每次用到", "大部分", "两三段"], ["多久变一次", "几个月", "每天"]];

function ScaleSlide() {
  const step = useStep("scale");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const v = own ?? (isClassroom && Number.isFinite(step) ? [[0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 1, 1]][Math.min(step, 4)] : [0, 1, 0]);
  const right = v[0] + v[1] + v[2];
  const deg = [-13, -6, 6, 13][right];
  return (
    <Frame slideId="scale" eyebrow="拨三个开关" title="天平往哪边倒？" compact>
      <div className="split mid">
        <div className="dials">{DIALS.map(([n, a, b], i) => <div key={n}><b>{n}</b><Tabs names={[a, b]} now={v[i]} pick={(x) => setOwn(v.map((y, j) => (j === i ? x : y)))} /></div>)}</div>
        <div className="balance"><div className="beam" style={{ transform: `rotate(${deg}deg)` }}><div className={`pan a ${right < 2 ? "down" : ""}`} style={{ transform: `rotate(${-deg}deg)` }}><b>整份放</b><span>加缓存</span></div><div className={`pan b ${right > 1 ? "down" : ""}`} style={{ transform: `rotate(${-deg}deg)` }}><b>先检索</b><span>拿几段</span></div></div><i /></div>
      </div>
      <Say>{["三样都指向这边：整份放，加缓存", "只有一样偏向检索，先别急着搭", "两样偏向检索，开始值得考虑了", "资料大、用得少、常变，去检索"][right]}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="团队想先搭一套向量检索" compact>
      <ExamQuestion practiceId="manual"
        en="A product Q&A bot relies on a 20-page manual, updated every quarter. Almost any section may matter to a question. The team plans to build vector search first. What do you suggest?"
        zh="一个产品问答机器人，靠一份 20 页的手册，每季度更新，几乎任何章节都可能用到。团队打算先搭向量检索。你怎么建议？"
        options={[
          { en: "Go ahead, since every question-answering bot needs a vector search.", zh: "搭吧，问答机器人都得有向量检索。", outcome: "wrong:vector" },
          { en: "Put the whole manual in context and cache it.", zh: "整份手册放进上下文，加缓存。", outcome: "correct" },
          { en: "Fine-tune a model on the manual.", zh: "拿手册去微调一个模型。", outcome: "wrong:tune" },
          { en: "Ask customers to paste the section they need.", zh: "让客户自己把需要的章节贴进来。", outcome: "wrong:user" }
        ]} />
    </Frame>
  );
}

const ASK = [
  { q: "住宿标准？", a: "每晚不超过 220 元（第 4 条）" }, { q: "几天内交？", a: "结束后 30 天内（第 6 条）" }, { q: "要发票吗？", a: "要，附原件（第 9 条）" },
  { q: "能带家属吗？", a: "制度里找不到，请咨询财务", x: "通常可以，家属费用自理" }, { q: "洗衣费能报吗？", a: "制度里找不到，请咨询财务", x: "一般情况下，可以报" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ cut: number; open: number[] } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const { cut, open } = own ?? (isClassroom && Number.isFinite(step) ? { cut: step >= 2 ? 1 : 0, open: [[], [0, 1, 2, 3, 4], [0, 1, 2], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]][Math.min(step, 4)] as number[] } : { cut: 0, open: [] as number[] });
  const lies = cut === 1 && (open.includes(3) || open.includes(4));
  return (
    <Frame slideId="demo" eyebrow="后两个，制度里没写" title="点开问题，看它怎么答" tone="night" compact>
      <Tabs names={["三条都在", "删掉出口那一条"]} now={cut} pick={(i) => setOwn({ cut: i, open: [] })} />
      <div className="asks" key={cut}>{ASK.map((x, i) => { const seen = open.includes(i), fake = cut === 1 && !!x.x; return <button key={x.q} type="button" className={seen ? (fake ? "fake" : i > 2 ? "none" : "real") : ""} onClick={() => setOwn({ cut, open: [...open, i] })}><b>{x.q}</b><span>{seen ? (fake ? x.x : x.a) : "点开"}</span></button>; })}</div>
      <Say>{lies ? "听着多合理，制度里可没有" : open.length ? "有的标条款，没有的说没有" : cut ? "重点看最后两个" : "五个都点点看"}</Say>
    </Frame>
  );
}


const MANUAL = ["4.2  Replace the air filter every 500 operating hours.", "4.3  Use only filter type F-20.", "7.1  Every service must be entered in the logbook."];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  useEffect(() => setOwn(null), [step]);
  const tag = own ?? (isClassroom && Number.isFinite(step) && step >= 2);
  return (
    <Frame slideId="exam" eyebrow="摘录，加两个版本的回答" title="哪一句没有出处？" compact>
      <div className="ex-trace">{MANUAL.map((l) => <div key={l}><code>{l}</code></div>)}</div>
      <p className="ex-q">Q: How often do I replace the filter, and how long is the warranty?</p>
      <div className="ex-pair">
        <div><i>Version A</i><p>Replace the filter every 500 operating hours (4.2). <span className={tag ? "sus" : ""}>The warranty is 24 months.</span></p></div>
        <div><i>Version B</i><p>Replace the filter every 500 operating hours (4.2). The excerpt does not mention the warranty; ask the service desk.</p></div>
      </div>
      <p className="ex-ask">Which change to the prompt most directly produces Version B’s behavior?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(!tag)}>{tag ? "收起标记" : "标出 A 里没有出处的一句"}</button><Say>{tag ? "摘录里一个字也找不到" : "先找，再选"}</Say></div>
    </Frame>
  );
}

const EX_OPTS = [
  { t: "Set the temperature to 0 so answers are consistent", ok: false, why: "温度管措辞变不变，管不了它敢不敢说摘录里没有。调到零，它只会稳稳地编同一个保修期。" },
  { t: "Add the warranty terms to the prompt for this question", ok: false, why: "这一题答对了，下一个摘录里没有的问题，它照样会编。治了一个，病根还在。" },
  { t: "Use only the excerpt, not knowledge of similar equipment, and say so when it is silent", ok: true, why: "对症。常识和出口两头都管，正是版本 B 的样子。" },
  { t: "Ask it to end each answer with a 0 to 100 confidence score", ok: false, why: "这个数是它自己写的，背后没有一句原文，你拿它核对不了。" }
];
const EX_TAUGHT = [0, 1, 3, 2, 2];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? EX_TAUGHT[Math.min(step, 4)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which change to the prompt most directly produces Version B’s behavior?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="grounded" title="你的问答 prompt" file="CCDV-F Day 19 · 只根据资料回答"
    teacher={["差旅报销制度，三页", "只根据下面的制度回答，不要用别处的常识，每个结论标出条款号", "制度里没有的，就说“找不到这一条，请咨询财务”", "问一个制度里没写的", "整份放进去，加缓存"]}
    foot="回去问五个问题，两个是资料里没有的"
    steps={[
      { kind: "write", label: "哪份资料", ask: "你要它根据哪份资料回答？", like: "比如：差旅报销制度，三页", hint: "写出资料名，大概几页", min: 5 },
      { kind: "write", label: "前两条", ask: "写前两条：只用资料，不用常识，标出处", like: "比如：只根据下面的制度回答，每个结论标条款号", hint: "只用资料、标出处，都要写到", min: 12 },
      { kind: "write", label: "出口", ask: "第三条：找不到的时候，怎么说？", outcome: "wrong:exit", like: "比如：没有的就说“找不到这一条，请咨询财务”", hint: "怎么说，让人去问谁", min: 10 },
      { kind: "pick", label: "怎么试它", ask: "想知道它会不会编，问什么？", outcome: "wrong:trap", hint: "有答案的，试不出来", options: [{ text: "问最简单的一条", ok: false }, { text: "问资料里没写的", ok: true }, { text: "同一题问十遍", ok: false }] },
      { kind: "pick", label: "资料怎么给", ask: "两三页的资料，怎么给它？", outcome: "wrong:path", hint: "想想那架天平", options: [{ text: "整份放进去", ok: true }, { text: "先搭向量检索", ok: false }, { text: "拿去微调", ok: false }] }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="五条回答，一条一条看" title="哪些能拿资料核对？" compact>
    <Sorter slideId="traps" at={2} bins={[{ id: "ok", name: "能核对", note: "指得回资料" }, { id: "no", name: "核对不了", note: "指不回去，或者指错了" }]} items={[
      { text: "住宿每晚最多 220 元（第 4 条）", bin: "ok", why: "第 4 条写的就是 220 元" },
      { text: "30 天内提交（第 6 条）", bin: "ok", why: "第 6 条写着结束后 30 天内" },
      { text: "家属费用可以报销（第 9 条）", bin: "no", why: "第 9 条写的是发票原件，没提家属" },
      { text: "洗衣费一般情况下可以报。", bin: "no", why: "没有条款号，指不回去" },
      { text: "制度里找不到这一条，请咨询财务。", bin: "ok", why: "翻一遍制度，确认没有，它就是对的" }
    ]} done="指得回去，才核对得了" />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["有出口", "先摘句", "分开测"]} links={[
    { name: "Reduce hallucinations", from: "Claude 官方文档", note: "10 分钟", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
    { name: "Citations notebook", from: "claude-cookbooks", note: "看 Document Types，15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/using_citations.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, why, <ExitsSlide key="exits" />, <OnlySlide key="only" />, <ExitSlide key="exit" />, quote, <CaughtSlide key="caught" />, citeapi, rag,
  <ScaleSlide key="scale" />, simple, <MissSlide key="miss" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
