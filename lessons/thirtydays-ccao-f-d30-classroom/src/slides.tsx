import { useState } from "react";

// Day 30 · 约考、考前 48 小时和考场. One page per narration section, in the same order.

import { Ask, Cover, Sheet, Switch, type Tint } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Suitcase = () => (
  <svg className="case30" viewBox="0 0 560 470" aria-hidden>
    <path className="lid" d="M60 190 100 40a30 30 0 0 1 29-22h302a30 30 0 0 1 29 22l40 150z" /><path className="lining" d="M92 176 122 58h316l30 118z" /><path className="strap" d="M190 58h26l-12 118h-28zM344 58h26l14 118h-28z" />
    <rect className="card a" x="120" y="112" width="126" height="140" rx="12" /><circle className="face" cx="156" cy="158" r="18" /><path className="ink" d="M184 148h44M184 170h34M136 206h92" /><rect className="card b" x="262" y="96" width="104" height="150" rx="12" /><path className="ink" d="M280 126h66M280 152h66M280 178h44" /><circle className="clock" cx="428" cy="178" r="46" /><path className="ink" d="M428 150v30l20 14" />
    <rect className="box" x="40" y="206" width="480" height="210" rx="34" /><path className="line" d="M40 262h480" /><rect className="lock" x="250" y="240" width="60" height="46" rx="10" /><circle className="wheel" cx="116" cy="430" r="20" /><circle className="wheel" cx="444" cy="430" r="20" />
  </svg>
);

/* ───────────── 2 · 先后别反 ───────────── */

const FOUR = [{ t: "核对姓名和证件", s: "对不上，后面全白搭", tint: "coral" }, { t: "跑系统测试", s: "同一台电脑，同一间房", tint: "sky" }, { t: "选日期和时区", s: "时区最容易看错", tint: "sunshine" }, { t: "付钱", s: "金额以结账页为准", tint: "mint" }] as const;
const DEALT = [3, 1, 0, 2];

function First() {
  const step = useStep("first");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [miss, setMiss] = useState<number | null>(null);
  const n = mine ?? (isClassroom && step >= 4 ? 4 : 0);
  const tap = (i: number) => { if (i === n) { setMine(n + 1); setMiss(null); } else { setMine(n); setMiss(i); } };
  return (
    <Frame slideId="first" eyebrow="先后别反" title="四件事，哪个在前？">
      <div className="four30" role="group" aria-label="四件事">{DEALT.map((i) => { const f = FOUR[i]; const on = i < n; return <button key={f.t} type="button" disabled={on} aria-label={f.t} className={`${on ? `on tint-${f.tint}` : ""}${miss === i ? " no" : ""}`} onClick={() => tap(i)}><b>{on ? i + 1 : "?"}</b><strong>{f.t}</strong><span>{on ? f.s : ""}</span></button>; })}</div>
      <p className="b-moral" role="status">{n === 4 ? <>测不过？<span className="marker">一分钱还没花</span></> : miss === 3 ? "先别付，系统测试还没跑" : miss !== null ? "还有一张，得排在它前面" : n ? "对，下一张" : "按先后，一张一张点"}</p>
    </Frame>
  );
}

/* ───────────── 3 · 最晚什么时候 ───────────── */

const WHEN = [{ t: "考前 3 天", h: 72 }, { t: "考前 1 天", h: 24 }, { t: "考前 2 小时", h: 2 }, { t: "考前半小时", h: 0.5 }];
const ROADS = [{ t: "在家考", s: "考前 1 小时", h: 1 }, { t: "去考场", s: "考前 48 小时", h: 48 }];

