import { type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Range, Runner, Say, Spots, Steps, Tabs } from "./play";

/** A value that follows the teacher (one entry per spoken part) until the learner picks one. */
function useTaught<T>(slideId: string, taught: T[], first: T) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const value = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : first);
  return [value, setOwn, step] as const;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 15 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["输入", "写缓存", "读缓存", "输出"].map((text) => ({ text }))}><CoverSlab big={<>“上缓存！”</>} stamp="先看账单" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">账单涨了，<br />先看 usage</h1>
        <div className={`mini-usage ${lift(step, 1)}`}>
          <p><code>input_tokens</code><b>20,200</b></p>
          <p><code>cache_creation_input_tokens</code><b>0</b></p>
          <p><code>cache_read_input_tokens</code><b>0</b></p>
          <p><code>output_tokens</code><b>400</b></p>
        </div>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：一笔<b>自己算的账</b></p>
      </div>
    </Frame>
  );
}

/* ───────── 四个字段 ───────── */
const FIELDS = [
  { code: "input_tokens", n: "200", tone: "coral", note: "断点后面的那一截", price: "按原价" },
  { code: "cache_creation_input_tokens", n: "0", tone: "sunshine", note: "第一次请求这里是 20,000", price: "5 分钟 1.25 倍 · 1 小时 2 倍" },
  { code: "cache_read_input_tokens", n: "20,000", tone: "mint", note: "从缓存里读出来的", price: "多数模型 0.1 倍" },
  { code: "output_tokens", n: "400", tone: "sky", note: "含 thinking", price: "输出价" }
];
const FIELD_SAY = ["不是全部输入，只是最后一个断点后面的那一截", "写进缓存的部分，比普通输入贵", "读出来的部分，最便宜", "输出按输出价算，缓存管不到", "总输入 = 三个输入字段相加：200 + 0 + 20,000 = 20,200"];

function FieldsSlide() {
  const [at, setAt] = useTaught("fields", [0, 0, 1, 2, 3, 4, 4], 4);
  return (
    <Frame slideId="fields" eyebrow="第二次请求的 usage" title="四个数，各是什么" tone="night" compact>
      <Tabs names={["input", "写缓存", "读缓存", "输出", "合起来"]} now={at} pick={setAt} />
      <div className="fcards">{FIELDS.map((f, i) => (
        <div key={f.code} className={`fcard g-${f.tone} ${at === i || (at === 4 && i < 3) ? "lit" : "dim"}`}>
          <code>{f.code}</code><b>{f.n}</b><span>{f.note}</span><i>{f.price}</i>
        </div>))}</div>
      <Say>{FIELD_SAY[at]}</Say>
    </Frame>
  );
}

/* ───────── 三张账单 ───────── */
const BILLS = [
  { name: "手册问答", note: "同一本手册，每次都带", v: [86, 4, 2, 18], cure: 0, why: "大头是重复的输入，缓存最对症" },
  { name: "写周报", note: "每份写三千字", v: [14, 3, 12, 88], cure: 1, why: "大头是输出，缓存救不了，限定格式和长度" },
  { name: "夜间标签", note: "每天四万张，没人在等", v: [58, 4, 6, 30], cure: 2, why: "没人等、量又大，批处理按一半算" }
];
const CURES = ["上缓存", "限定长度", "批处理"];
const BILL_FIELDS = ["输入", "写缓存", "读缓存", "输出"];
const BILL_TONES = ["coral", "sunshine", "sky", "mint"];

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
        <div className="pillars">{BILL_FIELDS.map((f, i) => <div key={f}><i className={`g-${BILL_TONES[i]}`} style={{ height: `${b.v[i] * 3}px` }} /><b>{f}</b></div>)}</div>
        <div className="col"><p className="bill-note">{b.note}</p>{CURES.map((x, i) => <button key={x} type="button" data-a={import.meta.env.DEV ? (i === b.cure ? "1" : "0") : undefined} className={`cure ${c === i ? (i === b.cure ? "hit" : "miss") : ""}`} onClick={() => { setOwn(at); setCure({ ...cure, [at]: i }); }}>{x}</button>)}</div>
      </div>
      <Say>{c === undefined ? "看最高的那根，选一种药" : c === b.cure ? b.why : c === 0 ? "缓存省的是重复的输入，这里不是大头" : c === 1 ? "输出本来就不多，省不了几个" : "有人在等着看呢，不能拖到半夜"}</Say>
      <p className={`foot-line ${show(step, 4)}`}>还有：简单的活换小一档 · 越滚越长的历史，明天讲</p>
    </Frame>
  );
}

