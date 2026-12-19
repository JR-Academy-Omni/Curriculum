import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Steps, Switch, TryFix, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 20 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["名字", "描述", "schema", "代码？看不见"].map((text) => ({ text }))}><CoverSlab big={<>“查订单”</>} stamp="就三个字？" tone="mint" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">它看不见<br />你的代码</h1>
        <p className="lead cover-in">模型靠描述<br />选工具</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>工具说明书</b></p>
      </div>
    </Frame>
  );
}

const PARTS: [string, string, boolean][] = [["名字", "get_order", true], ["函数代码", "def get_order(...)", false], ["描述", "查一张订单的状态", true], ["代码注释", "# 别查老订单！", false], ["输入 schema", "order_id: string", true], ["数据库", "orders 表", false]];

function GlassesSlide() {
  const step = useStep("glasses");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const seen = (i: number) => open.includes(i) || (isClassroom && step >= 1);
  const all = PARTS.every((_, i) => seen(i));
  return (
    <Frame slideId="glasses" eyebrow="先猜，再点开" title="模型看得到哪几样？" tone="night" compact>
      <div className="parts">{PARTS.map(([n, t, ok], i) => <button key={n} type="button" className={seen(i) ? (ok ? "vis" : "dark") : ""} onClick={() => setOpen([...open, i])}><b>{n}</b><code>{t}</code><span>{seen(i) ? (ok ? "看得到" : "看不到") : "？"}</span></button>)}</div>
      <Say>{all ? "只有三样：名字、描述、schema" : open.length ? "继续，还有没点开的" : "心里先猜一遍"}</Say>
    </Frame>
  );
}

/* 八个问题：补哪一句描述，哪几个就变对 */
const ASKS: [string, number][] = [["ORD20261203 到哪了？", -1], ["我所有的订单", -1], ["这个月买了几次？", 0], ["上周那单到哪了？", 1], ["那个杯子发货没？", 1], ["1203 那单呢？", 2], ["去年的都列一下", 0], ["ORD20261188 退了吗？", -1]];
const LINES = ["什么时候用", "什么时候别用", "参数长什么样"];

function DescribeSlide() {
  const step = useStep("describe");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? [true, true, true] : [false, false, false]);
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

const ACTS: [string, boolean][] = [["查订单", false], ["发邮件", true], ["算总价", false], ["退款", true], ["搜网页", false], ["删客户", true]];

function ApproveSlide() {
  const step = useStep("approve");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<string[] | null>(null);
  const locked = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? ACTS.filter((a) => a[1]).map((a) => a[0]) : []);
  const loose = ACTS.filter(([n, r]) => r && !locked.includes(n)), fuss = ACTS.filter(([n, r]) => !r && locked.includes(n));
  return (
    <Frame slideId="approve" eyebrow="点一下，加锁或解锁" title="哪几个，要人点头？" compact>
      <div className="acts">{ACTS.map(([n, risky]) => { const l = locked.includes(n); return <button key={n} type="button" data-a={import.meta.env.DEV ? (risky ? "1" : "0") : undefined} className={l ? "locked" : ""} aria-pressed={l} onClick={() => setOwn(l ? locked.filter((x) => x !== n) : [...locked, n])}><svg viewBox="0 0 60 70" aria-hidden><path d={l ? "M14 32V22a16 16 0 0 1 32 0v10" : "M14 32V18a16 16 0 0 1 31-6"} /><rect x="6" y="30" width="48" height="36" rx="10" /></svg><b>{n}</b><span>{l ? "先问人" : "自动跑"}</span></button>; })}</div>
      <Say>{fuss.length ? `${fuss[0][0]}也要你点头？累死你` : loose.length ? `“${loose[0][0]}”还敞着呢` : "正好。读的放行，改的上锁"}</Say>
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
    <Runner slideId="demo" nodes={["客户", "模型", "list_orders", "get_order"]} follow={[[0, 2], [1, 3], [2, 4], [2, 5]]} tracks={[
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
        { on: 1, say: "这回它还是挑错了", log: "get_order(order_id=\"\")", tone: "warn" },
        { on: 3, say: "报错告诉它下一步去哪", log: "\"没有单号，先用 list_orders 找\"", tone: "bad" },
        { on: 1, say: "哦，那我去列表里找" },
        { on: 2, say: "找到单号了", log: "[{id: \"ORD20261209\", total: 86}]", tone: "good" },
        { on: 3, say: "查到了，客户没察觉中间绕了一下", log: "{status: \"shipped\"}", tone: "good" }
      ] }
    ]} />
  </Frame>
);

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

const wrap = (
  <WrapSlide key="wrap" big={["写给它", "会报错", "上把锁"]} links={[
    { name: "Writing effective tools for agents", from: "Anthropic 工程博客", note: "15 分钟", url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
    { name: "Creating tools that Claude picks", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=GqHhQGou3sE" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <GlassesSlide key="glasses" />, <DescribeSlide key="describe" />, errors, <ApproveSlide key="approve" />, <CheckSlide key="check" />, demo, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "工具老选错，我在 system prompt 里多叮嘱几句", ok: false, why: "先改工具自己的描述" },
      { say: "返回 ID 加三个字段，要细节再查", ok: true, why: "又省又清楚" },
      { say: "查不到就返回空的，别吓着它", ok: false, why: "它会当真，还会告诉客户" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
