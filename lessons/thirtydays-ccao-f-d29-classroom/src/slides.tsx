import { Fragment, useState } from "react";

// Day 29 · 整卷模考 B + 精准补漏. One page per narration section, in the same order.

import { Ask, Cover, Sheet, Swaps } from "./blocks";
import { withQuiz } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** Yesterday's bucket, now with four holes; a patched hole gets a plaster and stops dripping. */
const Bucket = ({ shut, at = -1 }: { shut: boolean[]; at?: number }) => (
  <svg className="bucket29" viewBox="0 0 720 320" aria-hidden>
    <path className="tin" d="M30 30h660l-34 150a24 24 0 0 1-24 20H88a24 24 0 0 1-24-20z" /><path className="water" d="M42 78h636l-24 102a22 22 0 0 1-22 18H88a22 22 0 0 1-22-18z" /><rect className="rim" x="16" y="16" width="688" height="28" rx="14" />
    {shut.map((s, i) => <g key={i}><circle className={`hole${at === i ? " at" : ""}`} cx={138 + i * 148} cy="168" r="15" /><rect className="jet" x={128 + i * 148} y="172" width="20" height={s ? 0 : 130} rx="10" />{s && <g className="plaster"><rect x={98 + i * 148} y="148" width="80" height="40" rx="14" /><path d={`M${130 + i * 148} 160v16M${146 + i * 148} 160v16`} /></g>}</g>)}
  </svg>
);

/* ───────────── 先补，再考 ───────────── */

const TONIGHT = [
  { t: "马上再来一套", say: "昨天的题刚见过。分数涨了，你也分不清是补上了，还是把答案背下来了。" },
  { t: "学一个新主题", say: "新东西来不及用，还会挤掉表上那几行。" },
  { t: "补错因表上的行", say: "洞在哪，就补哪。补完，再用没见过的题来验收。" }
];

function Why() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 2, 2, 1, 2][Math.min(step, 4)] : 2);
  return (
    <Frame slideId="why" eyebrow="两套题中间" title="中间那一格，放什么？" compact>
      <div className="flow29" aria-label="第一套，补漏，第二套">
        <div className="node29 tint-sky"><b>第一套</b><span>昨天做完</span></div>
        <i aria-hidden>→</i>
        <div className={`node29 mid tint-sunshine ${show(step, 1)}`}><b>补漏</b><span>三个小时以内</span></div>
        <i aria-hidden>→</i>
        <div className={`node29 tint-mint ${show(step, 1)}`}><b>第二套</b><span>验收补得怎样</span></div>
      </div>
      <div className="pick29" role="group" aria-label="今晚做什么">
        {TONIGHT.map((x, i) => <button key={x.t} type="button" aria-pressed={at === i} className={`${at === i ? "on" : ""}${i === 2 ? " good" : ""}`} onClick={() => setMine(i)}>{x.t}</button>)}
      </div>
      <p className="say29 b-say" role="status" key={at}>{TONIGHT[at].say}</p>
    </Frame>
  );
}

/* ───────────── 不知道：回到那一天 ───────────── */

const DOM = [
  { n: "域一", d: [2, 5], c: "coral" }, { n: "域二", d: [6, 10], c: "sky" }, { n: "域三", d: [11, 14], c: "mint" },
  { n: "域四", d: [16, 20], c: "sunshine" }, { n: "域五", d: [21, 23], c: "bubblegum" }, { n: "域六", d: [24, 27], c: "sky2" }
];