/* ───────── 估一估 ───────── */
const EST = [
  { name: "写了没人读", r: 0, w: 1 },
  { name: "读 1 次", r: 1, w: 1 },
  { name: "读 5 次", r: 5, w: 1 },
  { name: "一千次请求", r: 980, w: 20 }
];
const cents = (x: number) => (Math.round(x * 10) / 10).toLocaleString("en-US");
const money = (c: number) => (c >= 100 ? `$${(c / 100).toFixed(2)}` : `${cents(c)}¢`);

function EstimateSlide() {
  const [at, setAt] = useTaught("estimate", [0, 0, 0, 1, 3, 3, 0, 0], 3);
  const e = EST[at], net = e.r * 5.4 - e.w * 1.5;
  return (
    <Frame slideId="estimate" eyebrow="每百万 token：普通 $3 · 写 $3.75 · 读 $0.30" title="读几次，才回本？" compact>
      <Tabs names={EST.map((x) => x.name)} now={at} pick={setAt} />
      <div className="est">
        <div className="est-eq"><span>读 <b>{e.r.toLocaleString("en-US")}</b> 次 × 5.4¢</span><span>− 写 <b>{e.w}</b> 次 × 1.5¢</span></div>
        <div className={`est-net ${net < 0 ? "bad" : "good"}`} key={at}><b>{net < 0 ? "多花" : "省下"} {money(Math.abs(net))}</b><span>{net < 0 ? "存进去没人取，比不用缓存还贵" : at === 3 ? "每千次请求：66.6 美元 → 约 14 美元" : "写进去的加价，读一次就赚回来了"}</span></div>
      </div>
      <Say>手册 20,000 token 是一百万的 1/50：读一次省 2.7 ÷ 50，写一次多付 0.75 ÷ 50</Say>
    </Frame>
  );
}

/* ───────── 缓存怎么对 ───────── */
function HowSlide() {
  return (
    <Frame slideId="how" eyebrow="从第一个字对到断点" title="缓存是怎么对上的" tone="night" compact>
      <Runner slideId="how" nodes={["你的请求", "对前缀", "处理", "回答"]} follow={[[0, 0], [0, 0], [2, 1], [0, 2], [1, 2]]} tracks={[
        { name: "第一次发", frames: [
          { on: 0, say: "请求到了：tools、system、手册，再加问题", log: "共 20,200 token" },
          { on: 1, say: "对前缀：缓存里还没有这一条", log: "没有记录", tone: "warn" },
          { on: 2, say: "从头处理整条前缀", log: "处理 20,200", tone: "warn" },
          { on: 3, say: "回答开始返回，前缀写进缓存", log: "cache_creation 20,000", tone: "good" }
        ] },
        { name: "第二次发", frames: [
          { on: 0, say: "换了问题，前面一字不差", log: "前缀同上，问题不同" },
          { on: 1, say: "对上了，找到上次写的记录", log: "命中", tone: "good" },
          { on: 2, say: "前缀直接读，只处理新问题", log: "处理 200", tone: "good" },
          { on: 3, say: "回答回来，读缓存 20,000", log: "cache_read 20,000", tone: "good" }
        ] },
        { name: "差一个空格", frames: [
          { on: 0, say: "手册里多了一个空格", log: "前缀同上，多一个空格" },
          { on: 1, say: "指纹不同，当成另一条前缀", log: "没有记录", tone: "bad" },
          { on: 2, say: "整条重新处理", log: "处理 20,200", tone: "bad" },
          { on: 3, say: "又写了一遍，读缓存是零", log: "cache_creation 20,000", tone: "bad" }
        ] }
      ]} />
    </Frame>
  );
}

