import { useState } from "react";

import { Cases, Check, CodeStage, Cover, Dial, Grid, Sheet, SheetMaker, Sorter, Track, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows while the teacher talks, until the learner moves it. */
function useOwn<T>(step: number, demo: T): [T, (v: T) => void] {
  const { isClassroom } = useLesson();
  const at = isClassroom ? step : 0;
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === at ? own.v : demo, (v) => setOwn({ v, step: at })];
}
const walk = (step: number, plan: number[]) => plan[Math.max(0, Math.min(plan.length - 1, step))];
function Pick({ label, names, at, pick }: { label: string; names: string[]; at: number; pick: (n: number) => void }) {
  return <div className={`pick n${names.length}`} role="group" aria-label={label}>{names.map((n, i) => <button key={n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}>{n}</button>)}</div>;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["排队", "第一个字", "p95", "缓存检查点", "轮数", "工具"]} title={<>马上就来，<br />来了吗？</>} lead="考点 6.2 · Latency Engineering"
    pts={[["拆开", "慢在哪一段"], ["对上", "哪一招管哪一段"], ["盯住", "最慢的那一批人"]]}
    art={<Sheet tone="sky" head="退款单" tag="60 秒" rows={[["0.4 秒", "好的，我来看看"], ["10 秒", "马上就好"], ["40 秒", "马上就好"]]} stamp="还没好" />} />;
}

const LEFT: [number, string][] = [[0.4, "好的，我来看看"], [8, "正在查订单"], [20, "正在查政策"], [35, "正在算金额"], [48, "再确认一下"], [60, "退好了"]];
const RIGHT: [number, string][] = [[3, "退款单收到"], [10, "订单和政策都查了"], [20, "退好了"]];
function RaceSlide() {
  const step = useStep("race");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const t = own ?? (!isClassroom ? 0 : step >= 2 ? 24 : step >= 1 ? 1 : 0);
  const lane = (name: string, says: [number, string][], cls: string) => { const seen = says.filter(([at]) => t >= at); const end = t >= says[says.length - 1][0]; return <div className={`racer ${cls} ${end ? "done" : ""}`}><small>{name}</small><b>{seen.length ? seen[seen.length - 1][1] : "……"}</b><i aria-hidden><u style={{ width: `${Math.min(100, (t / says[says.length - 1][0]) * 100)}%` }} /></i></div>; };
  return (
    <Frame slideId="race" eyebrow="同一张退款单" title={t < 0.4 ? "两边一起开始" : t < 3 ? "左边先开口了" : t < 20 ? "都在忙" : t < 60 ? "右边干完了，左边还在看" : "左边终于也好了"} tone="night">
      <div className="racers">{lane("左边的助手", LEFT, "l")}{lane("右边的助手", RIGHT, "r")}</div>
      <div className="clock"><Dial label="过了" unit="秒" min={0} max={60} value={t} onChange={setOwn} /></div>
      <p className={`foot-line ${show(step, 3)}`}>有人守着屏幕，看第一个字；交代完就走的，<span className="marker">看什么时候干完</span></p>
    </Frame>
  );
}

const SEGS: [string, number, string][] = [["排队", 0.3, "coral"], ["等第一个字", 2.4, "sunshine"], ["往外写 1,500 个 token", 30, "sky"]];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const cut = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? 0 : step === 2 ? 1 : 2);
  const total = SEGS.reduce((s, [, v], i) => s + (i === cut ? v / 2 : v), 0);
  return (
    <Frame slideId="three" eyebrow="总时间 = 排队 + 等第一个字 + 往外写" title={cut === null ? "一共 32.7 秒，去哪儿了？" : `砍一半，省了 ${(32.7 - total).toFixed(cut === 0 ? 2 : cut === 1 ? 1 : 0)} 秒`}>
      <div className="seg-bar" aria-hidden>{SEGS.map(([n, v, c], i) => <i key={n} className={`t-${c}`} style={{ width: `${((i === cut ? v / 2 : v) / 32.7) * 100}%` }} />)}</div>
      <div className="seg-keys">{SEGS.map(([n, v, c], i) => <button key={n} type="button" data-sweep className={`t-${c} ${i === cut ? "on" : ""}`} aria-pressed={i === cut} onClick={() => setTap(i === cut ? null : i)}><small>{n}</small><b>{i === cut ? v / 2 : v} 秒</b><span>{i === cut ? "砍了一半" : "砍一半试试"}</span></button>)}</div>
      <p className="foot-line" role="status">{cut === null ? "先别动手，先看谁占得多" : cut === 0 ? "谁都没感觉" : cut === 1 ? "好一点点，可整条还是要半分钟" : <>力气要花在<span className="marker">最长的那段</span></>}</p>
    </Frame>
  );
}

