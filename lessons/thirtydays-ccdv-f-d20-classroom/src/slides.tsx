import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverStack, Runner, Say, Sorter, SpotLine, Stage, Steps, Switch, Tabs, TryFix } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 20 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["第一遍", "第二遍", "第三遍", "三年订单"].map((text) => ({ text }))}><CoverStack items={["get_order：查订单", "list_orders：查订单列表"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">同一句话<br />问三遍</h1>
        <p className="lead cover-in">它为什么<br />总拉回三年</p>
        <p className={`cover-take ${lift(step, 5)}`}>今天带走：一份<b>工具说明书</b></p>
      </div>
    </Frame>
  );
}

const PARTS: [string, string, boolean][] = [["名字", "get_order", true], ["函数代码", "def get_order()", false], ["描述", "查订单", true], ["代码注释", "# 老订单别查", false], ["输入 schema", "order_id: string", true], ["数据库", "orders 表", false], ["用法例子", "input_examples", true], ["运行日志", "server.log", false]];

function GlassesSlide() {
  const step = useStep("glasses");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [open, setOpen] = useState<number[]>([]);
  const seen = (i: number) => open.includes(i) || (taught && step >= (PARTS[i][2] ? 1 : 2));
  const all = PARTS.every((_, i) => seen(i));
  return (
    <Frame slideId="glasses" eyebrow="先猜，再点开" title="模型看得到哪几样？" tone="night" compact>
      <div className="parts">{PARTS.map(([n, t, ok], i) => <button key={n} type="button" className={seen(i) ? (ok ? "vis" : "dark") : ""} onClick={() => setOpen([...open, i])}><b>{n}</b><code>{t}</code><span>{seen(i) ? (ok ? "看得到" : "看不到") : "？"}</span></button>)}</div>
      <Say>{all ? "四样看得到：名字、描述、schema、用法例子" : open.length ? "继续，还有没点开的" : "心里先猜一遍"}</Say>
    </Frame>
  );
}

const DESC_LINES: CodeLine[] = [
  { t: "\"name\": \"get_order\"," },
  { t: "\"description\": \"Look up one order by ID", k: 0 },
  { t: "  and return status, items, total and", k: 0 },
  { t: "  tracking. Use it when the customer", k: 1 },
  { t: "  names one order, or you have its ID.", k: 1 },
  { t: "  Do not use it to browse: with no ID,", k: 2 },
  { t: "  call list_orders first.", k: 2 },
  { t: "  Does not return card data or the", k: 3 },
  { t: "  customer's other orders.\",", k: 3 },
  { t: "\"input_schema\": {\"properties\": {", },
  { t: "  \"order_id\": {\"type\": \"string\",", },
  { t: "    \"description\": \"ORD + 8 digits,", k: 4 },
  { t: "    e.g. ORD20261203\"}}}", k: 4 }
];

const desc = (
  <Frame key="desc" slideId="desc" eyebrow="从三个字，加到五件事" title="get_order 的描述" tone="night" compact>
    <CodeLens slideId="desc" file="get_order.json" offset={1} lines={DESC_LINES} notes={[
      { title: "1 它做什么", text: "按单号查一张订单，返回哪些东西。" },
      { title: "2 什么时候用", text: "客户提到某一单，或者已经有单号。" },
      { title: "3 什么时候别用", text: "没有单号，先用 list_orders。相似的工具靠这句分开。" },
      { title: "4 不返回什么", text: "名字看不出来的限制，在这里补上。" },
      { title: "5 参数什么意思", text: "格式、取值范围、一个样子。" }
    ]} />
  </Frame>
);

/* 八个问题：补哪一句描述，哪几个就变对 */
const ASKS: [string, number][] = [["ORD20261203 到哪了？", -1], ["我所有的订单", -1], ["这个月买了几次？", 0], ["上周那单到哪了？", 1], ["那个杯子发货没？", 1], ["1203 那单呢？", 2], ["去年的都列一下", 0], ["ORD20261188 退了吗？", -1]];
const LINES = ["什么时候用", "什么时候别用", "参数长什么样"];
const DESC_TAUGHT = [[false, false, false], [true, false, false], [true, true, false], [true, true, true]];

