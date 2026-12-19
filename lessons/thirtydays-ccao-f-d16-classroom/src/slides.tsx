import { useEffect, useState } from "react";

// Day 16 · 用 Claude 走完一份调研交付物. One page per narration section, in the same order.

import { Ask, Cover, Judge, Series } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LEGS = [{ name: "需求", tint: "sky" }, { name: "调研", tint: "mint" }, { name: "分析", tint: "sunshine" }, { name: "计划", tint: "coral" }] as const;
const Track = () => <div className="track16" data-noclip>{LEGS.map((l, i) => <span key={l.name} className={`tint-${l.tint}`}><i>{i + 1}</i>{l.name}</span>)}</div>;

/* ───────────── 2 · 滚雪球 ───────────── */

const ROLL = ["涨了三成，写成三倍", "按三倍算：要 20 个班", "先招 20 个老师！"];

function Relay() {
  const step = useStep("relay");
  const { isClassroom } = useLesson();
  const [gate, setGate] = useState<boolean | null>(null);
  const [run, setRun] = useState(0);
  const [at, setAt] = useState(0);
  const open = gate ?? (isClassroom && step >= 3);
  const go = run > 0 || (isClassroom && step >= 2);
  useEffect(() => {
    if (!go) return;
    setAt(1);
    if (open) return;
    const a = setTimeout(() => setAt(2), 700);
    const b = setTimeout(() => setAt(3), 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [go, run, open]);
  const stop = open && at >= 1;
  return (
    <Frame slideId="relay" eyebrow="四段接力" title="一个小错，能滚多大？" tone="night">
      <div className="legs16">{LEGS.map((l, i) => <div key={l.name} className={`tint-${l.tint}${at > 0 && i >= 1 && i <= at && !stop ? " hurt" : ""}`}><strong>{l.name}</strong><p>{["问清要什么", "带链接的结论", "算增长、算班数", "写一页建议"][i]}</p>
        {at > 0 && i >= 1 && i <= at && (!stop || i === 1) && <em key={`${run}-${i}`} className={stop ? "caught" : `s${i}`}>{stop ? "拦下：三成，不是三倍" : ROLL[i - 1]}</em>}
        {i === 1 && <b className={`gate16${open ? " on" : ""}`} aria-hidden />}</div>)}</div>
      <div className="b-row relay-row"><button type="button" className="run-btn" onClick={() => { setGate(open); setAt(0); setRun(run + 1); }}>{at ? "再跑一遍" : "跑一遍"}</button><button type="button" className={`b-pill${open ? " on" : ""}`} aria-pressed={open} onClick={() => { setGate(!open); setAt(0); setRun(0); }}>{open ? "第二道闸门开着" : "打开第二道闸门"}</button><p className="b-mid" role="status">{stop ? "停五分钟，省一个大坑" : at >= 3 ? "是哪一步歪的？找不着了" : ""}</p></div>
    </Frame>
  );
}

/* ───────────── 3 · 闸门 ───────────── */

const GATES = [
  { look: "清单发给老板，逐条确认", pass: "老板回了“就这些”" }, { look: "抽五条关键结论，点开原文", pass: "五条原文都支持" },
  { look: "用的哪张表？续报按人还是按单？", pass: "抽三行手算，一样" }, { look: "预算、人手、时间，和现实对", pass: "你和老板都敢签字" }
];

function Gate() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step < 1 ? -1 : 1);
  const L = LEGS[Math.max(0, at)];
  return (
    <Frame slideId="gate" eyebrow="别写“检查一下”" title="闸门上，写两行字">
      <div className="b-row" role="group" aria-label="四段">{LEGS.map((l, i) => <button key={l.name} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{l.name}</button>)}</div>
      <div className={`arch16 tint-${L.tint}${at < 0 ? " blank" : ""}`} key={at}>{at < 0 ? <p className="b-big">“检查一下”</p> : <><div><b>我查什么</b><p>{GATES[at].look}</p></div><div><b>怎样算过关</b><p>{GATES[at].pass}</p></div></>}</div>
      <p className={`b-moral ${show(step, 2)}`}>换个同事来，<span className="marker">照着能查吗？</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 只有你知道 ───────────── */

const RIVALS = [["甲家", "¥2,980 / 人"], ["乙家", "¥3,600 / 人"], ["丙家", "¥1,980 / 人"]];

function Yours() {
  const step = useStep("yours");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(false);
  const told = mine || (isClassroom && step >= 1);
  return (
    <Frame slideId="yours" eyebrow="它查不到的" title="这张表全对，少了什么？">
      <div className="b-cols fill rival16">
        <div className="b-sheet3d">{RIVALS.map(([n, p], i) => <p key={n} className={told && i === 2 ? "shut" : ""}><b>{n}</b><span>{p}</span>{told && i === 2 && <em>上个月关门了</em>}</p>)}
          <button type="button" className="run-btn" disabled={told} onClick={() => setMine(true)}>{told ? "补上了" : "补上只有你知道的"}</button></div>
        <div className={`baton16 ${show(step, 2)}`}><p><b>做了</b>查了三家的价格</p><p><b>依据</b>三家官网</p><p className={step >= 3 ? "hot" : ""}><b>没把握</b>丙家的页面很久没动</p></div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>它指路，<span className="marker">你来查</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="gate-wording" title="这道闸门，写了等于没写"
    scene={<div className="b-quote tint-sunshine"><span>“看一下<br />分析对不对。”</span><footer>分析这一段<br />她写的检查点</footer></div>}
    en="Which version is the best checkpoint?" zh="哪一句是最好的检查点？"
    options={[
      { en: "Review the whole analysis very carefully and take enough time.", zh: "非常仔细地看一遍整份分析，时间给够。", outcome: "wrong:careful" },
      { en: "Ask Claude whether its analysis contains any mistakes.", zh: "问 Claude，它的分析里有没有错。", outcome: "wrong:ask" },
      { en: "Read the analysis again after the plan has been approved.", zh: "计划批下来之后，再读一遍分析。", outcome: "wrong:end" },
      { en: "Confirm the file and the definition; recompute three rows.", zh: "确认用的哪张表、什么口径，手算三行。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 前两棒 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [boss, setBoss] = useState(false);
  const [src, setSrc] = useState(false);
  const [word, setWord] = useState(false);
  const asked = boss || (isClassroom && step >= 1);
  const opened = src || (isClassroom && step >= 2);
  const fixed = word || (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="停两下，改两处" compact>
      <div className="b-cols fill legs2">
        <div className="b-wash tint-sky"><b className="tag16">第一棒 · 需求</b><p className="b-ai">“要不要开”，看利润，还是看名气？</p><button type="button" className="b-pill" disabled={asked} onClick={() => setBoss(true)}>去问老板</button>{asked && <p className="b-me" role="status">利润为主，但不能亏。</p>}</div>
        <div className="b-wash tint-mint"><b className="tag16">第二棒 · 调研</b><p className="b-ai">{fixed ? <mark data-noclip>有一家机构</mark> : "多数机构"}按人收费。<button type="button" className="src16" aria-label="点开来源" onClick={() => setSrc(true)}>来源 ↗</button></p>{opened && <><p className="orig16" role="status">原文：“<u>我们这家</u>按人收费。”</p><button type="button" className="b-pill" disabled={fixed} onClick={() => setWord(true)}>{fixed ? "改好了" : "改掉“多数”"}</button></>}</div>
      </div>
      <p className="end16" role="status">{asked && fixed ? <>改了一行，换了一个词，<span className="marker">后面两棒都稳了</span></> : "两棒，各停一下"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 四段 ───────────── */

const Practice = () => (
  <Series practiceId="four-gates" title="你的四段接力" count={4} unit="第 # 段（需求、调研、分析、计划）"
    fields={[{ id: "ai", label: "Claude 做什么", hint: "联网查，结论带来源" }, { id: "me", label: "我查什么", hint: "抽五条，点开原文" }, { id: "ok", label: "怎样算过关", hint: "五条原文都支持" }]}
    check={(all) => all.some((e) => /^(检查|看|查|核对|审核)?(一下|一遍|整体|全部|仔细)/.test(e.text.me.trim()) || /^(检查|审核|核对|复核)$/.test(e.text.me.trim())) ? "wrong:vague" : new Set(all.map((e) => e.text.me.trim())).size < 4 ? "wrong:copy" : all.some((e) => Object.values(e.text).some((t) => t.trim().length < 4)) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "有引用了，可以信了", truth: false, why: "引用是线索。点开，看原文是不是这个意思。" },
      { say: "最后通读一遍，顺就交", truth: false, why: "四段的错混在一起，看不出是哪一步带进来的。" },
      { say: "代码算的数，我抽三行手算", truth: true, why: "还要看它用的哪张表。表错了，算得再准也白算。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="四棒，棒棒有人看"
    keeps={[
      { big: "四段", text: "需求、调研、分析、计划", tint: "sky" },
      { big: "停一下", text: "每次交棒前查，不堆到最后", tint: "sunshine" },
      { big: "两行字", text: "我查什么，怎样算过关", tint: "mint" }
    ]}
    next="每一小步，到底该谁来做？四条标准，量一量。"
    read={{ title: "Using Research", why: "调研这一棒怎么开、怎么问，跟着短片做一遍。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/using-research", length: "3 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>老板一句话<br />怎么变报告？</>} lead="四段接力，每棒停一下" orbit={["帮我看看", "这数哪来的？", "多数是几家", "谁签字"]} art={<Track />} />,
  <Relay />, <Gate />, <Yours />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
