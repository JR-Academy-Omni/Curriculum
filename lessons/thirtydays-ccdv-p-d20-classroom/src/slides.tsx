import { useState } from "react";

import { Check, Cover, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["抽样", "点踩", "灰度", "影子", "护栏", "回流"]} title={<>考场过了，<br />马路呢？</>} lead="上线以后，你靠什么知道它好不好"
    pts={[["撒一网", "捞出悄悄变差的"], ["灰度三天", "停不停，你拍板"], ["影子", "只看，不动手"]]}
    art={<Sheet tone="sky" head="仪表盘" tag="今天" rows={[["报错", "0 条"], ["答错的", "没人看过"], ["客户", "忽然安静了"]]} stamp="真的好吗" />} />;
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

const PEOPLE: [string, string][] = [["用完就走", "ok"], ["太差了！", "mad"], ["用完就走", "ok"], ["用完就走", "ok"], ["挺好", "up"], ["懒得说了", "meh"], ["用完就走", "ok"], ["又答错！", "mad"], ["用完就走", "ok"], ["用完就走", "ok"]];
function SignalSlide() {
  const step = useStep("signal");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const all = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="signal" eyebrow="十个人用过" title={all ? "其实，七个人挺满意" : "三个人开口，两个在骂"}>
      <div className="folks">{PEOPLE.map(([t, k], i) => { const loud = k === "mad" || k === "up"; return <div key={i} className={`${loud || all ? k : "quiet"}`}><b aria-hidden>{loud ? (k === "up" ? "赞" : "踩") : all ? (k === "ok" ? "✓" : "—") : "…"}</b><span>{loud || all ? t : "没出声"}</span></div>; })}</div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={all} onClick={() => setTap(!all)}>{all ? "只看开口的" : "问问没出声的"}</button><p className={show(step, 2)}>当判决，不行。<span className="marker">看趋势，行。</span></p></div>
    </Frame>
  );
}

