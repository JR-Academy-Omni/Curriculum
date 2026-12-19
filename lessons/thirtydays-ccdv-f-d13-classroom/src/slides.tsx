import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Range, Say, Sorter, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 13 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["token", "窗口", "每次不同", "effort"].map((text) => ({ text }))}><CoverSlab big={<>周一 ✓<br />周二 ✗</>} stamp="代码没动过" tone="bubblegum" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">昨天还好，<br />今天就不行</h1>
        <p className="lead cover-in">它到底是怎么<br />写出答案的</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个用例的<b>十次记录</b></p>
      </div>
    </Frame>
  );
}

/* 接词：每一步几个候选，点一下挑一个；每一遍的路不一样 */
const TREE: { cand: [string, number][]; picks: number[] }[] = [
  { cand: [["退款", 52], ["这笔钱", 31], ["费用", 17]], picks: [0, 1, 0] },
  { cand: [["会在", 58], ["预计", 34], ["将", 8]], picks: [0, 1, 1] },
  { cand: [["三天内", 49], ["三个工作日", 41], ["本周", 10]], picks: [0, 1, 2] },
  { cand: [["到账", 63], ["退回", 30], ["返还", 7]], picks: [0, 0, 1] }
];

function NextSlide() {
  const step = useStep("next");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ run: number; at: number } | null>(null);
  const { run, at } = own ?? (isClassroom && Number.isFinite(step) ? [{ run: 0, at: 0 }, { run: 0, at: 3 }, { run: 1, at: 4 }, { run: 2, at: 4 }][Math.min(step, 3)] : { run: 0, at: 0 });
  const words = (r: number, n: number) => TREE.slice(0, n).map((t) => t.cand[t.picks[r % 3]][0]).join("");
  const full = at === TREE.length;
  const past = Array.from({ length: Math.min(run, 2) }, (_, i) => words(run - Math.min(run, 2) + i, 4));
  return (
    <Frame slideId="next" eyebrow="你来替它接" title="下一个词，选哪个？" tone="night" compact>
      <p className="typed">你好，{words(run, at)}{full ? "。" : <i className="caret" />}</p>
      <div className="cands">{full ? <div className="past">{[...past, words(run, 4)].map((w, i) => <p key={i}><span>第 {run - past.length + i + 1} 遍</span>你好，{w}。</p>)}</div> : TREE[at].cand.map(([w, n], i) => <div key={w}><b>{w}</b><i className={`g-${["coral", "sky", "mint"][i]}`} style={{ width: `${n}%` }} /><span>{n}%</span></div>)}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(full ? { run: run + 1, at: 0 } : { run, at: at + 1 })}>{full ? "再写一遍" : "接一个词"}</button><Say>{full ? (run ? "同一个开头，又是另一句" : "再写一遍，看看还一样吗？") : "可能性大的，更常被挑中"}</Say></div>
    </Frame>
  );
}

function WindowSlide() {
  const step = useStep("window");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ turns: number; tools: boolean } | null>(null);
  const { turns, tools } = own ?? (isClassroom && Number.isFinite(step) ? { turns: [1, 5, 5, 7][Math.min(step, 3)], tools: step >= 2 } : { turns: 1, tools: false });
  const parts = [{ n: "规则", w: 6, c: "sky" }, ...(tools ? [{ n: "40 个工具的说明", w: 30, c: "bubblegum" }] : []), { n: turns > 1 ? `前 ${turns - 1} 轮的话` : "", w: (turns - 1) * 6, c: "coral" }, { n: "这句", w: 5, c: "sunshine" }, { n: "回答", w: 7, c: "mint" }];
  return (
    <Frame slideId="window" eyebrow="一次请求，一个箱子" title="你只说了一句，它装了多少？" compact>
      <div className="crate" aria-label={`第 ${turns} 轮`}>{parts.map((x) => x.w > 0 && <i key={x.c} className={`g-${x.c}`} style={{ flexBasis: `${x.w}%` }}>{x.n}</i>)}</div>
      <div className="crate-ctl"><button type="button" className="big-btn run-btn" disabled={turns >= 9} onClick={() => setOwn({ turns: turns + 1, tools })}>再聊一轮</button><Switch on={tools} onChange={(v) => setOwn({ turns, tools: v })}>挂四十个工具，一个没用</Switch></div>
      <Say>{tools ? "没用上，说明书也得带着，每轮都付钱" : turns > 1 ? `第 ${turns} 轮：前面的话，全部重发一遍` : "第 1 轮，箱子还很空"}</Say>
      <p className={`foot-line ${show(step, 3)}`}>写出来的，比读进去的<span className="marker">贵</span></p>
    </Frame>
  );
}