/* 同样十二个请求，一秒只放行四个 */
const JAM = [[4, 8], [4, 4], [0, 0], [4, 0]], PACED = [[4, 0], [4, 0], [4, 0], [0, 0]];
function QueueSlide() {
  const step = useStep("queue");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 1]));
  return (
    <Frame slideId="queue" eyebrow="第一段 · 排队" title={at ? "匀着发，一次也没被退回" : "一窝蜂，被退回了 12 次"}>
      <Pick label="怎么发" names={["12 个一起发", "自己匀着发"]} at={at} pick={pick} />
      <div className="jam" key={at}>{(at ? PACED : JAM).map(([ok, no], i) => <div key={i}><small>第 {i + 1} 秒</small><p aria-hidden>{Array.from({ length: ok }, (_, k) => <i key={`o${k}`} className="ok" />)}{Array.from({ length: no }, (_, k) => <i key={`n${k}`} className="no" />)}</p><b>{ok ? `进去 ${ok} 个` : at ? "已经发完了" : "都在外面等"}{no ? `，退回 ${no} 个` : ""}</b></div>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>堵车的时候，<span className="marker">聊天的先走，夜里的活改走批处理</span></p>
    </Frame>
  );
}

const CKPT = [
  { tab: "没标", title: "每次都从头读 14,000 个 token", read: "14,000", say: "昨天读过的政策，今天又读一遍" },
  { tab: "标在工单后面", title: "标错了地方，一次也没用上", read: "14,000", say: "每张工单都不一样，存下来的那份没人能用" },
  { tab: "标在政策后面", title: "只剩这张工单要重新读", read: "2,000", say: "前面 12,000 个一字没变，直接接着用" },
  { tab: "上班前热一遍", title: "第一位客户，也不用等", read: "2,000", say: "先发一个 max_tokens: 0 的请求，只存，不写" }
];
function CkptSlide() {
  const step = useStep("ckpt");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 2, 2, 3]));
  const c = CKPT[at];
  const flag = <p className="ckpt-flag" key={at}>检查点 cache_control</p>;
  return (
    <Frame slideId="ckpt" eyebrow="第二段 · 缓存检查点" title={c.title} compact>
      <Pick label="检查点标在哪" names={CKPT.map((x) => x.tab)} at={at} pick={pick} />
      <div className="ckpt">
        <div className="ckpt-stack"><p className={at >= 2 ? "kept" : ""}><span>工具说明</span><b>3,000</b></p><p className={at >= 2 ? "kept" : ""}><span>规则和退款政策</span><b>9,000</b></p>{at >= 2 && flag}<p className="fresh"><span>这一张工单</span><b>2,000</b></p>{at === 1 && flag}</div>
        <div className="ckpt-read" role="status" key={at}><small>这一次要重新读</small><b>{c.read}</b><span>{c.say}</span></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>默认只存五分钟，用一次续一次。<span className="marker">只让第一个字变早，写字没变快</span></p>
    </Frame>
  );
}

