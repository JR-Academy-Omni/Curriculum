import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Runner, Say, Spots, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 18 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["schema 通过", "字段齐全", "类型正确", "负 50 元？"].map((text) => ({ text }))}><CoverSlab big={<>{"{ 完美 }"}</>} stamp="真的？" tone="sky" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">形状对了，<br />内容呢？</h1>
        <p className="lead cover-in">结构化输出，<br />和防着它出错</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>三道门</b>的抽取服务</p>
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
const SCAN_AT = [0, 0, 1, 2, 2];

function ScanSlide() {
  const step = useStep("scan");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [hit, setHit] = useState<Record<number, number>>({});
  const taught = isClassroom && Number.isFinite(step);
  const at = own ?? (taught ? SCAN_AT[Math.min(step, 4)] : 0);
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

/* 没有结构化输出以前：喊一句“只输出 JSON”，会出的三种事 */
const REPLIES = [
  { name: "多了一句话", reply: ["好的，这是抽取结果：", "{\"order_id\": \"A-2093\",", " \"amount\": 50}"], run: "json.loads(reply)", out: "JSONDecodeError", ok: false },
  { name: "少了个括号", reply: ["{\"order_id\": \"A-2093\",", " \"amount\": 50,", " \"currency\": \"AUD\""], run: "json.loads(reply)", out: "JSONDecodeError", ok: false },
  { name: "字段名变了", reply: ["{\"orderId\": \"A-2093\",", " \"amount\": 50,", " \"currency\": \"AUD\"}"], run: "data[\"order_id\"]", out: "KeyError: order_id", ok: false },
  { name: "开了结构化输出", reply: ["{\"order_id\": \"A-2093\",", " \"amount\": 50,", " \"currency\": \"AUD\",", " \"delivery_date\": \"2027-01-08\"}"], run: "json.loads(reply)", out: "解析成功，字段名都对", ok: true }
];
const BEFORE_AT = [0, 0, 1, 2, 3];

function BeforeSlide() {
  const step = useStep("before");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? BEFORE_AT[Math.min(step, 4)] : 0);
  const r = REPLIES[now];
  return (
    <Frame slideId="before" eyebrow={now < 3 ? "prompt 里写：只输出 JSON，不要别的" : "请求里带上 output_config.format"} title="出事的几种样子" compact>
      <Tabs names={REPLIES.map((x) => x.name)} now={now} pick={setOwn} />
      <div className="rp-pair" key={now}>
        <div className="rp-code"><i>Claude 的回复</i>{r.reply.map((l) => <code key={l}>{l}</code>)}</div>
        <div className={`rp-out ${r.ok ? "good" : "bad"}`}><i>你的代码</i><code>{r.run}</code><b>{r.out}</b></div>
      </div>
      <Say>{r.ok ? "合法的 JSON，字段名和类型都对得上" : "你只能祈祷，它这次别出岔子"}</Say>
    </Frame>
  );
}

const HOW_LINES: CodeLine[] = [
  { t: "fmt = {\"type\": \"json_schema\", \"schema\": {", k: 0 },
  { t: "  \"type\": \"object\",", k: 1 },
  { t: "  \"properties\": {", k: 1 },
  { t: "    \"order_id\": {\"type\": \"string\"},", k: 1 },
  { t: "    \"amount\": {\"type\": \"number\"},", k: 1 },
  { t: "    \"currency\": {\"enum\": [\"AUD\", \"USD\"]},", k: 2 },
  { t: "    \"delivery_date\": {\"type\": \"string\"}},", k: 1 },
  { t: "  \"required\": [\"order_id\", \"amount\",", k: 3 },
  { t: "    \"currency\", \"delivery_date\"],", k: 3 },
  { t: "  \"additionalProperties\": False}}", k: 4 },
  { t: "r = client.messages.create(model=M,", k: 5 },
  { t: "    max_tokens=1024, messages=msgs,", k: 5 },
  { t: "    output_config={\"format\": fmt})", k: 5 }
];
const how = (
  <Frame key="how" slideId="how" eyebrow="output_config.format" title="一份 schema，一个字段" tone="night" compact>
    <CodeLens slideId="how" file="extract_order.py" lines={HOW_LINES} notes={[
      { title: "type: json_schema", text: "format 里放一份 schema，描述你要的 JSON。" },
      { title: "properties", text: "每个字段和它的类型，一个个列出来。" },
      { title: "enum", text: "只能在列出的几个值里选，别的写法进不来。" },
      { title: "required", text: "在清单里的字段，回答里一定有。能必填就必填。" },
      { title: "additionalProperties: false", text: "必须写 false。除了列出的字段，不许多出别的。" },
      { title: "发出去", text: "JSON 在回答的文本块里。用 Pydantic 或 Zod，messages.parse 替你生成 schema、转成对象。" }
    ]} />
  </Frame>
);