function DescribeSlide() {
  const step = useStep("describe");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && Number.isFinite(step) ? DESC_TAUGHT[Math.min(step, 3)] : [false, false, false]);
  const good = ASKS.filter(([, need]) => need < 0 || on[need]).length;
  return (
    <Frame slideId="describe" eyebrow="get_order 和 list_orders" title="补一句描述，对几个？" compact>
      <div className="split wide-r mid">
        <div className="col">{LINES.map((t, i) => <Switch key={t} on={on[i]} onChange={(v) => setOwn(on.map((x, j) => (j === i ? v : x)))}>{t}</Switch>)}<p className="score8"><b>{good}</b> / 8</p></div>
        <div className="asks8">{ASKS.map(([t, need]) => <div key={t} className={need < 0 || on[need] ? "ok" : "bad"}>{t}</div>)}</div>
      </div>
      <Say>{good === 8 ? "system prompt，一个字都没动" : on[1] ? "没单号，就先去列表里找" : on[0] ? "列一批的，分清楚了" : "描述只写了“查订单”，它只能蒙"}</Say>
    </Frame>
  );
}

function NameSlide() {
  const step = useStep("name");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const [pre, merge] = own ?? (isClassroom && Number.isFinite(step) ? [step >= 1, step >= 2] : [false, false]);
  return (
    <Frame slideId="name" eyebrow="名字也是线索" title="重名，和太像" compact>
      <div className="nm-grid">
        <div className="nm-col">
          <Switch on={pre} onChange={(v) => setOwn([v, merge])}>名字前加系统名</Switch>
          <div className="nm-chips">
            <span className={pre ? "ok" : "bad"}><i>CRM</i>{pre ? "crm_get_customer" : "get_customer"}</span>
            <span className={pre ? "ok" : "bad"}><i>计费</i>{pre ? "billing_get_customer" : "get_customer"}</span>
          </div>
        </div>
        <div className="nm-col">
          <Switch on={merge} onChange={(v) => setOwn([pre, v])}>几乎一样的，合成一个</Switch>
          <div className="nm-chips">
            {merge
              ? <span className="ok one"><i>action</i>ticket<em>create | update | close</em></span>
              : ["create_ticket", "update_ticket", "close_ticket"].map((n) => <span key={n} className="bad"><i>工单</i>{n}</span>)}
          </div>
        </div>
      </div>
      <Say>{pre && merge ? "归属清楚，选择也少了" : merge ? "三选一，变成一个工具加一个参数" : pre ? "两个名字各归各了" : "两个一模一样的名字，它没法分"}</Say>
    </Frame>
  );
}

const SCHEMA_LINES: CodeLine[] = [
  { t: "\"input_schema\": {\"type\": \"object\"," },
  { t: " \"properties\": {" },
  { t: "  \"customer_id\": {\"type\": \"string\"," },
  { t: "    \"description\": \"CUS + 6 digits\"}," },
  { t: "  \"status\": {\"type\": \"string\"," },
  { t: "    \"enum\": [\"open\", \"shipped\", \"done\"]}," , k: 0 },
  { t: "  \"from_date\": {\"type\": \"string\"," },
  { t: "    \"format\": \"date\",", k: 1 },
  { t: "    \"description\": \"e.g. 2026-12-07\"}}," , k: 1 },
  { t: " \"required\": [\"customer_id\"]}," , k: 2 },
  { t: "\"input_examples\": [", k: 3 },
  { t: " {\"customer_id\": \"CUS004512\",", k: 3 },
  { t: "  \"status\": \"shipped\"}]", k: 3 }
];

