import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Spotter, Traps, Wrap } from "./components/scenes";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["RPM", "ITPM", "OTPM", "令牌桶", "背压", "批处理"]} title={<>没挂，<br />就是不够用</>} lead="先别急着加额度，咱们算一算"
    pts={[["三个表", "哪个先到头"], ["缓存", "同一份额度多跑一倍半"], ["水龙头", "自己先管住自己"]]}
    art={<Sheet tone="sunshine" head="每分钟最多跑几次" tag="算一算" rows={[["请求数", "1,000 次"], ["输入 token", "50 次"], ["输出 token", "125 次"]]} stamp="卡在输入" />} />;
}

function Gauge({ name, pct, note }: { name: string; pct: number; note: string }) {
  const p = Math.min(100, pct);
  return (
    <div className={`gauge ${p >= 100 ? "full" : ""}`}><svg viewBox="0 0 220 130" aria-hidden><path className="g0" d="M20 115 A90 90 0 0 1 200 115" /><path className="g1" d="M20 115 A90 90 0 0 1 200 115" pathLength={100} style={{ strokeDasharray: `${p} 100` }} /><line x1="110" y1="115" x2="110" y2="46" style={{ transform: `rotate(${-90 + p * 1.8}deg)` }} /></svg><b>{name}</b><span>{p >= 100 ? "到头了，429" : note}</span></div>
  );
}
function GaugesSlide() {
  const [n, setN] = useState(30);
  return (
    <Frame slideId="gauges" eyebrow="1,000 次 · 600,000 输入 · 100,000 输出" title="三个表，哪个先到头？" tone="night">
      <Dial label="每分钟发" unit="次请求" min={10} max={130} stepBy={5} value={n} onChange={setN} />
      <div className="gauges"><Gauge name="请求数" pct={n / 10} note={`用了 ${(n / 10).toFixed(0)}%`} /><Gauge name="输入 token" pct={n * 2} note={`用了 ${n * 2}%`} /><Gauge name="输出 token" pct={n * 0.8} note={`用了 ${Math.round(n * 0.8)}%`} /></div>
      <p className="gauge-say" role="status">{n < 50 ? "都还有余量，继续加" : n < 125 ? "请求数才用了一点点，输入已经满了" : "这下输出也满了"}</p>
    </Frame>
  );
}

function HeadersSlide() {
  return (
    <Frame slideId="headers" eyebrow="一次响应的头" title="哪一行在说，快没了？" tone="night">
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

function CacheSlide() {
  const step = useStep("cache");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const hit = tap ?? (isClassroom && step >= 2 ? 100 : 0);
  const counted = 12000 - 90 * hit;
  const input = Math.floor(600000 / counted), out = 125, best = Math.min(input, out);
  return (
    <Frame slideId="cache" eyebrow="一次请求：输入 12,000，其中 9,000 每次都一样" title="把缓存命中拉上去试试">
      <Dial label="缓存命中" unit="%" min={0} max={100} stepBy={10} value={hit} onChange={setTap} />
      <div className="lanes2">
        {[{ t: "输入这一关", v: input, k: "in" }, { t: "输出这一关", v: out, k: "out" }].map((r) => <div key={r.k} className={`gate ${r.v === best ? "neck" : ""}`}><span>{r.t}</span><i aria-hidden><u style={{ width: `${Math.min(100, r.v / 2)}%` }} /></i><b>{r.v}</b></div>)}
      </div>
      <p className="best" role="status"><small>每分钟最多</small><b>{best}</b>次<span>{best < out ? "卡在输入" : "卡在输出，再拉也不动了"}</span></p>
    </Frame>
  );
}

function BucketSlide() {
  const [w, setW] = useState(4);
  const [q, setQ] = useState(0);
  const [say, setSay] = useState("桶里有 4 瓢水，发一个舀一瓢");
  const send = () => { if (w > 0) { setW(w - 1); setSay("有水，直接发出去"); } else if (q < 5) { setQ(q + 1); setSay("没水了，先去排队"); } else setSay("队伍满了：现在人多，请稍后再来"); };
  const drip = () => { if (q > 0) { setQ(q - 1); setSay("滴进来一瓢，排在最前面的先走"); } else if (w < 4) { setW(w + 1); setSay("攒了一瓢"); } else setSay("桶满了，多的水就流掉，不能无限攒"); };
  return (
    <Frame slideId="bucket" eyebrow="撞墙之前，自己先管住" title="给自己装个水龙头">
      <div className="bkt">
        <div className="pail" aria-hidden><div className="water" style={{ height: `${w * 25}%` }} /><b>{w}</b></div>
        <div className="bkt-side">
          <p className="bkt-say" role="status">{say}</p>
          <div className="queue5" aria-hidden><small>排队</small>{Array.from({ length: 5 }, (_, i) => <i key={i} className={i < q ? "on" : ""} />)}<em>最多 5 个</em></div>
          <div className="bkt-keys"><button type="button" className="big-btn" data-sweep onClick={send}>发一个请求</button><button type="button" className="ghost-btn" data-sweep onClick={drip}>滴一瓢水</button></div>
        </div>
      </div>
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
      ]} end={<>有人等，走在线。没人等，走批处理。<br />结果顺序会乱，靠 custom_id 认领。</>} />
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
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="429 一来，最常听见的" tone="night">
      <Traps step={step} items={[
        { say: "肯定是请求太多了", fix: "看响应头，别猜", note: "常常是输入 token 先满" },
        { say: "批处理便宜，在线也走它", fix: "屏幕前那位等不起", note: "它省钱，但不保证快" },
        { say: "队伍不设上限，先排着", fix: "最后一起超时", note: "满了就明说，这叫背压" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <GaugesSlide key="gauges" />, <HeadersSlide key="headers" />, <CacheSlide key="cache" />, <BucketSlide key="bucket" />, <LanesSlide key="lanes" />,
  <Check key="check" title="大客户一到晚上就灌，怎么改？" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