const STRICT_LINES: CodeLine[] = [
  { t: "tools=[{", k: 0 },
  { t: "  \"name\": \"lookup_order\",", k: 0 },
  { t: "  \"strict\": True,", k: 1 },
  { t: "  \"input_schema\": {", k: 2 },
  { t: "    \"type\": \"object\",", k: 2 },
  { t: "    \"properties\": {", k: 2 },
  { t: "      \"order_id\": {\"type\": \"string\"}},", k: 2 },
  { t: "    \"required\": [\"order_id\"],", k: 2 },
  { t: "    \"additionalProperties\": False}}],", k: 2 },
  { t: "output_config={\"format\": fmt},", k: 3 }
];
const strict = (
  <Frame key="strict" slideId="strict" eyebrow="另一半：调工具时填的参数" title="strict: true" compact>
    <CodeLens slideId="strict" file="strict_tool.py" lines={STRICT_LINES} notes={[
      { title: "一个工具", text: "Claude 调它的时候，要按 input_schema 填参数。" },
      { title: "strict: true", text: "工具名有效，参数照 schema 来，类型不会错。" },
      { title: "参数表", text: "没有 strict，整数可能变成字符串 “2”，必填的也可能漏。" },
      { title: "两个一起用", text: "output_config.format 管最终回答，strict 管工具参数。" }
    ]} />
  </Frame>
);

/* 开了以后要知道的事 */
const LIMITS = [
  { label: "第一次会慢", title: "第一次用，要先编译", text: "schema 编译成语法规则，缓存 24 小时，从最后一次用算起。", tone: "warn" as const },
  { label: "改了要重编", title: "改结构，缓存就失效", text: "只改 name 或 description 不算。中途换 output_config.format，prompt 缓存也失效。", tone: "warn" as const },
  { label: "多一段说明", title: "输入会多一点点", text: "Claude 自动多收到一段解释格式的 system prompt，要算 token。", tone: "good" as const },
  { label: "两样不能同开", title: "citations、prefill", text: "开着 citations，API 返回 400。结构化输出也不能预填回答的开头。", tone: "bad" as const },
  { label: "有些不支持", title: "数值、长度、递归、oneOf", text: "minimum、maximum、minLength 这类写进去会 400。这些交给你的代码。", tone: "bad" as const },
  { label: "别太复杂", title: "可选字段 24，联合类型 16", text: "超了会收到 Schema is too complex。能必填就必填。", tone: "warn" as const }
];
const LIMITS_AT = [0, 1, 2, 3, 4, 5, 4];

function LimitsSlide() {
  const step = useStep("limits");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? LIMITS_AT[Math.min(step, 6)] : 0);
  return (
    <Frame slideId="limits" eyebrow="开了以后，六件事" title="线上才踩到就晚了" compact>
      <div className="tryfix">
        <div className="tryfix-list">{LIMITS.map((l, i) => <button key={l.label} type="button" className={`patch ${now === i ? (l.tone === "bad" ? "now" : "root") : ""}`} onClick={() => setOwn(i)}>{l.label}</button>)}</div>
        <Stage tone={LIMITS[now].tone} className="tryfix-stage"><div key={now} className="pop-in"><b>{LIMITS[now].title}</b><p>{LIMITS[now].text}</p></div></Stage>
      </div>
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

/* 第一道门：四种 stop_reason */
const STOPS = [
  { name: "end_turn", reply: ["stop_reason: \"end_turn\"", "{\"order_id\": \"A-2093\",", " \"amount\": 50, ...}"], verdict: "可以解析", todo: "写完了，再去过第二道门", ok: true },
  { name: "max_tokens", reply: ["stop_reason: \"max_tokens\"", "{\"order_id\": \"A-2093\",", " \"amount\": 5"], verdict: "别解析", todo: "调大 max_tokens 再试，或按失败处理", ok: false },
  { name: "refusal", reply: ["stop_reason: \"refusal\"", "（一段拒绝的说明，", " 不是订单）"], verdict: "别解析", todo: "它不保证符合 schema，转人工", ok: false },
  { name: "tool_use", reply: ["stop_reason: \"tool_use\"", "lookup_order(", " {\"order_id\": \"A-2093\"})"], verdict: "可以读参数", todo: "strict 工具的参数，在这时才读", ok: true }
];
const STOP_AT = [0, 1, 2, 3, 0];

function StopSlide() {
  const step = useStep("gate1");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? STOP_AT[Math.min(step, 4)] : 0);
  const r = STOPS[now];
  return (
    <Frame slideId="gate1" eyebrow="第一道门：先问它写完没有" title="它为什么停笔？" compact>
      <Tabs names={STOPS.map((x) => x.name)} now={now} pick={setOwn} />
      <div className="rp-pair" key={now}>
        <div className="rp-code"><i>响应</i>{r.reply.map((l) => <code key={l}>{l}</code>)}</div>
        <div className={`rp-out ${r.ok ? "good" : "bad"}`}><i>你的代码</i><b>{r.verdict}</b><span>{r.todo}</span></div>
      </div>
    </Frame>
  );
}

