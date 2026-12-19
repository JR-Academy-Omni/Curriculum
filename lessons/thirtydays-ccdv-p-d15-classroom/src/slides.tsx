import { useState } from "react";

import { Bars, Check, Cover, Grid, Sheet, SheetMaker, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["分组", "抽样", "标签", "对比", "循环", "下钻"]} title={<>一百万条，<br />只读二十条</>} lead="不靠运气，靠挑"
    pts={[["读一条", "从后往前"], ["读一堆", "先分组，再偏着抽"], ["排个榜", "先修哪个最划算"]]}
    art={<Sheet tone="sunshine" head="今天的记录" tag="1,000,000" rows={[["点踩", "慢慢在涨"], ["告警", "一次没响"], ["你的时间", "够读 20 条"]]} stamp="读哪些？" />} />;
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
      <p className={`foot-line ${show(step, 2)}`}>先怀疑<span className="marker">它看到的</span>，再怀疑它</p>
    </Frame>
  );
}

function FiveSlide() {
  return (
    <Frame slideId="five" eyebrow="拿到一条坏记录" title="五句话，挨个问">
      <Track step={useStep("five")} items={[
        { short: "哪轮歪的", big: "从后往前，找头一个不对的", list: [["再前一句", "它那时看到了什么？"], ["对照", "检索、历史、提示词版本"]] },
        { short: "工具回了啥", big: "坏东西，是谁递给它的", list: [["空的", "什么都没查到"], ["一大坨", "把上下文塞满了"], ["过期的", "去年的数据"]] },
        { short: "转没转圈", big: "同一件事，做了六遍", art: <div className="loop" aria-hidden><i>查订单</i><b>×6</b></div> },
        { short: "钱在哪", big: "四十轮里，三轮吃掉六成", art: <div className="forty" aria-hidden>{Array.from({ length: 40 }, (_, i) => <i key={i} className={[11, 23, 31].includes(i) ? "fat" : ""} />)}</div> }
      ]} />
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

function RankSlide() {
  const step = useStep("rank");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const cost = tap ?? (isClassroom && step >= 1);
  const rows = [["检索没找到", 43, 18], ["工具报错", 22, 12], ["答非所问", 20, 10], ["转圈出不来", 15, 60]] as const;
  return (
    <Frame slideId="rank" eyebrow="一千条失败，贴上标签" title={cost ? "按花的钱排，换人了" : "按条数排，检索第一"}>
      <div className="two-way" role="group" aria-label="按什么排"><button type="button" data-sweep className={cost ? "" : "on"} aria-pressed={!cost} onClick={() => setTap(false)}>占了多少条</button><button type="button" data-sweep className={cost ? "on" : ""} aria-pressed={cost} onClick={() => setTap(true)}>花了多少钱</button></div>
      <Bars max={62} className="rank-bars" rows={[...rows].sort((a, b) => cost ? b[2] - a[2] : b[1] - a[1]).map(([name, n, c]) => ({ name, value: cost ? c : n, text: `${cost ? c : n}%`, tone: name === "转圈出不来" ? "coral" as const : name === "检索没找到" ? "sky" as const : "sunshine" as const }))} />
      <p className={`foot-line ${show(step, 2)}`}>标签也会贴错，<span className="marker">抽几十条核对一下</span></p>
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
          { id: "rate", name: "新版拒绝率", ask: "v22 的拒绝率是多少？", picks: [{ t: "3.4%", no: "多除了一点，340 除以 2,000 再按一遍。" }, { t: "17%，老版本是 2.5%" }] },
          { id: "who", name: "集中在谁", ask: "问题集中在谁身上？", picks: [{ t: "所有租户都差不多", no: "其他租户 800 次才拒了 10 次。" }, { t: "租户 A，四次里有一次多被拒" }] },
          { id: "pick", name: "翻哪些", ask: "这二十条，怎么挑？", picks: [{ t: "v22 里随机二十条", no: "多数是正常的，又要碰运气。" }, { t: "租户 A 被拒的 15 条，加正常的 5 条做对照" }] },
          { id: "ask", name: "先问哪句", ask: "打开第一条，先问什么？", picks: [{ t: "模型是不是变笨了", no: "先别怪它，先看它手里拿着什么。" }, { t: "那一轮，它看到了什么" }] },
          { id: "mine", name: "我的猜测", ask: "你猜，租户 A 跟别人差在哪？", hint: "写一个你会去核对的东西。", min: 4, place: "比如：它刚导入了一批新文档" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="翻记录的时候，别这么干" tone="night">
      <Traps step={step} items={[
        { say: "随机抽，最公平", fix: "找毛病要偏心", note: "出错、点踩、特别慢的，全留下" },
        { say: "读了三条，都是检索的锅", fix: "三条不算数", note: "先分组，数一数占多少" },
        { say: "榜单出来了，照着修", fix: "先核对标签", note: "贴歪了，修的就是空气" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <BackSlide key="back" />, <SawSlide key="saw" />, <FiveSlide key="five" />, <SampleSlide key="sample" />,
  <Check key="check" title="只能读几十条，怎么找？" />, <RankSlide key="rank" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