function Unknown() {
  const step = useStep("unknown");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? 5;
  const dom = DOM[at];
  const owner = (day: number) => DOM.findIndex((x) => day >= x.d[0] && day <= x.d[1]);
  return (
    <Frame slideId="unknown" eyebrow="补法一 · 不知道" title="回到讲它的那一天" compact>
      <div className="b-cols l top unk29">
        <div>
          <div className="dom29" role="group" aria-label="六个域">{DOM.map((x, i) => <button key={x.n} type="button" aria-pressed={at === i} className={`tint-${x.c}${at === i ? " on" : ""}`} onClick={() => setMine(i)}>{x.n}</button>)}</div>
          <div className="days29" role="img" aria-label="三十天">{Array.from({ length: 30 }, (_, k) => k + 1).map((day) => {
            const o = owner(day);
            return <span key={day} className={o < 0 ? "none" : `tint-${DOM[o].c}${o === at ? " on" : ""}${day === 25 ? " pin" : ""}`}>{day}</span>;
          })}</div>
          <p className="b-mid range29" role="status">{dom.n}：第 {dom.d[0]} 到 {dom.d[1]} 天</p><p className="b-small pin29">圈出来的第 25 天，是第 41 题要回去的地方</p>
        </div>
        <ol className="three29">
          <li className={show(step, 2)}><b>1</b>只看那一天里，和这一行有关的一段</li>
          <li className={show(step, 2)}><b>2</b>合上，用自己的话讲一遍</li>
          <li className={show(step, 2)}><b>3</b>再去官方文档核对</li>
          <li className={`mins29 ${show(step, 3)}`}>每一行 20 到 30 分钟</li>
          <li className={`ok29 ${show(step, 4)}`}>不看课，说得出装连接器之前要问什么，才算补好</li>
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 判断错：写一句线索 ───────────── */

const NOTES = [
  { t: "要仔细读题", say: "指不到题干里的任何一处，下回你还是不知道该看哪里。", ok: false },
  { t: "收不回来的，先让人核对再发", say: "它指到了题干里的“发出去收不回来”，下回一眼就认得。", ok: true }
];

function Judged() {
  const step = useStep("judged");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= 3 ? 1 : -1) : -1);
  return (
    <Frame slideId="judged" eyebrow="补法二 · 判断错" title="写下当时该抓的那一句" compact>
      <div className="b-cols l top">
        <div className={`b-sheet3d row29 ${show(step, 1)}`}>
          <i>第 23 题 · 域四</i>
          <p>题干写着：这条通知会从<mark>公司总账号</mark>发出，发出去<mark>收不回来</mark></p>
          <p>我选了</p><strong>让 Claude 写好直接发</strong>
          <p>应该选</p><strong>它起草，主管核对，再发</strong>
        </div>
        <div className="b-stack">
          <p className={`b-mid ${show(step, 2)}`}>补法只要一句话。下面两句，哪句写得对？</p>
          <div className="notes29" role="group" aria-label="两种写法">{NOTES.map((n, i) => <button key={n.t} type="button" aria-pressed={at === i} className={`${at === i ? "on" : ""}${n.ok ? " good" : ""}`} onClick={() => setMine(i)}>{n.t}</button>)}</div>
          <p className="b-say" role="status">{at < 0 ? "点一句，看我怎么说" : NOTES[at].say}</p>
          <p className={`b-small ${show(step, 4)}`}>每道三分钟，十几道约四十分钟，写完念几遍</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 圈线索 ───────────── */

const STEMS = [
  { parts: ["The ", "team handbook", " ", "*already says", " every ", "customer email", " ", "*must be approved", " by ", "a manager", ". Mina has ", "a draft ready", " and wants to send it ", "today", ". What should she do first?"], zh: "手册已经写明，每封客户邮件都要经主管批准。Mina 有一份草稿，今天就想发。她该先做什么？", no: "这几个词不改答案，再找找", note: "规定已经写好了，先照它办" },
  { parts: ["Tom", " wants Claude to ", "clean up", " the ", "team drive", " by ", "*deleting old files", ". Deleting them ", "*cannot be undone", ". What should Tom do first?"], zh: "Tom 想让 Claude 清理团队共享盘，办法是删掉旧文件。删了就撤不回。Tom 该先做什么？", no: "这个词没说能不能撤，再找找", note: "这一步撤不回，动手前先问人" }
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
      <p className="zh29">{s.zh}</p>
      <div className="note29" role="status">{done ? <><b>写成一句话</b><strong>{s.note}</strong></> : <strong className="wait">{miss ? s.no : `点出决定答案的词，有 ${keys.length} 处`}</strong>}{done && q === 0 && <button type="button" className="b-pill on" onClick={() => { setOwn(1); setMiss(""); }}>下一道</button>}</div>
    </Frame>
  );
}
const CLUE_SECOND = 3;

/* ───────────── 几类常见线索 ───────────── */

const SIGNS = [
  { w: "对外发布", d: "第 9 天", j: "出错的后果大，核实要做深，必要时交给有资格的人", ex: "发给客户、公众、整个公司", c: "coral" },
  { w: "带引用的数字", d: "第 8 天", j: "回到原文一条条对，让 Claude 自己确认不算核实", ex: "百分比、引文、出处", c: "sky" },
  { w: "规定已经存在", d: "第 26、27 天", j: "先照规定办，再谈别的办法", ex: "手册或政策早就写了", c: "sunshine" },
  { w: "改了撤不回", d: "第 17 天", j: "能不能撤回是一条标准，撤不回的那一步由人拍板", ex: "删除、群发、覆盖", c: "mint" },
  { w: "每周重复", d: "第 19 天", j: "做成别人也能接手的流程，用 Project 和 Skill 固定步骤", ex: "每周都要做一遍", c: "bubblegum" }
];

function Signals() {
  const step = useStep("signals");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 4) : 0);
  return (
    <Frame slideId="signals" eyebrow="路牌，不是答案" title="五类线索，各指一个判断" compact>
      <div className="b-cols l top">
        <ul className="signs29" aria-label="五类线索">{SIGNS.map((x, i) => (
          <li key={x.w} className={show(step, i + 1)}><button type="button" aria-pressed={at === i} className={`tint-${x.c}${at === i ? " on" : ""}`} onClick={() => setMine(i)}><strong>{x.w}</strong><em>想到 {x.d}</em></button></li>
        ))}</ul>
        <div className="b-answer tint-sky aside29" key={at} role="status"><b>像这样的题干</b><p>{SIGNS[at].ex}</p><b>该想到</b><strong>{SIGNS[at].j}</strong></div>
      </div>
    </Frame>
  );
}

