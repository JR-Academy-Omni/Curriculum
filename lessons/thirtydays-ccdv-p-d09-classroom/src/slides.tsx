import { useState } from "react";

import { Cases, Check, Cover, Grid, Order, Sheet, SheetMaker, Sorter, Track, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["降级", "熔断", "备用模型", "备用平台", "功能对等", "演练"]} title={<>变差，<br />但别倒下</>} lead="考点 2.1 · Reliability Engineering for Claude Services"
    pts={[["降级阶梯", "一档一档往下走"], ["熔断器", "连着失败，就先别碰它"], ["备用路径", "评估过、演练过才算数"]]}
    art={<Sheet tone="bubblegum" head="降级方案" tag="半夜照着做" rows={[["第一档", "切到备用模型"], ["第二档", "停掉自动打标签"], ["跟用户说", "主流程不受影响"]]} />} />;
}

function AskSlide() {
  return (
    <Frame slideId="ask" eyebrow="先看考试会怎么问" title="带着这四个问题往下学" compact>
      <Cases from={1} step={useStep("ask")} items={[
        { tab: "529 for several minutes", tag: "连着几分钟过载", big: "接着重试，还是换条路？", text: "看它是抖一下，还是一直起不来。", tone: "sky" },
        { tab: "avoid overloading the dependency", tag: "别把对方压得更垮", big: "加重试，还是先别碰它？", text: "题干写着 repeated failures，连着失败。", tone: "coral" },
        { tab: "a second cloud platform as backup", tag: "第二个云平台做备用", big: "原样搬过去，能用吗？", text: "模型标识、功能、额度，都可能不一样。", tone: "sunshine" },
        { tab: 'stop_reason is "refusal"', tag: "模型拒绝回答", big: "这算服务挂了吗？", text: "状态码是 200，它走另一条路。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

function LadderSlide() {
  return (
    <Frame slideId="ladder" eyebrow="从最轻的一档开始点" title="变差，也要一档一档来" compact>
      <Order top="用户几乎没感觉" bottom="用户明显在等" deal={[2, 0, 3, 1]} end="大部分故障，最好停在前两档。" items={[
        { text: "切到备用模型或备用区域" },
        { text: "停掉打标签、写摘要", no: "这一档用户已经看得出少了东西，还有更轻的没用。" },
        { text: "给缓存的旧答案，并说明白", no: "给旧答案挺重的了，先看看有没有不伤主流程的办法。" },
        { text: "排队，稍后处理", no: "让人等是最后一招，前面还有路。" }
      ]} />
    </Frame>
  );
}

function RungsSlide() {
  return (
    <Frame slideId="rungs" eyebrow="工单助手的四档" title="每一档，都要写清这三件事">
      <Track step={useStep("rungs")} items={[
        { short: "换备用路径", big: "主路径不通，走另一条", list: [["什么时候用", "主路径连着几分钟 529 或 429"], ["用户看到", "几乎没变化，语气可能不太一样"], ["怎么退回", "主路径稳定 10 分钟"]] },
        { short: "停掉次要的", big: "标签和摘要先停，回复照写", list: [["什么时候用", "备用那边的额度也紧了"], ["用户看到", "没有自动标签，别的照常"], ["怎么退回", "额度宽下来，再打开"]] },
        { short: "给旧答案", big: "拿缓存的答复，并写明是之前的", list: [["什么时候用", "两条路都时好时坏"], ["用户看到", "稍旧的政策答复，旁边有说明"], ["怎么退回", "有一条路稳了，就换回新答复"]] },
        { short: "排队", big: "先收下，恢复了再办", list: [["什么时候用", "两条路都不通"], ["用户看到", "工单已收到，稍后处理"], ["怎么退回", "恢复以后，按先后补做"]] }
      ]} />
    </Frame>
  );
}

/* 一台服务器 20 个位子：没有熔断，全被等超时的请求占住 */
function PileSlide() {
  const step = useStep("pile");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ on: boolean; step: number } | null>(null);
  const fuse = tap && tap.step === step ? tap.on : isClassroom && step >= 3;
  const busy = fuse ? 0 : isClassroom && step < 1 ? 6 : 20;
  return (
    <Frame slideId="pile" eyebrow="上游挂了，每个请求都在等超时" title={fuse ? "马上有回应，位子都空着" : busy === 20 ? "二十个位子，十秒就占满了" : "一台服务器，二十个位子"} tone="night" compact>
      <div className="two-way" role="group" aria-label="有没有熔断器"><button type="button" data-sweep className={fuse ? "" : "on"} aria-pressed={!fuse} onClick={() => setTap({ on: false, step })}>没有熔断器</button><button type="button" data-sweep className={fuse ? "on" : ""} aria-pressed={fuse} onClick={() => setTap({ on: true, step })}>有熔断器</button></div>
      <div className="pile">
        <div className="slots20" aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={i} className={i < busy ? "stuck" : ""}>{i < busy ? "等" : ""}</i>)}</div>
        <div className="pile-say" role="status">
          <p><small>每秒来 2 个，每个等 10 秒</small><b>{fuse ? "0" : busy}</b><span>/ 20 个位子在等</span></p>
          <p className={`pile-other ${fuse ? "fine" : busy === 20 && (!isClassroom || step >= 2) ? "bad" : ""}`}><small>同一台机器上的“查订单”</small><strong>{fuse ? "照常能查" : busy === 20 ? "没位子，也卡住了" : "还能查"}</strong></p>
        </div>
      </div>
    </Frame>
  );
}

type Fuse = { s: "closed" | "open" | "half"; fails: number; ok: number; log: string; up: boolean };
const START: Fuse = { s: "closed", fails: 0, ok: 0, up: false, log: "合着：请求正常往上走，同时数失败" };
const DEMO: Fuse[] = [
  { ...START, fails: 2, log: "合着：照常放行，失败一次记一次" },
  { ...START, s: "open", fails: 5, log: "连着失败 5 次，断开。请求直接走降级" },
  { ...START, s: "half", up: true, log: "30 秒到了，只放 3 个请求去试" },
  { ...START, up: true, log: "3 个都成功，合上，恢复正常" },
  START
];
function BreakerSlide() {
  const step = useStep("breaker");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ f: Fuse; step: number } | null>(null);
  const f = own && own.step === step ? own.f : isClassroom ? DEMO[Math.max(0, Math.min(step, 4))] : START;
  const put = (next: Partial<Fuse>) => setOwn({ f: { ...f, ...next }, step });
  const send = () => {
    if (f.s === "open") { put({ log: "没去敲门，直接走降级。用户马上有回应" }); return; }
    if (f.up) {
      if (f.s === "half") { const ok = f.ok + 1; put(ok >= 3 ? { s: "closed", fails: 0, ok: 0, log: "3 个都成功，合上，恢复正常" } : { ok, log: `试探成功 ${ok} 个，还差 ${3 - ok} 个` }); }
      else put({ fails: 0, log: "成功，失败次数清零" });
      return;
    }
    if (f.s === "half") { put({ s: "open", fails: 5, ok: 0, log: "试探失败，再断开 30 秒" }); return; }
    const fails = f.fails + 1;
    put(fails >= 5 ? { s: "open", fails, ok: 0, log: "连着失败 5 次，断开" } : { fails, log: `没有回应，失败 ${fails} 次` });
  };
  const name = { closed: "合着", open: "断开", half: "半开" }[f.s];
  const en = { closed: "closed", open: "open", half: "half-open" }[f.s];
  return (
    <Frame slideId="breaker" eyebrow="circuit breaker" title="熔断器的三个状态" tone="night">
      <div className="fuse">
        <div className="fuse-box you">你的系统</div>
        <div className={`wire ${f.s}`} aria-hidden><i /><u /><i /></div>
        <div className={`fuse-box ${f.up ? "up" : "down"}`}>上游<small>{f.up ? "好了" : "没回应"}</small></div>
      </div>
      <div className="fuse-read" role="status"><b className={f.s}>{name}<small>{en}</small></b><p>{f.log}</p><div className="dots" aria-hidden>{Array.from({ length: 5 }, (_, i) => <i key={i} className={i < f.fails ? "on" : ""} />)}</div></div>
      <div className="fuse-keys">
        <button type="button" className="big-btn" data-sweep onClick={send}>发一个请求</button>
        <button type="button" data-sweep disabled={f.s !== "open"} onClick={() => put({ s: "half", ok: 0, log: "30 秒到了，放 3 个请求去试试" })}>等 30 秒</button>
        <button type="button" data-sweep aria-pressed={f.up} onClick={() => put({ up: !f.up })}>{f.up ? "让上游再挂一次" : "把上游修好"}</button>
      </div>
    </Frame>
  );
}

function ClockSlide() {
  return (
    <Frame slideId="clock" eyebrow="5 次断开 · 等 30 秒 · 放 3 个试探" title="把这一分钟走一遍">
      <Track step={useStep("clock")} items={[
        { short: "第 0 秒", big: "第 5 次失败，断开", text: "从这一刻起，新请求不再去碰主路径。" },
        { short: "0 到 30 秒", big: "所有请求直接走降级", text: "用户拿到的是备用模型的回复，没有人在等超时。" },
        { short: "第 30 秒", big: "半开，第 1 个试探就失败", text: "不用等另外两个，马上再断开 30 秒。" },
        { short: "第 60 秒", big: "再试 3 个，都成功，合上", text: "流量回到主路径。断开的 60 秒里，它只被碰了一次。" }
      ]} />
    </Frame>
  );
}

function TuneSlide() {
  return (
    <Frame slideId="tune" eyebrow="这几个数，怎么定" title="熔断器设歪了，会怎样？">
      <Cases step={useStep("tune")} items={[
        { tab: "失败 1 次就断开", tag: "太敏感", big: "网络抖一下，也跳走了", text: "数一段时间里的失败，比如 1 分钟内 5 次。", tone: "sunshine" },
        { tab: "断开 1 秒就去试", tag: "太着急", big: "它还没起来，又被敲门", text: "断开的时间，要跟它平时恢复的快慢差不多。", tone: "coral" },
        { tab: "400 也算一次失败", tag: "数错了", big: "自己写错参数，把好服务断开了", text: "只数对方的毛病：过载、超时、服务端出错。", tone: "bubblegum" },
        { tab: "所有依赖共用一个", tag: "连累别人", big: "查订单挂了，模型也停了", text: "主模型、备用模型、每个工具，各装各的。", tone: "sky" }
      ]} />
    </Frame>
  );
}

function PathsSlide() {
  return (
    <Frame slideId="paths" eyebrow="第一档，换到哪儿去" title="三种备用，各躲开什么？">
      <Cases step={useStep("paths")} items={[
        { tab: "换个模型", tag: "最省事", big: "额度大多各算各的，也有共用的", text: "直连 API 上，Opus 4.8 和 4.7 共用一份，互相换没有用。", tone: "sky" },
        { tab: "换个区域", tag: "躲开一个地区的故障", big: "先查清楚，额度分不分开", text: "直连 API 上换 inference_geo，还是同一份额度。", tone: "sunshine" },
        { tab: "换个平台", tag: "隔得最开，也最费事", big: "账号、额度、功能都另算", text: "比如从直连 API，换到 Amazon Bedrock。", tone: "mint" }
      ]} />
    </Frame>
  );
}

function SpareSlide() {
  return (
    <Frame slideId="spare" eyebrow="切过去那一刻，会碰到什么" title="备用路径，是另一套东西">
      <Cases step={useStep("spare")} items={[
        { tab: "提示词", tag: "先跑一遍评估", big: "回复格式变了，下游读不懂", text: "在主模型上调好的提示词，换个模型要重新试。", tone: "sky" },
        { tab: "缓存", tag: "算进成本和延迟", big: "一点缓存都没有", text: "前面的请求都要从头处理，又慢又贵。", tone: "sunshine" },
        { tab: "额度", tag: "提前申请，慢慢加量", big: "流量一下涌过去，又是 429", text: "用量涨得太猛，没到额度也会被拦。", tone: "coral" },
        { tab: "功能", tag: "列一张对照表", big: "你要用的功能，那边没有", text: "下一页就拿两个平台对一对。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

function ParitySlide() {
  const step = useStep("parity");
  const [at, pick] = useFollow(step, 3);
  return (
    <Frame slideId="parity" eyebrow="feature parity · 功能对等" title="同一个 Claude，两边差在哪？" compact>
      <Grid className="parity" lit={[at]} onPick={pick} head={["对什么", "直连 Claude API", "Amazon Bedrock"]} rows={[
        ["模型标识", "claude-opus-5-5", "anthropic.claude-opus-5-5"],
        ["批处理接口", "有", "没有"],
        ["拒绝后自动换模型", "有，加 fallbacks 参数", "没有，用 SDK 中间件"],
        ["一次请求多大", "最多 128 MB", "最多 20 MB"]
      ]} />
      <p className="parity-say" role="status" key={at}>{["原样搬配置，第一个请求就找不到模型", "夜里批量打标签，切过去就没地方跑", "同一件事，换一种写法来做", "带很多扫描件的工单，可能发不出去"][at]}</p>
    </Frame>
  );
}

function RouteSlide() {
  return (
    <Frame slideId="route" eyebrow="你来当调度" title="这个失败，送去备用吗？" compact>
      <Sorter label="主路径回来的是" bins={[{ id: "go", name: "送去备用", tone: "mint" }, { id: "self", name: "自己修", tone: "coral" }, { id: "look", name: "先看类别", tone: "bubblegum" }]} items={[
        { text: "一直是 529，主路径太忙了", to: "go", chip: "过载", why: "忙的是主路径，换条路可能就通了。", no: "毛病在主路径那一头，跟请求没关系。" },
        { text: "max_tokens，写到一半断了", to: "self", chip: "截断", why: "上限是你给的，去加上限，或者接着写。", no: "换个模型，纸还是那么长。" },
        { text: "refusal，模型不答应", to: "look", chip: "拒绝", why: "先读 stop_details，再决定换备用模型还是转给人。", no: "它不是坏了。先看看它为什么不答应。" },
        { text: "主路径 429，备用还有额度", to: "go", chip: "限流", why: "那边还有空位，送过去正好。", no: "额度是各算各的，备用那边还空着呢。" },
        { text: "model_context_window_exceeded，对话太长装不下了", to: "self", chip: "装不下", why: "塞进去的东西太多，去压缩或者删旧内容。", no: "同一段对话原样送过去，照样那么长。先把它变短。" },
        { text: "400，参数名写错了", to: "self", chip: "写错了", why: "改代码。送到哪儿都会被退回来。", no: "地址写错的信，换个邮局也寄不到。" },
        { text: "500，服务端连着出错", to: "go", chip: "服务端出错", why: "主路径那边的故障，换条路值得一试。", no: "这是那一头出的错，跟你的请求没关系。" }
      ]} end={<>对面的毛病，换条路。<br />自己的毛病，自己修。拒绝，先看类别。</>} />
    </Frame>
  );
}

const LANES = {
  refusal: { tab: "模型拒绝了", chain: [["主模型", "200，refusal"], ["API 自己换", "换成推荐的模型再答"], ["你收到", "一次请求，一个答复"]], title: "拒绝：API 替你换模型", say: "这一类没有推荐模型时，拒绝会原样回来。" },
  busy: { tab: "主模型过载了", chain: [["主模型", "529，过载"], ["API 不会换", "fallbacks 不管这种"], ["你收到", "错误原样回来"]], title: "过载：要自己切换", say: "429、529、500 都一样，要靠熔断器和备用路径。" }
};
function RefuseSlide() {
  const step = useStep("refuse");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"refusal" | "busy" | null>(null);
  const k = tap ?? (isClassroom && step >= 2 ? "busy" : "refusal");
  const lane = LANES[k];
  return (
    <Frame slideId="refuse" eyebrow={'fallbacks: "default"'} title={lane.title}>
      <div className="two-way" role="group" aria-label="主模型怎么了">{(["refusal", "busy"] as const).map((x) => <button key={x} type="button" data-sweep className={k === x ? "on" : ""} aria-pressed={k === x} onClick={() => setTap(x)}>{LANES[x].tab}</button>)}</div>
      <ol className={`fb-chain ${k}`} key={k}>{lane.chain.map(([a, b]) => <li key={a}><small>{a}</small><strong>{b}</strong></li>)}</ol>
      <p className="fb-say" role="status">{lane.say}</p>
    </Frame>
  );
}

const SAY = [
  { t: "什么都不写", mood: "昨天的价格？我刚照这个答应客户了！", ok: false, tip: "旧答案被当成新的，比挂掉还麻烦。" },
  { t: "Error 529 upstream overloaded, retry later", mood: "……这是在骂我吗？", ok: false, tip: "说的是实话，可惜没人听得懂。" },
  { t: "这是之前的答复，系统恢复后会更新", mood: "行，那我先参考，晚点再看一眼。", ok: true, tip: "一句人话，用户就知道该怎么用它了。" }
];
function TellSlide() {
  const step = useStep("tell");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ i: number; step: number } | null>(null);
  const at = own && own.step === step ? own.i : !isClassroom || step < 1 ? null : step === 1 ? 0 : 2;
  return (
    <Frame slideId="tell" eyebrow="页面上正显示昨天的答案" title="旁边该写哪句话？">
      <div className="tell"><div className="tell-picks" role="group" aria-label="写哪句">{SAY.map((s, i) => <button key={s.t} type="button" data-sweep className={at === i ? (s.ok ? "good" : "bad") : ""} aria-pressed={at === i} onClick={() => setOwn({ i, step })}>{s.t}</button>)}</div>
        <div className={`face ${at === null ? "" : SAY[at].ok ? "happy" : "upset"}`} role="status"><i aria-hidden><u /><u /><s /></i><p>{at === null ? "用户正看着屏幕" : SAY[at].mood}</p></div></div>
      <p className="tell-tip">{at === null ? "点一句，看看他的反应" : SAY[at].tip}</p>
      <p className={`foot-line ${show(step, 3)}`}>还要写好：<span className="marker">什么时候退回上一档，谁确认</span></p>
    </Frame>
  );
}

/* 刚才那道题：一条一条划掉 */
const OPTS = [
  { t: "把“备用成功率”这个指标删掉", why: "问题还在，只是看不见了" },
  { t: "备用上的重试，从两次加到五次", why: "截断的再写五遍，还是截断" },
  { t: "再加第二个备用模型", why: "送错的请求，又多跑一家" },
  { t: "只送换条路可能会好的，其他各走各的", why: "先把送过去的是谁，分清楚" }
];
function OutSlide() {
  const step = useStep("out");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  const on = (i: number) => tap.includes(i) || (isClassroom && step > i);
  return (
    <Frame slideId="out" eyebrow="拿不准的时候，用排除法" title="先问一句：请求变了吗？" compact>
      <div className="outs">{OPTS.map((o, i) => <button key={o.t} type="button" data-sweep className={on(i) ? (i === 3 ? "keep" : "gone") : ""} aria-expanded={on(i)} onClick={() => setTap(tap.includes(i) ? tap.filter((n) => n !== i) : [...tap, i])}><b>{on(i) ? (i === 3 ? "留" : "划掉") : "？"}</b><span>{o.t}</span><em>{on(i) ? o.why : ""}</em></button>)}</div>
    </Frame>
  );
}

const PART = [
  { n: "限流、过载、出错", all: 540, ok: 540, pct: "100%", t: "mint" },
  { n: "写到一半截断", all: 360, ok: 0, pct: "0%", t: "coral" },
  { n: "模型拒绝", all: 100, ok: 70, pct: "70%", t: "bubblegum" }
];
function RateSlide() {
  const step = useStep("rate");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const open = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="rate" eyebrow="送去备用 1,000 次，成功 610 次" title={open ? "备用好好的，是送错了人" : "备用成功率 61%，是它不行吗？"} tone="night">
      <div className={`split3 ${open ? "open" : ""}`} key={open ? "o" : "c"}>
        {open ? PART.map((p) => <div key={p.n} className={`t-${p.t}`}><small>{p.n}</small><b>{p.pct}</b><span>{p.all} 次里，成功 {p.ok} 次</span></div>)
          : <div className="t-sunshine"><small>混在一起算</small><b>61%</b><span>1,000 次里，成功 610 次</span></div>}
      </div>
      <button type="button" className="big-btn split-btn" data-sweep aria-pressed={open} onClick={() => setTap(!open)}>{open ? "合起来看" : "按失败原因拆开"}</button>
    </Frame>
  );
}

function DrillSlide() {
  const step = useStep("drill");
  const [at, pick] = useFollow(step, 3, 1);
  return (
    <Frame slideId="drill" eyebrow="白天，先切一小部分流量过去" title="一次演练，会翻出这些" compact>
      <Grid className="drill" lit={[at]} onPick={pick} head={["演练时看到", "真出事那天会怎样", "现在就改"]} rows={[
        ["回复格式变了", "下游解析失败，工单卡住", "给备用单独调提示词，过评估"],
        ["切一成就 429", "全切过去，更扛不住", "先提额度，再一点点加量"],
        ["缓存是空的", "又慢又贵", "提前预热，把成本算进去"],
        ["少了一项功能", "那一步直接报错", "写好简化流程，记进对照表"]
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="工单助手的降级方案" compact>
      <SheetMaker practiceId="degrade" storeKey="degrade" title="降级方案 · 一页纸" doneTitle="半夜照着做就行" next="再写一份演练单：哪天切、切多少流量、查哪几项，查完更新哪张对照表。"
        sample={{ switch: "主路径连续几分钟 529 或 429，才切备用", off: "先停自动打标签和摘要，起草回复不动", tell: "这是之前的答复，恢复后会更新", fuse: "连续失败 5 次断开，30 秒后放 3 个试探", back: "主路径稳定 10 分钟，值班负责人确认后退回", drill: "每月一次，切一小部分流量，查功能、额度和质量" }}
        fields={[
          { id: "switch", name: "什么时候切", ask: "什么情况下切到备用？", picks: [{ t: "失败一次就切", no: "网络抖一下就跳过去，又跳回来，两边都不安稳。" }, { t: "持续 529 或 429，几分钟不见好" }, { t: "等老板说切再切", no: "半夜老板在睡觉。条件要写死在这页上。" }] },
          { id: "off", name: "先停什么", ask: "额度紧张，先停哪个功能？", picks: [{ t: "起草回复", no: "客户等的就是它，停了这个助手就没用了。" }, { t: "自动打标签和写摘要" }] },
          { id: "tell", name: "怎么说", ask: "给了缓存的旧答案，页面上写什么？", picks: [{ t: "不写，别让用户担心", no: "他会把昨天的价格当成今天的。" }, { t: "这是之前的答复，恢复后会更新" }] },
          { id: "fuse", name: "熔断参数", ask: "熔断器怎么设？", picks: [{ t: "断开以后，等人手动打开", no: "没人醒着的时候，它就一直断着。" }, { t: "连着失败 5 次断开，30 秒后放 3 个试探" }, { t: "不断开，多重试几次就好", no: "重试是再来一次，熔断是先别碰它。上游已经挂了。" }] },
          { id: "back", name: "怎么回来", ask: "恢复以后，谁来确认退回上一档？", hint: "写一个条件，再写一个人。", min: 5, place: "比如：稳定 10 分钟，值班的人确认" },
          { id: "drill", name: "演练", ask: "多久练一次？", picks: [{ t: "有空的时候练", no: "有空的那天永远不会来。" }, { t: "每月一次，切一小部分流量，查功能、额度和质量" }] }
        ]} />
    </Frame>
  );
}

/* 同一份方案，改前和改后 */
const MEND = [
  { old: "备用平台跟主平台一样，出事直接切。", now: "附一张对照表：功能、模型标识、额度，缺的写好替代办法。" },
  { old: "备用路径已经配好，见文档。", now: "每月切一小部分流量练一次，查出什么就改什么。" },
  { old: "主路径不通，就返回缓存的答复。", now: "返回缓存，并写上“这是之前的答复，恢复后会更新”。" },
  { old: "连着失败，就把重试加到五次。", now: "连着失败 5 次就断开，30 秒后放 3 个请求试探。" }
];
function MendSlide() {
  const step = useStep("mend");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  return (
    <Frame slideId="mend" eyebrow="同事交来的降级方案" title="这四句，改成能照着做的" tone="night" compact>
      <div className="mends">{MEND.map((m, i) => { const on = tap.includes(i) || (isClassroom && step >= i); return (
        <button key={m.old} type="button" data-sweep className={on ? "on" : ""} aria-expanded={on} onClick={() => setTap(tap.includes(i) ? tap.filter((n) => n !== i) : [...tap, i])}><span><small>改前</small>{m.old}</span><strong>{on ? <><small>改后</small>{m.now}</> : "你会怎么改？点开看"}</strong></button>); })}</div>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="系统可以变差，不能倒下" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <AskSlide key="ask" />, <LadderSlide key="ladder" />, <RungsSlide key="rungs" />, <PileSlide key="pile" />, <BreakerSlide key="breaker" />, <ClockSlide key="clock" />, <TuneSlide key="tune" />,
  <PathsSlide key="paths" />, <SpareSlide key="spare" />, <ParitySlide key="parity" />, <RouteSlide key="route" />, <RefuseSlide key="refuse" />, <TellSlide key="tell" />,
  <Check key="check" title="失败的全送去备用，行吗？" />, <OutSlide key="out" />, <RateSlide key="rate" />, <DrillSlide key="drill" />, <PracticeSlide key="practice" />, <MendSlide key="mend" />, <WrapSlide key="wrap" />
];
