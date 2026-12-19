import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverSlab, Say, Spots, Steps, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 18 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["schema 通过", "字段齐全", "类型正确", "负 50 元？"].map((text) => ({ text }))}><CoverSlab big={<>{"{ 完美 }"}</>} stamp="真的？" tone="sky" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">形状对了，<br />内容呢？</h1>
        <p className="lead cover-in">结构化输出，<br />和防着它出错</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>两层校验</b></p>
      </div>
    </Frame>
  );
}

/* 三张单子：schema 都放行，学员点出不对劲的字段 */
const FORMS = [
  { name: "第一张", rows: [["order_id", "A-2093"], ["amount", "-50"], ["currency", "AUD"], ["delivery_date", "2027-01-08"]], bad: 1, why: "负 50 也是数字，schema 放行了" },
  { name: "第二张", rows: [["order_id", "A-2101"], ["amount", "128"], ["currency", "AUD"], ["delivery_date", "2019-03-02"]], bad: 3, why: "格式是对的日期，可它早就过去了" },
  { name: "第三张", rows: [["order_id", "A-0000"], ["amount", "76"], ["currency", "AUD"], ["delivery_date", "2027-01-12"]], bad: 0, why: "是字符串没错，可库里没有这一单" }
];

function ScanSlide() {
  const step = useStep("scan");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [hit, setHit] = useState<Record<number, number>>({});
  const at = own ?? (isClassroom && Number.isFinite(step) ? (step >= 1 ? 2 : 0) : 0);
  const f = FORMS[at];
  const found = hit[at] === f.bad || (isClassroom && step >= 1 && hit[at] === undefined);
  return (
    <Frame slideId="scan" eyebrow="每张有一处不对劲" title="schema 说没问题，你说呢？" compact>
      <Tabs names={FORMS.map((x) => x.name)} now={at} pick={setOwn} />
      <div className="scan" key={at}>
        <div className="fields">{f.rows.map(([k, v], i) => <button key={k} type="button" data-a={import.meta.env.DEV ? (i === f.bad ? "1" : "0") : undefined} className={found && i === f.bad ? "hit" : hit[at] === i ? "pass" : ""} onClick={() => setHit({ ...hit, [at]: i })}><code>{k}</code><b>{v}</b></button>)}</div>
        <div className="seals"><div className="seal ok"><b>形状</b><span>通过</span></div><div className={`seal ${found ? "no" : "ask"}`} key={String(found)}><b>内容</b><span>{found ? "不对" : "谁来查？"}</span></div></div>
      </div>
      <Say>{found ? f.why : hit[at] === undefined ? "点一下，你觉得怪的那个字段" : "这个没毛病，再找找"}</Say>
    </Frame>
  );
}

/* 三道门：关掉哪道，坏东西就从哪道溜走 */
const RESP = [{ n: "正常写完", stop: -1 }, { n: "写到一半", stop: 0 }, { n: "拒绝回答", stop: 0 }, { n: "金额 -50", stop: 2 }];
const GATE = [["写完没有", "stop_reason"], ["形状", "schema"], ["规则", "你来写"]];

function GatesSlide() {
  const step = useStep("gates");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ r: number; off: number } | null>(null);
  const taught = [{ r: 1, off: -1 }, { r: 3, off: -1 }, { r: 1, off: 0 }, { r: 3, off: 2 }];
  const { r, off } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 3)] : { r: 0, off: -1 });
  const want = RESP[r].stop;
  const end = want < 0 ? 4 : want === off ? (want === 0 ? 1 : 4) : want;
  const crash = want === 0 && off === 0;
  const bad = want >= 0 && want === off;
  const say = want < 0 ? "干干净净，入库" : crash ? "半截 JSON 拿去解析，程序崩了" : bad ? "一路绿灯，错单子悄悄进了库" : `在“${GATE[want][0]}”这道门，拦下了`;
  return (
    <Frame slideId="gates" eyebrow="点一道门，把它关掉" title="它会跑到哪儿？" tone="night" compact>
      <Tabs names={RESP.map((x) => x.n)} now={r} pick={(i) => setOwn({ r: i, off })} />
      <div className="gates3">
        {GATE.map(([n, note], i) => <button key={n} type="button" className={`gate ${off === i ? "off" : ""} ${end === i && !bad ? "caught" : ""} ${crash && i === 1 ? "boom" : ""}`} aria-pressed={off !== i} onClick={() => setOwn({ r, off: off === i ? -1 : i })}><b>{n}</b><span>{off === i ? "关着" : note}</span></button>)}
        <div className={`vault ${end === 4 ? (bad ? "dirty" : "clean") : ""}`}><b>{end === 4 ? (bad ? "混进来了" : "入库") : "数据库"}</b></div>
        <i className={`ball ${bad ? "bad" : want < 0 ? "good" : "held"}`} key={`${r}-${off}`} style={{ left: `${[12.5, 37.5, 62.5, 62.5, 87.5][end]}%` }} />
      </div>
      <Say>{say}</Say>
    </Frame>
  );
}

const WAYS = [{ n: "原话再发一遍", msg: "请从这封邮件里抽取订单。", out: ["-50", "-50", "-50"] }, { n: "说清错在哪", msg: "你上次的 amount 是 -50。订单金额应为正数，请对照原文，只改这个字段。", out: ["-50", "50"] }];