const schema = (
  <Frame key="schema" slideId="schema" eyebrow="list_orders 的参数" title="能列的，就列死" tone="night" compact>
    <CodeLens slideId="schema" file="list_orders.json" offset={1} lines={SCHEMA_LINES} notes={[
      { title: "enum：只许这几个", text: "状态只有三个取值，造不出第四种说法。" },
      { title: "format 加一个样子", text: "日期标成 date，描述里再写一个例子。" },
      { title: "required：缺不得", text: "客户编号必填，缺了该去问，不是编一个。" },
      { title: "input_examples", text: "复杂的才加。每个例子多占约一两百 token，要符合 schema。" }
    ]} />
  </Frame>
);

const strict = (
  <Frame key="strict" slideId="strict" eyebrow="strict: true" title="它管格式，不管内容" compact>
    <Sorter slideId="strict" at={3} bins={[{ id: "yes", name: "strict 管得了", note: "格式对不对" }, { id: "no", name: "strict 管不了", note: "内容真不真" }]} items={[
      { text: "passengers 是整数 2，不是字符串“2”", bin: "yes", why: "类型是格式，能保证" },
      { text: "必填的 order_id 一定会带上", bin: "yes", why: "必填项不会漏" },
      { text: "调用的工具名，一定是你给过的", bin: "yes", why: "工具名一定有效" },
      { text: "单号 ORD20269999 在库里真的存在", bin: "no", why: "存不存在是内容，要你的代码去查" },
      { text: "客户问的，就是这一张订单", bin: "no", why: "对不对得上，它保证不了" },
      { text: "它该不该调这个工具", bin: "no", why: "选择靠描述，不靠 strict" }
    ]} done="格式它保证，内容你来查" />
  </Frame>
);

/* 十个字段，只有四个是“到哪了”要用的 */
const FIELDS: [string, string, boolean][] = [["订单号", "ORD20261209", true], ["状态", "shipped", true], ["预计送达", "12 月 21 日", true], ["物流单号", "AU88213", true], ["客户邮箱", "c@mail.com", false], ["内部备注", "老客户", false], ["仓库日志", "3 行", false], ["税费明细", "GST 7.9", false], ["商品图片", "6 个网址", false], ["创建系统", "legacy-v2", false]];

function ReturnSlide() {
  const step = useStep("return");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [own, setOwn] = useState<boolean[] | null>(null);
  const kept = own ?? FIELDS.map(([, , need]) => !taught || step < 2 || need);
  const hint = taught && step >= 1;
  const extra = FIELDS.filter(([, , need], i) => kept[i] && !need).length;
  const missing = FIELDS.filter(([, , need], i) => !kept[i] && need).length;
  return (
    <Frame slideId="return" eyebrow="“到哪了”要用哪几个？" title="返回，裁到够用" compact>
      <div className="rt-grid">{FIELDS.map(([n, v, need], i) => (
        <button key={n} type="button" data-a={import.meta.env.DEV ? (need ? "0" : "1") : undefined} className={`${kept[i] ? "kept" : "cut"} ${hint && need ? "need" : ""}`} aria-pressed={kept[i]} onClick={() => setOwn(kept.map((x, j) => (j === i ? !x : x)))}><b>{n}</b><code>{v}</code></button>
      ))}</div>
      <Say>{missing ? "少了它要用的，模型还得再问一次" : extra ? `还带着 ${extra} 个用不上的，每一轮都在算钱` : "刚好：下一步要用的，一个不多"}</Say>
    </Frame>
  );
}

const errors = (
  <Frame key="errors" slideId="errors" eyebrow="它把日期填成了 15/12/2026" title="你回它什么？" tone="night" compact>
    <TryFix slideId="errors" at={2} start={{ title: "它在等你的回音", text: "左边选一种回法，看它下一步怎么走" }} fixes={[
      { label: "Error 500", title: "原样再来一次", text: "它不知道错在哪，只好再撞一回" },
      { label: "返回一个空列表", title: "“您没有订单”", text: "它当真了，还告诉了客户" },
      { label: "要 2026-12-15 这种，收到的是 15/12/2026", good: true, title: "它自己改对了", text: "下一轮填的是 2026-12-15。结果要标成错误" },
      { label: "直接抛异常", title: "整个循环断了", text: "它连改的机会都没有" }
    ]} />
  </Frame>
);