const LEVELS = [
  { tab: "低 low", title: "想得少，开口早", who: "查物流到哪了", bars: [12, 30, 18], say: "答案就在那儿，查到了念出来就行" },
  { tab: "中 medium", title: "想一会儿，再开口", who: "写一条退款回复", bars: [42, 48, 45], say: "要对照政策，也要把话说圆" },
  { tab: "高 high", title: "想很久，客户也等很久", who: "三方扯皮的退款纠纷", bars: [92, 66, 80], say: "答错了更麻烦，这时候等一等是值得的" }
];
function EffortSlide() {
  const step = useStep("effort");
  const [at, pick] = useOwn(step, walk(step, [1, 2, 0, 0]));
  const v = LEVELS[at];
  return (
    <Frame slideId="effort" eyebrow="第二段 · effort，让它想多久" title={v.title} tone="night">
      <Pick label="effort 档位" names={LEVELS.map((x) => x.tab)} at={at} pick={pick} />
      <div className="eff"><div className="eff-bars">{["开口前想", "写出来的字", "调工具"].map((n, i) => <p key={n}><span>{n}</span><i><u style={{ width: `${v.bars[i]}%` }} /></i></p>)}</div>
        <div className="eff-who" key={at} role="status"><small>适合这种工单</small><b>{v.who}</b><span>{v.say}</span></div></div>
      <p className={`foot-line ${show(step, 3)}`}>调低之前先跑评估；<span className="marker">一段对话中间别换档，缓存可能作废</span></p>
    </Frame>
  );
}

function WriteSlide() {
  return (
    <Frame slideId="write" eyebrow="第三段 · 往外写" title="30 秒都在写字，怎么短下来？">
      <Cases from={1} step={useStep("write")} items={[
        { tab: "请它写短一点", tag: "1,500 → 600 个 token", big: "30 秒，变成 12 秒", text: "“两段话以内，别复述工单。”整条从 32.7 秒降到 14.7 秒。", tone: "mint" },
        { tab: "把输出上限砍到 600", tag: "max_tokens", big: "它不会写短，它会写一半", text: "“您的退款将在……”到这儿就断了。", tone: "coral" },
        { tab: "换更快的小模型", tag: "Claude Haiku 5.5 这一类", big: "写得快，想得没那么深", text: "先跑评估，答案没变差，才换。", tone: "sunshine" },
        { tab: "打开快速模式", tag: "fast mode", big: "写字最高快到 2.5 倍", text: "模型没换，价钱更贵。第一个字，不会更早。", tone: "sky" }
      ]} />
    </Frame>
  );
}

const BLANK = [
  { tab: "换成批处理", say: "客户连第一个字都等不到了", w: 100, t: 0, note: "大多一小时内，最久 24 小时" },
  { tab: "调大输出上限", say: "开头一样白，后面可能写得更长", w: 30, t: 66, note: "" },
  { tab: "加上重试", say: "没有失败，就没有东西可重试", w: 30, t: 36, note: "" },
  { tab: "开启流式", say: "总时间没变，字早早就来了", w: 7, t: 59, note: "" }
];
function BlankSlide() {
  const step = useStep("blank");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 2, 3]));
  const b = BLANK[at];
  const lane = (name: string, w: number, t: number, note = "") => <div className="lane2"><small>{name}</small><p><i className="white" style={{ width: `${w}%` }}>{note || (w > 12 ? "白屏" : "")}</i>{t > 0 && <i className="ink" style={{ width: `${t}%` }}>出字</i>}</p></div>;
  return (
    <Frame slideId="blank" eyebrow="刚才那四个办法" title={b.say}>
      <Pick label="试哪个办法" names={BLANK.map((x) => x.tab)} at={at} pick={pick} />
      <div className="lanes2">{lane("原来", 30, 36)}<div key={at}>{lane("改完", b.w, b.t, b.note)}</div></div>
    </Frame>
  );
}