/* ───────── 车厢 ───────── */
const CARS = [{ n: "工具", c: "coral" }, { n: "system", c: "sky" }, { n: "手册", c: "mint" }, { n: "历史", c: "sunshine" }, { n: "这次的问题", c: "bubblegum" }];

function PrefixSlide() {
  const [hit, setHit, step] = useTaught("prefix", [5, 4, 0, 2, 5], 5);
  return (
    <Frame slideId="prefix" eyebrow="点一节车厢，改它一个字" title="哪些还能用缓存？" compact>
      <div className="train">{CARS.map((c, i) => <button key={c.n} type="button" className={`car ${i < hit ? `g-${c.c}` : i === hit ? "changed" : "void"}`} aria-pressed={i === hit} onClick={() => setHit(i)}><b>{c.n}</b><span>{i < hit ? (hit === 5 ? "没动" : "命中") : i === hit ? "改了" : "作废"}</span></button>)}</div>
      <Say>{hit === 5 ? "车头在左边，从头开始对" : hit === 4 ? "只有这句问题是新的，前面全省下来" : hit === 0 ? "动了车头，整列都要重写" : `前 ${hit} 节还在，后面 ${5 - hit} 节都要重写`}</Say>
      <p className={`foot-line ${show(step, 4)}`}>稳定的放前面，<span className="marker">会变的放后面</span></p>
    </Frame>
  );
}

/* ───────── 写在哪，读在哪 ───────── */
function WriteSlide() {
  return (
    <Frame slideId="write" eyebrow="缓存只在断点处写" title="往回找，找的是以前写过的" tone="night" compact>
      <Runner slideId="write" nodes={["1 工具", "2 规则", "3 手册", "4 用户消息"]} follow={[[0, 1], [0, 3], [0, 0], [0, 3], [0, 5], [1, 2]]} tracks={[
        { name: "断点放在最后一块", frames: [
          { on: 3, say: "断点放在第 4 块，消息里带着当前时间", log: "cache_control → 第 4 块" },
          { on: 3, say: "第一次：只在第 4 块写一条记录", log: "写入：到第 4 块为止", tone: "good" },
          { on: 3, say: "第二次：时间变了，第 4 块对不上", log: "第 4 块：没有记录", tone: "bad" },
          { on: 2, say: "往回看 3、2、1：从来没人在这里写过", log: "第 3、2、1 块：没有记录", tone: "bad" },
          { on: 1, say: "找不到，只好全部重新处理", log: "处理 20,200", tone: "bad" },
          { on: 3, say: "又写了一遍，读缓存是零，比不用还贵", log: "cache_read 0", tone: "bad" }
        ] },
        { name: "断点放在手册后面", frames: [
          { on: 2, say: "断点放在第 3 块，最后一块不变的内容", log: "cache_control → 第 3 块" },
          { on: 2, say: "第一次：在第 3 块写入记录", log: "写入：到第 3 块为止", tone: "good" },
          { on: 2, say: "第二次：第 3 块的前缀一样，找到了", log: "cache_read 20,000", tone: "good" },
          { on: 3, say: "只有第 4 块，按原价算", log: "input_tokens 200", tone: "good" }
        ] }
      ]} />
    </Frame>
  );
}

/* ───────── 三种断点：一个 / 分层 / 滚动 ───────── */
type Slot = { name: string; plain?: boolean };
type BreakCfg = {
  slideId: string; title: string; eyebrow: string; file: string; code: string[]; lit: number[]; slots: Slot[]; marks: number[];
  events: { label: string; hit: number; say: string }[]; taught: number[]; idle: string;
};