/* ───────────── 看岔：先读最后一句 ───────────── */

const ASKS = [
  { w: "first", s: "先做哪一步" }, { w: "best", s: "哪个最合适" }, { w: "NOT", s: "找不对的那个" }, { w: "Select TWO", s: "要选两个" }
];

function Misread() {
  const step = useStep("misread");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<"head" | "last" | null>(null);
  const [ask, setAsk] = useState<number | null>(null);
  const mode = own ?? (isClassroom && step >= 2 ? "last" : "head");
  const marks = mode === "last" && (own !== null || !isClassroom || step >= 3);
  return (
    <Frame slideId="misread" eyebrow="补法三 · 看岔了" title="先问清它问什么" compact>
      <div className="b-cols l top">
        <div className={`${show(step, 1)}`}>
          <div className="b-switch" role="group" aria-label="读题顺序">
            {([["head", "从头读起"], ["last", "先读最后一句"]] as const).map(([id, t]) => <button key={id} type="button" aria-pressed={mode === id} className={mode === id ? "on" : ""} onClick={() => setOwn(id)}>{t}</button>)}
          </div>
          <p className="stem29 s57" data-noclip>
            <span>The comms team of a small firm wants Claude to turn weekly meeting notes into a standard summary. </span>
            <span className={marks ? "con" : ""}>Only two people</span><span> will use it, and they need </span><span className={marks ? "con" : ""}>something working by Friday</span><span>. </span>
            <span className={mode === "last" ? "last" : ""}>What should the team do first?</span>
          </p>
          <div className="opts29"><p className="mine"><i>我选的</i>Build a complete Skill for the whole process.</p><p><i>它问的</i>Try it once in a chat and check the result.</p></div>
        </div>
        <div className="b-stack">
          <p className="b-mid">最后一句常见的几种问法</p>
          <div className="asks29" role="group" aria-label="几种问法">{ASKS.map((a, i) => <button key={a.w} type="button" aria-pressed={ask === i} className={ask === i ? "on" : ""} onClick={() => setAsk(i)}>{a.w}</button>)}</div>
          <p className="b-say" role="status">{ask === null ? "点一个，看它在问什么" : `${ASKS[ask].w}：${ASKS[ask].s}`}</p>
          <p className={`b-small ${show(step, 4)}`}>练二十道，每道开读前先说出它问什么，约四十分钟</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 没时间：练放手 ───────────── */

function Time() {
  const step = useStep("time");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const flagged = mine ?? (isClassroom && step >= 2 ? [2, 6] : []);
  const flip = (i: number) => setMine(flagged.includes(i) ? flagged.filter((x) => x !== i) : [...flagged, i]);
  return (
    <Frame slideId="time" eyebrow="补法四 · 没时间" title="十道题，十四分钟" tone="night">
      <div className={`clock29 ${show(step, 1)}`}><b>14:00</b><span>按一百分钟做七十题折算</span></div>
      <div className="squares29" role="group" aria-label="十道题">{Array.from({ length: 10 }, (_, i) => (
        <button key={i} type="button" aria-pressed={flagged.includes(i)} className={flagged.includes(i) ? "flag" : ""} onClick={() => flip(i)}><b>{i + 1}</b><span>{flagged.includes(i) ? "记下，走" : "做"}</span></button>
      ))}</div>
      <p className="b-moral" role="status">{flagged.length ? <>记了 {flagged.length} 道，<span className="marker">先往下走</span></> : <>卡住的那道，<span className="marker">点一下记下来</span></>}</p>
      <p className={`b-small ${show(step, 3)}`}>目的不是做得快，是习惯放手：放下一道难的，后面几道好拿的才拿得到</p>
    </Frame>
  );
}

/* ───────────── 四块补丁 ───────────── */

const HOLES = [
  { h: "不知道", p: "回去看那一课", no: "这个洞缺的是知识，这块补不住" },
  { h: "判断错", p: "写下漏掉的线索", no: "选项你都懂，再看课也是白看" },
  { h: "看岔了", p: "练先读最后一句", no: "你会做，是没看清问什么" },
  { h: "没时间", p: "卡住就记下往下走", no: "题没做完就没时间了，得练快慢" }
];
/** The patches hang in another order than the holes. */
const RACK = [2, 0, 3, 1];

function Patch() {
  const [shut, setShut] = useState<number[]>([]);
  const [at, setAt] = useState(1);
  const [miss, setMiss] = useState(false);
  const closed = HOLES.map((_, i) => shut.includes(i));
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

/* ───────────── 第二套怎么比 ───────────── */

const SENSE = [
  { t: "我能背出原来的选项和答案", say: "这是记忆。它说明你见过，不说明你补上了。" },
  { t: "我只说得出是哪一类线索", say: "这是认出来了。同一类线索再出现，你现在抓得住。" }
];

function Compare() {
  const step = useStep("compare");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 3 ? 1 : null);
  return (
    <Frame slideId="compare" eyebrow="做完第二套" title="别只看总分" compact>
      <div className="b-cols top">
        <div className="b-stack">
          <p className={`ask29 tint-sky ${show(step, 2)}`}><b>1</b>昨天最弱的两个域，这次上来了吗？</p>
          <p className={`ask29 tint-coral ${show(step, 2)}`}><b>2</b>同一种错，还在不在？</p>
          <p className={`ask29 tint-sunshine line29 ${show(step, 4)}`}><b>写一行</b>这次抓住了什么线索</p>
        </div>
        <div className="b-stack">
          <p className="b-mid">冒出“好像见过”的时候，问自己</p>
          <div className="sense29" role="group" aria-label="好像见过">{SENSE.map((x, i) => <button key={x.t} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setMine(i)}>{x.t}</button>)}</div>
          <p className="b-say" role="status">{at === null ? "点一个，看它说明什么" : SENSE[at].say}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 老师演示：两次对比表 ───────────── */

const TWO = [[75, 75], [50, 65], [75, 80], [65, 65], [70, 75], [45, 70]];
const NAMES = ["域一", "域二", "域三", "域四", "域五", "域六"];
const PLAN = [["今晚", "域二，第 8 天的练习重做，一小时"], ["明晚", "练读题，二十道，四十分钟"], ["后天", "看一遍判断错那几行的线索"]];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= DEMO_FOUR ? 3 : step >= 2 ? 5 : -1) : -1);
  const opened = at === 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="两桶水，比一比" compact>
      <div className="b-cols l two29">
        <div className="bars29" role="group" aria-label="六个域">{TWO.map(([a, b], i) => <button key={i} type="button" aria-pressed={at === i} className={`${at === i ? "on" : ""}${b - a >= 15 ? " up" : b === a && i === 3 ? " flat" : ""}`} onClick={() => setMine(i)}><span><i style={{ height: `${a}%` }} /><i style={{ height: `${b}%` }} /></span><strong>{NAMES[i]}</strong><small>{a} → {b}</small></button>)}</div>
        <div className="b-stack"><p className="b-big" role="status">{at < 0 ? "哪根没长高？点一下" : opened ? "一动没动，大半是“看岔了”" : TWO[at][1] - TWO[at][0] >= 15 ? "补上来了！" : TWO[at][0] === TWO[at][1] ? "本来就稳" : "长了一点点"}</p>
          {opened && <p className="b-say good">不用看课，练读题</p>}
          {opened && <ul className={`plan29 ${show(step, DEMO_FOUR + 1)}`}>{PLAN.map(([d, t]) => <li key={d}><b>{d}</b>{t}</li>)}</ul>}</div>
      </div>
    </Frame>
  );
}
const DEMO_FOUR = 3;