const LINES = ["您的退款已经提交。", "金额 58 元，", "三到五个工作日，", "原路退回。"];
function StreamSlide() {
  const step = useStep("stream");
  const { isClassroom } = useLesson();
  const [sent, setGo] = useState(0);
  const go = sent || (isClassroom && step >= 1 ? 1 : 0);
  const phone = (live: boolean) => <div className={`pal ${live ? "live" : ""}`}><small>{live ? "边写边出" : "写完再出"}</small><div key={go}>{go > 0 && LINES.map((l, i) => <p key={l} style={{ animationDelay: live ? `${0.5 + i * 1.1}s` : "4s" }}>{l}</p>)}{go > 0 && !live && <em>……</em>}</div></div>;
  return (
    <Frame slideId="stream" eyebrow="同一个回复，都要四秒" title="你更愿意等哪一个？">
      <div className="pals">{phone(false)}{phone(true)}<div className="send"><button type="button" className="big-btn" data-sweep onClick={() => setGo(go + 1)}>{go ? "再发一次" : "发送"}</button><p>{go ? "同时写完，一秒没省" : "按下去，别眨眼"}</p></div></div>
      <p className={`foot-line ${show(step, 3)}`}>开了流式还是白屏？<span className="marker">它还在读、还在想，回去压第二段</span></p>
    </Frame>
  );
}

/* 二十个人，加起来 60 秒，平均正好 3 秒 */
const WAITS = [1.1, 1, 1.2, 1.1, 1.3, 0.9, 20, 1.2, 1.1, 1, 1.2, 1.1, 1.3, 20, 1, 1.1, 1.2, 1, 1.1, 1.1];
const SORTED = [...WAITS].sort((a, b) => a - b);
function TailSlide() {
  const step = useStep("tail");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 2, 2]));
  const list = at === 2 ? SORTED : WAITS;
  return (
    <Frame slideId="tail" eyebrow="二十个人，平均 3 秒" title={["这条线，多好看", "有两个人，等了 20 秒", "第十九个：p95 是 20 秒"][at]} tone="night">
      <div className={`waits ${at ? "open" : ""}`} aria-hidden>{list.map((w, i) => <i key={i} className={`${w > 10 ? "slow" : ""} ${at === 2 && i === 18 ? "mark" : ""}`} style={{ height: `${((at ? w : 3) / 20) * 100}%` }} />)}</div>
      <div className="act-row"><Pick label="怎么看" names={["只看平均", "拆开看", "从快到慢排队"]} at={at} pick={pick} /><p className={show(step, 3)}>告警对着 p95 或 p99</p></div>
    </Frame>
  );
}

const SLOW = [["41.7 秒", "1,950", "租户 A", "贴了一大段日志"], ["40.7 秒", "1,900", "租户 C", "贴了一大段日志"], ["39.7 秒", "1,850", "租户 B", "贴了一大段日志"], ["14.7 秒", "600", "租户 B", "只有几句话"], ["12.7 秒", "500", "租户 A", "只有几句话"]];
function SlowestSlide() {
  const step = useStep("slowest");
  const [at, pick] = useOwn(step, walk(step, [0, 0, 1, 1]));
  return (
    <Frame slideId="slowest" eyebrow="写回复这条请求：平均 15 秒，p95 是 41 秒" title={at ? "慢的三条，都贴了日志" : "慢的三条，像哪家客户的问题？"} compact>
      <Pick label="按哪一列看" names={["看是哪家客户", "看工单里有什么"]} at={at} pick={pick} />
      <Grid className={`slowest ${at ? "found" : ""}`} head={["用了多久", "写了多少 token", at ? "工单里有什么" : "哪家客户"]} rows={SLOW.map((r) => [r[0], r[1], at ? r[3] : r[2]])} lit={[0, 1, 2]} />
      <p className={`foot-line ${show(step, 3)}`}>不用给所有请求提速，<span className="marker">一句“别复述日志”，先治这一撮</span></p>
    </Frame>
  );
}

