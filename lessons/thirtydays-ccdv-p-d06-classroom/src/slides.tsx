import { useState } from "react";

import { Bars, Cases, Check, Cover, Flow, Sheet, SheetMaker, Sorter, Spotter, Track, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["一次调用", "工作流", "agent", "多客户", "成本", "灰度"]} title={<>先问一句<br />用得上吗</>} lead="考点 1.3 · Architecture Selection at Scale"
    pts={[["三层台阶", "从最简单的往上加"], ["看数据", "路径、钱、失败"], ["一份判断", "别人问凭什么，你答得上"]]}
    art={<Sheet tone="sky" head="工单助手 · 这个月" tag="2,000 个任务" rows={[["同一条路", "93%"], ["多查一次订单", "5%"], ["到处绕", "2%，却占了 44% 的失败"]]} />} />;
}

const STAIRS = [
  { t: "一次调用", who: "问一次，答一次", good: "带上帮助文章，直接写出回复", cost: "最便宜，也最好验" },
  { t: "工作流", who: "代码定下一步", good: "先分类，再查政策，再起草", cost: "每一步都能单独测" },
  { t: "agent", who: "模型定下一步", good: "包裹没收到，边查边想", cost: "钱和时间都说不准" }
];
function LadderSlide() {
  const step = useStep("ladder");
  const [at, pick] = useFollow(step, 2);
  const s = STAIRS[at];
  return (
    <Frame slideId="ladder" eyebrow="同一张工单，三种做法" title="下一步，谁说了算？">
      <div className="stairs">
        <div className="stair-steps" role="group" aria-label="三层">{STAIRS.map((x, i) => <button key={x.t} type="button" data-sweep className={`stair s${i} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}><b>{x.t}</b></button>)}</div>
        <div key={at} className="stair-say" role="status"><strong>{s.who}</strong><p>{s.good}</p><p className="cost">{s.cost}</p></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>往上走只有一个理由：<span className="marker">路要到现场才知道</span></p>
    </Frame>
  );
}

/* 往上走一层之前，先过两道门 */
const ASK3 = ["更好的结果，值不值这份钱和等待？", "这类活儿，Claude 做得好吗？", "走错一步，抓得住、撤得回吗？"];
function ClimbSlide() {
  const step = useStep("climb");
  const { isClassroom } = useLesson();
  const [no, setNo] = useState<number[]>([]);
  const lit = (n: number) => !isClassroom || step >= n;
  return (
    <Frame slideId="climb" eyebrow="拿上个月的真工单，先测" title="什么结果，才让你往上走一层？">
      <div className="gates">
        <section className={lit(1) ? "on" : ""}><small>一次调用 → 工作流</small><strong>按下葫芦浮起瓢</strong><p>退款改好了，技术问题又变差。拆成几步，各用各的提示词。</p></section>
        <section className={lit(2) ? "on" : ""}><small>工作流 → agent</small><strong>步骤事先列不出来</strong><p>下一步查什么，要看这一步查到了什么。</p></section>
      </div>
      <div className={`ask3 ${lit(3) ? "" : "wait"}`}>{ASK3.map((q, i) => <button key={q} type="button" data-sweep className={no.includes(i) ? "no" : ""} aria-pressed={!no.includes(i)} onClick={() => setNo(no.includes(i) ? no.filter((n) => n !== i) : [...no, i])}>{q}<b>{no.includes(i) ? "不行" : "行"}</b></button>)}</div>
      <p className={`ask-say ${lit(3) ? "" : "wait"}`} role="status">{no.length ? "有一条不行，就留在工作流，剩下的交给人" : "三条都行，才值得放开。点一条，改成“不行”看看"}</p>
    </Frame>
  );
}

/* 两种活儿，各跑四次，看走的路一不一样 */
const RUNS = {
  invoice: { tab: "处理发票", rows: [["读单", "核对", "记账", "归档", "通知"], ["读单", "核对", "记账", "归档", "通知"], ["读单", "核对", "记账", "归档", "通知"], ["读单", "核对", "记账", "归档", "通知"]], say: "每次都一样：这是代码，不是决策" },
  fault: { tab: "查陌生故障", rows: [["看告警", "翻日志", "查配置"], ["看告警", "查发版", "翻日志", "比版本"], ["翻日志", "问工具", "翻日志", "查配置", "重跑"], ["看告警", "查配额"]], say: "每次都不同：写死了，反而写不出来" }
};
function RunsSlide() {
  const step = useStep("runs");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"invoice" | "fault" | null>(null);
  const k = tap ?? (isClassroom && step >= 2 ? "fault" : "invoice");
  return (
    <Frame slideId="runs" eyebrow="各跑四次，比一比" title="这条路，每次都一样吗？" tone="night">
      <div className="pills" role="group" aria-label="看哪种活儿">{(["invoice", "fault"] as const).map((x) => <button key={x} type="button" data-sweep className={k === x ? "on" : ""} aria-pressed={k === x} onClick={() => setTap(x)}>{RUNS[x].tab}</button>)}</div>
      <div className={`runs ${k}`} key={k}>{RUNS[k].rows.map((r, i) => <p key={i}>{r.map((n, j) => <i key={j}>{n}</i>)}</p>)}</div>
      <p className="tank-say" role="status">{RUNS[k].say}</p>
    </Frame>
  );
}

function SignalsSlide() {
  return (
    <Frame slideId="signals" eyebrow="线上看得到的六条信号" title="该收回来，还是该放开？" compact>
      <Sorter label="追踪里写着" bins={[{ id: "in", name: "收回成固定流程", tone: "mint" }, { id: "out", name: "放开给模型", tone: "coral" }]} items={[
        { text: "九成以上的任务，走的是同一条路", to: "in", chip: "路都一样", why: "每次都一样，那就是代码，不是决策。", no: "都走同一条路了，还要它现场决定什么？" },
        { text: "规则加到第 14 条，还是有单子对不上", to: "out", chip: "规则写不全", why: "写了这么多还漏，说明这条路事先写不全。", no: "再写死一点，只会有第 15 条、第 16 条。" },
        { text: "同样的任务，成本能差三倍", to: "in", chip: "成本乱跳", why: "波动大到影响业务，先把路固定下来。", no: "它自己找路，有时绕远，有时抄近，放开只会更飘。" },
        { text: "固定流程里走不下去，最后都转给人工", to: "out", chip: "大量转人工", why: "流程兜不住，人在替它做判断。这一步可以试着放开。", no: "流程已经是固定的了，问题就出在它太固定。" },
        { text: "出错全集中在模型自由发挥的那一步", to: "in", chip: "错在自由发挥", why: "那一步给它的选择太多了，收一收。", no: "它就是在这一步出的错，再放开还得了？" },
        { text: "试放了一步，质量明显变好，错了也抓得到", to: "out", chip: "评估更好", why: "有评估撑腰，错了还能发现，这一步放得起。", no: "数据都说更好了，还能兜住错，为什么要收？" }
      ]} end={<>路都一样，就收回来。<br />怎么写都写不全，才放开。</>} />
    </Frame>
  );
}

const VIEWS = [
  { t: "只看平均", v: [0, 0, 0], x: ["", "", ""], say: "平均下来，好像挺正常？" },
  { t: "走的人多不多", v: [93, 5, 2], x: ["1,860 个，93%", "100 个，5%", "40 个，2%"], say: "超过九成，走的是同一条路" },
  { t: "花了多少钱", v: [81, 8, 11], x: ["账单的 81%", "8%", "11%"], say: "2% 的任务，吃掉 11% 的账单" },
  { t: "100 个里错几个", v: [1.2, 9, 60], x: ["1.2 个", "9 个", "60 个"], say: "毛病全窝在这一小堆里" }
];
function TracesSlide() {
  const [at, pick] = useFollow(useStep("traces"), 3);
  const v = VIEWS[at];
  return (
    <Frame slideId="traces" eyebrow="工单助手，2,000 个任务" title="同一组数据，换几个角度看">
      <div className="pills light" role="group" aria-label="换个角度">{VIEWS.map((x, i) => <button key={x.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.t}</button>)}</div>
      {at === 0 ? <div className="avg2"><p><b>1.15</b><span>平均每个任务的成本<br />主路算 1.0</span></p><p><b>2.75%</b><span>总失败率<br />2,000 个里错 55 个</span></p></div>
        : <Bars max={100} rows={[{ name: "同一条路", value: v.v[0], text: v.x[0], tone: "sky" }, { name: "多查一次订单", value: v.v[1], text: v.x[1], tone: "sunshine" }, { name: "到处绕", value: v.v[2], text: v.x[2], tone: "coral" }]} className="wide-text" />}
      <p className="trace-say" role="status">{v.say}</p>
    </Frame>
  );
}

/* 结论画成图：哪段固定，哪段先别动 */
const FIXED = ["in", "cls", "pol", "ord", "dr"];
function PlanSlide() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const on = !isClassroom || step >= 4 ? undefined : step === 0 ? ["in", "cls", "pol", "dr"] : step === 1 ? FIXED : ["in", "odd", "read"];
  return (
    <Frame slideId="plan" eyebrow="别只写“改成工作流”" title="结论要画到每一段">
      <Flow h={430} on={on} run={!isClassroom ? undefined : step === 0 ? "pol>dr" : step === 1 ? "pol>ord" : step < 4 ? "odd>read" : undefined}
        nodes={[
          { id: "in", x: 120, y: 120, t: "新工单", tone: "night", w: 200 }, { id: "cls", x: 420, y: 120, t: "分类", sub: "一次调用", tone: "sky", w: 220 }, { id: "pol", x: 730, y: 120, t: "查政策", sub: "代码固定", tone: "mint", w: 220 },
          { id: "ord", x: 1020, y: 320, t: "查订单", sub: "代码判断要不要", tone: "mint", w: 220 }, { id: "dr", x: 1310, y: 120, t: "起草回复", sub: "一次调用", tone: "sky", w: 240 },
          { id: "odd", x: 300, y: 330, t: "绕路的 40 条", sub: "失败率 60%", tone: "coral", w: 280 }, { id: "read", x: 690, y: 330, t: "先读追踪", sub: "为什么绕？", tone: "sunshine", w: 250 }
        ]}
        edges={[["in", "cls"], ["cls", "pol"], ["pol", "dr"], ["pol", "ord"], ["ord", "dr"], ["in", "odd"], ["odd", "read"]]} />
      <p className={`foot-line ${show(step, 3)}`}>政策库缺文章，是检索的事；路真的说不准，<span className="marker">才留给模型</span></p>
    </Frame>
  );
}

const GO = [{ t: "旧版还在跑", n: 0 }, { t: "先放一小份", n: 10 }, { t: "全部切过去", n: 100 }];
function ShipSlide() {
  const step = useStep("ship");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const [worse, setWorse] = useState(false);
  const at = tap ?? (isClassroom ? Math.min(step, 2) : 0);
  const stop = worse && at > 0;
  const n = stop ? 0 : GO[at].n;
  return (
    <Frame slideId="ship" eyebrow="改完了，怎么放出去" title="新旧一起跑，三样都不退步" tone="night">
      <div className="pills" role="group" aria-label="放到哪一步">{GO.map((g, i) => <button key={g.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{g.t}</button>)}</div>
      <div className="share2" aria-hidden><u style={{ width: `${n}%` }} /><span>新工作流 {n}%</span><b>旧 agent {100 - n}%</b></div>
      <div className="three-ok">{["成本", "失败率", "回复质量"].map((m, i) => <p key={m} className={stop && i === 2 ? "bad" : ""}><strong>{m}</strong><span>{at === 0 ? "先记下旧版的数" : stop && i === 2 ? "退步了" : "没退步"}</span></p>)}</div>
      <div className="ship-foot"><button type="button" data-sweep className="big-btn" onClick={() => { setWorse(!worse); if (at === 0) setTap(1); }}>{worse ? "质量没问题了" : "要是质量退步了呢"}</button><p role="status">{stop ? "切回旧版，先查为什么" : at === 2 ? "三样都站得住，才走到这儿" : at === 1 ? "同一段时间，同一类工单，并排比" : "没有旧版的数，就没法比"}</p></div>
    </Frame>
  );
}

/* 对的那个，和看着也对的那个，一对一摆开 */
const PAIRS = [
  { t: "加大预算", looks: "成本乱跳，多给点就不慌了", miss: "还是乱走，还是选错", fix: "路固定了，成本才会稳" },
  { t: "换成一次调用", looks: "反正都一样，越简单越好", miss: "政策不查了，回复没依据", fix: "三步都留着，只把顺序写死" },
  { t: "再加几个工具", looks: "那一步总失败，多给点办法", miss: "它就是选多了才选错", fix: "该查哪个库，由代码来定" }
];
function PairSlide() {
  const step = useStep("pair");
  const [at, pick] = useFollow(step, 2, 1);
  const p = PAIRS[at];
  return (
    <Frame slideId="pair" eyebrow="刚才那道题" title="都像忙起来会做的事，差在哪？" compact>
      <div className="pills light" role="group" aria-label="和哪个比">{PAIRS.map((x, i) => <button key={x.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.t}</button>)}</div>
      <div className="versus" key={at}>
        <section className="t-coral"><small>看着也对</small><strong>{p.t}</strong><p><b>为什么像</b>{p.looks}</p><p><b>差在哪</b>{p.miss}</p></section>
        <section className="t-mint"><small>对的那个</small><strong>收回常见的三步</strong><p><b>动了什么</b>{p.fix}</p><p><b>没动什么</b>有追踪支持的地方，照样让模型选</p></section>
      </div>
    </Frame>
  );
}

const STEPS = [
  { t: "收到申请", no: "这一步没什么可判断的，代码接住就行。" }, { t: "查订单", no: "查哪个订单是固定的，让它自由发挥，反而会查错。" },
  { t: "这个例外走哪条路", ok: "对，就它。说不清的是这一步，错了后面还有人拦。" }, { t: "主管审批", no: "把闸门交给模型，那就等于没有闸门。" }, { t: "退钱", no: "钱出去就收不回来，这一步最不能放。" }
];
function LoosenSlide() {
  const step = useStep("loosen");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 2 ? 2 : null);
  return (
    <Frame slideId="loosen" eyebrow="14 条分支，还有 18% 走不下去" title="五步里，你敢放哪一步？" tone="night">
      <div className="belt" role="group" aria-label="退款流程的五步">{STEPS.map((s, i) => <button key={s.t} type="button" data-sweep className={at === i ? (s.ok ? "free" : "no") : ""} aria-pressed={at === i} onClick={() => setTap(i)}><b>{i + 1}</b>{s.t}</button>)}</div>
      <p className="tank-say" role="status">{at === null ? "点一步试试" : STEPS[at].ok ?? STEPS[at].no}</p>
      <p className={`loosen-foot ${show(step, 2)}`}>模型给建议，<span>固定流程动钱</span></p>
    </Frame>
  );
}

function TenantsSlide() {
  const step = useStep("tenants");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom ? Math.min(step, 2) : 0);
  const big = [60, 900, 50][at];
  return (
    <Frame slideId="tenants" eyebrow="一共 1,000 次，大家一起用" title="大客户一来，谁没得用？" tone="night">
      <div className="pills" role="group" aria-label="看哪种情况">{["平常", "大客户跑批量", "每人一个桶"].map((t, i) => <button key={t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{t}</button>)}</div>
      <div className="tank" aria-hidden><u style={{ width: `${big / 10}%` }}><b>大客户 {big}</b></u><span>{at === 1 ? "只剩 100 次，一百多家分" : "大家都够用"}</span></div>
      <div className="shops" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} className={at === 1 && i > 1 ? "down" : ""}>{at === 1 && i > 1 ? "429" : "✓"}</i>)}</div>
      <p className="tank-say" role="status">{["平常日子，相安无事", "小客户什么都没做错，一片 429", "最多 50 次，再怎么灌，也只是它自己排队"][at]}</p>
      <p className={`shelf-foot ${show(step, 3)}`}>平台上按 workspace 设上限，自己的程序里<span>再排一道队</span></p>
    </Frame>
  );
}

function ScaleSlide() {
  const step = useStep("scale");
  return (
    <Frame slideId="scale" eyebrow="选型之前，再过一遍" title="这三条，会直接划掉选项">
      <Cases step={Math.floor(step / 2)} ask="题干里出现了…" items={[
        { tab: "换一个云平台", tag: "先查有没有", big: "同一个功能，那边不一定有", text: "比如 Message Batches、Files API、代码执行，Claude in Amazon Bedrock 上就没有。", tone: "sky" },
        { tab: "零数据保留", tag: "ZDR，先排除", big: "要平台替你存的，多半不行", text: "不行：批处理、Files API、代码执行、Managed Agents 默认的会话。可以：Messages API、提示词缓存。", tone: "sunshine" },
        { tab: "要省钱，分层用", tag: "再算账", big: "小模型分类，大模型推理", text: "每多一个模型，就多一套缓存、多一套评估。省下的，要比多出来的活儿多。", tone: "mint" }
      ]} />
    </Frame>
  );
}

function StandardSlide() {
  return (
    <Frame slideId="standard" eyebrow="五个组，五套循环" title="团队要统一的，是这四样" tone="night">
      <Track step={useStep("standard")} items={[
        { short: "运行框架", big: "循环只养一套", text: "harness：问模型、调工具、存状态、处理失败的那层外壳。" },
        { short: "可复用模式", big: "常用的搭法，写成样板", text: "先分类再分流、一步接一步、写完再审。新项目挑一个，别从零画。" },
        { short: "追踪和评估", big: "字段一样，才比得了", text: "任务号、路径、版本、成本、成败，每个项目都这么记。" },
        { short: "权限和审批", big: "护栏装一次，大家都有", text: "哪些动作要人点头，别让每个组各猜各的。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="还是那 2,000 个任务" title="写一份判断，别人问不倒你" compact>
      <SheetMaker practiceId="verdict" storeKey="verdict" title="判断书 · 工单助手" doneTitle="问不倒你了" next="再想一题：要换到另一个云平台跑，客户还要求零数据保留，先核对哪三件事？"
        sample={{ share: "1,860 ÷ 2,000 = 93%，超过九成", fail: "绕路的 40 个里错了 24 个，失败率 60%", move: "把前两条路固定成工作流", detour: "先抽读这 40 条追踪，弄清楚为什么绕", keep: "其余步骤和工具都不动", ship: "先放一小部分流量，和旧版并排比成本、失败率、质量" }}
        fields={[
          { id: "share", name: "占比", ask: "凭什么说该收回来？", picks: [{ t: "大部分任务都差不多", no: "大部分是多少？写不出数，就说服不了人。" }, { t: "1,860 ÷ 2,000 = 93%，超过九成" }] },
          { id: "fail", name: "错在哪", ask: "失败集中在哪里？", hint: "主路错了 22 个，共 1,860 个。绕路错了 24 个，共 40 个。", picks: [{ t: "主路错得多，毕竟量最大", no: "22 除以 1,860，才 1.2%。绕路那边是 60%。" }, { t: "绕路的失败率 60%，毛病在这儿" }, { t: "两边差不多，22 个和 24 个", no: "个数差不多，可一个基数是 1,860，一个是 40。" }] },
          { id: "move", name: "动哪一段", ask: "这次动哪儿？", picks: [{ t: "整套推倒，重写成一次调用", no: "主路跑得好好的，别陪着一起重写。" }, { t: "把前两条路固定成工作流" }, { t: "全部继续放养，加大预算", no: "波动和失败都还在，只是更贵了。" }] },
          { id: "detour", name: "绕路的", ask: "那 40 条绕路的，怎么办？", picks: [{ t: "先抽读追踪，弄清楚为什么绕" }, { t: "直接再派一个 agent 盯着它", no: "原因都不知道，先多请一位，它盯什么？" }, { t: "才 2%，不管了", no: "它占了失败的 44%，可不能不管。" }] },
          { id: "keep", name: "其余的", ask: "哪些东西这次明确不动？", hint: "写一两样，免得改着改着就收不住。", min: 4, place: "比如：工具和提示词都不动" },
          { id: "ship", name: "怎么上线", ask: "改完以后怎么放出去？", picks: [{ t: "周五晚上一次全切", no: "退步了都没人跟你比，还赶上周末。" }, { t: "小流量先跑，和旧版比成本、失败率、质量" }] }
        ]} />
    </Frame>
  );
}

function SpotSlide() {
  return (
    <Frame slideId="spot" eyebrow="同事的架构调整提案，请你先看" title="七行里，有四行站不住" compact>
      <Spotter mono={false} title="工单助手 · 架构调整提案" ask="点出你会拦下来的那几行" done="四行都拦对了。剩下三行，原样保留。" lines={[
        { t: "1. 2,000 个任务里，93% 走同一条路，先把它固定下来", miss: "有数，也只动这一段，没问题。" },
        { t: "2. 平均成本 1.15，很正常，成本这块不用看", hit: "平均数把绕路的藏起来了。拆开看，2% 的任务花了 11% 的钱。" },
        { t: "3. 绕路的 40 条，先抽读追踪，再决定怎么改", miss: "原因不知道就先去看，这样写是对的。" },
        { t: "4. agent 更智能，退款流程也整个交给它", hit: "更智能不是理由。退款收不回来，最多放开判断那一小步。" },
        { t: "5. 趁这次，整套系统推倒重写", hit: "数据只支持动一段，其余的保持固定。" },
        { t: "6. 试跑时质量变好了，直接放开；成本涨三倍，先不提", hit: "质量和成本要成对看。值不值，得让业务来定。" },
        { t: "7. 先放小流量，和旧版并排比三个指标", miss: "有对照，也有退路，留着。" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先有数据，再谈架构" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LadderSlide key="ladder" />, <ClimbSlide key="climb" />, <RunsSlide key="runs" />, <SignalsSlide key="signals" />, <TracesSlide key="traces" />, <PlanSlide key="plan" />, <ShipSlide key="ship" />,
  <Check key="check" title="放养一个月，第一件事做什么？" />, <PairSlide key="pair" />, <LoosenSlide key="loosen" />, <TenantsSlide key="tenants" />, <ScaleSlide key="scale" />, <StandardSlide key="standard" />,
  <PracticeSlide key="practice" />, <SpotSlide key="spot" />, <WrapSlide key="wrap" />
];