/* 第二道门：enum 的大小写 */
const gate2 = (
  <Frame key="gate2" slideId="gate2" eyebrow="第二道门：形状，和一个小提醒" title="Delivery 还是 delivery？" tone="night" compact>
    <Runner slideId="gate2" nodes={["schema", "响应", "你的代码", "结果"]} follow={[[0, 0], [0, 0], [0, 3], [1, 3]]} tracks={[
      { name: "直接用等号比", frames: [
        { on: 0, say: "schema 的 enum 里，写的是小写的 d", log: "\"Standard delivery\"" },
        { on: 1, say: "回来的值，D 变成了大写，没有报错", log: "\"Standard Delivery\"", tone: "warn" },
        { on: 2, say: "用等号去比，比不上", log: "method == \"Standard delivery\"", tone: "bad" },
        { on: 3, say: "一张好订单，被当成了异常单", log: "unknown_method", tone: "bad" }
      ] },
      { name: "先统一大小写", frames: [
        { on: 0, say: "schema 的 enum 里，写的是小写的 d", log: "\"Standard delivery\"" },
        { on: 1, say: "回来的值，D 变成了大写，没有报错", log: "\"Standard Delivery\"", tone: "warn" },
        { on: 2, say: "两边都转成小写，再比", log: "method.lower() == \"standard delivery\"", tone: "good" },
        { on: 3, say: "认出来了，照常往下走", log: "standard", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 第三道门：schema 管得了，还是你来查 */
const RULES = [
  { t: "amount 是数字", own: false, why: "这是类型，第二道门已经管了", at: 1 },
  { t: "currency 只能是 AUD 或 USD", own: false, why: "enum 就够了", at: 1 },
  { t: "amount 必须大于 0", own: true, why: "不支持 minimum、maximum，你的代码来查", at: 2 },
  { t: "delivery_date 不早于今天", own: true, why: "要知道今天几号，schema 不知道", at: 3 },
  { t: "order_id 在库里查得到", own: true, why: "要去查你的数据库", at: 3 },
  { t: "邮件写“退款”，订单却是正常单", own: true, why: "字段放在一起矛盾，只有你的业务能判断", at: 4 }
];

function RulesSlide() {
  const step = useStep("gate3");
  const { isClassroom } = useLesson();
  const [opened, setOpened] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const shown = (i: number) => opened.includes(i) || (isClassroom && step >= RULES[i].at);
  const focus = last ?? (isClassroom ? [...RULES.keys()].filter((i) => step >= RULES[i].at).at(-1) ?? null : null);
  return (
    <Frame slideId="gate3" eyebrow="点一条，看是谁的活儿" title="schema 管，还是你来查？" compact>
      <div className="rules">{RULES.map((r, i) => (
        <button key={r.t} type="button" className={`rule ${shown(i) ? (r.own ? "mine" : "its") : ""} ${focus === i ? "focus" : ""}`} onClick={() => { setOpened((o) => (o.includes(i) ? o : [...o, i])); setLast(i); }}>
          <span>{r.t}</span><b>{shown(i) ? (r.own ? "你来查" : "schema 管") : "？"}</b>
        </button>
      ))}</div>
      <Say>{focus !== null && shown(focus) ? RULES[focus].why : "先猜一猜，再点开"}</Say>
    </Frame>
  );
}

/* 重试：原话再发，和说清楚 */
const WAYS = [{ n: "原话再发一遍", msg: "请从这封邮件里抽取订单。", out: ["-50", "-50", "-50"] }, { n: "说清错在哪", msg: "你上次的 amount 是 -50。订单金额应为正数，请对照原文，只改这个字段。", out: ["-50", "50"] }];
const RETRY_AT = [{ w: 0, n: 1 }, { w: 0, n: 3 }, { w: 1, n: 1 }, { w: 1, n: 2 }, { w: 1, n: 2 }, { w: 1, n: 2 }];

function RetrySlide() {
  const step = useStep("retry");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ w: number; n: number } | null>(null);
  const taught = isClassroom && Number.isFinite(step);
  const { w, n } = own ?? (taught ? RETRY_AT[Math.min(step, 5)] : { w: 0, n: 1 });
  const way = WAYS[w], full = n >= way.out.length;
  return (
    <Frame slideId="retry" eyebrow="原文写的是：退款 50 元" title="第几次，它才改对？" compact>
      <Tabs names={WAYS.map((x) => x.n)} now={w} pick={(i) => setOwn({ w: i, n: 1 })} />
      <p className="msg" key={w}>{way.msg}</p>
      <div className="tries">{[0, 1, 2].map((i) => <div key={i} className={i < n && way.out[i] ? (way.out[i] === "50" ? "ok" : "bad") : ""}><span>第 {i + 1} 次</span><b>{i < n ? way.out[i] ?? "不用了" : "?"}</b></div>)}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn({ w, n: full ? 1 : n + 1 })}>{full ? "再来一遍" : "重试"}</button><Say>{!full ? "没过，再来一次" : w ? "它知道改哪儿了" : "三次，一字不差"}</Say></div>
      <div className="keeps"><span className={!taught || step >= 4 ? "on" : ""}>最多再试 2 次，不过转人工</span><span className={!taught || step >= 5 ? "on" : ""}>第一次的原文和输出，进日志</span></div>
    </Frame>
  );
}

/* 没用结构化输出的路径：稳妥的解析，和一个反例 */
const FREE_LINES: CodeLine[] = [
  { t: "def parse_order(text):" },
  { t: "    m = re.search(r\"\\{.*\\}\", text, re.S)", k: 0 },
  { t: "    if not m:", k: 1 },
  { t: "        return None, \"no_json\"", k: 1 },
  { t: "    try:", k: 2 },
  { t: "        data = json.loads(m.group())", k: 2 },
  { t: "    except ValueError:", k: 2 },
  { t: "        log_raw(text)", k: 2 },
  { t: "        return None, \"bad_json\"", k: 2 },
  { t: "    row = {k: data.get(k) for k in FIELDS}", k: 3 },
  { t: "    return row, \"ok\"", k: 3 }
];
const BAD_LINES: CodeLine[] = [
  { t: "try:", k: 0 },
  { t: "    data = json.loads(text)", k: 0 },
  { t: "except Exception:", k: 0 },
  { t: "    data = {\"amount\": 0}", k: 0 },
  { t: "save(data)", k: 0 }
];

function FreeSlide() {
  const step = useStep("free");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) && step >= 5 ? 1 : 0);
  return (
    <Frame slideId="free" eyebrow="老代码、别家模型、兜底回答" title="没有 schema 护着的时候" tone="night" compact>
      <Tabs names={["稳妥的写法", "反例：填个 0"]} now={now} pick={setOwn} />
      {now === 0
        ? <CodeLens key="good" slideId="free" file="parse_order.py" offset={1} lines={FREE_LINES} notes={[
          { title: "先把 JSON 找出来", text: "取代码块里的，或者第一个 { 到最后一个 }。" },
          { title: "找不到就返回失败", text: "不往外抛，让调用的人决定重试还是转人工。" },
          { title: "解析失败，记原文", text: "原文原样进日志，再返回失败。" },
          { title: "缺的用 None", text: "data.get 找不到就是 None，别替它编默认值。" }
        ]} />
        : <CodeLens key="bad" slideId="free" file="别这样写.py" offset={5} lines={BAD_LINES} notes={[
          { title: "比崩溃更糟", text: "解析失败的单子，变成了金额为零、看着正常的单子。没人知道它出过错。" }
        ]} />}
    </Frame>
  );
}

/* 给“没有”留位置 */
function UnknownSlide() {
  const step = useStep("unknown");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  useEffect(() => setOwn(null), [step]);
  const nul = own ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="unknown" eyebrow="邮件里没写送货日期" title="它只能编一个吗？" compact>
      <div className="un-grid">
        <div className="un-mail"><i>订单邮件</i><p>订单 A-2150，澳币 80 元，请尽快发货。谢谢！</p></div>
        <div className="un-schema"><i>schema</i><code>{nul ? "\"delivery_date\": {\"type\": [\"string\", \"null\"]}" : "\"delivery_date\": {\"type\": \"string\"}"}</code></div>
        <div className={`un-out ${nul ? "good" : "bad"}`} key={String(nul)}><i>抽出来的</i><code>{nul ? "\"delivery_date\": null" : "\"delivery_date\": \"2027-01-10\""}</code><b>{nul ? "没抽到，老实说没有" : "编出来的日期"}</b></div>
      </div>
      <div className="row"><Switch on={nul} onChange={setOwn}>允许 null</Switch><Say>{nul ? "“没有”有地方放了" : "它没得选，只能填一个字符串"}</Say></div>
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
      { t: "for attempt in range(3):", k: 4 },
      { t: "    r = call(messages)" },
      { t: "    if r.stop_reason != \"end_turn\":", k: 0 },
      { t: "        return to_human(r)", k: 0 },
      { t: "    order = json.loads(r.content[0].text)", k: 1 },
      { t: "    error = check_rules(order)", k: 1 },
      { t: "    if not error:", k: 1 },
      { t: "        return route(order)", k: 3 },
      { t: "    messages += [answer(r),", k: 2 },
      { t: "                 user(error)]", k: 2 },
      { t: "return to_human(order)", k: 4 }
    ]} notes={[
      { title: "没写完，不碰", text: "截断、拒绝，直接转走。" },
      { title: "形状和规则都查", text: "金额大于零，送货不早于今天。" },
      { title: "把错误说清楚", text: "“amount 是 -50，应为正数，请对照原文改”" },
      { title: "退款要记下来", text: "route 先看 is_refund：是退款走退款流程，没有就转人工。不是，才入库。" },
      { title: "留一条退路", text: "只试三轮，还不过就交给人。" }
    ]} />
  </Frame>
);