function RetrySlide() {
  const step = useStep("retry");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ w: number; n: number } | null>(null);
  const taught = [{ w: 0, n: 1 }, { w: 0, n: 3 }, { w: 1, n: 1 }, { w: 1, n: 2 }];
  const { w, n } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 3)] : { w: 0, n: 1 });
  const way = WAYS[w], full = n >= way.out.length;
  return (
    <Frame slideId="retry" eyebrow="原文写的是：退款 50 元" title="第几次，它才改对？" compact>
      <Tabs names={WAYS.map((x) => x.n)} now={w} pick={(i) => setOwn({ w: i, n: 1 })} />
      <p className="msg" key={w}>{way.msg}</p>
      <div className="tries">{[0, 1, 2].map((i) => <div key={i} className={i < n && way.out[i] ? (way.out[i] === "50" ? "ok" : "bad") : ""}><span>第 {i + 1} 次</span><b>{i < n ? way.out[i] ?? "不用了" : "?"}</b></div>)}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn({ w, n: full ? 1 : n + 1 })}>{full ? "再来一遍" : "重试"}</button><Say>{!full ? "没过，再来一次" : w ? "它知道改哪儿了" : "三次，一字不差"}</Say></div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="财务找上门了" compact>
      <ExamQuestion practiceId="invoice"
        en="An invoice service uses structured outputs and schema validation has never failed. Finance still finds negative amounts and an invoice dated next year. What is missing?"
        zh="一个发票服务用了结构化输出，schema 校验从没失败过。财务却发现有负数金额，还有一张开票日期在明年。缺了什么？"
        options={[
          { en: "More fields in the JSON schema, so that the output is stricter.", zh: "schema 里多加几个字段，管得更严。", outcome: "wrong:strict" },
          { en: "A larger model.", zh: "更大的模型。", outcome: "wrong:model" },
          { en: "Business checks after the schema check.", zh: "schema 之后，再查业务规则。", outcome: "correct" },
          { en: "Streaming, so errors show up sooner.", zh: "流式输出，错误早点露出来。", outcome: "wrong:stream" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师写给你看" title="先看写完没有，再查两层" tone="night" compact>
    <CodeLens slideId="demo" lines={[
      { t: "for attempt in range(3):", k: 3 },
      { t: "    r = call(messages)" },
      { t: "    if r.stop_reason != \"end_turn\":", k: 0 },
      { t: "        return to_human(r)", k: 0 },
      { t: "    order = json.loads(r.content[0].text)", k: 1 },
      { t: "    error = check_rules(order)", k: 1 },
      { t: "    if not error:", k: 1 },
      { t: "        return save(order)", k: 1 },
      { t: "    messages += [answer(r),", k: 2 },
      { t: "                 user(error)]", k: 2 },
      { t: "return to_human(order)", k: 3 }
    ]} notes={[
      { title: "没写完，不碰", text: "截断、拒绝，直接转走" },
      { title: "两层都查", text: "形状有 schema，规则自己写：金额大于零，送货不早于今天" },
      { title: "把错误说清楚", text: "“amount 是 -50，应为正数，请对照原文改”" },
      { title: "留一条退路", text: "重试两次还不过，交给人" }
    ]} />
  </Frame>
);

const practice = (
  <Steps key="practice" practiceId="two-layer" title="你的两层校验" file="CCDV-F Day 18 · 两层校验"
    teacher={["从邮件里抽订单，有单号、金额、币种、送货日期", "订单号在我们的库里查得到", "看 stop_reason → 解析 JSON → 查业务规则 → 入库", "amount 是 -50，订单金额应为正数，请对照原文只改这个字段", "两次不过，转人工"]}
    foot="回去把 max_tokens 调很小，试试第一道门"
    steps={[
      { kind: "write", label: "抽什么", ask: "你要从什么里，抽出哪些字段？", like: "比如：从简历里抽姓名、年限、技能", hint: "写上来源，再写两三个字段", min: 8 },
      { kind: "pick", label: "业务规则", ask: "哪一条，schema 管不了？", outcome: "wrong:rule", hint: "哪条得去查你的库？", options: [{ text: "金额必须是数字", ok: false }, { text: "单号在库里查得到", ok: true }, { text: "币种这个字段不能少", ok: false }] },
      { kind: "order", label: "先后顺序", ask: "拿到响应，先做哪个？", outcome: "wrong:first", hint: "先看它写完没有", options: ["看 stop_reason", "解析 JSON", "查业务规则", "入库"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "重试消息", ask: "有个字段错了，写给它的那句话", outcome: "wrong:message", like: "比如：amount 是 -50，应为正数，请对照原文改", hint: "哪个字段，错成什么，应该怎样", min: 12 },
      { kind: "pick", label: "还是不过", ask: "重试两次，还不过呢？", outcome: "wrong:limit", hint: "错的不能进库，程序也不能崩", options: [{ text: "一直试到过为止", ok: false }, { text: "先入库，记个警告", ok: false }, { text: "转人工", ok: true }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["看写完", "查形状", "查内容"]} links={[
    { name: "Structured outputs", from: "Claude 官方文档", note: "看 Invalid output，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { name: "Extracting Structured JSON", from: "claude-cookbooks", note: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ScanSlide key="scan" />, <GatesSlide key="gates" />, <RetrySlide key="retry" />, <CheckSlide key="check" />, demo, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来抓" title="哪一行会出事？" tone="night" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "第一段", lines: ["r = call(messages)", "order = json.loads(text(r))", "check_rules(order)", "save(order)"], bad: 1, hit: "没看写完没有，就解析了", misses: { 0: "调用没问题，看看拿到以后" } },
      { name: "第二段", lines: ["if r.stop_reason != \"end_turn\": stop()", "order = json.loads(text(r))", "save(order)"], bad: 2, hit: "没查规则就入库，负 50 也进去了", misses: { 0: "这一行很好，先看写完没有" } },
      { name: "第三段", lines: ["for i in range(3):", "    r = call(messages)", "    if good(r): return save(r)", "    # try the same messages again", "return to_human(r)"], bad: 3, hit: "原话再发，错也原样再来", misses: { 0: "有上限，挺好", 4: "有退路，挺好" } }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
