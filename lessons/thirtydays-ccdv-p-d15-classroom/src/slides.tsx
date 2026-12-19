import { useState } from "react";

import { Bars, Cases, Check, Cover, Grid, Sheet, SheetMaker, Sorter, Track, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["抽样", "聚合", "标签", "对比", "循环", "下钻"]} title={<>一百万条，<br />只读二十条</>} lead="考点 3.3 · Trace Analysis at Scale"
    pts={[["读一条", "找到头一个出错的地方"], ["读一堆", "聚合、抽样、对比"], ["定先后", "先修哪个最划算"]]}
    art={<Sheet tone="sunshine" head="今天的记录" tag="1,000,000" rows={[["点踩", "慢慢在涨"], ["告警", "一次没响"], ["你的时间", "够读 20 条"]]} stamp="读哪些？" />} />;
}

/* 一条 trace 的样子：一个根，下面一段一段 */
const SPANS = [
  { n: "整个任务", at: 0, w: 100, lv: 0, t: "night", say: "根 span：客户的一次请求，从头到尾", f: ["租户", "版本", "总耗时"] },
  { n: "模型 · 第 1 轮", at: 0, w: 14, lv: 1, t: "sky", say: "每叫一次模型，就多一段", f: ["提示词版本", "token", "stop_reason"] },
  { n: "工具 · 查订单", at: 14, w: 12, lv: 1, t: "sunshine", say: "每调一次工具，也多一段", f: ["工具名", "参数", "返回大小"] },
  { n: "模型 · 第 2 轮", at: 26, w: 16, lv: 1, t: "sky", say: "它看完工具结果，再决定下一步", f: ["提示词版本", "token", "stop_reason"] },
  { n: "子 agent · 查政策", at: 42, w: 40, lv: 1, t: "bubblegum", say: "子 agent 挂在下面，里面还有自己的一串", f: ["谁派的", "自己的轮数", "自己的 token"] },
  { n: "模型 · 第 3 轮", at: 82, w: 18, lv: 1, t: "sky", say: "最后写出给客户的回复", f: ["提示词版本", "token", "stop_reason"] }
];
function AnatSlide() {
  const step = useStep("anat");
  const [at, pick] = useFollow(step, 3);
  const order = [0, 1, 2, 4];
  const [own, setOwn] = useState<{ i: number; step: number } | null>(null);
  const now = own && own.step === step ? own.i : order[at];
  return (
    <Frame slideId="anat" eyebrow="先认认它长什么样" title="一条 trace，就是一次任务的全过程">
      <div className="waterfall">{SPANS.map((s, i) => <button key={s.n} type="button" data-sweep className={`wf ${i === now ? "on" : ""}`} aria-pressed={i === now} onClick={() => { setOwn({ i, step }); if (order.includes(i)) pick(order.indexOf(i)); }}><span>{s.n}</span><i><u className={`f-${s.t}`} style={{ marginLeft: `${s.at}%`, width: `${s.w}%` }} /></i></button>)}</div>
      <div className="wf-say" key={now} role="status"><strong>{SPANS[now].say}</strong><p>{SPANS[now].f.map((f) => <b key={f}>{f}</b>)}</p></div>
    </Frame>
  );
}

const TURN = ["认出是退款问题", "查订单，找到了", "去搜退款政策", "说企业版 30 天可退", "算了退款金额", "写好退款单", "发给客户确认", "客户说不对", "又道歉又重复"];
function BackSlide() {
  const step = useStep("back");
  const { isClassroom } = useLesson();
  const [seen, setSeen] = useState<number[]>([]);
  const all = isClassroom && step >= 2;
  const isOpen = (i: number) => (all ? i >= 2 : seen.includes(i));
  const found = isOpen(3) && isOpen(2);
  const last = seen[seen.length - 1];
  return (
    <Frame slideId="back" eyebrow="九轮，最后答错了" title="从后往前，找头一个不对的" tone="night">
      <div className="turns">{TURN.map((t, i) => { const on = isOpen(i); return <button key={t} type="button" data-sweep className={`${on ? (i < 3 ? "fine" : "off") : ""} ${i === 3 && found ? "first" : ""}`} aria-expanded={on} onClick={() => setSeen([...seen.filter((n) => n !== i), i])}><b>{i + 1}</b><span>{on ? t : "？"}</span></button>; })}</div>
      <p className="turn-say" role="status">{found ? "第 3 轮还对，第 4 轮歪了。就是它" : last === undefined ? "从第 9 轮开始点" : last < 3 ? "这一轮是对的，往后一点" : "这一轮已经错了，再往前退"}</p>
    </Frame>
  );
}

