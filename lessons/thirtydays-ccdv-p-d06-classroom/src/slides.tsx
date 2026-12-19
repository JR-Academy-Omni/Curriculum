import { useState } from "react";

import { Bars, Cases, Check, Cover, Sheet, SheetMaker, Sorter, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["一次调用", "工作流", "agent", "多客户", "成本", "灰度"]} title={<>先问一句<br />用得上吗</>} lead="看线上数据，决定收回来还是放开"
    pts={[["三层台阶", "从最简单的往上加"], ["看数据", "路径、钱、失败"], ["一份判断", "别人问凭什么，你答得上"]]}
    art={<Sheet tone="sky" head="这个月的路径" tag="2,000 个任务" rows={[["同一条路", "93%"], ["多查一次订单", "5%"], ["到处绕", "2%，却占了 44% 的失败"]]} />} />;
}

const STAIRS = [
  { t: "一次调用", who: "没有流程", good: "分类、抽取、写摘要", cost: "最便宜，也最好验" },
  { t: "工作流", who: "代码说了算", good: "先分类，再查，再起草", cost: "每一步都能单独测" },
  { t: "agent", who: "模型说了算", good: "陌生的故障，边查边想", cost: "钱和时间都说不准" }
];
function LadderSlide() {
  const step = useStep("ladder");
  const [at, pick] = useFollow(step, 2);
  const s = STAIRS[at];
  return (
    <Frame slideId="ladder" eyebrow="有理由，才往上走一层" title="从最矮的那级台阶开始">
      <div className="stairs">
        <div className="stair-steps" role="group" aria-label="三层">{STAIRS.map((x, i) => <button key={x.t} type="button" data-sweep className={`stair s${i} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}><b>{x.t}</b></button>)}</div>
        <div key={at} className="stair-say" role="status"><strong>{s.who}</strong><p>{s.good}</p><p className="cost">{s.cost}</p></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>往上走只有一个理由：<span className="marker">路要到现场才知道</span></p>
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
    </Frame>
  );
}

function ScaleSlide() {
  return (
    <Frame slideId="scale" eyebrow="选型之前，再过一遍" title="这三条，会直接划掉选项">
      <Cases step={useStep("scale")} ask="题干里出现了…" items={[
        { tab: "换一个云平台", tag: "先查有没有", big: "同一个功能，上线时间可能不一样", text: "能用的 beta 功能、配额怎么管，也可能不同。动手前，去那个平台的文档里确认一遍。" },
        { tab: "零数据保留", tag: "先排除", big: "要平台替你存东西的，先打个问号", text: "比如批处理、Managed Agents 的会话，都要在平台上留存，默认不在零数据保留范围里。" },
        { tab: "要省钱，分层用", tag: "再算账", big: "小模型分类，大模型推理", text: "每多一个模型，就多一套缓存、多一套评估。省下的，要比多出来的活儿多。" }
      ]} />
    </Frame>
  );
}

const VIEWS = [
  { t: "走的人多不多", v: [93, 5, 2], x: ["1,860 个，93%", "100 个，5%", "40 个，2%"], say: "超过九成，走的是同一条路" },
  { t: "花了多少钱", v: [81, 8, 11], x: ["账单的 81%", "8%", "11%"], say: "2% 的任务，吃掉 11% 的账单" },
  { t: "100 个里错几个", v: [1.2, 9, 60], x: ["1.2 个", "9 个", "60 个"], say: "毛病全窝在这一小堆里" }
];
function TracesSlide() {
  const step = useStep("traces");
  const [at, pick] = useFollow(step, 2);
  const v = VIEWS[at];
  return (
    <Frame slideId="traces" eyebrow="老师演示" title="同一组数据，换三个角度看">
      <div className="pills light" role="group" aria-label="换个角度">{VIEWS.map((x, i) => <button key={x.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.t}</button>)}</div>
      <Bars max={100} rows={[{ name: "同一条路", value: v.v[0], text: v.x[0], tone: "sky" }, { name: "多查一次订单", value: v.v[1], text: v.x[1], tone: "sunshine" }, { name: "到处绕", value: v.v[2], text: v.x[2], tone: "coral" }]} className="wide-text" />
      <p className="trace-say" role="status">{step >= 3 && at === 2 ? "前两条路固定下来；绕路的 40 条，先翻追踪" : v.say}</p>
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

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="写一份判断，别人问不倒你" compact>
      <SheetMaker practiceId="verdict" storeKey="verdict" title="判断书 · 工单助手" doneTitle="问不倒你了" next="再想一条：这个助手要给一家要求零数据保留的客户用，你会先核对哪三件事？"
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

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="开会时最常听见的三句" tone="night">
      <Traps step={step} items={[
        { say: "用 agent，更智能", fix: "更智能不是理由", note: "路要到现场才知道，才是理由" },
        { say: "平均成本挺正常的", fix: "平均数最会藏事儿", note: "把路拆开，一条一条看" },
        { say: "干脆全部重写吧", fix: "哪段有数据，动哪段", note: "其余保持固定，小流量先跑" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LadderSlide key="ladder" />, <SignalsSlide key="signals" />, <TenantsSlide key="tenants" />, <ScaleSlide key="scale" />, <TracesSlide key="traces" />,
  <Check key="check" title="放养一个月，第一件事做什么？" />, <LoosenSlide key="loosen" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
