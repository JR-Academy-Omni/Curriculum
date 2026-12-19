import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Say, Spots, Steps, Tabs, TryFix } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 15 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["输入", "写缓存", "读缓存", "输出"].map((text) => ({ text }))}><CoverSlab big={<>账单<br />又涨了</>} stamp="上缓存？" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先看账单，<br />再开药</h1>
        <p className="lead cover-in">钱花在哪，<br />缓存断点放哪</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>放对了的断点</b></p>
      </div>
    </Frame>
  );
}

const FIELDS = [{ n: "输入", c: "coral" }, { n: "写缓存", c: "sunshine" }, { n: "读缓存", c: "sky" }, { n: "输出", c: "mint" }];
const BILLS = [
  { name: "手册问答", note: "同一本手册，每次都带", v: [86, 4, 2, 18], cure: 0, why: "大头是重复的输入，缓存最对症" },
  { name: "写周报", note: "每份写三千字", v: [14, 3, 12, 88], cure: 1, why: "大头是输出，缓存救不了，让它写短点" },
  { name: "夜间标签", note: "每天四万张，没人在等", v: [58, 4, 6, 30], cure: 2, why: "没人等、量又大，批处理半价" }
];
const CURES = ["上缓存", "限定长度", "批处理"];

function BillSlide() {
  const { pick, step } = useFollow("bill", 3, 1);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [cure, setCure] = useState<Record<number, number>>({});
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 2)) : 0);
  const b = BILLS[at];
  const c = cure[at] ?? (isClassroom && own === null && step >= 1 ? b.cure : undefined);
  return (
    <Frame slideId="bill" eyebrow="哪根最高？" title="三张账单，三种药" tone="night" compact>
      <Tabs names={BILLS.map((x) => x.name)} now={at} pick={(i) => { setOwn(i); pick(i); }} />
      <div className="split mid wide-l billing">
        <div className="pillars">{FIELDS.map((f, i) => <div key={f.n}><i className={`g-${f.c}`} style={{ height: `${b.v[i] * 3.1}px` }} /><b>{f.n}</b></div>)}</div>
        <div className="col"><p className="bill-note">{b.note}</p>{CURES.map((x, i) => <button key={x} type="button" className={`cure ${c === i ? (i === b.cure ? "hit" : "miss") : ""}`} onClick={() => { setOwn(at); setCure({ ...cure, [at]: i }); }}>{x}</button>)}</div>
      </div>
      <Say>{c === undefined ? "看最高的那根，选一种药" : c === b.cure ? b.why : c === 0 ? "缓存省的是重复的输入，这里不是大头" : c === 1 ? "输出本来就不多，省不了几个" : "有人在等着看呢，不能拖到半夜"}</Say>
    </Frame>
  );
}

const CARS = [{ n: "工具", c: "coral" }, { n: "system", c: "sky" }, { n: "手册", c: "mint" }, { n: "历史", c: "sunshine" }, { n: "这句问题", c: "bubblegum" }];

function PrefixSlide() {
  const step = useStep("prefix");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const hit = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? [2, 0, 0][Math.min(step - 1, 2)] : 5);
  return (
    <Frame slideId="prefix" eyebrow="点一节车厢，改它一个字" title="哪些还能用缓存？" compact>
      <div className="train">{CARS.map((c, i) => <button key={c.n} type="button" className={`car ${i < hit ? `g-${c.c}` : i === hit ? "changed" : "void"}`} aria-pressed={i === hit} onClick={() => setOwn(i)}><b>{c.n}</b><span>{i < hit ? (hit === 5 ? "没动" : "命中") : i === hit ? "改了" : "作废"}</span></button>)}</div>
      <Say>{hit === 5 ? "车头在左边，从头开始对" : hit === 4 ? "只有这句问题是新的，前面全省下来" : hit === 0 ? "动了车头，整列都要重写" : `前 ${hit} 节还在，后面 ${5 - hit} 节都要重写`}</Say>
      <p className={`foot-line ${show(step, 3)}`}>稳定的放前面，<span className="marker">会变的放后面</span></p>
    </Frame>
  );
}

