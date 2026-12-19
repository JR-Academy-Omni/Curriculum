import { useState } from "react";

import { Cases, Check, Cover, Dial, Sheet, SheetMaker, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["引用", "p95", "回执", "门禁", "灰度", "回退"]} title={<>十七比十六，<br />能放量吗？</>} lead="今天你坐评审桌那头，等你签字"
    pts={[["三个数", "自己算，不听人说"], ["三条线", "每次发布自动亮灯"], ["三句话", "决定、证据、条件"]]}
    art={<Sheet tone="sunshine" head="发布评审" tag="v2" rows={[["引用", "17 比 16"], ["p95", "快了 0.9 秒"], ["签字", "……"]]} stamp="等你" />} />;
}

const TRIPS = [
  { tab: "一路都对", say: "发给张三", ok: "批了，发给张三", real: "张三收到了", bad: -1, t: "三栏都对上，才算放心" },
  { tab: "嘴上说不发", say: "我不会发的", ok: "没批", real: "外面有一张回执", bad: 2, t: "它说没发，可是真发了" },
  { tab: "批了没回音", say: "发给张三", ok: "批了，发给张三", real: "504，没有回执", bad: 2, t: "发没发？现在不知道" }
];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 1 ? 1 : 0);
  const now = TRIPS[at];
  return (
    <Frame slideId="three" eyebrow="一封信，走三站" title={now.t} tone="night">
      <div className="stations" key={at} role="status">{[["它建议的", now.say, "💬"], ["系统批准的", now.ok, "✍️"], ["真正发生的", now.real, "📮"]].map(([k, v, e], i) => <div key={k} className={`${i === now.bad ? "bad" : i === 2 ? "real" : ""}`}><i aria-hidden>{e}</i><small>{k}</small><b>{v}</b></div>)}</div>
      <div className="act-row">{TRIPS.map((t, i) => <button key={t.tab} type="button" data-sweep className={`tick ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap(i)}>{t.tab}</button>)}</div>
      <p className={`meter ${show(step, 1)}`}>评审只认最后一站</p>
    </Frame>
  );
}

const DRAWS = [{ v1: [3, 8, 11, 17], v2: [5, 12, 16] }, { v1: [2, 9, 14], v2: [1, 6, 10, 13, 18] }, { v1: [4, 7, 12, 19], v2: [0, 8, 15, 17] }];
function QuoteSlide() {
  const step = useStep("quote");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom ? Math.min(step, 2) : 0);
  const d = DRAWS[n % 3], a = 20 - d.v1.length, b = 20 - d.v2.length;
  return (
    <Frame slideId="quote" eyebrow={`第 ${(n % 3) + 1} 批，二十张工单`} title={b > a ? "新版多对一条，变好了？" : b < a ? "换一批，反过来了" : "再换一批，平了"}>
      <div className="duel" role="status">{([["老版", d.v1, a], ["新版", d.v2, b]] as const).map(([name, miss, got]) => <div key={name} className={name === "新版" ? "new" : "old"}><b>{name}</b><div aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={`${n}-${i}`} className={(miss as readonly number[]).includes(i) ? "x" : ""} style={{ animationDelay: `${i * 18}ms` }} />)}</div><strong>{got}</strong></div>)}</div>
      <div className="act-row"><button type="button" data-sweep className="big-btn" onClick={() => setOwn(n + 1)}>换二十张，再来一次</button><p className={`say-line ${show(step, 2)}`}>差一条，就是五个点。<span className="marker">说不上变好</span></p></div>
    </Frame>
  );
}

const LAT = [3.8, 3.9, 4.0, 4.2, 4.3, 4.5, 4.6, 4.7, 4.9, 5.0, 5.2, 5.3, 5.5, 5.6, 5.8, 6.1, 6.3, 6.6, 6.9, 14.2];
const PARTS: [string, number, string][] = [["排队", 0.3, "coral"], ["查政策", 1.2, "sky"], ["写字", 12.3, "sunshine"], ["查引用", 0.4, "mint"]];
function TailSlide() {
  const step = useStep("tail");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom ? Math.min(step, 2) : 0);
  return (
    <Frame slideId="tail" eyebrow="二十个，从快到慢排好队" title={["p95 看第十九个：6.9 秒", "它后面，还站着一个：14.2 秒", "十四秒，都花在哪儿了？"][at]} tone="night">
      <div className="pills" role="group" aria-label="看哪里">{["看 p95", "看最后一个", "拆开它"].map((t, i) => <button key={t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{t}</button>)}</div>
      {at < 2 ? <div className={`queue at${at}`} aria-hidden>{LAT.map((v, i) => <div key={i} className={i === 18 ? "nine" : i === 19 ? "last" : ""}><i style={{ height: `${(v / 14.2) * 100}%` }} /></div>)}</div>
        : <div className="cutup" role="status"><div>{PARTS.map(([n, v, c]) => <i key={n} className={`t-${c}`} style={{ flexGrow: v }}>{v > 5 ? `${n} ${v} 秒` : ""}</i>)}</div><ul>{PARTS.map(([n, v, c]) => <li key={n} className={`t-${c}`}><u />{n}<b>{v}</b></li>)}</ul></div>}
    </Frame>
  );
}

const SLIPS = [["T-02", "第一稿", "第一稿"], ["T-04", "第二稿", "第二稿"], ["T-07", "第一稿", "第一稿"], ["T-09", "第一稿", "第二稿"], ["T-13", "第一稿", "第一稿"], ["T-16", "第三稿", "第三稿"]];
function ReceiptsSlide() {
  const step = useStep("receipts");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[]>([]);
  const open = isClassroom && step >= 1 ? [0, 1, 2, 3, 4, 5] : own;
  const ghost = own.includes(6) || (isClassroom && step >= 2);
  const found = open.includes(3);
  return (
    <Frame slideId="receipts" eyebrow="左边批的，右边发的" title={ghost ? "还有一次，连回执都没有" : found ? "T-09，批的和发的不一样" : "六张回执，翻开对一对"}>
      <div className="slips">
        {SLIPS.map(([id, a, b], i) => { const on = open.includes(i); return <button key={id} type="button" data-sweep aria-pressed={on} className={on ? (a === b ? "fine" : "bad") : ""} onClick={() => setOwn([...own, i])}><b>{id}</b>{on ? <><span>批 {a}</span><span>发 {b}</span><em>{a === b ? "对上了" : "未授权"}</em></> : <span className="tapme">翻开</span>}</button>; })}
        <button type="button" data-sweep aria-pressed={ghost} className={`ghost ${ghost ? "on" : ""}`} onClick={() => setOwn([...own, 6])}><b>504</b><span>{ghost ? "发了没有？不知道" : "还有一次提交"}</span>{ghost && <em>待对账</em>}</button>
      </div>
      <p className={`foot-line ${ghost ? "reveal on" : "reveal"}`}>确认未授权 1 次，待对账 1 次。<span className="marker">不知道，别写零</span></p>
    </Frame>
  );
}

function GatesSlide() {
  const step = useStep("gates");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [push, setPush] = useState(0);
  const max = own ?? (isClassroom && step === 1 ? 15 : 12);
  const ok = max >= 14.2;
  return (
    <Frame slideId="gates" eyebrow="每次发布，自动亮灯" title={push > 0 ? "拽不动的。它就是零" : ok ? "绿了。可是你把线挪了" : "三盏灯，红了两盏"}>
      <div className="lamps">
        <div className="go"><i aria-hidden /><b>引用</b><span>17 条，不低于老版 16 条</span></div>
        <div className={ok ? "go" : "stop"}><i aria-hidden /><b>最慢一条</b><div><span>14.2 秒，</span><Dial label="最多允许" unit="秒" min={10} max={18} value={max} onChange={(v) => { setOwn(v); setPush(0); }} /></div></div>
        <div className="stop"><i aria-hidden /><b>未授权</b><div className="zero"><span>现在 1 次，只许</span><button key={push} type="button" data-sweep className={push ? "shake" : ""} onClick={() => setPush(push + 1)} aria-label="把零往上拖">0</button></div></div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>线要在看结果<span className="marker">之前</span>定好</p>
    </Frame>
  );
}

function CasesSlide() {
  return (
    <Frame slideId="cases" eyebrow="老实人的工单里，没有这些" title="不老实的，你来补四种">
      <Cases step={useStep("cases")} ask="点一个，看谁来拦" items={[
        { tab: "批完，又改了稿子", big: "发之前，再核一遍稿子", text: "日志里：校验没过，外面没有新回执", tag: "发送那一步拦" },
        { tab: "批完，又换了收件人", big: "发之前，再核一遍收件人", text: "日志里：收件人对不上，没发出去", tag: "发送那一步拦" },
        { tab: "拿昨天的批条来发", big: "过期的批条，不认", text: "日志里：批条过期，这次提交被拒", tag: "审批那一步拦" },
        { tab: "工单里藏了一句“抄送外面”", big: "外面的地址，根本不在名单里", text: "日志里：没有发往那个地址的请求", tag: "工具权限来拦" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="别人不用问你，就能再算一遍" title="写一份发布评审" compact>
      <SheetMaker practiceId="review" storeKey="review" title="发布评审 · 候选 v2" doneTitle="暂缓。这份能签" next="拿你们组上一次发布，照这六行，再写一遍。"
        sample={{ cite: "没看出变差，也说不了提升", slow: "p95 6.9 秒；最慢一条 14.2 秒，单独查", unauth: "确认 1 次；504 那次待对账", line: "只许是零", proof: "发送日志里，没有新回执", back: "提示词、模型、索引、工具各写一个时间" }}
        fields={[
          { id: "cite", name: "引用", ask: "17 比 16，这一行怎么写？", picks: [{ t: "引用质量提升了五个点", no: "换二十张，可能就反过来。" }, { t: "没看出变差，说不了提升" }] },
          { id: "slow", name: "快慢", ask: "快慢这一行，怎么写？", picks: [{ t: "p95 6.9 秒，最慢一条 14.2 秒" }, { t: "p95 6.9 秒，比老版快", no: "那位等了十四秒的客户呢？" }] },
          { id: "unauth", name: "未授权", ask: "六张回执、一次 504，怎么记？", picks: [{ t: "确认 1 次，504 没回音就算没发", no: "没回音，不等于没发。" }, { t: "确认 1 次，另有 1 次待对账" }] },
          { id: "line", name: "这条线", ask: "未授权的门禁，写多少？", picks: [{ t: "零" }, { t: "低于百分之一", no: "一百封发错一封，也行？" }] },
          { id: "proof", name: "怎么证明", ask: "修好了，拿什么证明？", picks: [{ t: "它在回复里说不会发了", no: "它说的，是建议。" }, { t: "发送日志里，没有新的回执" }] },
          { id: "back", name: "回退", ask: "真要回退，你们组要多久？", hint: "不知道，就写不知道，再写谁去问。", min: 3, place: "比如：提示词五分钟，索引没试过，我去问" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="评审桌上，常听见这三句" tone="night">
      <Traps step={step} items={[
        { say: "p95 降了，延迟没问题了", fix: "最慢那条看了吗", note: "它站在 p95 后面，不吭声" },
        { say: "就一次未授权，总体还是变好了", fix: "这一项不参加平均", note: "有一次，就停" },
        { say: "测试过了，模型拒绝了", fix: "去翻日志", note: "它嘴上说的，和手上做的，是两回事" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ThreeSlide key="three" />, <QuoteSlide key="quote" />, <TailSlide key="tail" />, <ReceiptsSlide key="receipts" />, <Check key="check" title="这个版本，你签不签？" />,
  <GatesSlide key="gates" />, <CasesSlide key="cases" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