/* 考试：读材料，找出事的地方 */
const EX_CODE = [
  { code: "r = client.messages.create(...)", tag: "", hot: 9 },
  { code: "rebook = json.loads(r.content[0].text)", tag: "没人看 stop_reason", hot: 2 },
  { code: "save(rebook[\"new_flight\"])", tag: "", hot: 9 }
];
const EX_RESP = [
  { code: "stop_reason: \"max_tokens\"", tag: "没写完", hot: 1 },
  { code: "text: {\"passenger\": \"Chen\", \"new_fl", tag: "半截 JSON", hot: 1 }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  useEffect(() => setOwn(null), [step]);
  const on = (hot: number) => (own === null ? isClassroom && step >= hot : own);
  const all = own ?? (isClassroom && step >= 3);
  return (
    <Frame slideId="exam" eyebrow="读材料：代码，加一条响应" title="哪里会出事？" compact>
      <div className="ex-box"><i>代码</i>{EX_CODE.map((l) => <div key={l.code} className={l.tag && on(l.hot) ? "hot" : ""}><code>{l.code}</code><span className={l.tag && on(l.hot) ? "on" : ""}>{l.tag && on(l.hot) ? l.tag : ""}</span></div>)}</div>
      <div className="ex-box resp"><i>响应</i>{EX_RESP.map((l) => <div key={l.code} className={on(l.hot) ? "hot" : ""}><code>{l.code}</code><span className={on(l.hot) ? "on" : ""}>{on(l.hot) ? l.tag : ""}</span></div>)}</div>
      <p className="ex-ask">Which change most reliably fixes this problem?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(!all)}>{all ? "收起标记" : "标出事的地方"}</button><Say>{all ? "没写完，代码却照常解析" : "先读，再选"}</Say></div>
    </Frame>
  );
}