const EW_PARTS: [string, string, string][] = [["哪里错了", "Invalid date format.", "它知道问题在日期上"], ["收到的是什么", "Received 15/12/2026.", "它能对着自己填的东西比"], ["可以怎么改", "Use YYYY-MM-DD, e.g. 2026-12-15.", "它下一轮一次改对"]];

function ErrWriteSlide() {
  const step = useStep("errwrite");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [ownMode, setOwnMode] = useState<number | null>(null);
  const [own, setOwn] = useState<boolean[] | null>(null);
  const mode = ownMode ?? (taught && step >= 4 ? 1 : 0);
  const on = own ?? (taught ? [step >= 1, step >= 2, step >= 3] : [false, false, false]);
  const text = EW_PARTS.filter((_, i) => on[i]).map((p) => p[1]).join(" ");
  const next = on[2] ? EW_PARTS[2][2] : on[1] ? "它知道哪里不对，格式还得猜" : on[0] ? EW_PARTS[0][2] : "它只能蒙，多半原样再试";
  return (
    <Frame slideId="errwrite" eyebrow="两种“没拿到”" title="错误怎么写" tone="night" compact>
      <Tabs names={["写错误", "确实没有"]} now={mode} pick={setOwnMode} />
      {mode === 0 ? (
        <div className="ew-grid">
          <div className="col">{EW_PARTS.map(([t], i) => <Switch key={t} on={on[i]} onChange={(v) => setOwn(on.map((x, j) => (j === i ? v : x)))}>{t}</Switch>)}</div>
          <div className="ew-card"><code>is_error: true</code><p>{text || "（什么也没写）"}</p><b>{next}</b></div>
        </div>
      ) : (
        <TryFix slideId="errwrite" at={7} start={{ title: "这位客户上周没有订单吗？", text: "点下面三种回法，看它怎么对客户说" }} fixes={[
          { label: "查询写错了，也回空列表", title: "“您没有订单”", text: "它当了真，说错了" },
          { label: "确实没有，也只回空列表", title: "“好像没有吧……”", text: "它拿不准，话说得含糊" },
          { label: "写明：12 月 7 至 13 日没有订单", good: true, title: "如实回答", text: "还会问：要不要查更早的？" }
        ]} />
      )}
    </Frame>
  );
}

const where = (
  <Frame key="where" slideId="where" eyebrow="谁的机器在跑？" title="它在哪儿跑" compact>
    <Sorter slideId="where" at={5} bins={[{ id: "own", name: "你写的，你跑", note: "你交结果" }, { id: "fmt", name: "格式定好，你跑", note: "你交结果" }, { id: "srv", name: "Anthropic 跑", note: "不用交结果" }]} items={[
      { text: "get_order，你自己写的函数", bin: "own", why: "函数在你这边跑" },
      { text: "bash", bin: "fmt", why: "格式是 Anthropic 定的，命令在你这边跑" },
      { text: "web_search", bin: "srv", why: "服务器跑完，结果直接拼进回答" },
      { text: "text editor", bin: "fmt", why: "改文件的是你这边的代码" },
      { text: "code_execution", bin: "srv", why: "代码在 Anthropic 的沙箱里跑" },
      { text: "computer use", bin: "fmt", why: "点屏幕的是你这边的程序" },
      { text: "web_fetch", bin: "srv", why: "网页由服务器去抓" }
    ]} done="问一句：这段代码在谁的机器上跑" />
  </Frame>
);

const CHOICES = [
  { t: "auto", h: "它自己决定", x: "给了工具的默认值。该调就调，不该调就直接回答。" },
  { t: "any", h: "必须调一个", x: "调哪个，由它挑。" },
  { t: "tool", h: "必须调你指名的", x: "比如 get_order。回答直接从 tool_use 开始，没有思考块。" },
  { t: "none", h: "一个都不许调", x: "没传工具时的默认值。" }
];
const CH_TAB = [0, 0, 1, 2, 3, 1, 1, 1];

