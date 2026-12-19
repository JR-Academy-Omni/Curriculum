import { useState } from "react";

import { Cases, Check, Cover, Dial, Sheet, SheetMaker, Sorter, Spotter, Track, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows while the teacher talks, until the learner moves it. */
function useOwn<T>(step: number, demo: T): [T, (v: T) => void] {
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === step ? own.v : demo, (v) => setOwn({ v, step })];
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["RPM", "ITPM", "OTPM", "令牌桶", "背压", "批处理"]} title={<>没挂，<br />就是不够用</>} lead="考点 2.2 · Scale and Throughput Management"
    pts={[["算清楚", "哪个表先到头"], ["不加额度", "先把吞吐提上去"], ["管起来", "排队、分租户、留余量"]]}
    art={<Sheet tone="sunshine" head="每分钟最多跑几次" tag="算一算" rows={[["请求数", "1,000 次"], ["输入 token", "50 次"], ["输出 token", "125 次"]]} stamp="卡在输入" />} />;
}

function Gauge({ name, pct, note }: { name: string; pct: number; note: string }) {
  const p = Math.min(100, pct);
  return (
    <div className={`gauge ${p >= 100 ? "full" : ""}`}><svg viewBox="0 0 220 130" aria-hidden><path className="g0" d="M20 115 A90 90 0 0 1 200 115" /><path className="g1" d="M20 115 A90 90 0 0 1 200 115" pathLength={100} style={{ strokeDasharray: `${p} 100` }} /><line x1="110" y1="115" x2="110" y2="46" style={{ transform: `rotate(${-90 + p * 1.8}deg)` }} /></svg><b>{name}</b><span>{p >= 100 ? "到头了，429" : note}</span></div>
  );
}
function GaugesSlide() {
  const step = useStep("gauges");
  const { isClassroom } = useLesson();
  const [n, setN] = useOwn(step, isClassroom ? [30, 30, 50, 50, 50][Math.max(0, Math.min(step, 4))] : 30);
  return (
    <Frame slideId="gauges" eyebrow="每分钟 1,000 次 · 600,000 输入 · 100,000 输出" title="三个表，哪个先到头？" tone="night">
      <Dial label="每分钟发" unit="次请求" min={10} max={130} stepBy={5} value={n} onChange={setN} />
      <div className="gauges"><Gauge name="请求数 RPM" pct={n / 10} note={`用了 ${(n / 10).toFixed(0)}%`} /><Gauge name="输入 ITPM" pct={n * 2} note={`用了 ${n * 2}%`} /><Gauge name="输出 OTPM" pct={n * 0.8} note={`用了 ${Math.round(n * 0.8)}%`} /></div>
      <p className="gauge-say" role="status">{n < 50 ? "都还有余量，继续加" : n < 125 ? "请求数才用了一点点，输入已经满了" : "这下输出也满了"}</p>
    </Frame>
  );
}