const EFF = ["low", "medium", "high", "xhigh", "max"];
const KNOBS = [
  { name: "工单分五类", time: [1, 2, 4, 7, 10], good: [1, 1, 1, 1, 1], say: ["秒回，分得也对", "也行，慢了一点", "慢了，还是那个答案", "更慢，没更准", "等半天，答案没变"] },
  { name: "三十个人排班", time: [1, 3, 5, 8, 10], good: [0, 0, 1, 1, 1], say: ["秒回，漏了两个人的休假", "快，可还有一处撞班", "想清楚了，排得开", "更仔细，也更慢", "最仔细，最慢，最贵"] }
];

function KnobSlide() {
  const step = useStep("knob");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ job: number; e: number } | null>(null);
  const { job, e } = own ?? (isClassroom && Number.isFinite(step) ? [{ job: 0, e: 1 }, { job: 0, e: 4 }, { job: 1, e: 0 }, { job: 1, e: 2 }][Math.min(step, 3)] : { job: 0, e: 0 });
  const k = KNOBS[job];
  return (
    <Frame slideId="knob" eyebrow="effort" title="该花多少功夫？" tone="night" compact>
      <Tabs names={KNOBS.map((x) => x.name)} now={job} pick={(i) => setOwn({ job: i, e })} />
      <div className="eff"><b>{EFF[e]}</b><Range label="effort" min={0} max={4} step={1} value={e} onChange={(v) => setOwn({ job, e: v })} /></div>
      <div className="gauges"><div><span>时间和费用</span><i className="g-coral" style={{ width: `${k.time[e] * 10}%` }} /></div><div><span>答得对吗</span><em className={k.good[e] ? "ok" : "bad"}>{k.good[e] ? "对" : "有漏"}</em></div></div>
      <Say>{k.say[e]}</Say>
    </Frame>
  );
}

function MatchSlide() {
  return (
    <Frame slideId="match" eyebrow="考题里的样子" title="这件怪事，怪谁？" compact>
      <Sorter slideId="match" at={2} bins={[{ id: "r", name: "每次写法不同" }, { id: "h", name: "历史变长" }, { id: "e", name: "功夫没配对" }, { id: "l", name: "输出上限" }]} items={[
        { text: "同一个用例，时过时不过", bin: "r", why: "跑几次，看通过率" },
        { text: "越聊越慢，账单也跟着涨", bin: "h", why: "每一轮，都把全部历史重发" },
        { text: "只分五类，也要等好几秒", bin: "e", why: "effort 或者档位，配高了" },
        { text: "回答停在半句话", bin: "l", why: "去看 stop_reason，是不是 max_tokens" },
        { text: "很难的推理题，三秒就交卷，还错了", bin: "e", why: "这回是配低了" }
      ]} done="先认原因，再动手" />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="用户在等" compact>
      <ExamQuestion practiceId="slow-sorter"
        en="A service sorts tickets into five simple categories. Users complain that each one takes several seconds. It uses the most capable tier with high effort. What is the best first change?"
        zh="一个服务把工单分成简单的五类，用户抱怨每张都要等好几秒。它用的是最强档位，effort 也很高。最好先改什么？"
        options={[
          { en: "Stream the response so that users see the first words sooner.", zh: "改成流式，让用户早点看到字。", outcome: "wrong:stream" },
          { en: "Lower the effort or use a faster tier, then confirm accuracy on test cases.", zh: "调低 effort 或换快一点的档位，再用用例确认准确率。", outcome: "correct" },
          { en: "Add ten more examples of each category to the prompt.", zh: "每一类再加十个范例。", outcome: "wrong:examples" },
          { en: "Raise max_tokens so that the model has more room to work.", zh: "调高 max_tokens，给它更多空间。", outcome: "wrong:limit" }
        ]} />
    </Frame>
  );
}

