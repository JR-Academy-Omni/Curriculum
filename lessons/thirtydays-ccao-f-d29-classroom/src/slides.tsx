import { Fragment, useState } from "react";

// Day 29 · 整卷模考 B + 精准补漏. One page per narration section, in the same order.

import { Ask, Cover, Sheet, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** Yesterday's bucket, now with four holes; a patched hole gets a plaster and stops dripping. */
const Bucket = ({ shut, at = -1 }: { shut: boolean[]; at?: number }) => (
  <svg className="bucket29" viewBox="0 0 720 320" aria-hidden>
    <path className="tin" d="M30 30h660l-34 150a24 24 0 0 1-24 20H88a24 24 0 0 1-24-20z" /><path className="water" d="M42 78h636l-24 102a22 22 0 0 1-22 18H88a22 22 0 0 1-22-18z" /><rect className="rim" x="16" y="16" width="688" height="28" rx="14" />
    {shut.map((s, i) => <g key={i}><circle className={`hole${at === i ? " at" : ""}`} cx={138 + i * 148} cy="168" r="15" /><rect className="jet" x={128 + i * 148} y="172" width="20" height={s ? 0 : 130} rx="10" />{s && <g className="plaster"><rect x={98 + i * 148} y="148" width="80" height="40" rx="14" /><path d={`M${130 + i * 148} 160v16M${146 + i * 148} 160v16`} /></g>}</g>)}
  </svg>
);

/* ───────────── 2 · 四块补丁 ───────────── */

const HOLES = [
  { h: "不知道", p: "回去看那一课", no: "这个洞缺的是知识，这块补不住" },
  { h: "判断错", p: "写下漏掉的线索", no: "选项你都懂，再看课也是白看" },
  { h: "看岔了", p: "练先读最后一句", no: "你会做，是没看清问什么" },
  { h: "没时间", p: "三分钟没头绪就走", no: "题没做完就没时间了，得练快慢" }
];
/** The patches hang in another order than the holes. */
const RACK = [2, 0, 3, 1];

function Patch() {
  const step = useStep("patch");
  const { isClassroom } = useLesson();
  const [shut, setShut] = useState<number[]>([]);
  const [at, setAt] = useState(1);
  const [miss, setMiss] = useState(false);
  const auto = isClassroom && step >= PATCH_SHOWN && step < 90 && !shut.length;
  const closed = HOLES.map((_, i) => shut.includes(i) || (auto && i === 1));
  const all = closed.every(Boolean);
  const stick = (p: number) => {
    if (p !== at) return setMiss(true);
    setMiss(false); const next = [...shut, at]; setShut(next); const left = [0, 1, 2, 3].find((i) => !next.includes(i)); if (left !== undefined) setAt(left);
  };
  return (
    <Frame slideId="patch" eyebrow="四个洞" title="四个洞，四块补丁">
      <div className="b-cols l patch29">
        <div><Bucket shut={closed} at={all ? -1 : at} />
          <div className="holes29" role="group" aria-label="四个洞">{HOLES.map((x, i) => <button key={x.h} type="button" disabled={closed[i]} aria-pressed={at === i} className={closed[i] ? "shut" : at === i ? "on" : ""} onClick={() => { setAt(i); setMiss(false); }}>{x.h}</button>)}</div></div>
        <div className="b-stack"><p className="b-big" role="status">{all ? "四个洞，都不滴了" : miss ? "还在漏！" : `“${HOLES[at].h}”，贴哪块？`}<small>{all ? "补的时候，别学新东西" : miss ? HOLES[at].no : "挑错了，重新贴就行"}</small></p>
          <div className="rack29" role="group" aria-label="四块补丁">{RACK.map((p) => <button key={p} type="button" disabled={closed[p]} className={closed[p] ? "used" : ""} onClick={() => stick(p)}>{HOLES[p].p}</button>)}</div></div>
      </div>
    </Frame>
  );
}
const PATCH_SHOWN = 2;

/* ───────────── 3 · 圈线索 ───────────── */

const STEMS = [
  { parts: ["The ", "team handbook", " ", "*already says", " every ", "customer email", " ", "*must be approved", " by ", "a manager", ". Mina has ", "a draft ready", " and wants to send it ", "today", ". What should she do first?"], no: "这几个词不改答案，再找找", note: "规定已经写好了，先照它办" },
  { parts: ["Tom", " wants Claude to ", "clean up", " the ", "team drive", " by ", "*deleting old files", ". Deleting them ", "*cannot be undone", ". What should Tom do first?"], no: "这个词没说能不能撤，再找找", note: "这一步撤不回，动手前先问人" }
];

function Clue() {
  const step = useStep("clue");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [hit, setHit] = useState<string[]>([]);
  const [miss, setMiss] = useState("");
  const q = own ?? (isClassroom && step >= CLUE_SECOND ? 1 : 0);
  const s = STEMS[q];
  const keys = s.parts.filter((p) => p[0] === "*");
  const on = (p: string) => hit.includes(p) || (isClassroom && step >= (q ? CLUE_SECOND + 1 : 99) && p[0] === "*");
  const done = keys.every(on);
  return (
    <Frame slideId="clue" eyebrow="找线索" title="圈出那几个词" tone="night">
      <p className="stem29">{s.parts.map((p, i) => /[A-Za-z]/.test(p) && i > 0 && p.trim() === p && p[0] !== "." ? <button key={i} type="button" aria-pressed={on(p)} className={on(p) ? "hit" : miss === p ? "no" : ""} onClick={() => { setOwn(q); if (p[0] === "*") { setHit([...hit, p]); setMiss(""); } else setMiss(p); }}>{p.replace("*", "")}</button> : <Fragment key={i}>{p.replace("*", "")}</Fragment>)}</p>
      <div className="note29" role="status">{done ? <><b>写成一句话</b><strong>{s.note}</strong></> : <strong className="wait">{miss ? s.no : `点出决定答案的词，有 ${keys.length} 处`}</strong>}{done && q === 0 && <button type="button" className="b-pill on" onClick={() => { setOwn(1); setMiss(""); }}>下一道</button>}</div>
    </Frame>
  );
}
const CLUE_SECOND = 3;

/* ───────────── 4 · 三盏灯 ───────────── */

const LAMPS = [{ on: "两次都稳", off: "有一次不稳" }, { on: "没有哪个域塌掉", off: "有个域塌了" }, { on: "时间有富余", off: "时间不够用" }];

function Go() {
  const step = useStep("go");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean[] | null>(null);
  const lit = mine ?? (isClassroom ? (step === 2 ? [true, false, true] : [true, true, true]) : [true, false, true]);
  const go = lit.every(Boolean);
  return (
    <Frame slideId="go" eyebrow="日子留不留" title="看三盏灯">
      <div className="lamps29" role="group" aria-label="三盏灯">{LAMPS.map((l, i) => <button key={l.on} type="button" aria-pressed={lit[i]} className={lit[i] ? "lit" : ""} onClick={() => setMine(lit.map((x, k) => (k === i ? !x : x)))}><svg viewBox="0 0 120 130" aria-hidden><circle className="glow" cx="60" cy="56" r="54" /><path className="bulb" d="M60 16a38 38 0 0 0-22 69c5 4 7 8 7 13h30c0-5 2-9 7-13a38 38 0 0 0-22-69z" /><rect className="cap" x="45" y="102" width="30" height="18" rx="6" /></svg><strong>{lit[i] ? l.on : l.off}</strong></button>)}</div>
      <p className="b-moral go29" role="status">{go ? <>日子留着，<span className="marker">照常复习</span></> : <>往后挪几天，<span className="marker">先补灭的那盏</span></>}</p>
      <div className={`b-row lines29 ${show(step, 3)}`}><span><b>在家考</b>最晚考前 1 小时改</span><span><b>去考场</b>最晚考前 48 小时改</span><span>线内改期，原价不变</span></div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="three-days" title="三天怎么用"
    scene={<div className="b-quote tint-sunshine days29"><div><em>3</em>天后考试</div><footer>错因表：域六，多是“不知道”<br />“我想学个全新的！”</footer></div>}
    en="What is the best use of these three days?" zh="这三天，怎么用最好？"
    options={[
      { en: "Learn one brand new topic from scratch this week.", zh: "这周从零学一个全新的主题。", outcome: "wrong:new" },
      { en: "Rewatch every lesson in all six domains again.", zh: "把六个域的每节课再看一遍。", outcome: "wrong:all" },
      { en: "Review only what his error table points to.", zh: "只复习错因表指到的内容。", outcome: "correct" },
      { en: "Take three more full mock exams in a row.", zh: "连着再做三套整卷模考。", outcome: "wrong:mock" }
    ]} />
);

/* ───────────── 6 · 两次对比 ───────────── */

const TWO = [[75, 75], [50, 65], [75, 80], [65, 65], [70, 75], [45, 70]];
const NAMES = ["域一", "域二", "域三", "域四", "域五", "域六"];
const PLAN = [["今晚", "域二，一小时"], ["明晚", "练读题，四十分钟"], ["后天", "看一遍“判断错”那几行"]];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= DEMO_FOUR ? 3 : step >= 1 ? 5 : -1) : -1);
  const opened = at === 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="两桶水，比一比" compact>
      <div className="b-cols l two29">
        <div className="bars29" role="group" aria-label="六个域">{TWO.map(([a, b], i) => <button key={i} type="button" aria-pressed={at === i} className={`${at === i ? "on" : ""}${b - a >= 15 ? " up" : b === a && i === 3 ? " flat" : ""}`} onClick={() => setMine(i)}><span><i style={{ height: `${a}%` }} /><i style={{ height: `${b}%` }} /></span><strong>{NAMES[i]}</strong><small>{a} → {b}</small></button>)}</div>
        <div className="b-stack"><p className="b-big" role="status">{at < 0 ? "哪根没长高？点一下" : opened ? "一动没动，全是“看岔了”" : TWO[at][1] - TWO[at][0] >= 15 ? "补上来了！" : TWO[at][0] === TWO[at][1] ? "本来就稳" : "长了一点点"}</p>
          {opened && <p className="b-say good">不用看课，练读题</p>}
          {opened && <ul className={`plan29 ${show(step, DEMO_FOUR + 1)}`}>{PLAN.map(([d, t]) => <li key={d}><b>{d}</b>{t}</li>)}</ul>}</div>
      </div>
    </Frame>
  );
}
const DEMO_FOUR = 3;