function BreakSlide({ cfg }: { cfg: BreakCfg }) {
  const [ev, setEv] = useTaught<number>(cfg.slideId, cfg.taught, -1);
  const e = ev >= 0 ? cfg.events[ev] : null;
  return (
    <Frame slideId={cfg.slideId} eyebrow={cfg.eyebrow} title={cfg.title} tone="night" compact>
      <div className="brk">
        <div className="brk-code"><span>{cfg.file}</span>{cfg.code.map((l, i) => <code key={i} className={cfg.lit.includes(i) ? "on" : ""}>{l || " "}</code>)}</div>
        <div className="brk-side">
          <div className="brk-slots">{cfg.slots.map((s, i) => (
            <div key={s.name} className={`slot ${e ? (s.plain ? "plain" : i < e.hit ? "keep" : "redo") : ""}`}><b>{s.name}</b><span>{e ? (s.plain ? "照常按原价" : i < e.hit ? "读缓存" : "重新写") : "　"}</span>{cfg.marks.includes(i) && <em>断点</em>}</div>
          ))}</div>
          <div className="row brk-btns">{cfg.events.map((x, i) => <button key={x.label} type="button" className={`big-btn run-btn ${ev === i ? "" : "ghost"}`} onClick={() => setEv(ev === i ? -1 : i)}>{x.label}</button>)}</div>
          <Say>{e ? e.say : cfg.idle}</Say>
        </div>
      </div>
    </Frame>
  );
}

const SINGLE: BreakCfg = {
  slideId: "single", eyebrow: "第一种：整段稳定的前缀", title: "一个断点，放在末尾", file: "single.py",
  code: ["system=[", "  {\"type\": \"text\", \"text\": RULES},", "  {\"type\": \"text\", \"text\": MANUAL,", "   \"cache_control\": {\"type\": \"ephemeral\"}},", "],", "messages=[{\"role\": \"user\",", "           \"content\": question}]"],
  lit: [3], slots: [{ name: "工具和规则" }, { name: "手册" }, { name: "这次的问题", plain: true }], marks: [1],
  events: [{ label: "手册更新了", hit: 0, say: "断点只有一个，整段两万 token 重写" }], taught: [-1, -1, -1, 0], idle: "点一下，看哪些要重写"
};
const LAYERED: BreakCfg = {
  slideId: "layered", eyebrow: "第二种：变化速度不同", title: "分层，各段一个断点", file: "layered.py",
  code: ["system=[", "  {\"type\": \"text\", \"text\": RULES,", "   \"cache_control\": {\"type\": \"ephemeral\"}},", "  {\"type\": \"text\", \"text\": MANUAL,", "   \"cache_control\": {\"type\": \"ephemeral\"}},", "  {\"type\": \"text\", \"text\": PROMO,", "   \"cache_control\": {\"type\": \"ephemeral\"}},", "],", "messages=[{\"role\": \"user\", \"content\": q}]"],
  lit: [2, 4, 6], slots: [{ name: "工具和规则" }, { name: "手册（一周一改）" }, { name: "促销页（每天换）" }, { name: "问题", plain: true }], marks: [0, 1, 2],
  events: [{ label: "手册更新了", hit: 1, say: "最前面那段还在，只重写手册和促销页" }, { label: "促销换新", hit: 2, say: "只重写促销页，前面两段都从缓存读" }], taught: [-1, -1, -1, 0, 1], idle: "分别点两个按钮，看哪些要重写"
};
const single = <BreakSlide key="single" cfg={SINGLE} />;
const layered = <BreakSlide key="layered" cfg={LAYERED} />;

/* 滚动：每个请求，哪些读、哪些写 */
const ROLL_BLOCKS = ["规则", "问 1", "答 1", "问 2", "答 2", "问 3", "答 3", "问 4"];
const ROLL_LEN = [2, 4, 6, 8];
const ROLL_CODE = ["client.messages.create(", "  model=MODEL, max_tokens=1024,", "  cache_control={\"type\": \"ephemeral\"},", "  system=RULES,", "  messages=history + [new_question])"];