const FAILS = [[2, 6], [6], [4], []];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ shape: boolean; ex: boolean; n: number } | null>(null);
  const { shape, ex, n } = own ?? (isClassroom && Number.isFinite(step) ? { shape: step >= 2, ex: step >= 2, n: step === 0 ? 1 : 10 } : { shape: false, ex: false, n: 0 });
  const bad = FAILS[(shape ? 1 : 0) + (ex ? 2 : 0)].filter((i) => i < n);
  return (
    <Frame slideId="demo" eyebrow="从留言里抽订单号和金额" title="同一个用例，跑十次" tone="night" compact>
      <div className="ten">{Array.from({ length: 10 }, (_, i) => <div key={`${n}${shape}${ex}${i}`} className={i >= n ? "" : bad.includes(i) ? "bad" : "ok"}><b>{i >= n ? i + 1 : bad.includes(i) ? "✗" : "✓"}</b></div>)}</div>
      <div className="ten-ctl"><div className="row"><button type="button" className="big-btn" disabled={n >= 10} onClick={() => setOwn({ shape, ex, n: n + 1 })}>跑一次</button><button type="button" className="big-btn ghost" disabled={n >= 10} onClick={() => setOwn({ shape, ex, n: 10 })}>跑满十次</button></div><Switch on={shape} onChange={(v) => setOwn({ shape: v, ex, n: 0 })}>结构化输出</Switch><Switch on={ex} onChange={(v) => setOwn({ shape, ex: v, n: 0 })}>加一个范例</Switch></div>
      <Say>{n === 0 ? "先跑一次看看" : n < 10 ? (bad.length ? "翻车了：JSON 外面多了一句“以下是结果”" : `${n} 次都过了，你敢说它稳吗？`) : bad.length ? `十次过了 ${10 - bad.length} 次` : "十次全过"}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="ten-runs" title="你的十次记录" file="CCDV-F Day 13 · 一个用例跑十次"
    teacher={["从客户留言里抽订单号和退款金额，两项都对才算过", "十次，记通过几次", "结构化输出定形状、给一个范例、代码再校验", "工具说明、历史、规则和回答，全都算"]}
    foot="今晚跑两组，前后比一比"
    steps={[
      { kind: "write", label: "我的用例", ask: "你挑哪个用例？什么样算对？", like: "比如：从留言里抽订单号和金额，两项都对才算过", hint: "写清做什么、怎么算对", min: 8 },
      { kind: "pick", label: "跑几次", ask: "想知道它稳不稳，怎么跑？", outcome: "wrong:once", hint: "一次可能是碰巧", options: [{ text: "跑一次，过了就行", ok: false }, { text: "十次，记通过几次", ok: true }, { text: "跑到它过为止", ok: false }] },
      { kind: "multi", label: "靠什么稳", ask: "想让结果稳，靠哪些？", outcome: "wrong:fix", hint: "哪几样真的管用？", options: [{ text: "结构化输出定形状", ok: true }, { text: "叮嘱它别随机", ok: false }, { text: "给一个范例", ok: true }, { text: "代码再校验", ok: true }] },
      { kind: "pick", label: "箱子里有什么", ask: "哪样东西，不占上下文窗口？", outcome: "wrong:window", hint: "没装进请求的那一样", options: [{ text: "没被调用的工具说明", ok: false }, { text: "它自己写的回答", ok: false }, { text: "你电脑里没发过去的文件", ok: true }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["全算进去", "靠约束", "配得上"]} links={[
    { name: "Tokens: why some inputs cost more", from: "Claude Academy", note: "15 分钟", url: "https://academy.claude.com/tutorials/tokens-and-embeddings" },
    { name: "What happens when you talk to AI?", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai" },
    { name: "Effort", from: "Claude 文档", note: "看 How effort works", url: "https://platform.claude.com/docs/en/build-with-claude/effort" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <NextSlide key="next" />, <WindowSlide key="window" />, <KnobSlide key="knob" />, <MatchSlide key="match" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="想当然" title="三句话，翻过来看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "once", front: "跑一次过了，就算过了", back: "多跑几次", more: "看通过率，别看手气" },
      { id: "free", front: "工具挂着不用，就不要钱", back: "每轮都付", more: "说明书跟着每个请求走" },
      { id: "max", front: "什么活都开最高档", back: "配得上就好", more: "简单的活，只会更慢更贵" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
