import { type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverFan, Runner, Say, Sorter, Stage, Steps, Switch, Tabs } from "./play";

/** A selected tab or page that follows the teacher in class until the learner picks one. */
function useTaught(slideId: string, taught: number[], initial = 0) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const spoken = !isClassroom ? initial : taught[Math.min(Number.isFinite(step) ? step : taught.length - 1, taught.length - 1)];
  return [own ?? spoken, setOwn, step] as const;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 14 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["两秒内", "够准", "最便宜", "停用日期"].map((text) => ({ text }))}><CoverFan items={["Fable", "Opus", "Sonnet", "Haiku"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">老板问：<br />用最强的？</h1>
        <p className="lead cover-in">怎么选档位，<br />怎么安全升级</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一页<b>升级计划</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 四个档位 ───────────── */

const LINEUP = [
  { n: "Claude Fable 5.2", good: "要求很高的推理，跑很久的 agent 工作", price: "$8 / $40", speed: "中等", effort: "high" },
  { n: "Claude Opus 5.5", good: "长时间自主写代码，复杂的企业工作", price: "$4 / $20", speed: "中等", effort: "medium" },
  { n: "Claude Sonnet 5.5", good: "目标明确的写代码、agent、企业任务", price: "$2 / $10", speed: "快", effort: "high" },
  { n: "Claude Haiku 5.5", good: "分类、抽取、路由，给大模型打下手", price: "$0.10 起 / $0.50 起", speed: "最快", effort: "medium" }
];

function TiersSlide() {
  const [now, pick] = useTaught("tiers", [0, 0, 1, 2, 3, 3]);
  const t = LINEUP[now];
  return (
    <Frame slideId="tiers" eyebrow="点开四个档位" title="各档擅长什么" compact>
      <Tabs names={["Fable 5.2", "Opus 5.5", "Sonnet 5.5", "Haiku 5.5"]} now={now} pick={pick} />
      <Stage className="tier-stage"><div key={now} className="pop-in"><b>{t.n}</b><p>{t.good}</p>
        <div className="facts"><span><i>价格 · 输入 / 输出</i><b>{t.price}</b></span><span><i>延迟</i><b>{t.speed}</b></span><span><i>默认 effort</i><b>{t.effort}</b></span></div>
        <small>价格是每百万 token 的美元数，窗口都是 100 万 token</small></div></Stage>
    </Frame>
  );
}

/* ───────────── 六道硬条件 ───────────── */

const HARD = [
  { name: "延迟", need: "两秒内开口", out: "Opus 5.5，实测 2.6 秒", how: "自己实测，官方只给相对快慢" },
  { name: "成本", need: "预算只到 Sonnet 这个价位", out: "Fable 5.2，输出 $40 / 百万 token", how: "官方价格表" },
  { name: "窗口", need: "几个月的聊天记录加订单历史", out: "Haiku 4.5，窗口只有 20 万 token", how: "模型表里的 Context window" },
  { name: "功能", need: "要用 effort 参数", out: "Haiku 4.5，不在支持列表里", how: "功能文档里的支持模型列表" },
  { name: "合规", need: "数据只走保证区域的端点", out: "Bedrock 的全球端点，动态路由", how: "那个平台的端点说明" },
  { name: "平台", need: "公司只批准的云平台里有它", out: "Mythos 5.2，只对通过验证的组织开放", how: "那个平台自己的模型表" }
];

function GatesSlide() {
  const [now, pick] = useTaught("gates", [0, 0, 1, 2, 3, 4, 5]);
  const h = HARD[now];
  return (
    <Frame slideId="gates" eyebrow="六道门，一条条走" title="谁被挡在门外？" tone="night" compact>
      <Tabs names={HARD.map((x) => x.name)} now={now} pick={pick} />
      <Stage tone="bad" className="gate-stage"><div key={now} className="pop-in rows3">
        <p><i>要求</i><b>{h.need}</b></p><p><i>出局</i><b>{h.out}</b></p><p><i>去哪查</i><b>{h.how}</b></p></div></Stage>
    </Frame>
  );
}

/* ───────────── 用自己的用例测 ───────────── */

const TESTED = [
  { n: "Fable 5.2", t: 3.1, q: 97, price: 40, show: "$40", c: "coral" },
  { n: "Opus 5.5", t: 2.6, q: 95, price: 20, show: "$20", c: "sunshine" },
  { n: "Sonnet 5.5", t: 1.6, q: 93, price: 10, show: "$10", c: "sky" },
  { n: "Haiku 5.5", t: 0.8, q: 86, price: 0.5, show: "$0.50 起", c: "mint" }
];

function EvalPickSlide() {
  const step = useStep("evalpick");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const g = own ?? (isClassroom && Number.isFinite(step) ? [step >= 2, step >= 3, step >= 4] : [false, false, false]);
  const left = TESTED.filter((t) => (!g[0] || t.t <= 2) && (!g[1] || t.q >= 90));
  const cheap = g[2] ? Math.min(...left.map((t) => t.price)) : 0;
  const alive = (t: (typeof TESTED)[number]) => left.includes(t) && (!g[2] || t.price === cheap);
  const n = TESTED.filter(alive).length;
  return (
    <Frame slideId="evalpick" eyebrow="同一批用例，每一档各跑一遍" title="三道门，选出一个" compact>
      <div className="gate-row"><Switch on={g[0]} onChange={(v) => setOwn([v, g[1], g[2]])}>两秒内回答</Switch><Switch on={g[1]} onChange={(v) => setOwn([g[0], v, g[2]])}>用例 90 分以上</Switch><Switch on={g[2]} onChange={(v) => setOwn([g[0], g[1], v])}>挑最便宜的</Switch></div>
      <div className="tiers tiers4">{TESTED.map((t) => <div key={t.n} className={`g-${t.c} ${alive(t) ? "" : "out"}`}><b>{t.n}</b><p><span className={g[0] && t.t > 2 ? "strike" : ""}>{t.t} 秒</span></p><p><span className={g[1] && t.q < 90 ? "strike" : ""}>{t.q} 分</span></p><p>{t.show}</p></div>)}</div>
      <Say>{g[0] && g[1] && g[2] && n === 1 ? "剩下它：够快，够准，也最省" : n === 4 ? "四档都还在。打开第一道门" : `还剩 ${n} 个`}</Say>
    </Frame>
  );
}

/* ───────────── 两种起步法 ───────────── */

const start = (
  <Frame key="start" slideId="start" eyebrow="两条路，各走一遍" title="从哪一档开始测？" compact>
    <Runner slideId="start" nodes={["Haiku 5.5", "Sonnet 5.5", "Opus 5.5", "Fable 5.2"]} follow={[[0, 0], [0, 1], [0, 3], [1, 1], [1, 3], [1, 4]]} tracks={[
      { name: "效率优先", frames: [
        { on: 0, say: "从 Haiku 5.5 开始，跑同一批用例" },
        { on: 0, say: "分类过了，写回复差几分", tone: "warn" },
        { on: 1, say: "只把写回复换成 Sonnet 5.5，再测" },
        { on: 1, say: "过了，停在这里", tone: "good" }
      ] },
      { name: "能力优先", frames: [
        { on: 2, say: "先用 Opus 5.5，把提示词调好" },
        { on: 2, say: "做得出来，用例过了", tone: "good" },
        { on: 2, say: "把 effort 降一档，再测" },
        { on: 1, say: "换 Sonnet 5.5，再测，还是过", tone: "good" },
        { on: 3, say: "要是 xhigh、max 都不够，才上 Fable 5.2", tone: "warn" }
      ] }
    ]} />
  </Frame>
);

/* ───────────── effort：同一个模型里的旋钮 ───────────── */

const EFFORT = [
  { n: "low", t: "最省最快，能力少一点", a: "简单的活，给大模型打下手的子任务", b: "工具调用更少、更简短" },
  { n: "medium", t: "平衡档", a: "速度、成本、效果要取平衡的 agent 任务", b: "Opus 5.5、Haiku 5.5 不设置时就是它" },
  { n: "high", t: "任务需要多少，就用多少", a: "复杂推理，难的 agent 任务", b: "Fable 5.2、Sonnet 5.5 的默认；再往上是 xhigh 和 max" },
  { n: "xhigh · max", t: "给跑很久的长任务", a: "xhigh：超过 30 分钟的任务；max：几乎不设限", b: "客服两秒就得开口，走不到这里" },
  { n: "两个旋钮", t: "先拧 effort，再换档", a: "旋钮一：同一个模型里的 effort", b: "旋钮二：换档位。每次只动一个，用同一批用例测" }
];

function EffortSlide() {
  const [now, pick] = useTaught("effortfirst", [4, 0, 1, 2, 4]);
  const e = EFFORT[now];
  return (
    <Frame slideId="effortfirst" eyebrow="点开每一档" title="effort：先拧这个旋钮" compact>
      <Tabs names={EFFORT.map((x) => x.n)} now={now} pick={pick} />
      <Stage tone={now === 4 ? "good" : undefined} className="effort-stage"><div key={now} className="pop-in rows3"><b>{e.t}</b><p><i>适合</i><span>{e.a}</span></p><p><i>要知道</i><span>{e.b}</span></p></div></Stage>
    </Frame>
  );
}

/* ───────────── 流水线：每一步用多大的模型 ───────────── */

const STAGES = [{ n: "判断意图", need: 0 }, { n: "查订单", need: 1 }, { n: "写回复", need: 1 }];
const SIZE = ["小", "中", "大"];
const MODEL = ["Haiku 5.5", "Sonnet 5.5", "Opus 5.5"];
const PRICE = [0.5, 10, 20];
const ROUTE_SIZES = [[2, 2, 2], [0, 2, 2], [0, 1, 2], [0, 1, 1], [0, 1, 1], [0, 1, 1], [0, 1, 1]];
const ROUTE_TAB = [0, 0, 0, 0, 1, 2, 2];

function RouteSlide() {
  const step = useStep("route");
  const { isClassroom } = useLesson();
  const [tab, pickTab] = useTaught("route", ROUTE_TAB);
  const [own, setOwn] = useState<number[] | null>(null);
  const s = own ?? (isClassroom && Number.isFinite(step) ? ROUTE_SIZES[Math.min(step, 6)] : [2, 2, 2]);
  const cost = s.reduce((a, x) => a + PRICE[x], 0) / 60 * 100;
  const bad = s.map((x, i) => x < STAGES[i].need);
  const late = isClassroom && Number.isFinite(step) && step >= 6;
  return (
    <Frame slideId="route" eyebrow="点每一步，换大小" title="每一步，用多大的模型？" tone="night" compact>
      <Tabs names={["三步各选档", "先小后大", "路由分流"]} now={tab} pick={pickTab} />
      {tab === 0 && <>
        <div className="pipe">{STAGES.map((g, i) => <button key={g.n} type="button" className={`pstop s${s[i]} ${bad[i] ? "bad" : ""}`} onClick={() => setOwn(s.map((x, k) => (k === i ? (x + 2) % 3 : x)))}><i>{SIZE[s[i]]}</i><b>{g.n}</b><small>{MODEL[s[i]]}</small></button>)}</div>
        <div className="cost-bar"><span>费用</span><div><i className="g-sunshine" style={{ width: `${cost}%` }} /></div></div>
        <Say>{bad[2] ? "回复质量掉了，这一步别省" : bad[1] ? "订单参数容易拼错，这步不能再小" : s[0] === 0 && s[1] === 1 && s[2] === 1 ? "费用只剩三分之一，回复没变差" : cost > 95 ? "每一步都用最大的，又贵又超时" : "还能再省一点"}</Say>
      </>}
      {tab === 1 && <Stage className="mix-stage"><div className="pop-in mixflow"><span className="g-mint">小模型先答</span><i>→</i><span className="g-sunshine">没把握，或检查没过</span><i>→</i><span className="g-coral">交给大一档重答</span></div><p>官方叫它 executor 带一个 advisor：多数 token 按便宜的价钱算。</p></Stage>}
      {tab === 2 && <Stage className="mix-stage"><div className="pop-in mixflow"><span className="g-sky">小模型判断难度</span><i>→</i><span className="g-mint">简单：快线</span><span className="g-coral">复杂：慢线</span></div><p className={late ? "warnline" : ""}>{late ? "分错了：兜底升一档，再盯各档的比例" : "查物流走快线，复杂投诉走慢线"}</p></Stage>}
    </Frame>
  );
}

/* ───────────── 一个完整的理由 ───────────── */

const reason = (
  <Frame key="reason" slideId="reason" eyebrow="选了什么，满足哪条，别的为什么不行" title="这句理由，缺了什么？" compact>
    <Sorter slideId="reason" at={3} bins={[{ id: "pick", name: "缺：选了谁" }, { id: "meet", name: "缺：达标的证据" }, { id: "others", name: "缺：别的为啥不行" }, { id: "full", name: "完整" }]} items={[
      { text: "两秒内，用例过了 90 分，而且比别的都省钱。", bin: "pick", why: "没说选的是哪个模型" },
      { text: "选 Sonnet 5.5。Fable 和 Opus 超过两秒，Haiku 只有 86 分。", bin: "meet", why: "只说别人为什么不行，没说它自己达标" },
      { text: "选 Sonnet 5.5，它 1.6 秒、93 分，两条要求都过。", bin: "others", why: "没交代别的档为什么出局" },
      { text: "选 Sonnet 5.5：1.6 秒、93 分都达标；Fable 和 Opus 太慢，Haiku 不到 90 分。", bin: "full", why: "选了谁，达标的数字，别的原因，三块都在" }
    ]} done="三块齐了，老板没什么好追问的" />
  </Frame>
);

/* ───────────── 新版本来了 ───────────── */

const release = (
  <Frame key="release" slideId="release" eyebrow="从 Sonnet 4.6 到 Sonnet 5.5" title="新版本来了，怎么走？" compact>
    <Runner slideId="release" nodes={["今天", "上线", "停用那天"]} follow={[[0, 0], [0, 0], [0, 2], [1, 2], [2, 4]]} tracks={[
      { name: "当天就换", frames: [
        { on: 0, say: "看到公告，直接改掉模型 ID" },
        { on: 1, say: "没人测过，当天就有客户投诉", tone: "warn" },
        { on: 1, say: "哪里变了？只能连夜翻日志", tone: "bad" }
      ] },
      { name: "永远不换", frames: [
        { on: 0, say: "“能用就别动”" },
        { on: 1, say: "日子一直很平静" },
        { on: 2, say: "旧版本停用，请求全部失败，连夜硬切", tone: "bad" }
      ] },
      { name: "当成发布", frames: [
        { on: 0, say: "同一批用例，新旧都跑一遍" },
        { on: 0, say: "发现问题，先把提示词改好", tone: "warn" },
        { on: 1, say: "先放一小部分，看几天" },
        { on: 1, say: "没问题，再放全部。旧 ID 留着" },
        { on: 2, say: "停用那天，早就换完了", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* ───────────── 更强，也会出事 ───────────── */

const drift = (
  <Frame key="drift" slideId="drift" eyebrow="模型的习惯变了，你的代码还是老样子" title="哪里会接不住？" tone="night" compact>
    <Runner slideId="drift" nodes={["新模型", "你的代码", "客户看到"]} follow={[[0, 0], [0, 1], [0, 3], [1, 3], [2, 2], [3, 2], [4, 2]]} tracks={[
      { name: "变长", frames: [
        { on: 0, say: "老模型：同一个问题，三行回复", log: "lines: 3" },
        { on: 0, say: "新模型更爱解释，写成了七行", log: "lines: 7", tone: "warn" },
        { on: 1, say: "面板只放得下五行，后两行被切掉", log: "panel.max = 5", tone: "warn" },
        { on: 2, say: "“退款三个工作日到账”在第七行，客户只看到半截话", tone: "bad" }
      ] },
      { name: "格式", frames: [
        { on: 0, say: "老模型：订单号总在第一行", log: "line 1: 订单 A1024" },
        { on: 0, say: "新模型：先打招呼，订单号到了第二行", log: "line 1: 您好", tone: "warn" },
        { on: 1, say: "正则只看第一行，抓不到订单号", log: "order_id = None", tone: "warn" },
        { on: 2, say: "后面的流程跳过，客户没等到处理", tone: "bad" }
      ] },
      { name: "旧补丁", frames: [
        { on: 1, say: "提示词里有一句旧补丁：回答不得超过两句", log: "max 2 sentences" },
        { on: 0, say: "新模型执行得很彻底", tone: "warn" },
        { on: 2, say: "连取消条件也省了，客户不知道怎么退", tone: "bad" }
      ] },
      { name: "旧参数", frames: [
        { on: 1, say: "请求里还带着 temperature", log: "temperature=0.7" },
        { on: 0, say: "新的 API 版本不再接受它", tone: "warn" },
        { on: 2, say: "400 报错，客户什么回复都没收到", log: "400 invalid_request", tone: "bad" }
      ] },
      { name: "工具", frames: [
        { on: 0, say: "新模型一次调了两个工具", log: "tool_use × 2" },
        { on: 1, say: "代码只处理第一个", tone: "warn" },
        { on: 2, say: "订单只改了一半", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* ───────────── 模型的四个状态 ───────────── */

const LIFE = [
  { n: "Active", tone: "good" as const, t: "正常状态", a: "官方全力支持，也推荐你用。新项目从这一类里挑。" },
  { n: "Legacy", tone: undefined, t: "不再更新", a: "以后可能被标成 Deprecated。现在还能用，是个提醒：该排计划了。" },
  { n: "Deprecated", tone: "warn" as const, t: "已宣布退役", a: "还能用，但官方不再推荐，会给替换的模型和退役日期，也可能没有 Active 稳定。" },
  { n: "Retired", tone: "bad" as const, t: "真的没了", a: "请求直接失败。Claude API 的 Messages API 返回 404 not_found_error。" },
  { n: "去哪查", tone: undefined, t: "日期在这几个地方", a: "" }
];

function LifecycleSlide() {
  const [now, pick] = useTaught("lifecycle", [0, 0, 1, 2, 3, 4, 4, 4]);
  const l = LIFE[now];
  return (
    <Frame slideId="lifecycle" eyebrow="点开每个状态" title="模型不会一直在" compact>
      <Tabs names={LIFE.map((x) => x.n)} now={now} pick={pick} />
      <Stage tone={l.tone} className="life-stage"><div key={now} className="pop-in">{now < 4
        ? <><b>{l.t}</b><p>{l.a}</p></>
        : <ul className="where"><li>官方 model deprecations 页面的状态表</li><li>公开发布的模型，公布到退役至少 60 天</li><li>日期适用于 Anthropic 运营的平台，Bedrock 等自己定</li><li>Console › Usage › Export，按 key 和模型看自己在用谁</li></ul>}</div></Stage>
    </Frame>
  );
}

/* ───────────── 升级五步 ───────────── */

const FIVE_LINES: CodeLine[] = [
  { t: "MODEL_OLD = \"claude-sonnet-4-6\"", k: 0 },
  { t: "MODEL_NEW = \"claude-sonnet-5-5\"", k: 0 },
  { t: "" },
  { t: "old = run(MODEL_OLD, cases, times=3)", k: 1 },
  { t: "new = run(MODEL_NEW, cases, times=3)", k: 1 },
  { t: "diff = compare(old, new)", k: 2 },
  { t: "# fix the prompt, or update expected", k: 2 },
  { t: "" },
  { t: "NEW_SHARE = 0.05", k: 3 },
  { t: "def pick_model(user):", k: 3 },
  { t: "    if bucket(user) < NEW_SHARE:", k: 3 },
  { t: "        return MODEL_NEW", k: 3 },
  { t: "    return MODEL_OLD", k: 4 },
  { t: "# share = 0 backs out. Check the date.", k: 4 }
];
const five = (
  <Frame key="five" slideId="five" eyebrow="客服助手：Sonnet 4.6 到 Sonnet 5.5" title="升级五步" tone="night" compact>
    <CodeLens slideId="five" offset={1} file="upgrade.py" lines={FIVE_LINES} notes={[
      { title: "1 锁 ID", text: "新旧两个都写具体的 ID，不用“最新版”。" },
      { title: "2 回归", text: "同一批用例，各跑几遍，比四样。" },
      { title: "3 处理差异", text: "改提示词，或更新标准答案。别删用例。" },
      { title: "4 灰度", text: "先 5%，再一半，再全部。" },
      { title: "5 退路和日期", text: "比例改回 0 就退回。日期记进日历。" }
    ]} />
  </Frame>
);

/* ───────────── 哪些名字会动 ───────────── */

const alias = (
  <Frame key="alias" slideId="alias" eyebrow="第 12 天讲过，再放一遍" title="哪些名字会自己动？" compact>
    <Sorter slideId="alias" at={4} bins={[{ id: "fixed", name: "不会动", note: "固定的快照" }, { id: "moves", name: "会动", note: "跟着新版本走" }]} items={[
      { text: "claude-sonnet-5-5", bin: "fixed", why: "4.6 这一代起，不带日期的 ID 本身就是固定快照" },
      { text: "claude-haiku-4-5-20251001", bin: "fixed", why: "带日期的 ID，固定" },
      { text: "claude-haiku-4-5", bin: "moves", why: "别名，指向这个版本最新的日期快照" },
      { text: "Claude Code 里的 sonnet", bin: "moves", why: "简称，指向的版本跟着 Claude Code 的默认走" },
      { text: "claude-opus-5-5", bin: "fixed", why: "不带日期，也是固定快照" }
    ]} done="ID 不动，回复也不会永远一样，回归照跑" />
  </Frame>
);

/* ───────────── 一秒内，92 分以上 ───────────── */

const CHECKED = [{ n: "Opus 5.5", t: 1.4, q: 97, show: "$20", c: "coral" }, { n: "Sonnet 5.5", t: 0.9, q: 95, show: "$10", c: "sky" }, { n: "Haiku 5.5", t: 0.5, q: 93, show: "$0.50 起", c: "mint" }];

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="意图分类：一秒内，92 分以上" compact>
      <div className="check-tiers"><div className="tiers small">{CHECKED.map((t) => <div key={t.n} className={`g-${t.c}`}><b>{t.n}</b><p>{t.t} 秒</p><p>{t.q} 分</p><p>{t.show}</p></div>)}</div>
        <ExamQuestion practiceId="pick-tier"
          en="The first step of a support assistant sorts messages by intent. It must finish within one second and score at least 92 on the team's cases. Which tier should the team choose?"
          zh="客服助手的第一步给消息分类，要在一秒内完成，团队用例至少 92 分。该选哪一档？"
          options={[
            { en: "Opus 5.5, since it has the highest score.", zh: "Opus 5.5，它分数最高。", outcome: "wrong:strong" },
            { en: "Sonnet 5.5, since it meets both limits.", zh: "Sonnet 5.5，两条要求都满足。", outcome: "wrong:mid" },
            { en: "Haiku 5.5, since it meets both limits at the lowest price.", zh: "Haiku 5.5，两条都满足，价格最低。", outcome: "correct" },
            { en: "None of them until a newer model is released.", zh: "都不选，等新模型出来。", outcome: "wrong:skip" }
          ]} /></div>
    </Frame>
  );
}

/* ───────────── 升级计划，六行 ───────────── */

const PLAN = [
  { k: "现状", t: "锁的是 Sonnet 4.6，目标 Sonnet 5.5", d: "停用日期，去官方页面核对" },
  { k: "回归", t: "新旧各跑几遍", d: "通过率、长度、耗时、费用，三步分开记" },
  { k: "差异", t: "没过的，一条条看", d: "改提示词，或更新标准答案；核对面板放不放得下" },
  { k: "放量", t: "5% → 一半 → 全部", d: "放大前看投诉量和转人工的比例" },
  { k: "退路", t: "旧 ID 留在配置里", d: "改一个比例就切回去，不用重新发版" },
  { k: "时间", t: "停用前一个月做完", d: "给意外留出空当" }
];

function DemoSlide() {
  const { pick, step } = useFollow("demo", 6);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 5) : 0);
  return (
    <Frame slideId="demo" eyebrow="老师写一页" title="客服助手的升级计划，六行" tone="night" compact>
      <div className="split wide-r">
        <div className="plan-keys">{PLAN.map((p, i) => <button key={p.k} type="button" aria-pressed={i === at} className={i === at ? "on" : i < at ? "past" : ""} onClick={() => { pick(i); setOwn(i); }}><i>{i + 1}</i>{p.k}</button>)}</div>
        <Stage><div className="col pop-in" key={at}><p>{PLAN[at].k}</p><b>{PLAN[at].t}</b><p>{PLAN[at].d}</p></div></Stage>
      </div>
    </Frame>
  );
}

/* ───────────── 考试：一张结果表 ───────────── */

const NOTES = [
  { n: "Model 1", acc: 91, time: "2 s", cost: "$4" },
  { n: "Model 2", acc: 96, time: "4 s", cost: "$11" },
  { n: "Model 3", acc: 97, time: "6 s", cost: "$22" },
  { n: "Model 4", acc: 99, time: "9 s", cost: "$41" }
];
const EX_OPTS = [
  { t: "Model 4, because it has the highest accuracy.", ok: false, why: "准确率最高，可条件只要 95，多出的几个点要多花 30 美元。" },
  { t: "Model 1, because it is the fastest and cheapest.", ok: false, why: "最便宜，可准确率没到 95，第二道门就没过。夜间任务也没人等。" },
  { t: "Model 3, because it costs less than Model 4 and is more accurate than Model 2.", ok: false, why: "每个比较都对，可忘了题目要的是达标里最便宜。" },
  { t: "Model 2, because it meets 95% at the lowest cost.", ok: true, why: "对。达标的是 2、3、4，其中最便宜的是 Model 2。" }
];
const EX_TAUGHT = [-1, -1, -1, 0, 1, 2, 3];

function ExamSlide() {
  const [sel, pick, step] = useTaught("exam", EX_TAUGHT, -1);
  const { isClassroom } = useLesson();
  const taught = isClassroom ? (Number.isFinite(step) ? step : 9) : sel >= 0 ? 9 : 0;
  const cut = taught >= 2;
  return (
    <Frame slideId="exam" eyebrow="一张结果表，选一个，讲理由" title="夜间任务，选哪个？" compact>
      <p className="ex-ask">A nightly job extracts fields from scanned delivery notes. Nobody waits for the result. The team needs at least 95% accuracy on its 300 test cases, at the lowest cost. Which model should it choose?</p>
      <div className="ex-table" role="table"><div className="ex-row head"><span>Model</span><span className={taught === 1 ? "hot" : ""}>Accuracy</span><span>Time per note</span><span>Cost per 1,000 notes</span></div>
        {NOTES.map((r, i) => <div key={r.n} className={`ex-row ${cut && r.acc < 95 ? "out" : ""} ${taught >= 2 && i === 1 ? "pickme" : ""}`}><span>{r.n}</span><span>{r.acc}%</span><span>{r.time}</span><span>{r.cost}</span></div>)}</div>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => pick(i)}><b>{"ABCD"[i]}</b>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "先圈硬条件，再点选项看原因"}</p>
    </Frame>
  );
}

/* ───────────── 你来做 ───────────── */

const practice = (
  <Steps key="practice" practiceId="upgrade-plan" title="你的升级计划" file="CCDV-F Day 14 · 模型升级计划"
    teacher={["客服助手，根据手册回答问题", "锁住具体的模型 ID", "跑回归 → 看差异 → 放一小部分 → 放全部", "旧 ID 留在配置里，值班的人一个开关就能切回去", "停用日期前一个月，全部换完"]}
    foot="存进仓库，下次照着走"
    steps={[
      { kind: "write", label: "哪个服务", ask: "你要给哪个服务写计划？", like: "比如：客服助手，根据手册回答问题", hint: "写一个你在用模型的地方", min: 4 },
      { kind: "pick", label: "现状", ask: "生产配置里，模型名怎么写？", outcome: "wrong:id", hint: "哪种不会自己动？", options: [{ text: "写会自动更新的别名", ok: false }, { text: "写“最新版”", ok: false }, { text: "锁住具体的模型 ID", ok: true }] },
      { kind: "order", label: "步骤", ask: "按先后，排一排", outcome: "wrong:order", hint: "没测过，能先放量吗？", options: ["跑回归", "看差异", "放一小部分", "放全部"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "退路", ask: "出了事，怎么切回去？", outcome: "wrong:back", like: "比如：旧 ID 留在配置里，值班的人一个开关切回去", hint: "怎么切，谁来切？", min: 8 },
      { kind: "write", label: "时间", ask: "什么时候要全部换完？", outcome: "wrong:when", like: "比如：停用日期前一个月", hint: "写一个具体的时间", min: 4 }
    ]} />
);

/* ───────────── 三个团队的时间线 ───────────── */

type Chip = { t: string; w: string; bad?: boolean };
const TEAMS: { id: string; name: string; chips: Chip[]; ok: boolean; why: string }[] = [
  { id: "a", name: "A 组", ok: false, why: "没时间回归，也没有退路", chips: [{ t: "公布后没动", w: "停用前近两个月" }, { t: "才想起来", w: "停用前一周" }, { t: "周末改 ID", w: "直接全量", bad: true }] },
  { id: "b", name: "B 组", ok: true, why: "每一步都有数，旧 ID 留到稳了", chips: [{ t: "回归，读差异", w: "公布后第 3 周" }, { t: "改提示词", w: "再往后" }, { t: "5% → 一半 → 全部", w: "停用前一个多月" }, { t: "旧 ID 留着", w: "稳了才拆" }] },
  { id: "c", name: "C 组", ok: false, why: "灰度太短，旧 ID 删了就没有退路", chips: [{ t: "回归通过", w: "灰度 5%" }, { t: "只看一天", w: "就全量", bad: true }, { t: "同日删旧 ID", w: "配置没了", bad: true }, { t: "第三天出问题", w: "退不回去" }] }
];

function TeamsSlide() {
  const { isOpen, open } = useOpened("traps");
  const [said, setSaid] = useState<Record<string, boolean>>({});
  return (
    <Frame slideId="traps" eyebrow="同一个模型，同一个停用日期" title="哪条时间线会出事？" tone="night" compact>
      <div className="teams">{TEAMS.map((tm, i) => {
        const opened = isOpen(tm.id, i + 1);
        return (
          <div key={tm.id} className={`team ${opened ? (tm.ok ? "yes" : "no") : ""}`}>
            <b className="team-name">{tm.name}</b>
            <div className="chips">{tm.chips.map((c, k) => <span key={c.t} className={opened && c.bad ? "bad" : ""}><b>{c.t}</b><small>{c.w}</small>{k < tm.chips.length - 1 && <i>›</i>}</span>)}</div>
            {opened
              ? <p className="team-why">{said[tm.id] !== undefined && <em>{said[tm.id] === tm.ok ? "你说对了。" : "没想到吧？"}</em>}{tm.ok ? "没事。" : "会出事。"}{tm.why}</p>
              : <div className="row team-btns">{[false, true].map((v) => <button key={String(v)} type="button" data-a={import.meta.env.DEV ? (v === tm.ok ? "1" : "0") : undefined} onClick={() => { setSaid((x) => ({ ...x, [tm.id]: v })); open(tm.id); }}>{v ? "没事" : "会出事"}</button>)}</div>}
          </div>
        );
      })}</div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["三道门", "先拧旋钮", "当成发布"]} links={[
    { name: "Choosing the right model", from: "Claude 文档", note: "看升级那一节，10 分钟", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    { name: "When to use what model", from: "Anthropic YouTube", note: "选看，5 分钟", url: "https://www.youtube.com/watch?v=FWtxyIlkIGc" }
  ]} />
);

export const slides: ReactNode[] = [
  <WelcomeSlide key="welcome" />, <TiersSlide key="tiers" />, <GatesSlide key="gates" />, <EvalPickSlide key="evalpick" />, start, <EffortSlide key="effortfirst" />, <RouteSlide key="route" />, reason,
  release, drift, <LifecycleSlide key="lifecycle" />, five, alias, <CheckSlide key="check" />, <DemoSlide key="demo" />, <ExamSlide key="exam" />, practice, <TeamsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