function RollingSlide() {
  const [at, setAt] = useTaught("rolling", [2, 0, 0, 1, 2, 3, 3], 1);
  const n = ROLL_LEN[at], reads = at === 0 ? 0 : ROLL_LEN[at - 1];
  return (
    <Frame slideId="rolling" eyebrow="第三种：对话越聊越长" title="滚动，断点自己往后走" compact>
      <div className="roll-code">{ROLL_CODE.map((l, i) => <code key={i} className={i === 2 ? "on" : ""}>{l}</code>)}</div>
      <Tabs names={["第 1 次请求", "第 2 次", "第 3 次", "第 4 次"]} now={at} pick={setAt} />
      <div className="roll-blocks">{ROLL_BLOCKS.slice(0, n).map((b, i) => <div key={b} className={`rb ${i < reads ? "keep" : "redo"} ${i === n - 1 ? "last" : ""}`}><b>{b}</b>{i === n - 1 && <em>断点</em>}</div>)}</div>
      <Say>{at === 0 ? "第一次，全部写进缓存" : `读到${ROLL_BLOCKS[reads - 1]}为止，只写新增的 ${n - reads} 块`}</Say>
    </Frame>
  );
}

/* ───────── 寿命 ───────── */
const TTL_ROWS = [
  { name: "不用缓存", v: [180, 36] },
  { name: "五分钟缓存", v: [24.9, 45] },
  { name: "一小时缓存", v: [29.4, 15] }
];

function TtlSlide() {
  const [at, setAt] = useTaught("ttl", [0, 0, 0, 1, 0, 1, 1], 0);
  const top = Math.max(...TTL_ROWS.map((r) => r.v[at])), low = Math.min(...TTL_ROWS.map((r) => r.v[at]));
  return (
    <Frame slideId="ttl" eyebrow="一小时里，手册这 20,000 token 的输入费" title="请求多久来一次？" tone="night" compact>
      <Tabs names={["每 2 分钟一次", "每 10 分钟一次"]} now={at} pick={setAt} />
      <div className="ttl-rows">{TTL_ROWS.map((r, i) => (
        <div key={r.name} className={r.v[at] === low ? "best" : ""}><span>{r.name}</span><div><i className={`g-${["coral", "sunshine", "sky"][i]}`} style={{ width: `${(r.v[at] / top) * 100}%` }} /></div><b>{cents(r.v[at])}¢</b></div>
      ))}</div>
      <Say>{at === 0 ? "来得密，五分钟版一直续命，最便宜" : "隔十分钟，五分钟版每次都过期，比不用还贵"}</Say>
    </Frame>
  );
}

/* ───────── 太短 ───────── */
const MIN_MODELS = [{ n: "Sonnet 5.5", min: 512 }, { n: "Sonnet 4.6", min: 1024 }, { n: "Haiku 4.5", min: 4096 }];

function MinSlide() {
  const [v, setV] = useTaught<{ m: number; len: number }>("min", [{ m: 1, len: 300 }, { m: 1, len: 300 }, { m: 1, len: 800 }, { m: 1, len: 300 }, { m: 1, len: 300 }, { m: 1, len: 1100 }], { m: 1, len: 300 });
  const model = MIN_MODELS[v.m], cached = v.len >= model.min;
  return (
    <Frame slideId="min" eyebrow="断点放了，也没报错" title="读和写都是零" compact>
      <Tabs names={MIN_MODELS.map((m) => `${m.n} · 最低 ${m.min.toLocaleString("en-US")}`)} now={v.m} pick={(m) => setV({ ...v, m })} />
      <div className="min-box">
        <label><span>前缀长度</span><b>{v.len.toLocaleString("en-US")} token</b></label>
        <Range label="前缀长度" min={100} max={5000} step={50} value={v.len} onChange={(len) => setV({ ...v, len })} />
        <div className={`min-usage ${cached ? "ok" : "no"}`}>
          <p><code>input_tokens</code><b>{cached ? 200 : v.len + 200}</b></p>
          <p><code>cache_creation_input_tokens</code><b>{cached ? v.len.toLocaleString("en-US") : 0}</b></p>
          <p><code>cache_read_input_tokens</code><b>0</b></p>
        </div>
      </div>
      <Say>{cached ? "够长了，第一次请求会写进缓存" : "不够长：照常处理，不缓存，也不报错"}</Say>
    </Frame>
  );
}

