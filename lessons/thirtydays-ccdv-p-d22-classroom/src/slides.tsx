import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["排队", "第一个字", "p95", "流式", "轮数", "工具"]} title={<>马上就来，<br />来了吗？</>} lead="一条慢请求，拆开来掐表"
    pts={[["三段时间", "慢在哪一段"], ["开口快", "不等于干完快"], ["最慢的那个", "才是骂你的人"]]}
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
    <Frame slideId="race" eyebrow="同一张退款单" title={t < 0.4 ? "预备——" : t < 3 ? "左边先开口了" : t < 20 ? "都在忙" : t < 60 ? "右边干完了，左边还在看" : "左边终于也好了"} tone="night">
      <div className="racers">{lane("左边的助手", LEFT, "l")}{lane("右边的助手", RIGHT, "r")}</div>
      <div className="clock"><Dial label="过了" unit="秒" min={0} max={60} value={t} onChange={setOwn} /></div>
    </Frame>
  );
}

const SEGS: [string, number, string][] = [["排队", 0.3, "coral"], ["等第一个字", 2.4, "sunshine"], ["往外写 1,500 个 token", 30, "sky"]];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const cut = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? 0 : 2);
  const total = SEGS.reduce((s, [, v], i) => s + (i === cut ? v / 2 : v), 0);
  return (
    <Frame slideId="three" eyebrow="写一条回复" title={cut === null ? "一共 32.7 秒，去哪儿了？" : `砍一半，省了 ${(32.7 - total).toFixed(cut === 0 ? 2 : 1)} 秒`}>
      <div className="seg-bar" aria-hidden>{SEGS.map(([n, v, c], i) => <i key={n} className={`t-${c}`} style={{ width: `${((i === cut ? v / 2 : v) / 32.7) * 100}%` }} />)}</div>
      <div className="seg-keys">{SEGS.map(([n, v, c], i) => <button key={n} type="button" data-sweep className={`t-${c} ${i === cut ? "on" : ""}`} aria-pressed={i === cut} onClick={() => setTap(i === cut ? null : i)}><small>{n}</small><b>{i === cut ? v / 2 : v} 秒</b><span>{i === cut ? "砍了一半" : "砍一半试试"}</span></button>)}</div>
      <p className="foot-line" role="status">{cut === null ? "先别动手，先看谁占得多" : cut === 0 ? "谁都没感觉" : cut === 1 ? "好一点点" : <>力气要花在<span className="marker">最长的那段</span></>}</p>
    </Frame>
  );
}

function MatchSlide() {
  return (
    <Frame slideId="match" eyebrow="一招只管一段" title="这一招，贴在哪儿？" compact>
      <Sorter label="办法" bins={[{ id: "queue", name: "少排队", tone: "coral" }, { id: "first", name: "早开口", tone: "sunshine" }, { id: "write", name: "少写字", tone: "sky" }, { id: "trip", name: "少跑趟", tone: "mint" }]} items={[
        { text: "把长长的固定规则缓存起来", to: "first", chip: "缓存", why: "读得快了，第一个字就早了。", no: { write: "要写的字一个没少呀。", trip: "来回几趟，还是几趟。" } },
        { text: "要求简洁，别把工单再抄一遍", to: "write", chip: "别复述", why: "少写一千个字，就少等一千个字的时间。", no: { first: "开口的时间没变，是写得少了。" } },
        { text: "高峰前算好额度，自己匀着发", to: "queue", chip: "匀着发", why: "不撞 429，就不用在外面罚站。", no: { first: "它还没进门呢，哪来的开口？" } },
        { text: "查订单、查政策，一起去查", to: "trip", chip: "一起查", why: "谁也不等谁，一趟办两件事。", no: { queue: "这不是排队，是它一趟一趟自己跑的。" } },
        { text: "简单的问题，effort 调低一点", to: "first", chip: "少想会儿", why: "开口前少想一会儿。质量嘛，记得先跑评估。", no: { trip: "少想一会儿，趟数没少。" } }
      ]} end={<>先问慢在哪段，<br />再伸手。</>} />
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
    </Frame>
  );
}

