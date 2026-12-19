import { useState } from "react";

// Day 28 · 整卷模考 A. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet, Sorter } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** A bucket with six holes; `jets` is how far the water falls out of each. */
const Bucket = ({ jets, full }: { jets: number[]; full: boolean }) => (
  <svg className={`bucket28${full ? " full" : ""}`} viewBox="0 0 720 330" aria-hidden>
    <path className="tin" d="M30 30h660l-34 150a24 24 0 0 1-24 20H88a24 24 0 0 1-24-20z" /><path className="water" d="M42 78h636l-24 102a22 22 0 0 1-22 18H88a22 22 0 0 1-22-18z" /><rect className="rim" x="16" y="16" width="688" height="28" rx="14" />
    {jets.map((j, i) => <g key={i}><circle className="hole" cx={120 + i * 96} cy="184" r="13" /><rect className={`jet j${i}`} x={111 + i * 96} y="186" width="18" height={full ? j : 0} rx="9" /></g>)}
  </svg>
);

/* ───────────── 2 · 时间 ───────────── */

const PACES = [{ t: "一分二十几秒", n: 70 }, { t: "两分钟", n: 50 }, { t: "两分半", n: 40 }, { t: "三分多", n: 32 }];

function Clock() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step < 1 ? 1 : step < 2 ? 2 : 0) : 2);
  const p = PACES[at];
  return (
    <Frame slideId="clock" eyebrow="第一遍，一百分钟" title="一道题，磨多久？" tone="night">
      <div className="b-cols l clock28">
        <div className="dots28" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={i < p.n ? "on" : ""} />)}</div>
        <div className="b-stack" role="status"><p className="b-num">{p.n}<small> / 70 题</small></p><p className="b-big">{at === 0 ? "还剩二十分钟，回头看" : `后面 ${70 - p.n} 道，还没见着`}</p><p className={`b-mid ${show(step, 3)}`}>过了三分钟？<span className="marker">选一个，做记号，走</span></p></div>
      </div>
      <div className="pace28" role="group" aria-label="一道题磨多久">{PACES.map((x, i) => <button key={x.t} type="button" aria-pressed={at === i} className={`b-pill${at === i ? " on" : ""}`} onClick={() => setMine(i)}>{x.t}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 3 · 六个洞 ───────────── */

const SIX = [{ n: "域一", w: 15, r: 75 }, { n: "域二", w: 20, r: 50 }, { n: "域三", w: 15, r: 75 }, { n: "域四", w: 18, r: 65 }, { n: "域五", w: 15, r: 70 }, { n: "域六", w: 17, r: 45 }];
/** Points lost, as a share of the exam: weight times the part that went wrong. */
const lost = (d: (typeof SIX)[0]) => (d.w * (100 - d.r)) / 100;

function Leak() {
  const step = useStep("leak");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const pour = mine !== null || (isClassroom && step >= 2);
  return (
    <Frame slideId="leak" eyebrow="六个域，六个洞" title="哪个漏得最多？先猜一个">
      <div className="leak28">
        <Bucket full={pour} jets={SIX.map((d) => lost(d) * 12)} />
        <div className="names28" role="group" aria-label="六个域">{SIX.map((d, i) => <button key={d.n} type="button" aria-pressed={mine === i} className={`${mine === i ? "mine" : ""}${pour && i === 1 ? " most" : pour && i === 5 ? " next" : ""}`} onClick={() => setMine(i)}><strong>{d.n}</strong><span>对了 {d.r}%</span><small>占 {d.w}%</small></button>)}</div>
      </div>
      <p className="b-moral say28" role="status">{!pour ? "点一个域，倒水！" : mine === 5 ? <>域六对得最少，可域二题多，<span className="marker">漏得更多</span></> : <><span className="marker">域二，域六</span>，先补这两个</>}</p>
    </Frame>
  );
}

/* ───────────── 4 · 为什么 ───────────── */

const Why = () => (
  <Frame slideId="why" eyebrow="四种原因，四种补法" title="这道，是怎么错的？" compact>
    <Sorter className="why28" end="找着原因，才知道怎么补"
      items={[
        { text: "“培训缺口”？没听过这个词。", box: "know", why: "没学过。回 Day 27 看一遍就有了。", hint: "他连词都没见过，是读错了吗？" },
        { text: "题目问最先做什么，我挑了最周全的那个。", box: "read", why: "看岔了。练练先读最后一句。", hint: "他会做，可他答的不是题目问的。" },
        { text: "四个我都懂，挑了“换个更强的模型”。", box: "judge", why: "都懂，没对症。写下漏了哪条线索。", hint: "他说了，四个都懂。" },
        { text: "最后八道，闭着眼选的。", box: "time", why: "前面磨太久了，下次早点走。", hint: "他连题都没看呀。" },
        { text: "“选两个”，我只选了一个。", box: "read", why: "白丢的分！先看清要选几个。", hint: "不是不会，是哪几个字没看见？" }
      ]}
      boxes={[{ id: "know", name: "不知道", note: "回去看课", tint: "sky" }, { id: "judge", name: "判断错", note: "写下漏掉的线索", tint: "coral" }, { id: "read", name: "看岔了", note: "先读最后一句", tint: "sunshine" }, { id: "time", name: "没时间", note: "卡住就走", tint: "mint" }]} />
  </Frame>
);

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="lucky-b" title="心一横，选了 B，对了"
    scene={<div className="b-quote tint-mint coin28"><svg viewBox="0 0 240 240" aria-hidden><circle className="rim" cx="120" cy="120" r="112" /><circle className="gold" cx="120" cy="120" r="92" /><text x="120" y="156" textAnchor="middle">B</text></svg><footer>“反正是对的嘛！”</footer></div>}
    en="How should you treat this question in review?" zh="复盘时，这道题怎么算？"
    options={[
      { en: "Count it as mastered, because the answer was right.", zh: "算掌握了，答案是对的。", outcome: "wrong:master" },
      { en: "Leave it out, and look only at the wrong answers.", zh: "不用管，只看错题。", outcome: "wrong:skip" },
      { en: "Restudy the whole domain that it belongs to.", zh: "把它那个域整个重学。", outcome: "wrong:domain" },
      { en: "Treat it as a miss, and find the deciding clue.", zh: "当错题看，找出能定答案的线索。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 错因表 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const at = Math.max(mine, isClassroom ? (step < 1 ? 0 : step < 2 ? 1 : step < 3 ? 2 : step < 4 ? 3 : 4) : 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="这两个字，不许写" compact>
      <div className="b-cols fill miss28">
        <div className="b-sheet3d"><i>第 23 题 · 域二</i><p>我选了</p><strong>让 Claude 再检查一遍</strong><p>应该选</p><strong>找出它引的报告，对原文</strong><p>为什么错</p>
          {at < 1 ? <span className="blank" /> : at < 2 ? <button type="button" onClick={() => setMine(2)}>粗心<em>划掉它</em></button> : <span className="gone"><s>粗心</s>{at > 2 ? <mark>没看见“要发给全体客户”</mark> : <button type="button" onClick={() => setMine(3)}>再读一遍题</button>}</span>}
          {at > 2 && <small>补法：写下线索，练读题</small>}</div>
        {at > 3 ? <div className="b-sheet3d two"><i>第 41 题 · 域六</i><p>我选了</p><strong>评分很高，直接装上</strong><p>应该选</p><strong>先看它读什么、能动什么</strong><p>为什么错</p><span className="gone"><mark>不知道要先评估</mark></span><small>补法：回去看 Day 25</small></div>
          : <div className="stem28"><p>The report will go to <b className={at > 2 ? "hit" : ""}>all clients</b> tomorrow. Claude's draft cites an industry report. What should she do?</p>{at > 2 && <button type="button" className="b-pill" onClick={() => setMine(4)}>再看一道</button>}</div>}
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 定日子 ───────────── */

const Practice = () => (
  <Sheet practiceId="mock-plan" title="跟自己约一场"
    fields={[
      { id: "when", label: "哪天，几点", hint: "周六上午 9 点", tint: "coral" }, { id: "where", label: "在哪儿，手机放哪", hint: "书房，手机放客厅", tint: "sky" }, { id: "pace", label: "第一遍，几分钟停", hint: "100 分钟，留 20 分钟回头", tint: "sunshine" },
      { id: "stuck", label: "卡住了，怎么办", hint: "选一个，做记号，往下走", tint: "bubblegum" }, { id: "review", label: "什么时候复盘", hint: "下午 2 点，先数六个域", tint: "mint" }
    ]}
    empty="写好了，抄进日历"
    check={(v) => {
      const num = /[0-9一二两三四五六七八九十]/;
      if (!v.when || /有空|再说|改天|尽快/.test(v.when) || !num.test(v.when)) return "wrong:when";
      if (!v.pace || !/[0-9]{2,3}|[一二两三四五六七八九]?[十百]/.test(v.pace)) return "wrong:pace";
      if (!v.stuck || !/选|标|记号|跳|往下|下一/.test(v.stuck)) return "wrong:stuck";
      if (!v.review || /有空|再说|改天/.test(v.review) || !(num.test(v.review) || /当天|下午|晚上|做完|马上/.test(v.review))) return "wrong:review";
      return (v.where ?? "").length < 2 ? "other" : "correct";
    }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="做完以后，这么干？" tone="night">
    <Judge yes="行" no="别" items={[
      { say: "先看总分，心里有个数", truth: false, why: "它换不成考试分数。先数六个域，洞在哪儿一眼就看见。" },
      { say: "六个域都补一点，公平", truth: false, why: "漏得最多的两个，先各给一整段时间。" },
      { say: "这套题，隔天别再做", truth: true, why: "题都记得，分就虚了。要验，换一套没做过的。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="漏，是好事"
    keeps={[
      { big: "一口气", text: "120 分钟，不查，不问，不停", tint: "sky" },
      { big: "两个洞", text: "对了多少，占了多少，一起看", tint: "coral" },
      { big: "一条线索", text: "每道错题写原因，别写粗心", tint: "sunshine" }
    ]}
    next="把洞补上，再倒一桶水"
    read={{ title: "Quiz on Claude Cowork", why: "做完想换换脑子，再玩这份官方课程小测。它不是认证考题，不做也行。", href: "https://academy.claude.com/courses/introduction-to-claude-cowork/quiz-on-claude-cowork", length: "8 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>倒一桶水，<br />看哪儿漏</>} lead="第一场整卷模考，就干这个" orbit={["好紧张呀", "我肯定不行", "漏了！", "先看总分？"]} art={<div className="cover28"><Bucket full jets={[46, 118, 40, 78, 52, 104]} /></div>} />,
  <Clock />, <Leak />, <Why />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