/* ───────── 排查清单 ───────── */
const SUSPECTS = [
  { n: "会变的内容", t: "前缀里藏着会变的东西", p: "时间戳、请求编号、随机数。把两次请求的前缀逐字对一遍，写缓存每次都有数，读永远是零。" },
  { n: "工具动了", t: "工具增减、改描述、换顺序", p: "对比两次的 tools 数组。工具排在最前面，它一动，三层缓存全部失效。" },
  { n: "字段顺序", t: "JSON 字段顺序不稳", p: "Swift、Go 转 JSON 时顺序可能随机。内容一样，字节不一样，前缀就对不上。" },
  { n: "换了模型", t: "换了模型", p: "每个模型有自己的缓存。切过去的第一次请求，整段重新读。" },
  { n: "改了参数", t: "tool_choice、图片、thinking、effort", p: "查文档的失效表，看每一项动哪一层。tool_choice 只动 messages 那一层。" },
  { n: "不够长", t: "前缀没到最低长度", p: "写和读都是零，也没有报错。对照文档里按模型分的那张表。" },
  { n: "过期了", t: "两次请求隔了五分钟", p: "间隔超过寿命，记录已经没了。提高频率，或者改用一小时的缓存。" },
  { n: "并发", t: "第一个请求还没开始返回", p: "同时发出的请求，后面的全是未命中。等第一个开始返回，再发其余的。" }
];

function ZeroSlide() {
  const [at, setAt] = useTaught("zero", [0, 0, 1, 2, 3, 4, 6, 7, 7], 0);
  return (
    <Frame slideId="zero" eyebrow="读缓存是 0，照着清单查" title="八个嫌疑人" tone="night" compact>
      <div className="suspects">{SUSPECTS.map((x, i) => <button key={x.n} type="button" className={`patch ${at === i ? "now" : ""}`} aria-pressed={at === i} onClick={() => setAt(i)}>{x.n}</button>)}</div>
      <div className="pstage zero-stage"><div key={at} className="pop-in"><b>{SUSPECTS[at].t}</b><p>{SUSPECTS[at].p}</p></div></div>
    </Frame>
  );
}

/* ───────── 会变的往后挪 ───────── */
const MIX = [
  { name: "system 最前面", row: ["时间", "规则", "手册", "问题"], bp: 2, read: 0 },
  { name: "手册前面", row: ["规则", "时间", "手册", "问题"], bp: 2, read: 0 },
  { name: "手册后面", row: ["规则", "手册", "时间", "问题"], bp: 1, read: 20000 },
  { name: "用户消息里", row: ["规则", "手册", "问题 + 时间"], bp: 1, read: 20000 }
];

function MixedSlide() {
  const [at, setAt] = useTaught("mixed", [0, 0, 1, 2, 3, 3, 3], 3);
  const m = MIX[at];
  return (
    <Frame slideId="mixed" eyebrow="把时间放在哪？" title="会变的，放在断点后面" compact>
      <Tabs names={MIX.map((x) => x.name)} now={at} pick={setAt} />
      <div className="mixrow" style={{ gridTemplateColumns: `repeat(${m.row.length}, 1fr)` }}>{m.row.map((b, i) => (
        <div key={b} className={`mixb ${b.includes("时间") ? "time" : ""} ${i <= m.bp ? (m.read ? "keep" : "redo") : "plain"}`}><b>{b}</b><span>{i <= m.bp ? (m.read ? "读缓存" : "重写") : "按原价"}</span>{i === m.bp && <em>断点</em>}</div>
      ))}</div>
      <div className={`mix-read ${m.read ? "ok" : "no"}`}><code>cache_read_input_tokens</code><b>{m.read.toLocaleString("en-US")}</b></div>
    </Frame>
  );
}