function Deadline() {
  const step = useStep("deadline");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step < 1 ? 0 : step < 2 ? 3 : step < 3 ? 1 : 0) : 0);
  return (
    <Frame slideId="deadline" eyebrow="改期线" title="现在改，还来得及吗？" tone="night">
      <div className="roads30" role="status">{ROADS.map((r) => { const ok = WHEN[at].h >= r.h; return <div key={r.t} className={ok ? "ok" : "late"}><strong>{r.t}</strong><span>最晚{r.s}</span><em>{ok ? "还能改" : "过线了"}</em><small>{ok ? "原价还在" : "再改，考试费作废"}</small></div>; })}</div>
      <p className="now30">现在：<b>{WHEN[at].t}</b></p>
      <input className="range30" type="range" min={0} max={3} value={at} aria-label="现在离考试还有多久" aria-valuetext={WHEN[at].t} onChange={(e) => setMine(Number(e.target.value))} />
      <div className="ends30">{WHEN.map((w) => <span key={w.t}>{w.t.replace("考前 ", "").replace("考前", "")}</span>)}</div>
      <p className={`b-mid last30 ${show(step, 1)}`}>没去、迟到太久，<span className="marker">也作废</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 那张桌子 ───────────── */

const THINGS = ["笔记", "书", "手机", "第二块屏幕"];

function Room() {
  const step = useStep("room");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const gone = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const left = THINGS.filter((_, i) => !gone(i)).length;
  return (
    <Frame slideId="room" eyebrow="在家考的那张桌子" title="不能留的，拿走">
      <div className="b-cols l room30">
        <div className="desk30"><div className="screen30"><i /><span>{left ? `还有 ${left} 样` : "桌上干净了，只剩你"}</span></div><div className="things30" role="group" aria-label="桌上的东西">{THINGS.map((t, i) => <button key={t} type="button" disabled={gone(i)} className={`t${i}${gone(i) ? " gone" : ""}`} onClick={() => setMine([...mine, i])}>{t}</button>)}</div></div>
        <div className="b-stack rules30"><p className={show(step, 2)}><b>先接受保密协议</b>题目不能记，也不能说</p><p className={show(step, 3)}><b>脑子空了？</b>就读最后一句</p><div className={`bar30 ${show(step, 4)}`}><i>做题 100 分钟</i><i>回看 20 分</i></div><p className={`plain ${show(step, 4)}`}>没有新理由，别改答案</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 两条路 ───────────── */

function After() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"yes" | "no" | null>(null);
  const side = mine ?? (isClassroom && step >= 2 ? "no" : "yes");
  return (
    <Frame slideId="after" eyebrow="考完以后" title="两条路，都有下一步" tone="night">
      <Switch label="过了还是没过" value={side} onChange={setMine} options={[{ id: "yes", text: "过了" }, { id: "no", text: "没过" }]} />
      <div className="road30" key={side} role="status">{side === "yes"
        ? <><div className="tint-mint"><strong>12 个月</strong><span>证书有效</span></div><div className="tint-sky"><strong>到期前</strong><span>做一次免费评估，不监考，就能续</span></div><div className="tint-coral"><strong>过期了</strong><span>要全价重考</span></div></>
        : <><div className="tint-sunshine"><strong>14 天</strong><span>第一次没过之后</span></div><div className="tint-sunshine"><strong>30 天</strong><span>第二次之后</span></div><div className="tint-sunshine"><strong>90 天</strong><span>第三次之后</span></div></>}</div>
      <p className="b-mid foot30">{side === "yes" ? "在 Partner Academy 做评估，日历上先记一笔" : "12 个月最多考 4 次，每次重新付费。各域百分比，就是补课单"}</p>
      <p className={`b-moral ${show(step, 5)}`}>720 是量表分，<span className="marker">不是对了 72%</span></p>
    </Frame>
  );
}

/* ───────────── 6 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="two-names" title="两个名字"
    scene={<div className="b-quote tint-sky names30"><div><small>证件</small>LIU XIAOMEI</div><div><small>报名资料</small>May Liu</div><footer>考试在下周</footer></div>}
    en="What should she do?" zh="她该怎么办？"
    options={[
      { en: "Show a business card to prove who she is.", zh: "拿一张名片证明她是谁。", outcome: "wrong:bring" },
      { en: "Update the profile name to match her ID now.", zh: "现在就把资料改成和证件一样。", outcome: "correct" },
      { en: "Keep the name, since everyone knows her nickname.", zh: "不改，昵称大家都认识。", outcome: "wrong:nick" },
      { en: "Explain the difference to the proctor on exam day.", zh: "考试当天，跟监考解释。", outcome: "wrong:explain" }
    ]} />
);

/* ───────────── 7 · 清单 ───────────── */

const LIST = [{ k: "时间", v: "周三 14:00，时区核对过", w: "时区最容易看错" }, { k: "证件", v: "护照，名字和资料一致", w: "一个字一个字对" }, { k: "系统测试", v: "周一晚上，考试那台电脑", w: "起不来，还有两天换办法" }, { k: "改不改期", v: "周二晚上拿主意", w: "最晚周三 13:00，不卡线" }, { k: "最后两天", v: "错因表，一页速查", w: "不学新东西" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState(false);
  const [mine, setMine] = useState<number | null>(null);
  const open = cut || (isClassroom && step >= 1);
  const hot = mine ?? (isClassroom ? [-1, -1, 2, 3, 0, 4][Math.min(step, 5)] : -1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="周三下午两点，在家考" compact>
      {!open ? <button type="button" className="vague30" onClick={() => setCut(true)}><strong>好好准备</strong><span>哪天？做什么？划掉它</span></button>
        : <div className="list30"><p><s>好好准备</s></p><div role="group" aria-label="五行清单">{LIST.map((l, i) => <button key={l.k} type="button" aria-pressed={hot === i} className={hot === i || (hot === 0 && i === 1 && mine === null) ? "on" : ""} onClick={() => setMine(i)}><b>{l.k}</b><strong>{l.v}</strong><span>{hot === i || (hot === 0 && i === 1 && mine === null) ? l.w : "为什么？"}</span></button>)}</div></div>}
    </Frame>
  );
}

/* ───────────── 8 · 你的清单 ───────────── */

const Practice = () => (
  <Sheet practiceId="pack-list" title="写你的清单"
    fields={[
      { id: "time", label: "考试时间和时区", hint: "下周三 14:00，写明时区", tint: "coral" }, { id: "id", label: "证件和姓名", hint: "护照，和报名资料对过了", tint: "sky" }, { id: "test", label: "哪天跑系统测试", hint: "周一晚上。去考场的，写怎么去", tint: "sunshine" },
      { id: "late", label: "哪天拿主意，改不改", hint: "周二晚上，睡一觉再定", tint: "bubblegum" }, { id: "say", label: "给那天的自己", hint: "卡住就做记号，往下走", tint: "mint" }
    ]}
    empty="写好了，贴在桌前"
    check={(v) => {
      const num = /[0-9一二两三四五六七八九十]/;
      if ([v.time, v.id, v.test, v.late].some((x) => /好好|加油|努力|尽量|差不多/.test(x ?? ""))) return "wrong:vague";
      if (!v.time || !num.test(v.time)) return "wrong:time";
      if (/当天|那天早上|临考/.test(v.late ?? "")) return "wrong:late";
      return [v.id, v.test, v.late, v.say].some((x) => (x ?? "").length < 2) ? "other" : "correct";
    }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="出门前，再翻一遍" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "先付钱，占个日子", title: "先测系统", fix: "测完再付，钱还在你手里。", tint: "sky" as Tint },
      { say: "名字差一点，行吧", title: "进不了门", fix: "今天就改成一模一样。", tint: "sunshine" as Tint },
      { say: "考完在群里对答案", title: "一个字都别说", fix: "成绩作废，证书吊销，还可能被禁考。", tint: "coral" as Tint }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="去考场吧"
    keeps={[
      { big: "清单", text: "每一行都有日子，有动作", tint: "mint" },
      { big: "错因表", text: "哪儿漏过，你都知道", tint: "coral" },
      { big: "分工表", text: "三十天，你自己做出来的", tint: "sky" }
    ]}
    next="照着清单，一行一行走"
    read={{ title: "Certification FAQ", why: "官方认证常见问题。考前再核一遍规则，改期、重考、续证都在里头。", href: "https://anthropic-partners.skilljar.com/page/faq-certifications", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>收拾行李，<br />去考场</>} lead="最后一课，不学新东西" orbit={["证件带了没", "几点来着？", "有点紧张", "哪个时区？"]} art={<div className="cover30"><Suitcase /></div>} />,
  <First />, <Deadline />, <Room />, <After />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