const WAITS = [2.1, 1.9, 2.3, 2, 2.2, 1.8, 2.4, 2.1, 2, 2.2, 1.9, 2.3, 20, 2.1, 2, 2.2, 2.4, 1.9, 2, 2.1];
function TailSlide() {
  const step = useStep("tail");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const open = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="tail" eyebrow="二十个人，平均 3 秒" title={open ? "有一个人，等了 20 秒" : "这条线，多好看"} tone="night">
      <div className={`waits ${open ? "open" : ""}`} aria-hidden>{WAITS.map((w, i) => <i key={i} className={w > 10 ? "slow" : ""} style={{ height: `${((open ? w : 3) / 20) * 100}%` }} />)}</div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={open} onClick={() => setTap(!open)}>{open ? "收回去，只看平均" : "拆开，一个个看"}</button><p className={show(step, 2)}>告警对着 p95，别对着平均</p></div>
    </Frame>
  );
}

function TurnsSlide() {
  const step = useStep("turns");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[boolean, boolean] | null>(null);
  const [both, pre] = own ?? [isClassroom && step >= 1, isClassroom && step >= 2];
  const trips = [...(pre ? [] : [["拿客户资料"]]), ...(both ? [["查订单", "查政策"]] : [["查订单"], ["查政策"]]), ["算金额"], ["写回复"], ["发起退款"]];
  return (
    <Frame slideId="turns" eyebrow="一趟 = 想 2 秒 + 工具 1.5 秒" title={`跑 ${trips.length} 趟，${trips.length * 3.5} 秒`}>
      <div className="trips">{trips.map((t, i) => <div key={t.join()} className={`t-${(["coral", "sky", "sunshine", "mint", "bubblegum", "coral"] as const)[i]}`}><small>第 {i + 1} 趟</small>{t.map((x) => <b key={x}>{x}</b>)}</div>)}</div>
      <div className="act-row"><button type="button" data-sweep className={`tick ${both ? "on" : ""}`} aria-pressed={both} onClick={() => setOwn([!both, pre])}>订单和政策，一起查</button><button type="button" data-sweep className={`tick ${pre ? "on" : ""}`} aria-pressed={pre} onClick={() => setOwn([both, !pre])}>客户资料，提前给它</button></div>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="后台任务 · 排队 5 + 第一个字 3 + 写 1,800 个 token 36 秒" title="44 秒，你来开刀" compact>
      <SheetMaker practiceId="latency" storeKey="latency" title="开刀方案" doneTitle="可以动刀了" next="一次只下一刀。每动一处，重新掐一次表，记下省了几秒。"
        sample={{ big: "往外写的 36 秒，占八成", cut: "要求简洁，别复述输入，大概 600 个 token", left: "12 秒", queue: "自己匀着发，高峰前算好额度", stream: "先不开，后台任务没人盯着看", watch: "p95 的完成时间，因为它是后台任务，没人等第一个字" }}
        fields={[
          { id: "big", name: "第一刀", ask: "先动哪一段？", picks: [{ t: "排队的 5 秒", no: "全没了，也才省 5 秒。旁边躺着 36 秒呢。" }, { t: "往外写的 36 秒" }] },
          { id: "cut", name: "怎么砍", ask: "1,800 个 token，怎么变短？", picks: [{ t: "max_tokens 直接砍到 600", no: "它不会写短，它会写一半。" }, { t: "要求简洁，别复述输入，写 600 左右" }] },
          { id: "left", name: "砍完还剩", ask: "写 600 个 token，一秒 50 个，要几秒？", picks: [{ t: "12 秒" }, { t: "24 秒", no: "那是省下来的。还剩几秒？" }] },
          { id: "queue", name: "排队", ask: "高峰老撞 429，那 5 秒怎么办？", picks: [{ t: "失败了马上再发，多发几次", no: "门口已经堵了，你还往里挤。" }, { t: "自己匀着发，高峰前算好额度" }] },
          { id: "stream", name: "流式", ask: "要不要开流式？", picks: [{ t: "开，总时间能短一截", no: "总时间一秒没少。" }, { t: "先不开，后台任务没人盯着看" }] },
          { id: "watch", name: "我盯的数", ask: "以后天天盯哪个数？为什么？", hint: "写上分位数，比如 p95。", min: 6, place: "比如：p95 的完成时间，因为……" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="说到快慢，常听见" tone="night">
      <Traps step={step} items={[
        { say: "平均三秒，没问题啊", fix: "问问等 20 秒的那位", note: "目标和告警，对着 p95" },
        { say: "换了更快的模式，真快", fix: "也更贵", note: "夜里跑的活，不急，批处理更合适" },
        { say: "三招一起上，快多了", fix: "谁的功劳？", note: "一次动一段，前后掐表" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <RaceSlide key="race" />, <ThreeSlide key="three" />, <MatchSlide key="match" />,
  <Check key="check" title="屏幕白了好几秒" />, <StreamSlide key="stream" />, <TailSlide key="tail" />, <TurnsSlide key="turns" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