/* ───────── 课堂提问 ───────── */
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

/* ───────── 连发四次 ───────── */
const SENDS = [
  { n: "第一次发", v: [200, 20000, 0], cost: "8.2", say: "头一次，手册写进缓存" },
  { n: "换个问题", v: [180, 0, 20000], cost: "1.3", say: "手册从缓存读，输入只剩新问题" },
  { n: "开头加时间", v: [190, 20030, 0], cost: "8.2", say: "读归零，整本重写，还多付写入价" },
  { n: "时间挪走", v: [220, 0, 20000], cost: "1.3", say: "又命中了，输入是问题加时间" }
];

function DemoSlide() {
  const { now, pick } = useFollow("demo", 4, 1);
  const s = SENDS[now];
  return (
    <Frame slideId="demo" eyebrow="老师连发四次" title="盯着“读缓存”那一行" compact>
      <Tabs names={SENDS.map((x, i) => `${i + 1} ${x.n}`)} now={now} pick={pick} />
      <div className="usage">{["input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"].map((k, i) => <div key={k} className={i === 2 ? "read" : ""}><code>{k}</code><div><i className={`g-${["coral", "sunshine", "mint"][i]}`} style={{ width: `${Math.max(s.v[i] / 210, s.v[i] ? 1.5 : 0)}%` }} /></div><b>{s.v[i].toLocaleString("en-US")}</b></div>)}</div>
      <Say>{s.say}，这一次约 {s.cost} 美分</Say>
    </Frame>
  );
}

/* ───────── 考题一：看 usage ───────── */
const EX1_USAGE = [["input_tokens", "30,150"], ["cache_creation_input_tokens", "0"], ["cache_read_input_tokens", "0"], ["output_tokens", "3,200"]];
const EX1_OPTS = [
  { t: "Add a cache breakpoint after the contract text.", ok: false, why: "每份合同都不同，前缀从不重复。只会白付写入的加价，一次也读不到。" },
  { t: "Send the requests through the Message Batches API.", ok: true, why: "对。摘要第二天才看，没人在等。输入和输出都按一半算，约省 6.9 美分。" },
  { t: "Ask for shorter summaries in a fixed format.", ok: false, why: "输出只占约三分之一。就算砍掉一半，也只省约 2.4 美分。" },
  { t: "Switch to a model with a larger context window.", ok: false, why: "窗口大小不会让这份账单变小，大头仍然是每份合同的新输入。" }
];