function TurnsSlide() {
  const step = useStep("turns");
  const { isClassroom } = useLesson();
  const [[both, pre, one], setOwn] = useOwn<[boolean, boolean, boolean]>(step, [isClassroom && step >= 1, isClassroom && step >= 3, isClassroom && step >= 4]);
  const trips = [...(pre ? [] : [["拿客户资料"]]), ...(both ? [["查订单", "查政策"]] : [["查订单"], ["查政策"]]), ...(one ? [["算好金额并退款"]] : [["算金额"], ["发起退款"]]), ["写回复"]];
  const tick = (on: boolean, text: string, next: [boolean, boolean, boolean]) => <button type="button" data-sweep className={`tick ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setOwn(next)}>{text}</button>;
  return (
    <Frame slideId="turns" eyebrow="一趟 = 想 2 秒 + 工具 1.5 秒" title={`跑 ${trips.length} 趟，${trips.length * 3.5} 秒`}>
      <div className="trips">{trips.map((t, i) => <div key={t.join()} className={`t-${(["coral", "sky", "sunshine", "mint", "bubblegum", "coral"] as const)[i]}`}><small>第 {i + 1} 趟</small>{t.map((x) => <b key={x}>{x}</b>)}</div>)}</div>
      <div className="act-row">{tick(both, "订单政策一起查", [!both, pre, one])}{tick(pre, "资料提前给它", [both, !pre, one])}{tick(one, "两步并成一个工具", [both, pre, !one])}</div>
      <p className={`foot-line ${show(step, 5)}`}>后一步要用前一步的结果，<span className="marker">就得排队</span></p>
    </Frame>
  );
}

const TOOL = [
  { tab: "一个一个查", sec: "9 秒", say: "6 张订单，每张 1.5 秒，一张等一张", at: [0, 1, 2, 3, 4, 5], w: [1, 1, 1, 1, 1, 1], unit: 6 },
  { tab: "六张一起查", sec: "1.5 秒", say: "互相不等，一张的时间，六张都回来了", at: [0, 0, 0, 0, 0, 0], w: [1, 1, 1, 1, 1, 1], unit: 6 },
  { tab: "有一张卡住", sec: "60 秒", say: "五张早回来了，全在等第四张", at: [0, 0, 0, 0, 0, 0], w: [1, 1, 1, 6, 1, 1], unit: 6 },
  { tab: "加上超时", sec: "3 秒", say: "第四张 3 秒没回就不等，告诉模型它没查到", at: [0, 0, 0, 0, 0, 0], w: [1, 1, 1, 2, 1, 1], unit: 6 }
];
function ToolSlide() {
  const step = useStep("slow");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 2, 3, 3]));
  const t = TOOL[at];
  return (
    <Frame slideId="slow" eyebrow="工具这一段，跟模型快不快没关系" title={`查 6 张订单，用了 ${t.sec}`} tone="night">
      <Pick label="怎么查" names={TOOL.map((x) => x.tab)} at={at} pick={pick} />
      <div className="calls6" aria-hidden key={at}>{t.w.map((w, i) => <p key={i}><small>订单 {i + 1}</small><i><u className={at >= 2 && i === 3 ? "stuck" : ""} style={{ marginLeft: `${(t.at[i] / t.unit) * 100}%`, width: `${(w / t.unit) * 100}%` }}>{i === 3 && at === 2 ? "还没回来……" : i === 3 && at === 3 ? "不等了" : ""}</u></i></p>)}</div>
      <p className="dim-say" role="status">{step >= 4 && at === 3 ? "常查又不常变的，比如退款政策，存一份再用" : t.say}</p>
    </Frame>
  );
}

const TRADE = [["缓存固定的开头", "更快", "更省", "开头一个字都不能变"], ["批处理", "更慢", "更省", "大多一小时内，最久 24 小时"], ["快速模式", "更快", "更贵", "只快在往外写那一段"], ["工具并行", "更快", "可能多花", "有时会多查一些用不上的"]];
function TradeSlide() {
  const step = useStep("trade");
  const { isClassroom } = useLesson();
  const [at, pick] = useOwn(step, isClassroom && step >= 4 ? step - 4 : -1);
  const lit = at === 0 ? [0, 2, 3] : at === 1 ? [0, 1] : isClassroom ? [Math.min(step, 3)] : undefined;
  return (
    <Frame slideId="trade" eyebrow="时间和钱，有时一起省，有时只能选一个" title={at === 0 ? "有人在等：可以多花一点" : at === 1 ? "没人在等：先把钱省下来" : "这几招，快了多少，贵了多少？"} compact>
      <Grid className="trade" head={["办法", "时间", "花钱", "留意"]} rows={TRADE.map((r) => r.map((c, i) => i === 1 || i === 2 ? <em key={i} className={/省|更快/.test(c) ? "good" : "cost"}>{c}</em> : c))} lit={lit} />
      <div className="trade-ask"><span>题目说的是</span><Pick label="题目的约束" names={["5 秒内必须回", "明早前给就行"]} at={at} pick={pick} /></div>
    </Frame>
  );
}

function OnceSlide() {
  return (
    <Frame slideId="once" eyebrow="改完了，怎么证明是它的功劳" title="一次只动一段">
      <Track step={useStep("once")} items={[
        { short: "先记下", big: "改之前，每一段用了几秒", text: "还有一样别忘：答案有多好。没有改之前的数，后面全是感觉。", art: <div className="snap"><p><span>p95</span><b>41 秒</b></p><p><span>评估</span><b>92 分</b></p></div> },
        { short: "动一处", big: "只加一句：别复述日志", text: "缓存、流式、并行，先都别碰。", art: <div className="snap one"><p><span>改了</span><b>1 处</b></p></div> },
        { short: "再跑一遍", big: "拿同一批请求，重新量", text: "换了一批请求，就不知道是改得好，还是题目变简单了。", art: <div className="snap"><p><span>p95</span><b>17 秒</b></p><p><span>评估</span><b>92 分</b></p></div> },
        { short: "再决定", big: "快了，答案也没变差，才留下", text: "快了可是分数掉了，就退回去。", art: <div className="snap ok"><p><span>留下</span><b>✓</b></p></div> }
      ]} />
    </Frame>
  );
}

function HabitSlide() {
  return (
    <Frame slideId="habit" eyebrow="同事提了六个主意" title="是真快了，还是看着快？" compact>
      <Sorter label="这个主意" bins={[{ id: "real", name: "真的早做完", tone: "mint" }, { id: "feel", name: "只是没那么难等", tone: "sunshine" }, { id: "none", name: "白忙一场", tone: "coral" }]} items={[
        { text: "让它先回一句“好的，我来看看”，再去查订单", to: "feel", chip: "先应一声", why: "第一个字早了，退款还是那么久才办完。", no: { real: "办完退款的时间，一秒也没少。", none: "客户知道有人在办，心里会踏实一点。" } },
        { text: "写回复要 32.7 秒，先把排队的 0.3 秒降到零", to: "none", chip: "排队降零", why: "占比不到 1%，降到零也没人感觉得到。", no: { real: "省是省了，0.3 秒。", feel: "0.3 秒，谁也感觉不到。" } },
        { text: "查订单和查政策，放进同一轮一起查", to: "real", chip: "一起查", why: "少跑一趟，想的时间和工具的时间都省了。", no: { feel: "它真的少跑了一趟。", none: "一趟三秒半呢，真省了。" } },
        { text: "聊天窗口打开流式，边写边出", to: "feel", chip: "开流式", why: "总时间没变，可他一直有字可读。", no: { real: "写完的时间，跟原来一样。", none: "他不用盯着白屏了，这很值。" } },
        { text: "嫌它写得长，把 max_tokens 从 1,500 砍到 600", to: "none", chip: "硬砍上限", why: "时间是短了，可客户收到半句话，还得重来。", no: { real: "停得早，可没写完，这不叫做完。", feel: "收到半句话，他更难受。" } },
        { text: "夜里没人等的汇总，打开快速模式", to: "none", chip: "夜里加速", why: "早十分钟没人看见，钱倒是多花了。", no: { real: "是早了一点，可没有一个人在等它。", feel: "夜里没人在等。" } }
      ]} end={<>先问有没有人在等，<br />再问慢的是哪一段。</>} />
    </Frame>
  );
}

const STEMS = `The screen stays blank for several seconds.
The reply is long and keeps streaming.
The agent makes eight tool calls in a row.
Requests hit 429 at peak hours.
Average latency is 3 s, but p95 is 20 s.
Results are needed by the next morning.`;
function StemSlide() {
  return (
    <Frame slideId="stem" eyebrow="题干里的这几句英文" title="看到它，先想到哪一段？">
      <CodeStage step={useStep("stem")} title="exam stems" code={STEMS} notes={[
        { lines: [1, 1], big: "blank：第一个字", text: "流式、缓存检查点、调低 effort。" },
        { lines: [2, 2], big: "long reply：往外写", text: "要求写短。流式已经开着了，再选它没用。" },
        { lines: [3, 3], big: "tool calls：轮数", text: "并行、预取、合并工具。" },
        { lines: [4, 4], big: "429：排队", text: "自己匀着发，提前算额度。马上重试会更堵。" },
        { lines: [5, 5], big: "p95：慢的那一撮", text: "目标和告警对着 p95，再去看慢的有什么共同点。" },
        { lines: [6, 6], big: "by morning：不急", text: "批处理，省钱。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="后台任务 · 排队 5 + 第一个字 3 + 写 1,800 个 token 36 秒" title="44 秒，你来开刀" compact>
      <SheetMaker practiceId="latency" storeKey="latency" title="开刀方案" doneTitle="可以动刀了" next="一次只下一刀。每动一处，重新掐一次表，记下省了几秒。"
        sample={{ big: "往外写的 36 秒，占八成", cut: "要求简洁，别复述输入，大概 600 个 token", left: "12 秒", queue: "自己匀着发，高峰前算好额度", stream: "先不开，后台任务没人盯着看", first: "能缩短，缩多少要实测", watch: "p95 的完成时间，因为它是后台任务，没人等第一个字" }}
        fields={[
          { id: "big", name: "第一刀", ask: "先动哪一段？", picks: [{ t: "排队的 5 秒", no: "全没了，也才省 5 秒。旁边躺着 36 秒呢。" }, { t: "往外写的 36 秒" }] },
          { id: "cut", name: "怎么砍", ask: "1,800 个 token，怎么变短？", picks: [{ t: "max_tokens 直接砍到 600", no: "它不会写短，它会写一半。" }, { t: "要求简洁，别复述输入，写 600 左右" }] },
          { id: "left", name: "砍完还剩", ask: "写 600 个 token，一秒 50 个，要几秒？", picks: [{ t: "12 秒" }, { t: "24 秒", no: "那是省下来的。还剩几秒？" }] },
          { id: "first", name: "第一个字", ask: "规则部分标上检查点，那 3 秒会怎样？", picks: [{ t: "会缩短，缩多少要实测" }, { t: "直接写：省 2 秒", no: "这个 2 是哪儿来的？没量过的数，别写进方案。" }] },
          { id: "queue", name: "排队", ask: "高峰老撞 429，那 5 秒怎么办？", picks: [{ t: "失败了马上再发，多发几次", no: "门口已经堵了，你还往里挤。" }, { t: "自己匀着发，高峰前算好额度" }] },
          { id: "stream", name: "流式", ask: "要不要开流式？", picks: [{ t: "开，总时间能短一截", no: "总时间一秒没少。" }, { t: "先不开，后台任务没人盯着看" }] },
          { id: "watch", name: "我盯的数", ask: "以后天天盯哪个数？为什么？", hint: "写上分位数，比如 p95。", min: 6, place: "比如：p95 的完成时间，因为……" }
        ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="慢了，先拆开再动手" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <RaceSlide key="race" />, <ThreeSlide key="three" />, <QueueSlide key="queue" />, <CkptSlide key="ckpt" />, <EffortSlide key="effort" />, <WriteSlide key="write" />,
  <Check key="check" title="屏幕白了好几秒" />, <BlankSlide key="blank" />, <StreamSlide key="stream" />, <TailSlide key="tail" />, <SlowestSlide key="slowest" />, <TurnsSlide key="turns" />, <ToolSlide key="slow" />,
  <TradeSlide key="trade" />, <OnceSlide key="once" />, <HabitSlide key="habit" />, <StemSlide key="stem" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