function ChoiceSlide() {
  const step = useStep("choice");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [ownTab, setOwnTab] = useState<number | null>(null);
  const [ownNew, setOwnNew] = useState<boolean | null>(null);
  useEffect(() => { setOwnTab(null); setOwnNew(null); }, [step]);
  const tab = ownTab ?? (taught ? CH_TAB[Math.min(step, 7)] : 0);
  const newer = ownNew ?? (taught && step >= 5);
  const blocked = newer && (tab === 1 || tab === 2);
  return (
    <Frame slideId="choice" eyebrow="tool_choice 的四个值" title="逼不逼它调工具" compact>
      <Tabs names={CHOICES.map((c) => c.t)} now={tab} pick={setOwnTab} />
      <div className="ch-row"><Switch on={newer} onChange={setOwnNew}>较新的模型：Opus 5.5、Sonnet 5.5、Fable 5.1 和 5.2</Switch></div>
      <Stage tone={blocked ? "bad" : "warn"}><div key={`${tab}-${blocked}`} className="pop-in"><b>{blocked ? "返回 400 错误" : CHOICES[tab].h}</b><p>{blocked ? "这几个模型不收这一种。留在 auto：点名用 user 消息，参数用 strict，固定格式用结构化输出。" : CHOICES[tab].x}</p></div></Stage>
    </Frame>
  );
}

