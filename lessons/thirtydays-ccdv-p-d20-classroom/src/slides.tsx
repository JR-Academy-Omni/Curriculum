import { useState } from "react";

import { Cases, Check, Cover, Dial, Sheet, SheetMaker, Sorter, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows at this point of the lesson, until the learner taps something else. */
function useOwn<T>(step: number, auto: T): [T, (v: T) => void] {
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === step ? own.v : auto, (v) => setOwn({ v, step })];
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["抽样", "点踩", "灰度", "影子", "护栏", "回流"]} title={<>考场过了，<br />马路呢？</>} lead="考点 5.3 · Online Quality Measurement"
    pts={[["抽", "每天捞一点，画成线"], ["比", "新旧两版，同时跑"], ["收", "坏例子，送回题库"]]}
    art={<Sheet tone="sky" head="仪表盘" tag="今天" rows={[["报错", "0 条"], ["答错的", "没人看过"], ["客户", "忽然安静了"]]} stamp="真的好吗" />} />;
}

/* 题库里的分布，和线上这一周的分布 */
const MIX: [string, number, number][] = [["查订单", 40, 30], ["退款", 35, 30], ["改地址", 25, 18], ["合并单只退一件", 0, 15], ["其他", 0, 7]];
function SnapshotSlide() {
  const step = useStep("snapshot");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useOwn(step, isClassroom && step >= 1);
  const lit = open && (!isClassroom || step >= 2);
  return (
    <Frame slideId="snapshot" eyebrow="题库，是过去拍的一张照片" title={open ? "客户早就不照着题库问了" : "题库里考的，是这三样"} compact>
      <div className="mix">
        <p className="mix-head"><span>客户在问什么</span><b>题库里</b><b>线上这一周</b></p>
        {MIX.map(([n, a, b], i) => <p key={n} className={lit && i === 3 ? "hit" : ""}><span>{n}</span><i><u className="m-old" style={{ width: `${a * 1.7}%` }} /><b>{a}%</b></i><i><u className="m-new" style={{ width: `${open ? b * 1.7 : 0}%` }} /><b>{open ? `${b}%` : "？"}</b></i></p>)}
      </div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={open} onClick={() => setOpen(!open)}>{open ? "只看题库" : "看看线上这周"}</button><p className={show(step, 3)}>上线前靠它拦，<span className="marker">上线后得另外量</span></p></div>
    </Frame>
  );
}

const ERR = [11, 37, 58, 83], SICK = [4, 16, 22, 29, 41, 45, 53, 64, 69, 76, 88, 95];
const NET = Array.from({ length: 20 }, (_, i) => i * 5 + [4, 1, 3, 0, 2][i % 5]);
function SampleSlide() {
  const step = useStep("sample");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"err" | "all" | null>(null);
  const v = tap ?? (!isClassroom ? null : step >= 1 ? "all" : "err");
  const got = v === "err" ? ERR : v === "all" ? NET : [];
  const bad = got.filter((i) => SICK.includes(i)).length;
  return (
    <Frame slideId="sample" eyebrow="100 条真实请求" title="撒一网，捞到什么？" tone="night">
      <div className="sea">
        <div className="fish" aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={`${ERR.includes(i) ? "err" : ""} ${got.includes(i) ? "got" : ""} ${got.includes(i) && SICK.includes(i) ? "sick" : ""}`} />)}</div>
        <div className="net"><button type="button" data-sweep className={v === "err" ? "on" : ""} aria-pressed={v === "err"} onClick={() => setTap("err")}>只捞报错的</button><button type="button" data-sweep className={v === "all" ? "on" : ""} aria-pressed={v === "all"} onClick={() => setTap("all")}>什么都捞一点</button>
          <div role="status" key={v}><b>{v ? bad : "？"}</b><p>{v === null ? "先挑一张网" : v === "err" ? "条悄悄答错的。一条都没捞着" : "条状态正常，答案却是错的"}</p></div></div>
      </div>
    </Frame>
  );
}