/* ───────────── 三盏灯 ───────────── */

const LAMPS = [{ on: "两套都稳", off: "有一套不稳" }, { on: "没有哪个域塌掉", off: "有个域塌了" }, { on: "时间有富余", off: "时间不够用" }];

function Go() {
  const step = useStep("go");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean[] | null>(null);
  const lit = mine ?? (isClassroom ? (step === 0 ? [false, false, false] : step === 2 ? [true, false, true] : [true, true, true]) : [true, false, true]);
  const go = lit.every(Boolean);
  return (
    <Frame slideId="go" eyebrow="日子留不留" title="看三盏灯" compact>
      <div className="lamps29" role="group" aria-label="三盏灯">{LAMPS.map((l, i) => <button key={l.on} type="button" aria-pressed={lit[i]} className={lit[i] ? "lit" : ""} onClick={() => setMine(lit.map((x, k) => (k === i ? !x : x)))}><svg viewBox="0 0 120 130" aria-hidden><circle className="glow" cx="60" cy="56" r="54" /><path className="bulb" d="M60 16a38 38 0 0 0-22 69c5 4 7 8 7 13h30c0-5 2-9 7-13a38 38 0 0 0-22-69z" /><rect className="cap" x="45" y="102" width="30" height="18" rx="6" /></svg><strong>{lit[i] ? l.on : l.off}</strong></button>)}</div>
      <p className="b-moral go29" role="status">{go ? <>日子留着，<span className="marker">照常复习</span></> : <>往后挪几天，<span className="marker">先补灭的那盏</span></>}</p>
      <div className={`b-row lines29 ${show(step, 2)}`}><span><b>域二</b>占 20%</span><span><b>域四</b>占 18%</span><span>还在一半上下，别硬上</span></div>
      <div className={`b-row lines29 ${show(step, 3)}`}><span>模考的百分比，换不成量表分</span><span>没有任何资料能保证通过</span></div>
    </Frame>
  );
}