function Exam1Slide() {
  const [sel, setSel, step] = useTaught<number>("exam1", [-1, -1, -1, 0, 1], -1);
  return (
    <Frame slideId="exam1" eyebrow="材料：每份合同不同，摘要次日才有人看" title="先找大头，再选药" compact>
      <div className="ex-usage">{EX1_USAGE.map(([k, v]) => <p key={k}><code>{k}</code><b>{v}</b></p>)}</div>
      <p className={`ex-line ${show(step, 2)}`}>输入约 9.0¢ · 输出约 4.8¢，大头在输入</p>
      <p className="ex-ask">Which change cuts the bill the most?</p>
      <div className="ex-opts">{EX1_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setSel(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX1_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

/* ───────── 考题二：放断点 ───────── */
const EX2_BLOCKS = [["工具定义", "2,000"], ["写作规则", "800"], ["请求编号", "每次不同"], ["风格指南", "15,000"], ["用户的稿子", "每次不同"]];
const EX2_MOVED = [0, 1, 3, 2, 4];
const EX2_OPTS = [
  { t: "On the user's draft, the last block.", mark: 4, moved: false, ok: false, why: "稿子每次都变。往回找的是写过的记录，那些位置从来没人写过，读不到。" },
  { t: "After the tool definitions only.", mark: 0, moved: false, ok: false, why: "能读到 2,000，可那一万五的风格指南被扔在了外面。" },
  { t: "After the style guide, request ID left where it is.", mark: 3, moved: false, ok: false, why: "编号在断点前面，前缀还是每次都变，读不到。" },
  { t: "After the style guide, request ID moved below it.", mark: 2, moved: true, ok: true, why: "对。变的编号挪到断点之后，17,800 个 token 都能读。" }
];

function Exam2Slide() {
  const [sel, setSel, step] = useTaught<number>("exam2", [-1, -1, -1, 0, 3], -1);
  const o = sel >= 0 ? EX2_OPTS[sel] : null;
  const order = o?.moved ? EX2_MOVED : [0, 1, 2, 3, 4];
  return (
    <Frame slideId="exam2" eyebrow="写作助手的请求，从前往后" title="断点放哪，才读得到？" compact>
      <div className="ex2-blocks">{order.map((i, pos) => (
        <div key={i} className={`ex2-b ${i === 2 && (step >= 2 || o) ? "var" : ""} ${i === 4 ? "var" : ""} ${o && pos <= o.mark ? "inside" : ""}`}><b>{EX2_BLOCKS[i][0]}</b><span>{EX2_BLOCKS[i][1]}</span>{o && pos === o.mark && <em>断点</em>}</div>
      ))}</div>
      <p className="ex-ask">Where should the breakpoint go so that most of every request is read from the cache?</p>
      <div className="ex-opts">{EX2_OPTS.map((x, i) => <button key={x.t} type="button" data-a={import.meta.env.DEV ? (x.ok ? "1" : "0") : undefined} className={sel === i ? (x.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setSel(i)}>{x.t}</button>)}</div>
      <p className="ex-why" role="status">{o ? o.why : "点一个选项，看断点落在哪"}</p>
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
      { kind: "pick", label: "谁在捣乱", ask: "哪一样，绝不能放在断点前面？", outcome: "wrong:bad", hint: "哪个每次请求都变？", options: [{ text: "精确到秒的时间", ok: true }, { text: "产品名称", ok: false }, { text: "回答的规矩", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" title="今天的账，三步" big={["看字段", "先估算", "断点稳"]} links={[
    { name: "Prompt caching with the Claude API", from: "官方 Notebook", note: "三种用法都能跑，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb" },
    { name: "Prompt caching", from: "Claude 文档", note: "看 What invalidates the cache", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" }
  ]} />
);

const pitfalls = (
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来抓" title="三段代码，各藏一行" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "第一段", lines: ["system = [", "  f\"Request ID: {uuid4()}\",", "  RULES,", "  MANUAL]"], bad: 1, hit: "请求编号每次都新，开头就对不上了", misses: { 2: "规则没变过，没问题", 3: "手册也稳，没问题" } },
      { name: "第二段", lines: ["tools = load_tools()", "random.shuffle(tools)", "send(tools=tools, system=RULES)"], bad: 1, hit: "东西一样，顺序变了，也算变了", misses: { 0: "只是读出来，没问题", 2: "照着发而已，看看列表怎么来的" } },
      { name: "第三段", lines: ["blocks = [", "  customer_profile,", "  MANUAL,", "  question]"], bad: 1, hit: "客户一换，后面整本手册都要重写", misses: { 2: "手册很稳，该靠前。谁挡在它前面？", 3: "问题放最后，正好" } }
    ]} />
  </Frame>
);

export const slides: ReactNode[] = [
  <WelcomeSlide key="welcome" />, <FieldsSlide key="fields" />, <BillSlide key="bill" />, <EstimateSlide key="estimate" />, <HowSlide key="how" />, <PrefixSlide key="prefix" />, <WriteSlide key="write" />,
  single, layered, <RollingSlide key="rolling" />, <TtlSlide key="ttl" />, <MinSlide key="min" />, <ZeroSlide key="zero" />, <MixedSlide key="mixed" />, <CheckSlide key="check" />, <DemoSlide key="demo" />,
  <Exam1Slide key="exam1" />, <Exam2Slide key="exam2" />, practice, pitfalls, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