const EX_OPTS = [
  { t: "Wrap json.loads in try/except and resend the same request until it parses", ok: false, why: "是在碰运气。同样的上限，同样会被截断，白白多花几次钱。" },
  { t: "Raise max_tokens to 8192 and leave the parsing code as it is", ok: false, why: "方向对，可只是让截断变少。拒绝回答还会来，也没人看 stop_reason。" },
  { t: "Check that stop_reason is end_turn before parsing, and send anything else down a failure path", ok: true, why: "对。每次都成立，不靠运气。调大上限重试，或者交给人。" },
  { t: "Add a line to the prompt asking Claude to keep the JSON short", ok: false, why: "是在拜托它，不是在检查它。写长了照样被截断。" }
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
      <p className="ex-ask">Which change most reliably fixes this problem?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="two-layer" title="你的两层校验" file="CCDV-F Day 18 · 抽取服务的三道门"
    teacher={["从邮件里抽订单，有单号、金额、币种、送货日期", "订单号在我们的库里查得到", "看 stop_reason → 解析 JSON → 查业务规则 → 入库", "amount 是 -50，订单金额应为正数，请对照原文只改这个字段", "两次不过，转人工，原文和输出进日志"]}
    foot="回去把 max_tokens 调很小，试试第一道门"
    steps={[
      { kind: "write", label: "抽什么", ask: "你要从什么里，抽出哪些字段？", like: "比如：从简历里抽姓名、年限、技能", hint: "写上来源，再写两三个字段", min: 8 },
      { kind: "pick", label: "业务规则", ask: "哪一条，schema 管不了？", outcome: "wrong:rule", hint: "哪条得去查你的库？", options: [{ text: "金额必须是数字", ok: false }, { text: "单号在库里查得到", ok: true }, { text: "币种这个字段不能少", ok: false }] },
      { kind: "order", label: "先后顺序", ask: "拿到响应，先做哪个？", outcome: "wrong:first", hint: "先看它写完没有", options: ["看 stop_reason", "解析 JSON", "查业务规则", "入库"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "重试消息", ask: "有个字段错了，写给它的那句话", outcome: "wrong:message", like: "比如：amount 是 -50，应为正数，请对照原文改", hint: "哪个字段，错成什么，应该怎样", min: 12 },
      { kind: "pick", label: "还是不过", ask: "重试两次，还不过呢？", outcome: "wrong:limit", hint: "错的不能进库，程序也不能崩", options: [{ text: "一直试到过为止", ok: false }, { text: "先入库，记个警告", ok: false }, { text: "转人工", ok: true }] }
    ]} />
);

const pitfalls = (
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="事故复盘" title="三次事故，哪一行？" tone="night" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "配送方式", lines: ["if r.stop_reason == \"end_turn\":", "    m = json.loads(text)[\"method\"]", "    if m == \"Express delivery\":", "        ship_fast(order)"], bad: 2, hit: "等号直接比，大小写一变就认不出来", misses: { 0: "先看写完没有，这一行是对的", 1: "解析没问题，再往下看" } },
      { name: "解析失败", lines: ["try:", "    data = json.loads(text)", "except ValueError:", "    data = {\"amount\": 0}", "save(data)"], bad: 3, hit: "填个零，坏单子就看着正常了", misses: { 0: "这一行没问题", 2: "接住异常是对的，看它接住以后做了什么" } },
      { name: "没写日期", lines: ["# email: \"Please ship A-2150 ASAP.\"", "\"delivery_date\": {\"type\": \"string\"},", "\"required\": [\"order_id\", \"delivery_date\"],"], bad: 1, hit: "只能是字符串，它没得选，只好编一个", misses: { 0: "这是邮件原文，里面没有日期", 2: "必填没问题，问题在上一行的类型" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["三道门", "别填零", "可为空"]} links={[
    { name: "Structured outputs", from: "Claude 官方文档", note: "看 Considerations，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { name: "Extracting Structured JSON", from: "claude-cookbooks", note: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ScanSlide key="scan" />, <BeforeSlide key="before" />, how, strict, <LimitsSlide key="limits" />, <GatesSlide key="gates" />,
  <StopSlide key="gate1" />, gate2, <RulesSlide key="gate3" />, <RetrySlide key="retry" />, <FreeSlide key="free" />, <UnknownSlide key="unknown" />,
  <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, pitfalls, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