function KindsSlide() {
  return (
    <Frame slideId="kinds" eyebrow="都叫不够用，办法不一样" title="等一等，有用吗？">
      <Cases step={useStep("kinds")} items={[
        { tab: "429 · 额度用完了", tag: "最常见", big: "有用，按 retry-after 等", text: "三个表里有一个到头了，过一会儿就补回来。", tone: "sky" },
        { tab: "429 · 涨得太猛", tag: "ramp_limit_exceeded", big: "有用，但要慢慢加", text: "还没到额度，只是一下子涌得太多。", tone: "sunshine" },
        { tab: "429 · 这个月花到顶了", tag: "enforced_spend_limit_reached", big: "没用，下个月才恢复", text: "它没有 retry-after。要么提升限额，要么等到下月。", tone: "coral" },
        { tab: "529 · 过载", tag: "不是你的额度", big: "是服务那头太忙", text: "走昨天的路：退避、熔断、换备用。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

function HeadersSlide() {
  return (
    <Frame slideId="headers" eyebrow="每次响应都带着" title="哪一行在说，快没了？" tone="night">
      <Spotter title="response headers" ask="点一行，看它在说什么。" done="输入只剩 2%。现在就该放慢，别等 429。" lines={[
        { t: "ratelimit-requests-limit: 1000", miss: "这是上限，每次都一样。" },
        { t: "ratelimit-requests-remaining: 951", miss: "请求数还剩九成多，不是它。" },
        { t: "ratelimit-input-tokens-limit: 600000", miss: "输入的上限，记住它，看看还剩多少。" },
        { t: "ratelimit-input-tokens-remaining: 12000", hit: "就是它。60 万只剩 1 万 2，再来一个请求就满了。" },
        { t: "ratelimit-output-tokens-remaining: 61000", miss: "输出还有六成，先不用管。" }
      ]} />
      <p className="head-note">每一项前面，都有 <code>anthropic-</code> 开头</p>
    </Frame>
  );
}

/* 一次请求的 12,000 输入，哪些占额度 */
const USES = [
  { tab: "没有缓存", parts: [["input_tokens", 12000, true]], sum: "12,000", say: "全部占额度" },
  { tab: "头一次，写进缓存", parts: [["cache_creation", 9000, true], ["input_tokens", 3000, true]], sum: "12,000", say: "写进缓存的，照样占额度" },
  { tab: "第二次起，从缓存读", parts: [["cache_read", 9000, false], ["input_tokens", 3000, true]], sum: "3,000", say: "从缓存读的 9,000，不占额度" }
] as { tab: string; parts: [string, number, boolean][]; sum: string; say: string }[];
function CountsSlide() {
  const step = useStep("counts");
  const [at, pick] = useFollow(step, 2);
  const u = USES[at];
  return (
    <Frame slideId="counts" eyebrow="一次请求，输入 12,000 token" title="哪些算进输入额度？" compact>
      <div className="opts3" role="group" aria-label="哪一次请求">{USES.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="tokline" key={at}>{u.parts.map(([n, v, on]) => <div key={n} className={on ? "counted" : "free"} style={{ flexGrow: v }}><b>{v.toLocaleString("en-US")}</b><small>{n}</small></div>)}</div>
      <p className="tok-sum" role="status"><small>占用的输入额度</small><b>{u.sum}</b><span>{u.say}</span></p>
      <p className={`foot-line ${show(step, 3)}`}>输出只数模型真写出来的，<span className="marker">把 max_tokens 设大，不多占额度</span></p>
    </Frame>
  );
}

function CacheSlide() {
  const step = useStep("cache");
  const { isClassroom } = useLesson();
  const [hit, setHit] = useOwn(step, !isClassroom || step < 2 ? 0 : step === 2 ? 50 : step === 3 ? 100 : 90);
  const counted = 12000 - 90 * hit;
  const input = Math.floor(600000 / counted), out = 125, best = Math.min(input, out);
  return (
    <Frame slideId="cache" eyebrow="输入 12,000，9,000 每次都一样" title="把缓存命中拉上去试试">
      <Dial label="缓存命中" unit="%" min={0} max={100} stepBy={10} value={hit} onChange={setHit} />
      <div className="lanes2">
        {[{ t: "输入这一关", v: input, k: "in", f: `600,000 ÷ ${counted.toLocaleString("en-US")}` }, { t: "输出这一关", v: out, k: "out", f: "100,000 ÷ 800" }].map((r) => <div key={r.k} className={`gate ${r.v === best ? "neck" : ""}`}><span>{r.t}<small>{r.f}</small></span><i aria-hidden><u style={{ width: `${Math.min(100, r.v / 2)}%` }} /></i><b>{r.v}</b></div>)}
      </div>
      <p className="best" role="status"><small>每分钟最多</small><b>{best}</b>次<span>{best < out ? "卡在输入" : "卡在输出，再拉也不动了"}</span></p>
    </Frame>
  );
}

function LeverSlide() {
  return (
    <Frame slideId="lever" eyebrow="先看哪个表满，再选办法" title="这一招，省的是哪个表？" compact>
      <Sorter label="有人提议" bins={[{ id: "in", name: "省输入", tone: "sky" }, { id: "out", name: "省输出", tone: "sunshine" }, { id: "no", name: "都不省", tone: "coral" }]} items={[
        { text: "把会变的日期挪到后面，让前面更常命中缓存", to: "in", chip: "提高命中", why: "从缓存读的不占输入额度。", no: "缓存存的是你发过去的内容，想想那是哪个表。" },
        { text: "回复只写结论和下一步，从 800 写到 500", to: "out", chip: "写短一点", why: "模型少写，输出这个表就省下来。", no: "少写的是模型的回复，它算在哪个表？" },
        { text: "把 max_tokens 从 4,000 改成 1,000，回复还是 800", to: "no", chip: "改上限", why: "输出按真写出来的算，上限改小，额度一点没省。", no: "回复还是 800，实际用掉的变了吗？" },
        { text: "每次只带相关的两段政策，不带整本手册", to: "in", chip: "少带资料", why: "发过去的少了，输入就省了。", no: "政策是你发过去的，算在输入里。" },
        { text: "碰到 429，马上再发一遍", to: "no", chip: "马上重发", why: "表已经满了，再发只会多一次失败。", no: "一个字也没少发，哪个表都没省下来。" }
      ]} end={<>卡在输入，去缓存、去少带资料。<br />卡在输出，去把回复写短。</>} />
    </Frame>
  );
}

type Pail = { w: number; q: number; say: string };
const PAILS: Pail[] = [
  { w: 4, q: 0, say: "桶里有 4 瓢水，发一个舀一瓢" },
  { w: 1, q: 0, say: "一下来了 3 个，用掉存着的水" },
  { w: 0, q: 2, say: "没水了，后面的先去排队" },
  { w: 0, q: 1, say: "滴进来一瓢，排在最前面的先走" },
  { w: 4, q: 0, say: "桶里有 4 瓢水，你来发" }
];
function BucketSlide() {
  const step = useStep("bucket");
  const { isClassroom } = useLesson();
  const [p, setP] = useOwn<Pail>(step, isClassroom ? PAILS[Math.max(0, Math.min(step, 4))] : PAILS[0]);
  const { w, q } = p;
  const send = () => setP(w > 0 ? { w: w - 1, q, say: "有水，直接发出去" } : q < 5 ? { w, q: q + 1, say: "没水了，先去排队" } : { w, q, say: "队伍满了：现在人多，请稍后再来" });
  const drip = () => setP(q > 0 ? { w, q: q - 1, say: "滴进来一瓢，排在最前面的先走" } : w < 4 ? { w: w + 1, q, say: "攒了一瓢" } : { w, q, say: "桶满了，多的就流掉，不能无限攒" });
  return (
    <Frame slideId="bucket" eyebrow="token bucket · 令牌桶" title="在自己这边，先装个水龙头">
      <div className="bkt">
        <div className="pail" aria-hidden><div className="water" style={{ height: `${w * 25}%` }} /><b>{w}</b></div>
        <div className="bkt-side">
          <p className="bkt-say" role="status">{p.say}</p>
          <div className="queue5" aria-hidden><small>排队</small>{Array.from({ length: 5 }, (_, i) => <i key={i} className={i < q ? "on" : ""} />)}<em>最多 5 个</em></div>
          <div className="bkt-keys"><button type="button" className="big-btn" data-sweep onClick={send}>发一个请求</button><button type="button" className="ghost-btn" data-sweep onClick={drip}>滴一瓢水</button></div>
        </div>
      </div>
    </Frame>
  );
}

const BILLS = [
  { tab: "用得比估的少", est: "3,500", real: "3,000", back: "还 500", say: "还回桶里，后面的请求能用" },
  { tab: "用得比估的多", est: "3,500", real: "4,200", back: "补扣 700", say: "从桶里再扣掉，免得以为还有余量" }
];
function SettleSlide() {
  const step = useStep("settle");
  const [at, pick] = useFollow(step, 1, 1);
  const b = BILLS[at];
  return (
    <Frame slideId="settle" eyebrow="发出去之前，不知道会用多少" title="先按估的扣，回来再对账">
      <div className="opts3" role="group" aria-label="哪种情况">{BILLS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <ol className="settle" key={at}><li><small>发之前，先扣</small><b>{b.est}</b></li><li><small>响应里的真实用量</small><b>{b.real}</b></li><li><small>对账</small><b>{b.back}</b></li></ol>
      <p className="settle-say" role="status">{b.say}</p>
    </Frame>
  );
}

function QueueSlide() {
  const step = useStep("queue");
  const { isClassroom } = useLesson();
  const [m, setM] = useOwn(step, isClassroom && step >= 1 ? 4 : 1);
  const [cap, setCap] = useOwn(step, isClassroom && step >= 3);
  const back = cap ? Math.min(20, 25 * m) : 25 * m;
  const wait = Math.round(((back * 60) / 125) * 10) / 10;
  return (
    <Frame slideId="queue" eyebrow="每分钟来 150 个，只做得完 125 个" title={cap ? "队伍最多 20 个，后面的先说明白" : "队伍不设上限，会怎样？"} tone="night" compact>
      <Dial label="高峰持续" unit="分钟" min={1} max={10} value={m} onChange={setM} />
      <div className="backlog">
        <div className="bl-bar" aria-hidden><u style={{ width: `${Math.max(2, (back / 250) * 100)}%` }} className={wait > 10 ? "long" : ""} /></div>
        <p role="status"><span><small>排队的请求</small><b>{back}</b></span><span className={wait > 10 ? "long" : "ok"}><small>排在最后的要等</small><b>{wait} 秒</b></span></p>
      </div>
      <div className="opts3"><button type="button" data-sweep className={cap ? "" : "on"} aria-pressed={!cap} onClick={() => setCap(false)}>不设上限</button><button type="button" data-sweep className={cap ? "on" : ""} aria-pressed={cap} onClick={() => setCap(true)}>最多排 20 个</button></div>
      <p className="bl-say">{cap ? "再来的，马上告诉他“现在人多，请稍后”" : wait > 10 ? "客户只等得了 10 秒，早就走了" : "这会儿还撑得住"}</p>
    </Frame>
  );
}

function LanesSlide() {
  return (
    <Frame slideId="lanes" eyebrow="有没有人坐在屏幕前等？" title="走在线，还是走批处理？" compact>
      <Sorter label="这件活儿" bins={[{ id: "live", name: "在线，马上要", tone: "coral" }, { id: "batch", name: "批处理，半价", tone: "mint" }]} items={[
        { text: "客户在聊天窗口里，等着你回话", to: "live", chip: "聊天回复", why: "有人盯着屏幕，几秒都嫌长。", no: "他就坐在那儿等呢，你让他等到明天？" },
        { text: "给十万条历史工单打标签，明早看就行", to: "batch", chip: "历史标签", why: "没人在等，半价，还不挤在线的额度。", no: "没有人在等它，别跟在线的抢位置。" },
        { text: "每天夜里跑一遍评估", to: "batch", chip: "夜间评估", why: "睡一觉结果就出来了。", no: "夜里跑、早上看，正好走慢车道。" },
        { text: "客服点了“起草回复”，正等着看", to: "live", chip: "起草回复", why: "人在等，就得走在线。", no: "他刚点完按钮，手还没放下呢。" },
        { text: "把上个月的通话记录都写成摘要", to: "batch", chip: "上月摘要", why: "都上个月的事了，不差这一晚。", no: "上个月的，今天晚上写完也来得及。" }
      ]} end={<>有人等，走在线。没人等，走批处理。<br />一半的价钱，用的是另一份额度。</>} />
    </Frame>
  );
}

/* 交上去三条，回来的顺序乱了 */
const SENT = [["ticket-101", "要退款"], ["ticket-102", "改地址"], ["ticket-103", "催发货"]];
const BACK = [["ticket-103", "物流"], ["ticket-101", "退款"], ["ticket-102", "改资料"]];
function TicketSlide() {
  const step = useStep("ticket");
  const { isClassroom } = useLesson();
  const [byId, setById] = useOwn(step, isClassroom && step >= 1);
  return (
    <Frame slideId="ticket" eyebrow="批处理的结果，顺序不保证" title={byId ? "按编号认领，全对上了" : "按先后顺序对，三条全贴错"} compact>
      <div className="opts3"><button type="button" data-sweep className={byId ? "" : "on"} aria-pressed={!byId} onClick={() => setById(false)}>按顺序对</button><button type="button" data-sweep className={byId ? "on" : ""} aria-pressed={byId} onClick={() => setById(true)}>按 custom_id 对</button></div>
      <div className="claims">{SENT.map(([id, t], i) => { const got = byId ? BACK.find((b) => b[0] === id)! : BACK[i]; return <p key={id} className={byId ? "right" : "wrongly"}><span><code>{id}</code>{t}</span><i aria-hidden>→</i><b>{got[1]}</b></p>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>多数 1 小时内做完，<span className="marker">超过 24 小时没做的会过期</span></p>
    </Frame>
  );
}

/* 一条大客户 A，两种分法 */
function TenantsSlide() {
  const step = useStep("tenants");
  const { isClassroom } = useLesson();
  const [split, setSplit] = useOwn(step, isClassroom && step >= 2);
  const rows = split ? [["大客户 A", 60, "上限 60"], ["其他小客户", 40, "40 个全过"], ["空着", 25, "还能接突发"]] as const : [["大客户 A", 125, "全占了"], ["其他小客户", 0, "40 个全是 429"]] as const;
  return (
    <Frame slideId="tenants" eyebrow="全平台每分钟 125 次，A 一口气发来 200 次" title={split ? "每家一个桶，再加一个总桶" : "共用一个桶，谁先来谁拿走"} compact>
      <div className="opts3"><button type="button" data-sweep className={split ? "" : "on"} aria-pressed={!split} onClick={() => setSplit(false)}>大家共用</button><button type="button" data-sweep className={split ? "on" : ""} aria-pressed={split} onClick={() => setSplit(true)}>每家一个桶</button></div>
      <div className="share" key={split ? "s" : "a"}>{rows.map(([n, v, t], i) => <div key={n} className={["a", "b", "c"][i]} style={{ flexGrow: Math.max(v, 22) }}><small>{n}</small><b>{v}</b><span>{t}</span></div>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>各家的上限加起来可以超过 125，<span className="marker">总桶守住最后一道</span></p>
    </Frame>
  );
}

function PlanSlide() {
  return (
    <Frame slideId="plan" eyebrow="高峰每分钟 110 次，上限 125" title="再涨两成，够不够？">
      <Track step={useStep("plan")} items={[
        { short: "算需求", big: "110 × 1.2 = 132，不够了", text: "按高峰那一分钟算，别拿全天平均去算。" },
        { short: "先省", big: "回复从 800 写到 700", text: "100,000 ÷ 700 ≈ 142 次。卡的是输出，就从输出下手。" },
        { short: "留余量", big: "142 减去 132，只剩 10 次", text: "一个小高峰就能撞上，余量留多少要提前定好。" },
        { short: "再提额", big: "带着这张账去申请", text: "还不够，再申请更高限额；要保证容量，找销售谈。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="输入 480,000 ÷ 8,000 · 输出 120,000 ÷ 600" title="算你的吞吐上限" compact>
      <SheetMaker practiceId="throughput" storeKey="throughput" title="每分钟最多跑几次" doneTitle="60 变成 160" next="明天上班，把你们自己的额度和一次请求的平均用量填进去，再算一遍。"
        sample={{ input: "480,000 ÷ 8,000 = 60 次", output: "120,000 ÷ 600 = 200 次", neck: "输入，只能跑 60 次", cached: "480,000 ÷ 3,000 = 160 次，还是输入先到头", move: "再提高命中，或把不急的挪去批处理", mine: "多半是输入，系统提示太长" }}
        fields={[
          { id: "input", name: "输入这个表", ask: "输入这一关，每分钟能过几次？", picks: [{ t: "48 次", no: "多除了一点，480,000 除以 8,000 再按一遍。" }, { t: "60 次" }, { t: "600 次", no: "多了一个零。" }] },
          { id: "output", name: "输出这个表", ask: "输出这一关呢？", picks: [{ t: "200 次" }, { t: "20 次", no: "少了一个零，120,000 除以 600。" }, { t: "2,000 次", no: "那是请求数的上限，这里问的是输出。" }] },
          { id: "neck", name: "瓶颈", ask: "三个数，2,000、60、200，听谁的？", picks: [{ t: "取平均，大概 750 次", no: "表不会互相帮忙，先到头的那个说了算。" }, { t: "输入，只能跑 60 次" }, { t: "输出，200 次", no: "还没到 200，输入在 60 就满了。" }] },
          { id: "cached", name: "开缓存以后", ask: "8,000 里有 5,000 从缓存读，现在能跑几次？", picks: [{ t: "还是 60 次", no: "从缓存读的 5,000 不算进去，只剩 3,000 要算。" }, { t: "160 次，输入还是先到头" }, { t: "200 次，变成输出先到头", no: "差一点。480,000 除以 3,000 是 160，比 200 小。" }] },
          { id: "move", name: "下一步", ask: "还想再高一点，又不加额度，先做什么？", picks: [{ t: "把会变的内容挪到后面，再提高命中" }, { t: "换成最大的模型", no: "模型换大了，额度不会跟着变多。" }, { t: "429 一来就马上重试", no: "表已经满了，你还往里灌。" }] },
          { id: "mine", name: "你们自己的", ask: "猜一猜，你们的系统先到头的是哪个表？", hint: "写个猜测和理由，回去对响应头。", min: 4, place: "比如：输入，系统提示太长了" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  return (
    <Frame slideId="verify" eyebrow="群里有人这样说" title="这四句，你会怎么接？" tone="night">
      <Traps step={useStep("verify")} items={[
        { say: "429 了，肯定是请求太多", fix: "先看响应头，别猜", note: "请求数还很宽，常是输入先满" },
        { say: "缓存做好了，吞吐随便涨", fix: "输出那个表还在", note: "三个都要算，取最小的" },
        { say: "批处理便宜，在线的也走它", fix: "屏幕前那位等不起", note: "它省钱，不保证快" },
        { say: "队伍别设上限，先排着", fix: "最后一起超时", note: "满了就明说，这叫背压" }
      ]} />
    </Frame>
  );
}

const DUEL = [
  { tab: "第一道", stem: [["Each request uses ", 0], ["10,000 uncached input tokens", 1], [" and ", 0], ["500 output tokens", 2], [". The limits are ", 0], ["500,000 ITPM", 1], [" and ", 0], ["50,000 OTPM", 2], [". Which limit is reached first?", 0]] as [string, number][], big: "输入先到头", text: "输入 50 次，输出 100 次，取小的那个。" },
  { tab: "第二道", stem: [["The team ", 0], ["raised its cache hit rate", 1], [", but throughput ", 0], ["stopped at 125 requests", 2], [" per minute. The users are ", 0], ["waiting on screen", 2], [". What should the team do next?", 0]] as [string, number][], big: "把回复写短", text: "缓存已经用过，卡的是输出；有人在等，又不能走批处理。" }
];
function DuelSlide() {
  const step = useStep("duel");
  const { isClassroom } = useLesson();
  const [at, pick] = useOwn(step, isClassroom && step >= 2 ? 1 : 0);
  const [open, setOpen] = useOwn(step, isClassroom && (step === 1 || step >= 3));
  const d = DUEL[at];
  return (
    <Frame slideId="duel" eyebrow="同一个考点，两种难度" title="一道给你数，一道不给" compact>
      <div className="opts3" role="group" aria-label="哪一道">{DUEL.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <p className="duel-stem" key={at}>{d.stem.map(([t, k], i) => k ? <mark key={i} className={k === 1 ? "k1" : "k2"}>{t}</mark> : <span key={i}>{t}</span>)}</p>
      <button type="button" data-sweep className={`duel-ans ${open ? "on" : ""}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <><strong>{d.big}</strong><span>{d.text}</span></> : <span>先圈关键词，想好了再点开</span>}</button>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先算清楚，再谈加额度" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <GaugesSlide key="gauges" />, <KindsSlide key="kinds" />, <HeadersSlide key="headers" />, <CountsSlide key="counts" />, <CacheSlide key="cache" />, <LeverSlide key="lever" />,
  <BucketSlide key="bucket" />, <SettleSlide key="settle" />, <QueueSlide key="queue" />, <LanesSlide key="lanes" />, <TicketSlide key="ticket" />,
  <Check key="check" title="大客户一到晚上就灌，怎么改？" />, <TenantsSlide key="tenants" />, <PlanSlide key="plan" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <DuelSlide key="duel" />, <WrapSlide key="wrap" />
];