const LAY = [
  { name: "一个断点", marks: [2], hit: 0, parts: ["工具", "手册", "客户资料"], event: "手册更新了", say: "断点只有一个，整段都要重写" },
  { name: "分层断点", marks: [0, 1], hit: 1, parts: ["工具", "手册", "客户资料"], event: "手册更新了", say: "工具那一段还在，只重写手册" },
  { name: "跟着走", marks: [2], hit: 3, parts: ["规则", "前几轮", "上一轮", "这一轮"], event: "又聊了一轮", say: "断点往后挪一格，前面全从缓存读" }
];

function BreaksSlide() {
  const step = useStep("breaks");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ at: number; fired: boolean } | null>(null);
  const { at, fired } = own ?? (isClassroom && Number.isFinite(step) ? { at: Math.min(step, 2), fired: true } : { at: 0, fired: false });
  const l = LAY[at];
  const marks = at === 2 && fired ? [3] : l.marks;
  return (
    <Frame slideId="breaks" eyebrow="最多放四个" title="断点，插在哪儿？" tone="night" compact>
      <Tabs names={LAY.map((x) => x.name)} now={at} pick={(i) => setOwn({ at: i, fired: false })} />
      <div className="slots" style={{ gridTemplateColumns: `repeat(${l.parts.length}, 1fr)` }}>{l.parts.map((p, i) => <div key={p} className={`slot ${fired ? (i < l.hit ? "keep" : "redo") : ""} ${at === 2 && i === 3 && !fired ? "ghost" : ""}`}><b>{p}</b><span>{fired ? (i < l.hit ? "读缓存" : at === 1 && i === 2 ? "照常发" : "重新写") : "　"}</span>{marks.includes(i) && <i>断点</i>}</div>)}</div>
      <div className="row"><button type="button" className="big-btn run-btn" onClick={() => setOwn({ at, fired: !fired })}>{fired ? "重来" : l.event}</button><Say>{fired ? l.say : "点一下，看哪些要重写"}</Say></div>
    </Frame>
  );
}

function ZeroSlide() {
  const step = useStep("zero");
  return (
    <Frame slideId="zero" eyebrow="你来修" title="读缓存，一直是 0" tone="night" compact>
      <TryFix slideId="zero" at={1} start={{ title: "读缓存 0", text: "断点放了，前缀也够长，就是不命中" }} fixes={[
        { label: "多发几次，把它焐热", title: "还是 0", text: "每次的开头都不一样，焐不热" },
        { label: "把请求编号挪到最后", good: true, title: "命中了", text: "编号每次都变，它一走，前缀就稳住了" },
        { label: "再加三个断点", title: "还是 0", text: "开头变了，后面的断点全跟着作废" },
        { label: "换个更大的模型", title: "还是 0，还更贵", text: "缓存看的是前缀，不看模型大小" }
      ]} />
      <p className={`foot-line ${show(step, 2)}`}>再查：工具顺序、前缀长度、隔了多久</p>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="缓存白放了" compact>
      <ExamQuestion practiceId="timestamp"
        en="After adding prompt caching, a support app sees no savings and cache reads stay at 0. The first line of its system prompt is the current time, down to the second. What is the fix?"
        zh="加了缓存，客服应用的账单没降，读缓存一直是 0。system prompt 第一行是精确到秒的当前时间。怎么修？"
        options={[
          { en: "Send a few warm-up requests before opening to customers each morning.", zh: "每天早上开门前，先发几个请求预热。", outcome: "wrong:warm" },
          { en: "Add more cache breakpoints after the manual.", zh: "在手册后面多加几个断点。", outcome: "wrong:more" },
          { en: "Remove the manual from the system prompt so that it becomes shorter.", zh: "把手册从 system prompt 里删掉，让它短一点。", outcome: "wrong:remove" },
          { en: "Move the time into the user message.", zh: "把时间挪到用户消息里。", outcome: "correct" }
        ]} />
    </Frame>
  );
}