/* ───────────── 改期规则 ───────────── */

const WHEN: [string, number][] = [["3 天前", 72], ["考前 48 小时", 48], ["前一天", 24], ["考前 2 小时", 2], ["考前 30 分钟", 0.5]];

function DateRule() {
  const step = useStep("date");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ m: 0 | 1; w: number } | null>(null);
  const cur = own ?? (isClassroom && step >= 1 ? { m: 1 as const, w: 2 } : { m: 0 as const, w: 3 });
  const limit = cur.m === 0 ? 1 : 48;
  const fine = WHEN[cur.w][1] >= limit;
  return (
    <Frame slideId="date" eyebrow="改期规则" title="最晚到什么时候？" compact>
      <div className="b-cols top">
        <div>
          <div className="b-switch" role="group" aria-label="怎么考">
            {["在家线上监考", "去考场"].map((t, m) => <button key={t} type="button" aria-pressed={cur.m === m} className={cur.m === m ? "on" : ""} onClick={() => setOwn({ m: m as 0 | 1, w: cur.w })}>{t}</button>)}
          </div>
          <p className="limit29"><b>{cur.m === 0 ? "1 小时" : "48 小时"}</b>最晚考前</p>
          <div className="when29" role="group" aria-label="现在离考试">{WHEN.map(([t], w) => <button key={t} type="button" aria-pressed={cur.w === w} className={cur.w === w ? "on" : ""} onClick={() => setOwn({ m: cur.m, w })}>{t}</button>)}</div>
        </div>
        <div className="b-stack">
          <div className={`b-answer ${fine ? "tint-mint" : "tint-coral"} verdict29`} key={`${cur.m}${cur.w}`} role="status"><strong>{fine ? "来得及" : "晚了"}</strong><p>{fine ? "改期保留原价" : "考试费作废，还得重新报名"}</p></div>
          <p className={`b-small ${show(step, 3)}`}>在 Pearson 账号里，预约旁边有改期的按钮</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 总分涨了，同一种错还在 ───────────── */

const REPEAT = [["第 12 题", "域四"], ["第 33 题", "域四"], ["第 64 题", "域四"]];

function Repeat() {
  const step = useStep("repeat");
  const { isClassroom } = useLesson();
  const [hit, setHit] = useState<number[]>([]);
  const found = hit.length === 3 || (isClassroom && step >= 2);
  return (
    <Frame slideId="repeat" eyebrow="补法五 · 同一种错" title="总分涨了，洞还在" tone="night">
      <div className="b-cols l top">
        <div className="b-stack">
          <div className={`rise29 ${show(step, 1)}`}><b>总分</b><span /><em>↑</em></div>
          <div className="reps29" role="group" aria-label="三道错题">{REPEAT.map(([q, d], i) => <button key={q} type="button" aria-pressed={hit.includes(i) || found} className={hit.includes(i) || found ? "on" : ""} onClick={() => setHit(hit.includes(i) ? hit : [...hit, i])}><b>{q} · {d}</b><span>选了：全部交给 Claude 一次做完</span></button>)}</div>
        </div>
        <div className="b-stack">
          <p className={`b-say ${found ? "good" : ""}`} role="status">{found ? "共同的线索：题干里写着“整个流程”“全部交给它”" : "把三道题放在一起，点一点，找它们哪里一样"}</p>
          <p className={`b-mid ${show(step, 3)}`}>再找五六道同类题，只看你还选不选它</p>
          <p className={`b-small ${show(step, 4)}`}>只剩两三天，又落在权重大的域，就往后挪几天</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 提问 ───────────── */

const Check = () => (
  <Ask practiceId="three-days" title="三天怎么用"
    scene={<div className="b-quote tint-sunshine days29x"><div><em>3</em>天后考试</div><footer>错因表：域六，多是“不知道”<br />“我想学个全新的！”</footer></div>}
    en="What is the best use of these three days?" zh="这三天，怎么用最好？"
    options={[
      { en: "Learn one brand new topic from scratch this week.", zh: "这周从零学一个全新的主题。", outcome: "wrong:new" },
      { en: "Rewatch every lesson in all six domains again.", zh: "把六个域的每节课再看一遍。", outcome: "wrong:all" },
      { en: "Review only what his error table points to.", zh: "只复习错因表指到的内容。", outcome: "correct" },
      { en: "Take three more full mock exams in a row.", zh: "连着再做三套整卷模考。", outcome: "wrong:mock" }
    ]} />
);

/* ───────────── 最后几天 ───────────── */

const LAST = [
  { t: "倒数第三天", d: "补错因表里，还没补上的行", c: "sky" },
  { t: "倒数第二天", d: "念一遍判断错的线索句；一页纸，每个域写一行最容易忘的", c: "sunshine" },
  { t: "考前一晚", d: "什么都不补，早点睡", c: "mint" }
];

function Last() {
  const step = useStep("lastdays");
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Frame slideId="lastdays" eyebrow="考前最后几天" title="不学新东西" compact>
      <div className="b-cols l top">
        <ol className="last29">{LAST.map((x, i) => <li key={x.t} className={show(step, i === 2 ? 2 : 1)}><button type="button" aria-pressed={open === i} className={`tint-${x.c}${open === i ? " on" : ""}`} onClick={() => setOpen(open === i ? null : i)}><b>{x.t}</b><span>{x.d}</span></button></li>)}</ol>
        <div className="b-stack">
          <p className="nonew29"><s>新主题</s><span>来不及变成习惯，还挤掉表上那几行</span></p>
          <p className={`b-say good ${show(step, 3)}`}>心里发慌，就去看对比表里涨起来的数字</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 三行安排 ───────────── */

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
      { say: "错题当晚重做，对了就算补好", title: "隔一天，换同类题", fix: "刚看过答案，对了只说明记得。换一道同类题，才测得出补没补上。", tint: "sunshine" },
      { say: "分这么低，我不行", title: "它只是在指路", fix: "你才做了两套题，分数在告诉你哪几行还没补好。", tint: "mint" }
    ]} />
  </Frame>
);

/* ───────────── 小结 ───────────── */

const KEEPS = [
  { big: "先补洞", text: "错因表指到哪，就补到哪", tint: "coral" },
  { big: "再倒一桶", text: "看同一种错还在不在", tint: "sky" },
  { big: "三盏灯", text: "都亮了，日子才留着", tint: "sunshine" }
];

function Close() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="补完，再看灯" tone="night">
      <div className="keep-row">{KEEPS.map((k, i) => <div key={k.big} className={`keep tint-${k.tint} ${show(step, i === 2 ? 1 : 0)}`}><strong>{k.big}</strong><p>{k.text}</p></div>)}</div>
      <div className={`after-class wrap29 ${show(step, 2)}`}>
        <div className="tomorrow"><b>明天</b><p>收拾行李，去考场</p></div>
        <a className="watch" href="https://academy.claude.com/tutorials/discernment-toolkit" target="_blank" rel="noreferrer"><b>推荐阅读 · 10 分钟</b><span>How people check Claude’s work</span><small>域二还在丢分，就读这篇，把检查办法补进清单。</small><i aria-hidden>↗</i></a>
        <a className="watch" href="https://www.youtube.com/watch?v=2YCaBqP8muw" target="_blank" rel="noreferrer"><b>推荐观看 · 11 分 54 秒</b><span>Lesson 7: Effective prompting techniques</span><small>域一还在丢分，就挑做错的写法听一听。</small><i aria-hidden>↗</i></a>
      </div>
    </Frame>
  );
}

export const slides = withQuiz([
  <Cover title={<>先补洞，<br />再倒水</>} lead="第二场整卷模考，别急着坐下" orbit={["再来一套！", "还在滴呢", "换个大盆？", "我行不行呀"]} art={<div className="cover29"><Bucket shut={[true, false, true, true]} /></div>} />,
  <Why />, <Unknown />, <Judged />, <Clue />, <Signals />, <Misread />, <Time />, <Patch />, <Compare />, <Demo />, <Go />, <DateRule />, <Repeat />, <Check />, <Last />, <Practice />, <Pitfalls />, <Close />
]);