function SawSlide() {
  const step = useStep("saw");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="saw" eyebrow="第 4 轮" title={on ? "它照着念，一个字没错" : "这模型，真不靠谱？"}>
      <div className="saw">
        <div className="said"><small>客户问</small><p>企业版能退吗？</p><small>它说</small><p className="wrongly">可以，30 天内都能退。</p></div>
        <button type="button" data-sweep className={`sawbox ${on ? "open" : ""}`} aria-expanded={on} onClick={() => setTap(!on)}>{on ? <><small>检索给它的</small><strong>《<mark>个人版</mark>退款政策》</strong><p>购买后 30 天内可以退款。</p><em>企业版那份，没找回来</em></> : <><b>？</b><span>点开，看看它那一轮看到了什么</span></>}</button>
      </div>
      <div className={`swap ${show(step, 3)}`}><p><b>换上对的文档，重跑这一轮</b></p><p><i className="t-mint">答对了</i>问题在检索</p><p><i className="t-coral">还答错</i>再查提示词和模型</p></div>
    </Frame>
  );
}

function ToolSlide() {
  return (
    <Frame slideId="tool" eyebrow="第三个问题" title="工具回了什么？">
      <Cases step={useStep("tool")} items={[
        { tab: "空的", tag: "返回 0 条", big: "它会当成“没有这回事”", text: "客户明明下过单，它却说查不到。", tone: "sunshine" },
        { tab: "报错的", tag: "timeout", big: "有的 agent 会自己编下去", text: "看它后面那一轮，有没有提到这次失败。", tone: "coral" },
        { tab: "一大坨的", tag: "80,000 token", big: "要紧的那句，淹在里面了", text: "上下文塞满，后面每一轮都跟着贵。", tone: "sky" },
        { tab: "过期的", tag: "去年的版本", big: "看着最正常，也最难发现", text: "状态成功，内容完整，就是日期不对。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

const CALLS = {
  stuck: { name: "任务甲", rows: ["搜“退款 企业版”", "搜“企业版 退款”", "搜“企业版退款”", "搜“退款（企业版）”", "搜“企业版 退款”"], got: ["0 条", "0 条", "0 条", "0 条", "0 条"], big: "卡住了", why: "参数差不多，结果没变过" },
  paging: { name: "任务乙", rows: ["列订单，第 1 页", "列订单，第 2 页", "列订单，第 3 页", "列订单，第 4 页", "列订单，第 5 页"], got: ["50 条", "50 条", "50 条", "50 条", "12 条"], big: "在翻页", why: "每一次，都拿到了新东西" }
};
function LoopSlide() {
  const step = useStep("loop");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<string[]>([]);
  const open = (k: string, n: number) => tap.includes(k) || (isClassroom && step >= n);
  return (
    <Frame slideId="loop" eyebrow="第四个问题" title="都连着调了五次，哪个卡住了？" tone="night">
      <div className="two-calls">{(["stuck", "paging"] as const).map((k, i) => { const c = CALLS[k]; const on = open(k, i + 1); return (
        <button key={k} type="button" data-sweep className={`calls ${on ? `open ${k}` : ""}`} aria-expanded={on} onClick={() => setTap(tap.includes(k) ? tap.filter((x) => x !== k) : [...tap, k])}>
          <strong>{c.name}</strong>{c.rows.map((r, j) => <span key={j}>{r}<em>{c.got[j]}</em></span>)}
          <b>{on ? <>{c.big}<small>{c.why}</small></> : "点一下，看答案"}</b>
        </button>); })}</div>
    </Frame>
  );
}

const FAT = [11, 23, 31];
function CostSlide() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const lit = isClassroom && step >= 1;
  const done = isClassroom && step >= 2;
  return (
    <Frame slideId="cost" eyebrow="第五个问题" title="四十轮，40 万 token，花在哪了？">
      <div className="tokbars">{Array.from({ length: 40 }, (_, i) => <button key={i} type="button" aria-label={`第 ${i + 1} 轮`} data-sweep={FAT.includes(i) || i === 0 ? "" : undefined} className={`${FAT.includes(i) ? "fat" : ""} ${lit || tap !== null ? "lit" : ""} ${tap === i ? "on" : ""}`} onClick={() => setTap(i)}><i /></button>)}</div>
      <div className="cost-say" role="status">
        <p><b>{tap === null ? (lit ? "3 轮" : "？") : `第 ${tap + 1} 轮`}</b><span>{tap === null ? (lit ? "每轮 80,000，合起来 240,000" : "点一根柱子看看") : FAT.includes(tap) ? "80,000 token，同一个工具的返回" : "约 4,300 token，正常"}</span></p>
        <p className={`cost-pct ${done ? "" : "wait"}`}><b>60%</b><span>240,000 ÷ 400,000</span></p>
      </div>
    </Frame>
  );
}

function FunnelSlide() {
  return (
    <Frame slideId="funnel" eyebrow="从一条，到一百万条" title="四步，一步比一步少" tone="night">
      <Track from={1} step={useStep("funnel")} items={[
        { short: "聚合", big: "先分组，看哪一组不对劲", text: "aggregation。一条都不读，只看每组的比例。", art: <div className="fun-num"><b>1,000,000</b><span>条，切成几组</span></div> },
        { short: "抽样", big: "从那一组里，偏着抽", text: "sampling。失败的一千条全留，再配二百条正常的做对照。", art: <div className="fun-num"><b>1,000 + 200</b><span>失败的，加正常的</span></div> },
        { short: "贴标签", big: "每条写上，它为什么失败", text: "一千条失败的，变成一张失败原因排行榜。", art: <div className="fun-num"><b>4</b><span>种原因，排个队</span></div> },
        { short: "对比", big: "失败的那群，和正常的差在哪", text: "cohort analysis。cohort 就是有共同点的一群。", art: <div className="fun-num"><b>20</b><span>条，这才打开读</span></div> }
      ]} />
    </Frame>
  );
}

const DIMS: { id: string; tab: string; rows: [string, number, string][]; say: string }[] = [
  { id: "all", tab: "不分组", rows: [["全部", 1, "100 万条"]], say: "1%，看不出什么" },
  { id: "version", tab: "按版本", rows: [["v21", 0.9, "90 万条"], ["v22", 1.9, "10 万条"]], say: "新版高一倍，记下来" },
  { id: "route", tab: "按路由", rows: [["查订单", 0.5, "50 万条"], ["改地址", 0.5, "30 万条"], ["退款", 3, "20 万条"]], say: "退款是别人的六倍，点踩有六成出在它身上" },
  { id: "tenant", tab: "按租户", rows: [["租户 A", 1.1, "20 万条"], ["租户 B", 1, "30 万条"], ["其他", 0.96, "50 万条"]], say: "整体看是平的，先放一放" },
  { id: "drill", tab: "退款，再按版本", rows: [["退款 · v21", 2.8, "18 万条"], ["退款 · v22", 5, "2 万条"]], say: "退款加新版，先从这两万条里抽" }
];
function GroupSlide() {
  const [at, pick] = useFollow(useStep("group"), 4);
  const d = DIMS[at];
  return (
    <Frame slideId="group" eyebrow="第一步 · 聚合" title="点踩率 1%，是谁拉高的？" compact>
      <div className="dims" role="group" aria-label="怎么切">{DIMS.map((x, i) => <button key={x.id} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <Bars max={6} className="dim-bars" rows={d.rows.map(([name, v, n], i) => ({ name, value: v, text: `${v}% · ${n}`, tone: v >= 1.9 ? "coral" as const : i % 2 ? "mint" as const : "sky" as const }))} />
      <p className="dim-say" role="status" key={d.id}>{d.say}</p>
    </Frame>
  );
}

const BAD = [57, 171, 263, 338];
const draw = (seed: number) => { const got = new Set<number>(); let x = seed * 7919 + 13; while (got.size < 20) { x = (x * 1103515245 + 12345) % 2147483648; got.add(Math.floor((x / 2147483648) * 400)); } return got; };
function SampleSlide() {
  const step = useStep("sample");
  const { isClassroom } = useLesson();
  const [round, setRound] = useState(0);
  const [mode, setMode] = useState<"none" | "random" | "biased" | null>(null);
  const now = mode ?? (!isClassroom ? "none" : step >= 2 ? "biased" : step >= 1 ? "random" : "none");
  const base = draw(round + 2);
  const got = now === "none" ? new Set<number>() : now === "random" ? base : new Set([...BAD, ...[...base].filter((n) => !BAD.includes(n)).slice(0, 16)]);
  const hits = BAD.filter((b) => got.has(b)).length;
  return (
    <Frame slideId="sample" eyebrow="400 条里，坏了 4 条" title="抽 20 条，抽得到几条坏的？">
      <div className="sampler">
        <div className="sea" aria-hidden>{Array.from({ length: 400 }, (_, i) => <i key={i} className={`${got.has(i) ? "got" : ""} ${now !== "none" && BAD.includes(i) ? "bad" : ""}`} />)}</div>
        <div className="draw">
          <button type="button" className="ghost-btn" data-sweep onClick={() => { setRound(round + 1); setMode("random"); }}>随机抽 20 条</button>
          <button type="button" className="big-btn" data-sweep onClick={() => setMode("biased")}>出错的先全留下</button>
          <p className="draw-num" role="status"><b>{now === "none" ? "？" : hits}</b><span>/ 4 条坏的</span></p>
          <p className="draw-say">{now === "none" ? "先按随机，多按几次" : now === "biased" ? "16 条正常的，留着做对照" : hits === 0 ? "一条没抽到。系统没问题？" : "运气不错，再抽一次试试"}</p>
        </div>
      </div>
    </Frame>
  );
}

const FLOW8 = [0, 1, 0, 0, 1, 0, 0, 0];
const HEAD_KEEP = [0, 3];
const TAIL_KEEP = [1, 4, 6];
function HeadTailSlide() {
  const step = useStep("headtail");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"head" | "tail" | null>(null);
  const mode = tap ?? (isClassroom && step >= 2 ? "tail" : "head");
  const keep = mode === "head" ? HEAD_KEEP : TAIL_KEEP;
  return (
    <Frame slideId="headtail" eyebrow="什么时候决定，留还是丢" title={mode === "head" ? "开头就定：它还没出错呢" : "跑完再定：坏的全留住"}>
      <div className="two-way" role="group" aria-label="抽样时机"><button type="button" data-sweep className={mode === "head" ? "on" : ""} aria-pressed={mode === "head"} onClick={() => setTap("head")}>头部抽样 head</button><button type="button" data-sweep className={mode === "tail" ? "on" : ""} aria-pressed={mode === "tail"} onClick={() => setTap("tail")}>尾部抽样 tail</button></div>
      <div className="ht">
        <div className={`lanes ${mode}`} key={mode}>{FLOW8.map((bad, i) => <p key={i} className={keep.includes(i) ? "kept" : "gone"}><i><u className={bad ? "bad" : ""} /></i><b>{bad ? "出错" : "正常"}</b><em>{keep.includes(i) ? "留" : "丢"}</em></p>)}</div>
        <ul className="ht-say">{(mode === "head" ? [["便宜", "请求一来就定，不用等"], ["简单", "按比例留，比如 5%"], ["看不见结果", "出错的，多半被丢了"]] : [["看得见结果", "出错、太慢、太贵，都能留"], ["要存着等", "整条跑完才能判，占资源"], ["常一起用", "流量太大，先头部减一轮"]]).map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}</ul>
      </div>
    </Frame>
  );
}

function WeightSlide() {
  const step = useStep("weight");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const back = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="weight" eyebrow="抽完，别急着算比例" title={back ? "还原回去，失败率是 2%" : "失败率 29%？吓一跳"} tone="night">
      <div className="weigh">
        <div className="wbox"><small>失败的</small><b>200</b><span>全留</span>{back && <em>× 1 = 200</em>}</div>
        <div className="wbox"><small>正常的</small><b>490</b><span>只留 5%</span>{back && <em>× 20 = 9,800</em>}</div>
        <div className="wsum" role="status"><small>{back ? "200 ÷ 10,000" : "200 ÷ 690"}</small><b>{back ? "2%" : "29%"}</b><span>{back ? "这才是线上的样子" : "这是样本的样子"}</span></div>
      </div>
      <button type="button" data-sweep className="big-btn weigh-btn" onClick={() => setTap(!back)}>{back ? "看看直接算会怎样" : "按留下的比例，还原"}</button>
    </Frame>
  );
}

function WhySlide() {
  return (
    <Frame slideId="why" eyebrow="刚才那道题" title="四个选项，挨个拆开看">
      <Cases step={useStep("why")} items={[
        { tab: "先分组，再偏着抽", tag: "对", big: "先缩小范围，再花时间", text: "几十条，全落在最可疑的那一组里。", tone: "mint" },
        { tab: "随机抽五十条", tag: "错在方法", big: "50 × 1% = 0.5 条", text: "平均下来，连一条坏的都碰不到。", tone: "coral" },
        { tab: "读最早的五十条", tag: "错在代表性", big: "只看到了凌晨的客户", text: "时间早，和有没有问题，没关系。", tone: "sunshine" },
        { tab: "等客户说清楚", tag: "错在太晚", big: "多数客户不会再来说", text: "等到有人说，伤到的人更多了。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

function LabelSlide() {
  return (
    <Frame slideId="label" eyebrow="第三步 · 贴标签" title="这条规则，代码能判吗？" compact>
      <Sorter label="怎么判？" bins={[{ id: "code", name: "代码就能判", tone: "sky" }, { id: "model", name: "要模型来判", tone: "bubblegum" }]}
        items={[
          { text: "陷入循环：同一个工具、相近参数，连着 5 次以上", sub: "看工具名和参数", to: "code", why: "数次数就行，字段里都有。", no: "工具名和参数都记着呢，写个循环就能数。", chip: "循环" },
          { text: "工具报错：状态是失败，或者超时", sub: "看工具调用的状态", to: "code", why: "状态字段写得明明白白。", no: "状态就是个字段，不用劳动模型。", chip: "工具报错" },
          { text: "答非所问：客户问退款，它讲了一通发货", sub: "要读懂问题和回答", to: "model", why: "得看懂意思，代码判不了。判完记得抽查。", no: "没有哪个字段写着“答偏了”，得有谁来读懂它。", chip: "答非所问" },
          { text: "检索没命中：该用的那份文档，不在返回列表里", sub: "看检索返回的文档编号", to: "code", why: "只要知道该用哪份，对一下编号就行。", no: "文档编号都记着，对一对就知道在不在。", chip: "没命中" }
        ]}
        end={<>能用代码判的先用代码：便宜，每次都一样。<br />剩下要读懂意思的，才交给模型。</>} />
    </Frame>
  );
}

function RankSlide() {
  const step = useStep("rank");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const cost = tap ?? (isClassroom && step >= 2);
  const rows = [["检索没命中", 43, 18], ["工具报错", 22, 12], ["答非所问", 20, 10], ["陷入循环", 15, 60]] as const;
  return (
    <Frame slideId="rank" eyebrow="一千条失败的，贴完标签" title={cost ? "按花的钱排，换人了" : "按条数排，检索第一"}>
      <div className="two-way" role="group" aria-label="按什么排"><button type="button" data-sweep className={cost ? "" : "on"} aria-pressed={!cost} onClick={() => setTap(false)}>占了多少条</button><button type="button" data-sweep className={cost ? "on" : ""} aria-pressed={cost} onClick={() => setTap(true)}>花了多少钱</button></div>
      <Bars max={62} className="rank-bars" rows={[...rows].sort((a, b) => cost ? b[2] - a[2] : b[1] - a[1]).map(([name, n, c]) => ({ name, value: cost ? c : n, text: `${cost ? c : n}%`, tone: name === "陷入循环" ? "coral" as const : name === "检索没命中" ? "sky" as const : "sunshine" as const }))} />
      <p className={`foot-line ${show(step, 4)}`}>标签也会贴错，<span className="marker">抽几十条核对一下</span></p>
    </Frame>
  );
}

const ATTR = [
  { n: "调用了查订单工具", bad: 88, ok: 86, say: "88% 看着吓人，可正常的也有 86%。大家都这样，不算线索。" },
  { n: "客户用中文", bad: 64, ok: 63, say: "两边几乎一样，跳过。" },
  { n: "从手机 App 进来", bad: 11, ok: 10, say: "差一个点，可能只是碰巧。" },
  { n: "来自租户 A", bad: 79, ok: 12, say: "正常的里只占 12%，失败的里占了 79%。就查它。" }
];
function CohortSlide() {
  const step = useStep("cohort");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (!isClassroom ? null : step >= 3 ? 3 : step >= 2 ? 0 : null);
  return (
    <Frame slideId="cohort" eyebrow="第四步 · 对比两群" title="哪一行，两边差得最多？" compact>
      <div className="attr">
        <p className="attr-head"><span>这一群里，有多少</span><b>检索没命中的 430 条</b><b>正常的 200 条</b></p>
        {ATTR.map((a, i) => <button key={a.n} type="button" data-sweep className={`${at === i ? "on" : ""} ${at === 3 && i === 3 ? "hit" : ""}`} aria-pressed={at === i} onClick={() => setTap(i)}><span>{a.n}</span><i><u className="c-bad" style={{ width: `${a.bad}%` }} /><b>{a.bad}%</b></i><i><u className="c-ok" style={{ width: `${a.ok}%` }} /><b>{a.ok}%</b></i></button>)}
        <p className="attr-say" role="status">{at === null ? "别看谁最高，看谁两边不一样" : ATTR[at].say}</p>
      </div>
    </Frame>
  );
}

const MIX = {
  len: { tab: "只看长短", rows: [["长对话", 7.3, "10,000 条"], ["短对话", 1.7, "10,000 条"]] as [string, number, string][], say: "7.3% 对 1.7%，是对话太长惹的祸？" },
  both: { tab: "长短一样，再比客户端", rows: [["长 · 旧客户端", 8, "9,000 条"], ["长 · 新客户端", 1, "1,000 条"], ["短 · 旧客户端", 8, "1,000 条"], ["短 · 新客户端", 1, "9,000 条"]] as [string, number, string][], say: "长短一样时，差的是客户端。长对话里，九成是旧的" }
};
function ConfoundSlide() {
  const step = useStep("confound");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"len" | "both" | null>(null);
  const k = tap ?? (isClassroom && step >= 2 ? "both" : "len");
  return (
    <Frame slideId="confound" eyebrow="差得多，还不一定是原因" title={k === "len" ? "长对话，失败率是短的四倍" : "凶手换人了"} compact>
      <div className="two-way" role="group" aria-label="怎么切"><button type="button" data-sweep className={k === "len" ? "on" : ""} aria-pressed={k === "len"} onClick={() => setTap("len")}>{MIX.len.tab}</button><button type="button" data-sweep className={k === "both" ? "on" : ""} aria-pressed={k === "both"} onClick={() => setTap("both")}>{MIX.both.tab}</button></div>
      <Bars max={9} className="mix-bars" rows={MIX[k].rows.map(([name, v, n]) => ({ name, value: v, text: `${v}% · ${n}`, tone: v > 5 ? "coral" as const : "mint" as const }))} />
      <p className="dim-say" role="status" key={k}>{MIX[k].say}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="昨天一整天的数据" title="哪个版本、哪个租户，出了事？" compact>
      <div className="twotab">
        <Grid head={["版本", "请求", "拒绝"]} rows={[["v21", "18,000", "450"], ["v22（灰度）", "2,000", "340"]]} />
        <Grid head={["v22 按租户", "请求", "拒绝"]} rows={[["租户 A", "1,200", "330"], ["其他租户", "800", "10"]]} />
      </div>
      <SheetMaker practiceId="table" storeKey="table" title="我的分析" doneTitle="可以去翻记录了" next="明天把你们自己的记录，按版本和租户各切一刀看看。"
        sample={{ rate: "17%，老版本是 2.5%", who: "租户 A，27.5% 被拒；别人才 1.25%", pick: "租户 A 被拒的 15 条，加同租户正常的 5 条", ask: "那一轮，它看到了什么", mine: "v22 里租户 A 被拒的，看它的系统提示和文档" }}
        fields={[
          { id: "rate", name: "新版拒绝率", ask: "v22 的拒绝率是多少？", picks: [{ t: "3.4%", no: "这是除以了 10,000。v22 一共 2,000 次，再按一遍。" }, { t: "17%，老版本是 2.5%" }] },
          { id: "who", name: "集中在谁", ask: "问题集中在谁身上？", picks: [{ t: "所有租户都差不多", no: "其他租户 800 次才拒了 10 次。" }, { t: "租户 A，四次里有一次多被拒" }] },
          { id: "pick", name: "翻哪些", ask: "这二十条，怎么挑？", picks: [{ t: "v22 里随机二十条", no: "多数是正常的，又要碰运气。" }, { t: "租户 A 被拒的 15 条，加正常的 5 条做对照" }] },
          { id: "ask", name: "先问哪句", ask: "打开第一条，先问什么？", picks: [{ t: "模型是不是变笨了", no: "先别怪它，先看它手里拿着什么。" }, { t: "那一轮，它看到了什么" }] },
          { id: "mine", name: "我的猜测", ask: "你猜，租户 A 跟别人差在哪？", hint: "写一个你会去核对的东西。", min: 4, place: "比如：它刚导入了一批新文档" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="翻记录的时候，别这么干" tone="night">
      <Traps step={useStep("verify")} items={[
        { say: "随机抽，最公平", fix: "看整体用随机，找毛病要偏心", note: "出错、点踩、特别慢的，全留下" },
        { say: "从第一轮开始，一轮轮读", fix: "从后往前，找头一个不对的", note: "再摆出那一轮的输入" },
        { say: "读了三条，都是检索的锅", fix: "三条不算数", note: "先分组，数一数占多少" },
        { say: "榜单出来了，照着修", fix: "先核对标签", note: "抽几十条，对着原文看一遍" }
      ]} />
    </Frame>
  );
}

function ExamSlide() {
  return (
    <Frame slideId="exam" eyebrow="考试怎么考这一块" title="题干里看到这句，往哪儿想？">
      <Cases from={1} step={useStep("exam")} items={[
        { tab: "only have time to read a few dozen", tag: "人读不过来", big: "先分组，再偏着抽", text: "“读得更多”“随机抽一批”，都是陷阱。", tone: "mint" },
        { tab: "must keep every failed trace", tag: "坏的一条不能漏", big: "尾部抽样 tail-based", text: "头部抽样做决定时，还不知道它会不会坏。", tone: "sky" },
        { tab: "estimate the real failure rate", tag: "要算真实比例", big: "按留下的比例还原", text: "偏着抽的样本，不能直接除。", tone: "sunshine" },
        { tab: "what should you inspect first", tag: "只给一条 trace", big: "头一个不对的那轮，看它的输入", text: "换模型、改提示词，都太早了。", tone: "coral" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="一条怎么读，一堆怎么挑" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <AnatSlide key="anat" />, <BackSlide key="back" />, <SawSlide key="saw" />, <ToolSlide key="tool" />, <LoopSlide key="loop" />, <CostSlide key="cost" />,
  <FunnelSlide key="funnel" />, <GroupSlide key="group" />, <SampleSlide key="sample" />, <HeadTailSlide key="headtail" />, <WeightSlide key="weight" />,
  <Check key="check" title="只能读几十条，怎么找？" />, <WhySlide key="why" />, <LabelSlide key="label" />, <RankSlide key="rank" />, <CohortSlide key="cohort" />, <ConfoundSlide key="confound" />,
  <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <ExamSlide key="exam" />, <WrapSlide key="wrap" />
];