const DAYS14 = Array.from({ length: 14 }, (_, i) => i);
const WOB = [0, 1, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, -1, 0];
type Line = { name: string; tone: string; y: number[] };
const VIEWS: { id: string; tab: string; lines: Line[]; say: string }[] = [
  { id: "all", tab: "总分", lines: [{ name: "全部", tone: "sky", y: DAYS14.map((i) => 91 + WOB[i]) }], say: "两周都在 91 上下，看着没事" },
  { id: "jump", tab: "中途换了抽法", lines: [{ name: "全部", tone: "sky", y: DAYS14.map((i) => (i < 7 ? 91 : 84) + WOB[i]) }], say: "第八天掉了 7 分。产品没变，变的是尺子" },
  { id: "route", tab: "按路由切", lines: [{ name: "别的路由", tone: "mint", y: DAYS14.map((i) => 90 + (i * 3) / 13 + WOB[i] * 0.6) }, { name: "退款", tone: "coral", y: DAYS14.map((i) => 94 - (i * 12) / 13 - WOB[i] * 0.8) }], say: "退款从 94 掉到 82，被别人的上涨盖住了" },
  { id: "cell", tab: "切得太碎", lines: [{ name: "退款 · 某一家客户", tone: "bubblegum", y: [90, 80, 100, 90, 70, 90, 100, 80, 90, 100, 70, 90, 80, 90] }], say: "一格只剩 10 条，错一条就掉 10 分" }
];
const path = (ys: number[]) => ys.map((y, i) => `${i ? "L" : "M"}${(i / 13) * 1000} ${300 - ((y - 60) / 42) * 300}`).join(" ");
function TrendSlide() {
  const [at, pick] = useFollow(useStep("trend"), 3);
  const v = VIEWS[at];
  return (
    <Frame slideId="trend" eyebrow="每天 200 条 · 同一把尺子" title="两周的分数，连成一条线" compact>
      <div className="chips" role="group" aria-label="怎么看这条线">{VIEWS.map((x, i) => <button key={x.id} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="chart"><div className="ticks" aria-hidden><span>100</span><span>80</span><span>60</span></div>
        <svg key={v.id} viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden>{[0, 1, 2].map((n) => <line key={n} x1="0" x2="1000" y1={14.3 + n * 142.8} y2={14.3 + n * 142.8} />)}{v.lines.map((l) => <path key={l.name} className={`ln-${l.tone}`} d={path(l.y)} />)}</svg></div>
      <div className="chart-foot"><p className="keys">{v.lines.map((l) => <b key={l.name} className={`t-${l.tone}`}>{l.name}</b>)}</p><p className="dim-say" role="status" key={v.id}>{v.say}</p></div>
    </Frame>
  );
}

function MetricSlide() {
  return (
    <Frame slideId="metric" eyebrow="按任务类型选指标" title="同一个助手，四种活，四把尺子">
      <Cases from={1} step={useStep("metric")} items={[
        { tab: "把工单分到对的组", tag: "分类", big: "第一次就分对的比例", text: "看多少单后来被人改派。代码就能算。", tone: "sky" },
        { tab: "起草退款回复", tag: "写作", big: "每条规定，都找得到原文", text: "校准过的评审来判，再抽一些给人看。", tone: "sunshine" },
        { tab: "一步步把退款办完", tag: "多步 agent", big: "这一单，最后办成了吗", text: "再看走了几轮，有没有越权。", tone: "mint" },
        { tab: "陪客户聊", tag: "对话", big: "问题解决了，没再回来问", text: "还要看该转人工的，转了没有。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

const PEOPLE: [string, string][] = [["用完就走", "ok"], ["太差了！", "mad"], ["用完就走", "ok"], ["用完就走", "ok"], ["挺好", "up"], ["懒得说了", "meh"], ["用完就走", "ok"], ["又答错！", "mad"], ["用完就走", "ok"], ["用完就走", "ok"]];
function SignalSlide() {
  const step = useStep("signal");
  const { isClassroom } = useLesson();
  const [all, setAll] = useOwn(step, isClassroom && step >= 1);
  return (
    <Frame slideId="signal" eyebrow="十个人用过" title={all ? "其实，七个人挺满意" : "三个人开口，两个在骂"}>
      <div className="folks">{PEOPLE.map(([t, k], i) => { const loud = k === "mad" || k === "up"; return <div key={i} className={`${loud || all ? k : "quiet"}`}><b aria-hidden>{loud ? (k === "up" ? "赞" : "踩") : all ? (k === "ok" ? "✓" : "—") : "…"}</b><span>{loud || all ? t : "没出声"}</span></div>; })}</div>
      <div className={`hints ${show(step, 2)}`}><span>嘴上没说，手上做了：</span>{["同一件事又问一遍", "转人工", "草稿被整段重写"].map((x) => <b key={x}>{x}</b>)}</div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={all} onClick={() => setAll(!all)}>{all ? "只看开口的" : "问问没出声的"}</button><p className={show(step, 3)}>当判决，不行。<span className="marker">看趋势，行。</span></p></div>
    </Frame>
  );
}

const WAYS: { tab: string; cell: string[]; big: string; text: string; tone: string }[] = [
  { tab: "这周旧，下周新", cell: ["旧旧—", "旧——", "——新", "——新"], big: "来的人，不是同一批", text: "分数变了，分不清是版本还是客人。", tone: "coral" },
  { tab: "每条消息随机", cell: ["旧新旧", "新旧新", "旧旧新", "新新旧"], big: "一个人，碰上两个助手", text: "前一句详细，后一句简短，他会糊涂。", tone: "sunshine" },
  { tab: "按客户随机，同时跑", cell: ["旧旧旧", "新新新", "旧旧旧", "新新新"], big: "人一样，时间也一样", text: "剩下的差别，才算得到版本头上。", tone: "mint" }
];
function SplitSlide() {
  const step = useStep("split");
  const [at, pick] = useFollow(step, 2, 1);
  const w = WAYS[at];
  return (
    <Frame slideId="split" eyebrow="新旧两版，客户怎么分" title="三种分法，只有一种公平" compact>
      <p className="defs"><span><b>canary 灰度</b>先给一小部分，怕出事</span><span><b>A/B 测试</b>两边同时跑，比好坏</span></p>
      <div className="chips" role="group" aria-label="怎么分">{WAYS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="split" key={at}>
        <div className="who">{["林女士", "陈先生", "青禾公司", "小周"].map((n, r) => <p key={n}><span>{n}</span>{[...w.cell[r]].map((c, i) => <i key={i} className={c === "旧" ? "v-old" : c === "新" ? "v-new" : "v-no"}>{c === "—" ? "没来" : c}</i>)}</p>)}</div>
        <div className={`split-say t-${w.tone}`} role="status"><strong>{w.big}</strong><p>{w.text}</p></div>
      </div>
    </Frame>
  );
}

/* 一天 100 条，抖动约 6 分；天数翻四倍，抖动减一半 */
const WOBBLE = (d: number) => 6 / Math.sqrt(d);
function EnoughSlide() {
  const step = useStep("enough");
  const { isClassroom } = useLesson();
  const [d, setD] = useOwn(step, !isClassroom || step < 2 ? 1 : step === 2 ? 4 : 7);
  const e = WOBBLE(d), ok = e < 2.95, x = (n: number) => ((n + 8) / 20) * 100;
  return (
    <Frame slideId="enough" eyebrow="新版每天 100 条 · 分数高了 3 分" title={ok ? "这回，抖不出来了" : "高了 3 分，也可能是它在抖"} tone="night">
      <Dial label="看了" unit="天" min={1} max={14} value={d} onChange={setD} />
      <div className="ruler"><i className={`band ${ok ? "ok" : ""}`} style={{ left: `${x(3 - e)}%`, width: `${((2 * e) / 20) * 100}%` }} /><u className="zero" style={{ left: `${x(0)}%` }} /><u className="dot" style={{ left: `${x(3)}%` }} /><span style={{ left: `${x(0)}%` }}>一样好</span><span style={{ left: `${x(3)}%` }}>+3</span></div>
      <p className="meter" role="status">{d * 100} 条，能抖 <b>±{e.toFixed(1)}</b> 分。{ok ? "带子全在右边了" : "带子还压着“一样好”"}</p>
    </Frame>
  );
}

function LinesSlide() {
  return (
    <Frame slideId="lines" eyebrow="一个主指标，几条护栏" title="停线，上线前就写好">
      <Cases from={1} step={useStep("lines")} items={[
        { tab: "看到别家客户的订单", tag: "硬线", big: "一条，就停", text: "不看比例，不等样本，马上撤回旧版。", tone: "coral" },
        { tab: "成本比旧版高过两成", tag: "护栏越线", big: "暂停放量，先查", text: "延迟、转人工、投诉，也各有一条线。", tone: "sunshine" },
        { tab: "涨了一点，样本还少", tag: "没越线", big: "继续收数据", text: "没坏，也没证明变好。按说好的天数看完。", tone: "sky" }
      ]} />
    </Frame>
  );
}

type Act = "wait" | "stop" | "grow";
const DAYS: { q: string; e: string; c: string; m: string; over?: boolean; right: Act; why: string; no: Record<string, string> }[] = [
  { q: "+1 分", e: "能抖 ±6", c: "+3%", m: "没变", right: "wait", why: "1 分远在抖动里，护栏也没碰。按说好的天数接着看。", no: { stop: "一条线都没碰，停下来查什么？", grow: "才 100 条，抖一下就有 6 分，这 1 分说明不了什么。" } },
  { q: "+2 分", e: "能抖 ±4", c: "+30%", m: "没变", over: true, right: "stop", why: "说好了最多涨两成，碰线就停。先查谁在花钱。", no: { wait: "成本已经越线了，多等一天就多花一天。", grow: "质量还没证明变好，成本先涨了三成。" } },
  { q: "+6 分", e: "能抖 ±2", c: "+4%", m: "少了一点", right: "grow", why: "看满一周，6 分比抖动大，护栏都在线内。可以放大。", no: { wait: "天数看够了，涨幅也超过抖动，不用再等。", stop: "护栏一条都没碰，没有停的理由。" } }
];
function CanarySlide() {
  const [at, setAt] = useState(0);
  const [say, setSay] = useState<{ ok: boolean; t: string } | null>(null);
  const over = at >= DAYS.length, day = DAYS[Math.min(at, 2)];
  const pick = (a: Act) => { if (a === day.right) { setSay({ ok: true, t: day.why }); setAt(at + 1); } else setSay({ ok: false, t: day.no[a] }); };
  return (
    <Frame slideId="canary" eyebrow="新版只给 5% · 每天 100 条" title={over ? "三次决定，都照着线来" : ["第一天的数字", "第二天的数字", "修好，又跑了一周"][at]} compact>
      <div className="gauges" key={Math.min(at, 2)}>
        <div className="t-sky"><small>质量 · {day.e}</small><b>{day.q}</b></div>
        <div className={day.over ? "t-coral over" : "t-mint"}><small>成本 · 最多 +20%</small><b>{day.c}</b></div>
        <div className="t-sunshine"><small>投诉 · 不许涨</small><b>{day.m}</b></div>
      </div>
      <div className="calls">{([["wait", "继续等"], ["stop", "暂停，去查"], ["grow", "放大"]] as [Act, string][]).map(([a, t]) => <button key={a} type="button" data-call={!over && a === day.right ? 1 : undefined} data-sweep disabled={over} onClick={() => pick(a)}>{t}</button>)}</div>
      {say && <p className={`reply ${say.ok ? "good" : ""}`} role="status"><b>{say.ok ? "对" : "再想想"}</b>{say.t}</p>}
    </Frame>
  );
}

function ShadowSlide() {
  const step = useStep("shadow");
  const { isClassroom } = useLesson();
  const [live, setLive] = useOwn(step, isClassroom && step === 2);
  return (
    <Frame slideId="shadow" eyebrow="影子运行" title={live ? "影子动手了！" : "影子跟着做，客户看不见"} tone="night">
      <div className="stage3">
        <div className="lane real"><small>旧版 · 回客户</small><b>退款已发起</b></div>
        <div className="inbox" role="status"><small>客户的手机</small><p>退款到账 <i>58 元</i></p><p>邮件：处理好了</p>{live && <><p className="dup">退款到账 <i>58 元</i></p><p className="dup">邮件：处理好了</p></>}{!live && <em>一切正常</em>}</div>
        <div className={`lane ghost ${live ? "live" : ""}`}><small>新版 · 影子</small><b>{live ? "真的又退了一次" : "本子上写：我想退 58 元"}</b></div>
      </div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={live} onClick={() => setLive(!live)}>{live ? "关掉影子的工具" : "打开影子的工具"}</button><p>{live ? "两封邮件，两笔钱" : isClassroom && step >= 4 ? "客户没看见，所以也没有客户的反应" : "只打分，只记录"}</p></div>
    </Frame>
  );
}

const STOPS = [["线上逮到", "只退一件，它退了整单"], ["人看一眼", "确认，真的错了"], ["进题库", "去掉隐私，写上正确答案"], ["下次发布", "同样的错，门口拦下"]];
function LoopSlide() {
  const step = useStep("loop");
  const { isClassroom } = useLesson();
  const [at, setAt] = useOwn(step, isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="loop" eyebrow="修完，别就这么扔了" title="一条坏例子的旅行">
      <div className="trip">{STOPS.map(([t, s], i) => <button key={t} type="button" data-sweep className={`t-${(["coral", "sunshine", "sky", "mint"] as const)[i]} ${i <= at ? "in" : ""} ${i === at ? "here" : ""}`} onClick={() => setAt(i)}><b>{t}</b><span>{i <= at ? s : "？"}</span></button>)}<i className={`parcel stop${at}`} aria-hidden>坏例</i></div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep onClick={() => setAt(at >= 3 ? 0 : at + 1)}>{at >= 3 ? "再来一条" : "送到下一站"}</button><p>{at >= 3 ? "题库又多了一道题" : at === 1 ? "评审也会看走眼，所以要人看" : at === 2 ? "留几道，不给调提示词的人看" : "低分的、点踩的，每周挑一批"}</p></div>
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pick" eyebrow="五招，各管一段" title="这会儿，该用哪一招？" compact>
      <Sorter label="场面" bins={[{ id: "sample", name: "抽样评分" }, { id: "signal", name: "用户信号" }, { id: "ab", name: "灰度对比" }, { id: "shadow", name: "影子运行" }, { id: "loop", name: "坏例回流" }]} items={[
        { text: "换模型，退款工单不敢让客户先试", to: "shadow", chip: "换模型", why: "客户看不见，工具不动手，先偷偷做一遍。", no: { ab: "灰度，客户就看见了。", sample: "还没上线呢，抽谁的？" } },
        { text: "新旧两版提示词，到底谁好？", to: "ab", chip: "新旧比", why: "同一时间，同样的人，各跑一部分。", no: { signal: "光听谁骂得响，比不出来。", shadow: "风险不高，直接小流量比就行。" } },
        { text: "最近这个月，质量是往上还是往下？", to: "sample", chip: "看走势", why: "每天捞一点，打分，画成线。", no: { signal: "能看个大概。要说质量，还是得打分。" } },
        { text: "想要又便宜、量又大的风向标", to: "signal", chip: "风向标", why: "点踩、追问、转人工，顺手就有。", no: { sample: "打分要花钱的。" } },
        { text: "冒出一种没见过的问法，下次别再错", to: "loop", chip: "新问法", why: "人确认，写答案，进题库。", no: { sample: "已经逮到了，接下来送它去哪儿？" } }
      ]} end={<>怕出事，先影子。过了，再灰度。<br />捡到坏的，送回题库。</>} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="新提示词上线，怎么验证？" compact>
      <SheetMaker practiceId="rollout" storeKey="rollout" title="上线验证方案" doneTitle="半夜也看得懂" next="再想一步：要是换的是底层模型，你会在灰度前面，加哪一段？"
        sample={{ main: "校准过的评审，判“忠实于政策”的比例", guard: "成本、延迟、转人工、投诉，一起看", fair: "同时跑，5% 给新版，按客户随机分", long: "看满一周，涨幅超过抖动，才下结论", back: "每周挑低分和点踩的，人确认后进题库", stop: "跨租户泄露，一条就停；成本涨过两成，暂停" }}
        fields={[
          { id: "main", name: "主指标", ask: "最想看它变好的，是哪个数？", picks: [{ t: "大家看着觉得更好", no: "大家是谁？怎么算更好？" }, { t: "校准过的评审，判“忠实于政策”的比例" }] },
          { id: "guard", name: "护栏", ask: "还有哪几个数，不许变坏？", picks: [{ t: "成本、延迟、转人工、投诉" }, { t: "质量涨了就行，别的以后看", no: "等你想起来看，账单已经到了。" }] },
          { id: "fair", name: "怎么比", ask: "新旧两版，怎么比才公平？", picks: [{ t: "这周旧版，下周新版", no: "下周要是放假呢？来的人都不一样。" }, { t: "同一时间，5% 给新版，按客户随机分" }] },
          { id: "long", name: "看多久", ask: "什么时候可以下结论？", picks: [{ t: "跑一天，涨了就算", no: "一天才 100 条，涨的那一点可能是抖的。" }, { t: "看满一周，涨幅也超过抖动" }] },
          { id: "back", name: "坏例子", ask: "路上捡到的坏例子，怎么办？", picks: [{ t: "每周人工确认，写好答案进题库" }, { t: "当场修好就行", no: "修好了，可下次谁来提醒你？" }] },
          { id: "stop", name: "停线", ask: "写一条：碰到什么，马上停？", hint: "要有具体的数或者具体的事。", min: 6, place: "比如：成本比旧版高出两成，就暂停" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="上线第一周，群里的话" title="这四句，先别点赞" tone="night">
      <Traps step={step} items={[
        { say: "质量涨了，赶紧全量", fix: "护栏看过了吗？", note: "成本、延迟、投诉，一起看" },
        { say: "才一天，就好了一个点", fix: "一天的抖动有 6 分", note: "按说好的天数看完" },
        { say: "点踩多了几个，撤吧", fix: "那是几个生气的人", note: "看比例的走势和抽样分数" },
        { say: "影子的工具开着，才真实", fix: "客户会收到两笔退款", note: "只记录想做什么，不真做" }
      ]} />
    </Frame>
  );
}

const DUEL: { tab: string; stem: [string, number?][]; big: string; text: string }[] = [
  { tab: "条件写在明面上", stem: [["A new prompt scored better offline. The team wants to "], ["limit how many customers are affected", 1], [" while "], ["comparing it with the current version", 2], [" on live traffic."]], big: "小流量灰度，两版同时跑", text: "客户可以看到，只是先少一点人看到。" },
  { tab: "两个信号打架", stem: [["After two days on 5% of traffic, faithfulness is up 2 points, "], ["within measured noise", 1], [". Escalations to humans have "], ["passed the agreed limit", 2], [". What should the team do next?"]], big: "暂停放量，先查转人工", text: "涨的还没坐实，越线的已经坐实了。" }
];
function DuelSlide() {
  const step = useStep("duel");
  const { isClassroom } = useLesson();
  const [at, pick] = useOwn(step, isClassroom && step >= 2 ? 1 : 0);
  const [open, setOpen] = useOwn(step, isClassroom && (step === 1 || step >= 3));
  const d = DUEL[at];
  return (
    <Frame slideId="duel" eyebrow="同一个考点，两道题干" title="先圈词，再选做法" compact>
      <div className="chips" role="group" aria-label="哪一道">{DUEL.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <p className="duel-stem" key={at}>{d.stem.map(([t, k], i) => k ? <mark key={i} className={k === 1 ? "k1" : "k2"}>{t}</mark> : <span key={i}>{t}</span>)}</p>
      <button type="button" data-sweep className={`duel-ans ${open ? "on" : ""}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <><strong>{d.big}</strong><span>{d.text}</span></> : <span>想好了，再点开</span>}</button>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="抽、比、收，一圈接一圈" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <SnapshotSlide key="snapshot" />, <SampleSlide key="sample" />, <TrendSlide key="trend" />, <MetricSlide key="metric" />, <SignalSlide key="signal" />,
  <SplitSlide key="split" />, <EnoughSlide key="enough" />, <LinesSlide key="lines" />, <CanarySlide key="canary" />,
  <Check key="check" title="想比一比，又不敢让客户试" />, <ShadowSlide key="shadow" />, <LoopSlide key="loop" />, <PickSlide key="pick" />,
  <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <DuelSlide key="duel" />, <WrapSlide key="wrap" />
];