const paral = (
  <Frame key="paral" slideId="paral" eyebrow="资料、最近一单、有没有欠费" title="快：一次发多个" tone="night" compact>
    <Runner slideId="paral" nodes={["模型", "你的代码", "工具"]} follow={[[0, 0], [0, 2], [0, 3], [1, 3], [2, 2], [2, 3], [3, 2], [3, 2]]} tracks={[
      { name: "一次发三个", frames: [
        { on: 0, say: "客户一句话，带着三件互不依赖的事" },
        { on: 0, say: "它一次写出三个 tool_use", log: "get_customer / list_orders / get_invoices" },
        { on: 2, say: "三个同时跑，延迟最低", log: "asyncio.gather(...)" },
        { on: 1, say: "三个结果，放进同一条 user 消息", log: "user: [result, result, result]", tone: "good" },
        { on: 0, say: "它一次读完，写出完整回答", tone: "good" }
      ] },
      { name: "分开交", frames: [
        { on: 0, say: "同样的三件事" },
        { on: 0, say: "它一次写出三个 tool_use", log: "get_customer / list_orders / get_invoices" },
        { on: 2, say: "三个同时跑" },
        { on: 1, say: "结果分成三条 user 消息交回", log: "user: [result] / user: [result] / ...", tone: "bad" },
        { on: 0, say: "它学会了：以后别并行，一次只叫一个", tone: "warn" }
      ] },
      { name: "有先后的", frames: [
        { on: 0, say: "客户问：上周那单到哪了" },
        { on: 0, say: "get_order 要的单号，来自 list_orders", tone: "warn" },
        { on: 2, say: "只能先跑 list_orders，下一轮再 get_order", log: "list_orders(from=\"2026-12-07\")" },
        { on: 1, say: "前面失败了，没跑的也要补一个结果", log: "is_error: true  \"Not executed\"", tone: "bad" }
      ] },
      { name: "关掉并行", frames: [
        { on: 0, say: "同样三件事，请求里加一个设置" },
        { on: 0, say: "它写在 tool_choice 里面", log: "{\"type\": \"auto\", \"disable_parallel_tool_use\": true}" },
        { on: 0, say: "每一轮，最多调一个工具", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 三档：自动、先问人、限额内自动 */
const ACTS: [string, boolean][] = [["查订单", false], ["发邮件", true], ["算总价", false], ["退款", true], ["搜网页", false], ["删客户", true]];
const MODES = ["自动跑", "先问人", "限额内自动"];

function ApproveSlide() {
  const step = useStep("approve");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<Record<string, number> | null>(null);
  const taught = (n: string) => (isClassroom && Number.isFinite(step) ? (n === "退款" ? (step >= 3 ? 2 : step >= 2 ? 1 : 0) : step >= 2 && (n === "发邮件" || n === "删客户") ? 1 : 0) : 0);
  const mode = (n: string) => (own ? own[n] ?? 0 : taught(n));
  const loose = ACTS.filter(([n, r]) => r && mode(n) === 0), fuss = ACTS.filter(([n, r]) => !r && mode(n) !== 0);
  const turn = (n: string) => setOwn({ ...Object.fromEntries(ACTS.map(([a]) => [a, mode(a)])), [n]: (mode(n) + 1) % 3 });
  return (
    <Frame slideId="approve" eyebrow="点一下，换一档" title="哪几个，要人点头？" compact>
      <div className="acts">{ACTS.map(([n, risky]) => { const m = mode(n); return <button key={n} type="button" data-a={import.meta.env.DEV ? (risky ? "1" : "0") : undefined} className={`s${m}`} onClick={() => turn(n)}><svg viewBox="0 0 60 70" aria-hidden><path d={m === 1 ? "M14 32V22a16 16 0 0 1 32 0v10" : "M14 32V18a16 16 0 0 1 31-6"} /><rect x="6" y="30" width="48" height="36" rx="10" /></svg><b>{n}</b><span>{MODES[m]}</span></button>; })}</div>
      <Say>{fuss.length ? `${fuss[0][0]}也要问人？客服先被烦死` : loose.length ? `“${loose[0][0]}”还敞着呢` : "正好。读的放行，改的上锁，退款设上限"}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="“我上周那单到哪了？”" compact>
      <ExamQuestion practiceId="crm"
        en={'A CRM assistant has get_order ("Get order") and list_orders ("List orders"). Asked about one recent order, it pulls three years of history. What should change first?'}
        zh="一个 CRM 助手有 get_order（“查订单”）和 list_orders（“查订单列表”）。客户只问最近的一单，它把三年的记录全拉回来。先改哪里？"
        options={[
          { en: "State in each description when to use it, and trim the list.", zh: "两个描述都写清什么时候用，列表少返回一点。", outcome: "correct" },
          { en: "Add \"use tools correctly\" to the system prompt, in capital letters.", zh: "在 system prompt 里用大写加一句“请正确使用工具”。", outcome: "wrong:system" },
          { en: "Remove list_orders.", zh: "把 list_orders 删掉。", outcome: "wrong:remove" },
          { en: "Switch to a more capable model.", zh: "换一个更强的模型。", outcome: "wrong:model" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="“上周那单到哪了？”" title="同一句话，跑三遍" tone="night" compact>
    <Runner slideId="demo" nodes={["客户", "模型", "list_orders", "get_order"]} follow={[[0, 0], [0, 2], [1, 3], [2, 1], [2, 5], [2, 5]]} tracks={[
      { name: "描述三个字", frames: [
        { on: 0, say: "“上周那单到哪了？”" },
        { on: 1, say: "两个都叫“查订单”，随便挑一个吧", log: "get_order(order_id=\"上周\")", tone: "warn" },
        { on: 3, say: "没有单号，查不了", log: "is_error: true  \"Error 500\"", tone: "bad" }
      ] },
      { name: "描述写清楚", frames: [
        { on: 0, say: "“上周那单到哪了？”" },
        { on: 1, say: "说明书写着：没单号，先去列表", log: "list_orders(from=\"2026-12-07\")" },
        { on: 2, say: "找到一单，带着单号回来", log: "[{id: \"ORD20261209\", total: 86}]", tone: "good" },
        { on: 3, say: "拿单号一查，在路上了", log: "{status: \"shipped\"}", tone: "good" }
      ] },
      { name: "报错也写好", frames: [
        { on: 0, say: "“上周那单到哪了？”" },
        { on: 1, say: "描述只写了一半，它又挑错了", log: "get_order(order_id=\"\")", tone: "warn" },
        { on: 3, say: "报错告诉它下一步去哪", log: "\"没有单号，先用 list_orders 找\"", tone: "bad" },
        { on: 1, say: "哦，那我去列表里找" },
        { on: 2, say: "找到单号了", log: "[{id: \"ORD20261209\", total: 86}]", tone: "good" },
        { on: 3, say: "查到了，客户没察觉中间绕了一下", log: "{status: \"shipped\"}", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 考试材料：两个描述，一段调用记录 */
const EX_LINES: { code: string; tag: string; kind?: "quote" }[] = [
  { code: "book_visit: \"Books a visit.\"", tag: "只有三个词" },
  { code: "move_visit: \"Moves a visit.\"", tag: "只有三个词" },
  { code: "user: \"Push my Thursday visit to Friday.\"", tag: "" },
  { code: "book_visit(patient=\"P-2291\", slot=\"Fri 9\")", tag: "这是新建" },
  { code: "result: \"Done.\"", tag: "说成功了" },
  { code: "Thursday 10:00: still booked", tag: "旧的那单还在", kind: "quote" }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [tagOwn, setTagOwn] = useState<boolean | null>(null);
  useEffect(() => setTagOwn(null), [step]);
  const hot = !taught || step >= 2;
  const tags = tagOwn ?? (taught && step >= 3);
  return (
    <Frame slideId="exam" eyebrow="一段调用记录，先找毛病" title="哪里出了问题？" compact>
      <div className="ex-trace">{EX_LINES.map((l) => <div key={l.code} className={`${l.kind ?? ""} ${l.kind && hot ? "hot" : ""}`}><code>{l.code}</code><span className={tags || (l.kind && hot) ? "on" : ""}>{tags || (l.kind && hot) ? l.tag : ""}</span></div>)}</div>
      <p className="ex-ask">Which single change most directly prevents this?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setTagOwn(!tags)}>{tags ? "收起标注" : "标出线索"}</button><Say>{tags ? "它按描述挑的，描述没说清" : "先找，再选"}</Say></div>
    </Frame>
  );
}

const EX_OPTS = [
  { t: "A. Rewrite both descriptions: book_visit only creates a new visit; use move_visit to change one.", ok: true, why: "对。毛病在它读到的说明上，就在说明上修。" },
  { t: "B. Return the patient's full visit history from book_visit.", ok: false, why: "多了材料，可模型还得自己发现问题，而且多出来的字都要算钱。" },
  { t: "C. Add \"Be careful with visits\" to the system prompt.", ok: false, why: "它不是粗心，是真不知道新建和挪动的区别。" },
  { t: "D. Force move_visit with tool_choice on every request.", ok: false, why: "新约一个也被逼去挪动；较新的模型还不收这个设置。" }
];
const EX_TAUGHT = [2, 3, 1, 0, 0];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? EX_TAUGHT[Math.min(step, 4)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which single change most directly prevents this?</p>
      <div className="ex-opts one-col">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="tool-card" title="你的工具说明书" file="CCDV-F Day 20 · 工具说明书"
    teacher={["按订单号查一张订单的状态，客户提到具体某一单时用", "没有订单号时别用，先用 list_orders 按日期找", "格式是 ORD 加 8 位数字，比如 ORD20261203", "没有单号，请先用 list_orders 按日期找到它", "执行前由代码检查"]}
    foot="回去拿十个真实问题，改前改后各测一遍"
    steps={[
      { kind: "write", label: "什么时候用", ask: "它做什么？什么时候该用？", like: "比如：按单号查一张订单，客户提到某一单时用", hint: "两件事都写上", min: 12 },
      { kind: "write", label: "什么时候别用", ask: "什么时候，不该用它？", outcome: "wrong:not", like: "比如：没有单号时别用，先去列表里找", hint: "想想旁边那个很像的工具", min: 10 },
      { kind: "pick", label: "参数说明", ask: "order_id 的说明，写哪个？", outcome: "wrong:param", hint: "它要照着填", options: [{ text: "请填正确的单号", ok: false }, { text: "必填", ok: false }, { text: "ORD 加 8 位数字，比如 ORD20261203", ok: true }] },
      { kind: "pick", label: "报错怎么写", ask: "没带单号，返回哪一句？", outcome: "wrong:error", hint: "它看完，知道下一步干嘛吗？", options: [{ text: "没有单号，先用 list_orders 找", ok: true }, { text: "参数错误", ok: false }, { text: "什么也不返回", ok: false }] },
      { kind: "pick", label: "有副作用的", ask: "要是这个工具会退款，谁来把关？", outcome: "wrong:guard", hint: "哪一种，它绕不过去？", options: [{ text: "让它自己判断", ok: false }, { text: "执行前，代码检查", ok: true }, { text: "prompt 里提醒它", ok: false }] }
    ]} />
);

/* 找茬：四段小程序，各藏一行 */
const SPOTS = [
  { name: "工具定义", lines: ["tool = {", "  \"name\": \"get_order\",", "  \"description\": \"Look up an order.\",", "  \"input_schema\": ORDER_SCHEMA,", "  \"strict\": True,", "}"], bad: 2, hit: "只有一句，没说什么时候用，也没说没单号去哪", misses: { 1: "名字没问题，再看看说明", 3: "schema 没问题，再看看说明" } as Record<number, string> },
  { name: "回传结果", lines: ["results = [run_tool(c) for c in calls]", "for r in results:", "  messages.append({\"role\": \"user\",", "    \"content\": [r]})"], bad: 2, hit: "一个结果一条消息，它会学会以后别并行", misses: { 3: "这一行是上一行的延续，问题出在上一行" } as Record<number, string> },
  { name: "报错", lines: ["try:", "  order = fetch_order(args[\"order_id\"])", "except ValueError:", "  return tool_result(call.id, \"[]\")", "return tool_result(call.id, order)"], bad: 3, hit: "空结果当成功，没写哪里错，也没标 is_error", misses: { 4: "这是正常返回，没问题" } as Record<number, string> },
  { name: "tool_choice", lines: ["client.messages.create(", "  model=\"claude-sonnet-5-5\",", "  tools=tools,", "  tool_choice={\"type\": \"any\"},", "  messages=messages)"], bad: 3, hit: "这个模型不收 any，会返回 400", misses: { 1: "模型名没问题，再看看设置" } as Record<number, string> }
];

function TrapsSlide() {
  const { now, pick } = useFollow("traps", SPOTS.length, 1);
  return (
    <Frame slideId="traps" eyebrow="点一下你怀疑的那一行" title="找茬：藏在哪一行" compact>
      <div className="col"><Tabs names={SPOTS.map((c) => c.name)} now={now} pick={pick} /><SpotLine key={now} slideId="traps" at={now + 1} {...SPOTS[now]} /></div>
    </Frame>
  );
}

const recap = (
  <Frame key="recap" slideId="recap" eyebrow="每一句：写给谁，少了会怎样" title="改好的 get_order" tone="night" compact>
    <CodeLens slideId="recap" file="get_order.json" offset={1} lines={DESC_LINES} notes={[
      { title: "写给选工具的模型", text: "少了：不知道能指望它给什么。" },
      { title: "管的是该不该叫它", text: "少了：该用的想不起来，不该用的乱用。" },
      { title: "也写给旁边那个工具", text: "少了：两个混着用，三遍都拉回三年。" },
      { title: "写给模型", text: "少了：指望它给出给不了的东西。" },
      { title: "写给填参数的那一刻", text: "少了：拿 1203 去硬查。" }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["写给它", "裁到够", "上把锁"]} links={[
    { name: "Writing effective tools for agents", from: "Anthropic 工程博客", note: "15 分钟", url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
    { name: "Creating tools that Claude picks", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=GqHhQGou3sE" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <GlassesSlide key="glasses" />, desc, <DescribeSlide key="describe" />, <NameSlide key="name" />, schema, strict, <ReturnSlide key="return" />, errors, <ErrWriteSlide key="errwrite" />, where,
  <ChoiceSlide key="choice" />, paral, <ApproveSlide key="approve" />, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, recap, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