const SENDS = [
  { n: "第一次发", v: [40, 9000, 0], say: "头一次，先写进缓存" },
  { n: "换个问题", v: [45, 0, 9000], say: "手册从缓存读，只付一句问题的原价" },
  { n: "开头加时间", v: [42, 9012, 0], say: "读归零，整本重写，还多付写的钱" },
  { n: "时间挪走", v: [57, 0, 9000], say: "又命中了" }
];

function DemoSlide() {
  const { now, pick } = useFollow("demo", 4, 0);
  const s = SENDS[now];
  return (
    <Frame slideId="demo" eyebrow="老师连发四次" title="盯着“读缓存”那一行" compact>
      <Tabs names={SENDS.map((x, i) => `${i + 1} ${x.n}`)} now={now} pick={pick} />
      <div className="usage">{["input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"].map((k, i) => <div key={k} className={i === 2 ? "read" : ""}><code>{k}</code><div><i className={`g-${["coral", "sunshine", "mint"][i]}`} style={{ width: `${Math.max(s.v[i] / 92, s.v[i] ? 1.5 : 0)}%` }} /></div><b>{s.v[i]}</b></div>)}</div>
      <Say>{s.say}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="my-bill" title="你的药方" file="CCDV-F Day 15 · 缓存和账单"
    teacher={["手册问答，大头是每次重复带的手册", "限定长度和格式", "工具定义 → 产品手册 → 客户资料 → 这次的问题", "手册后面", "精确到秒的时间"]}
    foot="改完看 usage，读缓存要真的涨"
    steps={[
      { kind: "write", label: "我的服务", ask: "你的服务，钱大概花在哪儿？", like: "比如：手册问答，大头是每次重复带的手册", hint: "写哪个服务，大头是输入还是输出", min: 6 },
      { kind: "pick", label: "大头是输出时", ask: "要是大头是输出，先用哪一招？", outcome: "wrong:cure", hint: "药要下在最高的那根上", options: [{ text: "多放几个缓存断点", ok: false }, { text: "限定长度和格式", ok: true }, { text: "把同一个请求发两遍", ok: false }] },
      { kind: "order", label: "前缀怎么排", ask: "从最稳的，排到最爱变的", outcome: "wrong:order", hint: "几乎不变的站前面", options: ["工具定义", "产品手册", "客户资料", "这次的问题"], mix: [2, 0, 3, 1] },
      { kind: "pick", label: "断点放哪", ask: "手册每周变，客户资料每次变。断点放哪？", outcome: "wrong:break", hint: "不变和会变的交界", options: [{ text: "这次的问题后面", ok: false }, { text: "客户资料后面", ok: false }, { text: "手册后面", ok: true }] },
      { kind: "pick", label: "谁在捣乱", ask: "哪一样，绝不能放在最前面？", outcome: "wrong:bad", hint: "哪个每次请求都变？", options: [{ text: "精确到秒的时间", ok: true }, { text: "产品名称", ok: false }, { text: "回答的规矩", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["找大头", "看前缀", "稳在前"]} links={[
    { name: "Prompt caching with the Claude API", from: "官方 Notebook", note: "三种用法都能跑，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb" },
    { name: "Prompt caching", from: "Claude 文档", note: "看 What invalidates the cache", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <BillSlide key="bill" />, <PrefixSlide key="prefix" />, <BreaksSlide key="breaks" />, <ZeroSlide key="zero" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来抓" title="哪一行，让缓存白放了？" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "第一段", lines: ["system = [", "  f\"Request ID: {uuid4()}\",", "  RULES,", "  MANUAL]"], bad: 1, hit: "请求编号每次都新，开头就对不上了", misses: { 2: "规则没变过，没问题", 3: "手册也稳，没问题" } },
      { name: "第二段", lines: ["tools = load_tools()", "random.shuffle(tools)", "send(tools=tools, system=RULES)"], bad: 1, hit: "东西一样，顺序变了，也算变了", misses: { 0: "只是读出来，没问题", 2: "照着发而已，看看列表怎么来的" } },
      { name: "第三段", lines: ["blocks = [", "  customer_profile,", "  MANUAL,", "  question]"], bad: 1, hit: "客户一换，后面整本手册都要重写", misses: { 2: "手册很稳，该靠前。谁挡在它前面？", 3: "问题放最后，正好" } }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