type Act = "wait" | "stop" | "grow";
const DAYS: { q: string; c: string; m: string; over?: boolean; right: Act; why: string; no: Record<string, string> }[] = [
  { q: "+1 分", c: "+3%", m: "没变", right: "wait", why: "1 分还在平时的抖动里，护栏也没碰。再等等。", no: { stop: "没碰线呀，别自己吓自己。", grow: "才 1 分，平时自己就能抖 2 分。" } },
  { q: "+2 分", c: "+30%", m: "没变", over: true, right: "stop", why: "说好了最多涨两成。碰线就停，先查谁在花钱。", no: { wait: "线是你自己划的，碰了还等？", grow: "再放大，是把账单放大。" } },
  { q: "+6 分", c: "+4%", m: "少了一点", right: "grow", why: "修好再跑，样本也够了。涨得比抖动大，护栏都在。放大！", no: { wait: "样本够了，也涨出抖动了，还等什么？", stop: "护栏一条没碰，停什么？" } }
];
function CanarySlide() {
  const [at, setAt] = useState(0);
  const [say, setSay] = useState<{ ok: boolean; t: string } | null>(null);
  const over = at >= DAYS.length, day = DAYS[Math.min(at, 2)];
  const pick = (a: Act) => { if (a === day.right) { setSay({ ok: true, t: day.why }); setAt(at + 1); } else setSay({ ok: false, t: day.no[a] }); };
  return (
    <Frame slideId="canary" eyebrow="新版只给 5% · 质量平时自己抖 2 分" title={over ? "三天，没开一次会" : ["第一天的数字", "第二天的数字", "查完再跑一周的数字"][at]} compact>
      <div className="gauges" key={Math.min(at, 2)}>
        <div className="t-sky"><small>质量 · 主指标</small><b>{day.q}</b></div>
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
  const [tap, setTap] = useState<boolean | null>(null);
  const live = tap ?? (isClassroom && step === 1);
  return (
    <Frame slideId="shadow" eyebrow="影子运行" title={live ? "影子动手了！" : "影子跟着做，客户看不见"} tone="night">
      <div className="stage3">
        <div className="lane real"><small>旧版 · 回客户</small><b>退款已发起</b></div>
        <div className="inbox" role="status"><small>客户的手机</small><p>退款到账 <i>58 元</i></p><p>邮件：处理好了</p>{live && <><p className="dup">退款到账 <i>58 元</i></p><p className="dup">邮件：处理好了</p></>}{!live && <em>一切正常</em>}</div>
        <div className={`lane ghost ${live ? "live" : ""}`}><small>新版 · 影子</small><b>{live ? "真的又退了一次" : "本子上写：我想退 58 元"}</b></div>
      </div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep aria-pressed={live} onClick={() => setTap(!live)}>{live ? "关掉影子的工具" : "打开影子的工具"}</button><p>{live ? "两封邮件，两笔钱" : "只打分，只记录"}</p></div>
    </Frame>
  );
}

const STOPS = [["线上逮到", "退款期限答错了"], ["人看一眼", "确认，真的错了"], ["进题库", "写上正确答案"], ["下次发布", "同样的错，门口拦下"]];
function LoopSlide() {
  const step = useStep("loop");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom ? [1, 3, 3][Math.min(step, 2)] : 0);
  return (
    <Frame slideId="loop" eyebrow="修完，别就这么扔了" title="一条坏例子的旅行">
      <div className="trip">{STOPS.map(([t, s], i) => <button key={t} type="button" data-sweep className={`t-${(["coral", "sunshine", "sky", "mint"] as const)[i]} ${i <= at ? "in" : ""} ${i === at ? "here" : ""}`} onClick={() => setTap(i)}><b>{t}</b><span>{i <= at ? s : "？"}</span></button>)}<i className={`parcel stop${at}`} aria-hidden>坏例</i></div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep onClick={() => setTap(at >= 3 ? 0 : at + 1)}>{at >= 3 ? "再来一条" : "送到下一站"}</button><p>{at >= 3 ? "题库又长了一道真题" : at === 1 ? "评审也会看走眼，所以要人看" : ""}</p></div>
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
      ]} end={<>怕出事，先影子。<br />过了，再灰度。</>} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="新提示词上线，怎么验证？" compact>
      <SheetMaker practiceId="rollout" storeKey="rollout" title="上线验证方案" doneTitle="半夜也看得懂" next="再想一步：要是换的是底层模型，你会在灰度前面，加哪一段？"
        sample={{ main: "校准过的评审，判“忠实于政策”的比例", guard: "成本、延迟、转人工、投诉，一起看", fair: "同时跑，5% 给新版，按客户随机分", long: "涨幅超过平时的抖动，样本也够，才下结论", back: "每周挑低分和点踩的，人确认后进题库", stop: "跨租户泄露，一条就停；成本涨过两成，暂停" }}
        fields={[
          { id: "main", name: "主指标", ask: "最想看它变好的，是哪个数？", picks: [{ t: "大家看着觉得更好", no: "大家是谁？怎么算更好？" }, { t: "校准过的评审，判“忠实于政策”的比例" }] },
          { id: "guard", name: "护栏", ask: "还有哪几个数，不许变坏？", picks: [{ t: "成本、延迟、转人工、投诉" }, { t: "质量涨了就行，别的以后看", no: "等你想起来看，账单已经到了。" }] },
          { id: "fair", name: "怎么比", ask: "新旧两版，怎么比才公平？", picks: [{ t: "这周旧版，下周新版", no: "下周要是放假呢？来的人都不一样。" }, { t: "同一时间，5% 给新版，按客户随机分" }] },
          { id: "long", name: "看多久", ask: "什么时候可以下结论？", picks: [{ t: "跑一天，涨了就算", no: "涨的那一点，可能是它自己抖的。" }, { t: "样本够了，涨幅也超过平时的抖动" }] },
          { id: "back", name: "坏例子", ask: "路上捡到的坏例子，怎么办？", picks: [{ t: "每周人工确认，写好答案进题库" }, { t: "当场修好就行", no: "修好了，可下次谁来提醒你？" }] },
          { id: "stop", name: "停线", ask: "写一条：碰到什么，马上停？", hint: "要有具体的数或者具体的事。", min: 6, place: "比如：成本比旧版高出两成，就暂停" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="上线第一周，群里常见" tone="night">
      <Traps step={step} items={[
        { say: "质量涨了，赶紧全量", fix: "护栏翻过了吗？", note: "成本、延迟、投诉，一起看" },
        { say: "跑了一天，好了一个点", fix: "先别放鞭炮", note: "它平时自己就会抖" },
        { say: "点踩多了，撤吧", fix: "那是几个生气的人", note: "看抽样的分数，再决定" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <SampleSlide key="sample" />, <SignalSlide key="signal" />, <CanarySlide key="canary" />,
  <Check key="check" title="想比一比，又不敢让客户试" />, <ShadowSlide key="shadow" />, <LoopSlide key="loop" />, <PickSlide key="pick" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