/* ───────────── 7 · 三行安排 ───────────── */

const Practice = () => (
  <Sheet practiceId="repair-plan" title="你的三行安排"
    fields={[
      { id: "d1", label: "今晚，补什么", hint: "域二，把 Day 8 的练习重做一遍", tint: "coral" }, { id: "d2", label: "明天，补什么", hint: "练先读最后一句，做十道", tint: "sky" }, { id: "d3", label: "后天，补什么", hint: "看一遍“判断错”那几行", tint: "sunshine" },
      { id: "long", label: "每次多久", hint: "四十分钟，到点就停", tint: "bubblegum" }, { id: "date", label: "考试日期，为什么", hint: "往后挪三天，域二还没稳", tint: "mint" }
    ]}
    empty="写好了，贴在桌前"
    check={(v) => {
      const rows = [v.d1 ?? "", v.d2 ?? "", v.d3 ?? ""];
      if (rows.some((x) => /好好|加油|多看|多复习|努力|认真/.test(x))) return "wrong:vague";
      if (rows.some((x) => /学(一个|点|个)?新|新(主题|东西|内容|课)/.test(x))) return "wrong:new";
      if (!/[0-9一二两三四五六七八九十半].*(分|时|钟|刻)/.test(v.long ?? "")) return "wrong:nolong";
      return rows.some((x) => x.length < 4) || (v.date ?? "").length < 4 ? "other" : "correct";
    }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="心里是不是这么想？" tone="night">
    <Swaps items={[
      { say: "补漏，就是全部重学", title: "指到哪，补到哪", fix: "错因表没提的，先放着。", tint: "sky" },
      { say: "这次分高，稳了！", title: "三盏灯都亮才算", fix: "两次都稳，没有域塌掉，时间有富余。", tint: "sunshine" },
      { say: "分这么低，我不行", title: "洞找到了，是好事", fix: "往后挪几天，不丢脸。改期原价不变。", tint: "mint" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="补完，再看灯"
    keeps={[
      { big: "先补洞", text: "错因表指到哪，就补到哪", tint: "coral" },
      { big: "再倒一桶", text: "看哪个洞补上了", tint: "sky" },
      { big: "三盏灯", text: "都亮了，日子才留着", tint: "sunshine" }
    ]}
    next="收拾行李，去考场"
    watch={{ title: "Lesson 7: Effective prompting techniques", why: "域一还在丢分，就挑你做错的写法听一听。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=2YCaBqP8muw", length: "11 分 54 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>先补洞，<br />再倒水</>} lead="第二场整卷模考，别急着坐下" orbit={["再来一套！", "还在滴呢", "换个大盆？", "我行不行呀"]} art={<div className="cover29"><Bucket shut={[true, false, true, true]} /></div>} />,
  <Patch />, <Clue />, <Go />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
