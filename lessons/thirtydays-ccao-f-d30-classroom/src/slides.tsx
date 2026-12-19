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
  const n = mine ?? (isClassroom && step >= 3 ? 4 : 0);
  const tap = (i: number) => { if (i === n) { setMine(n + 1); setMiss(null); } else { setMine(n); setMiss(i); } };
  return (
    <Frame slideId="first" eyebrow="先后别反" title="四件事，哪个在前？">
      <div className="four30" role="group" aria-label="四件事">{DEALT.map((i) => { const f = FOUR[i]; const on = i < n; return <button key={f.t} type="button" disabled={on} aria-label={f.t} className={`${on ? `on tint-${f.tint}` : ""}${miss === i ? " no" : ""}`} onClick={() => tap(i)}><b>{on ? i + 1 : "?"}</b><strong>{f.t}</strong><span>{on ? f.s : ""}</span></button>; })}</div>
      <p className="b-moral" role="status">{n === 4 ? <>测不过？<span className="marker">一分钱还没花</span></> : miss === 3 ? "先别付，系统测试还没跑" : miss !== null ? "还有一张，得排在它前面" : n ? "对，下一张" : "按先后，一张一张点"}</p>
    </Frame>
  );
}

/* ───────────── 3 · 在家考，还是去考场 ───────────── */

const FLOW = ["Partner Academy", "CCAO-F 认证页", "Continue to Pearson", "选 OnVUE 或考点"];
const HOME: [string, string, string][] = [["好处", "不用赶路，能选的时间也多", "mint"], ["要有", "一间能关门的安静房间", "sky"], ["要有", "电脑能过检测，网络要稳", "sky"], ["要防", "公司电脑的安全软件和 VPN", "coral"]];
const SITE: [string, string, string][] = [["好处", "考到一半断网，不用慌", "mint"], ["代价", "路上要花时间", "sunshine"], ["改期线", "最晚考前 48 小时", "sky"], ["适合", "只有公司电脑，或网络时好时坏", "coral"]];

function Venue() {
  const step = useStep("venue");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"home" | "site" | null>(null);
  const side = mine ?? (isClassroom && step >= 4 ? "site" : "home");
  return (
    <Frame slideId="venue" eyebrow="约考的入口" title="在家考，还是去考场？" compact>
      <ol className="flow30">{FLOW.map((f) => <li key={f}>{f}</li>)}</ol>
      <Switch label="两种考法" value={side} onChange={setMine} options={[{ id: "home", text: "在家考 OnVUE" }, { id: "site", text: "去 Pearson 考点" }]} />
      <div className="b-four cards30" key={side}>{(side === "home" ? HOME : SITE).map(([k, v, tint]) => <div key={v} className={`tint-${tint}`}><em>{k}</em><strong>{v}</strong></div>)}</div>
      <p className={`b-moral swap30 ${show(step, 5)}`}>两种之间换：<span className="marker">先取消，再重新约</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 姓名和证件 ───────────── */

const PAIRS = [
  { reg: "CHEN YU TING", same: true, why: "一个字不差" },
  { reg: "YU TING CHEN", same: false, why: "姓名的顺序变了" },
  { reg: "CHEN YUTING", same: false, why: "中间少了一处，就不是同一串字" },
  { reg: "CHEN YU TING (AMY)", same: false, why: "多出来一个英文名" }
];

function Idname() {
  const step = useStep("idname");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, boolean>>({});
  const [miss, setMiss] = useState<number | null>(null);
  const known = (i: number) => i in mine || (isClassroom && step >= 1);
  const pick = (i: number, v: boolean) => { if (v === PAIRS[i].same) { setMine({ ...mine, [i]: v }); setMiss(null); } else setMiss(i); };
  return (
    <Frame slideId="idname" eyebrow="姓名和证件" title="逐字对：一样，还是不一样？" compact>
      <div className="b-cols l id30">
        <div className="pairs30">
          <p className="idline30"><small>证件上</small><b>CHEN YU TING</b></p>
          {PAIRS.map((r, i) => (
            <div key={r.reg} className={`pair30${known(i) ? (r.same ? " same" : " diff") : ""}${miss === i ? " no" : ""}`}>
              <span><small>报名资料</small>{r.reg}</span>
              {known(i) ? <em>{r.same ? "对上了" : "对不上"}：{r.why}</em> : <div role="group" aria-label={`第 ${i + 1} 行`}><button type="button" onClick={() => pick(i, true)}>一样</button><button type="button" onClick={() => pick(i, false)}>不一样</button></div>}
            </div>
          ))}
          <p className="b-small hint30" role="status">{miss !== null ? "再逐个字对一遍" : "点一下，判断资料和证件是否完全一致"}</p>
        </div>
        <div className="b-stack rules30b">
          <p className={`tint-sky ${show(step, 2)}`}><b>Update Exam Profile</b>一年只能改一次，一确认整份资料就锁定</p>
          <p className={`tint-sunshine ${show(step, 3)}`}><b>去考场的人</b>改名一天同步一次，提前 24 小时</p>
          <p className={`tint-coral ${show(step, 4)}`}><b>入场时名字对不上</b>不能考，费用作废，重新报名</p>
          <p className={`tint-mint ${show(step, 5)}`}><b>特殊便利</b>先由 Pearson 批准，再约考</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 日期和时区 ───────────── */

const WEEKS: [string, string, boolean][] = [["出差那一周", "人在外地，脑子不在考场", false], ["搬家那一周", "箱子堆到天花板", false], ["项目上线那一周", "手机一直在响", false], ["什么事都没有的一周", "学完、两套模考做完，订这周", true]];
const MAIL = [["日期", "下周三"], ["时间", "14:00"], ["时区", "以邮件上写的为准"]];

function Date30() {
  const step = useStep("date");
  const { isClassroom } = useLesson();
  const [pick, setPick] = useState<number | null>(null);
  const [no, setNo] = useState<number | null>(null);
  const [ticks, setTicks] = useState<number[]>([]);
  const week = pick ?? (isClassroom && step >= 1 ? 3 : null);
  const all = ticks.length === 3 || (isClassroom && step >= 3);
  return (
    <Frame slideId="date" eyebrow="日期和时区" title="哪一周？哪个时区？" compact>
      <div className="b-cols top date30">
        <div className="weeks30" role="group" aria-label="四个星期">{WEEKS.map(([t, s, ok], i) => <button key={t} type="button" className={`${week === i ? "on" : ""}${no === i ? " no" : ""}`} onClick={() => { if (ok) { setPick(i); setNo(null); } else setNo(i); }}><strong>{t}</strong><span>{no === i ? "这一周不行" : week === i ? s : ok ? "" : s}</span></button>)}</div>
        <div className={`mail30 ${show(step, 1)}`}>
          <i>确认邮件</i>
          {MAIL.map(([k, v], i) => <button key={k} type="button" aria-pressed={ticks.includes(i) || all} className={ticks.includes(i) || all ? "on" : ""} onClick={() => setTicks([...new Set([...ticks, i])])}><b>{k}</b><strong>{v}</strong><em>{ticks.includes(i) || all ? "核对过" : "点一下核对"}</em></button>)}
          <p className={show(step, 2)}>你人在悉尼，账号登记的是别的地区？时间看邮件，看不懂就问</p>
        </div>
      </div>
      <div className={`remind30 ${show(step, 4)}`}><span>日历提醒一</span><strong>考试开始的时间</strong><span>日历提醒二</span><strong>最晚能改期的时间</strong></div>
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

/* ───────────── 7 · 最晚什么时候 ───────────── */

const WHEN = [{ t: "考前 3 天", h: 72 }, { t: "周二晚上 8 点", h: 18 }, { t: "考前 2 小时", h: 2 }, { t: "考前半小时", h: 0.5 }];
const ROADS = [{ t: "在家考", s: "考前 1 小时", h: 1 }, { t: "去考场", s: "考前 48 小时", h: 48 }];

function Deadline() {
  const step = useStep("deadline");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step < 1 ? 0 : step < 2 ? 3 : step < 5 ? 1 : 0) : 0);
  return (
    <Frame slideId="deadline" eyebrow="改期线" title="周三下午两点的考试，现在改？" tone="night">
      <div className="roads30" role="status">{ROADS.map((r) => { const ok = WHEN[at].h >= r.h; return <div key={r.t} className={ok ? "ok" : "late"}><strong>{r.t}</strong><span>最晚{r.s}</span><em>{ok ? "还能改" : "过线了"}</em><small>{ok ? "原价还在" : "再改，考试费作废"}</small></div>; })}</div>
      <p className="now30">现在：<b>{WHEN[at].t}</b>{at === 1 && <span>　摄像头坏了</span>}</p>
      <input className="range30" type="range" min={0} max={3} value={at} aria-label="现在离考试还有多久" aria-valuetext={WHEN[at].t} onChange={(e) => setMine(Number(e.target.value))} />
      <div className="ends30">{WHEN.map((w) => <span key={w.t}>{w.t.replace("考前 ", "").replace("考前", "")}</span>)}</div>
      <p className={`b-mid last30 ${show(step, 1)}`}>没去、迟到太久，<span className="marker">也作废</span>；取消的款，一般 7 到 10 个工作日退回</p>
    </Frame>
  );
}

/* ───────────── 8 · 最后两天 ───────────── */

const STOPS = [
  { t: "周一晚上", s: "用考试那台电脑跑系统测试", rows: ["翻错因表里“知道，但判断错”的行", "系统测试跑完，确认通过"], tint: "sky" },
  { t: "周二晚上", s: "最后一眼，拿主意", rows: ["看一页六个域的速查", "改不改期，今晚定", "早点睡，睡够"], tint: "sunshine" },
  { t: "周三早上", s: "考试当天", rows: ["别再刷题", "吃点东西", "登录或出门的时间留足"], tint: "mint" }
];

function Last48() {
  const step = useStep("last48");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= 4 ? 2 : step >= 3 ? 1 : 0) : 0);
  const s = STOPS[at];
  return (
    <Frame slideId="last48" eyebrow="最后两天" title="只做两件事" compact>
      <div className="b-cols l last48-30">
        <div className="b-stack">
          <div className="stops30" role="group" aria-label="三个时间点">{STOPS.map((x, i) => <button key={x.t} type="button" aria-pressed={at === i} className={at === i ? `on tint-${x.tint}` : ""} onClick={() => setMine(i)}><strong>{x.t}</strong><span>{x.s}</span></button>)}</div>
        </div>
        <div className={`todo30 tint-${s.tint}`} key={at}><strong>{s.t}</strong><ul>{s.rows.map((r) => <li key={r}>{r}</li>)}</ul></div>
      </div>
      <p className={`new30 ${show(step, 0)}`}><s>学一个新主题</s><span>新东西记不牢，还会搅乱已经会的</span></p>
    </Frame>
  );
}

/* ───────────── 9 · 那张桌子 ───────────── */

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
        <div className="b-stack rules30">
          <p className={show(step, 2)}><b>提前登录入场</b>核验证件和房间；迟到太久按缺考</p>
          <p className={show(step, 3)}><b>保密协议 NDA</b>不接受，考试终止，不退费</p>
          <p className={show(step, 4)}><b>接受之后</b>题目、选项、场景都是机密，考完也不复述</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 120 分钟 ───────────── */

const CLOCK = [
  { t: "开考", m: 0, h: "读最后一句，圈约束，找线索，排除", s: "70 题，其中 10 题不计分，分不出是哪十题", tint: "sky" },
  { t: "第 50 分钟", m: 50, h: "每题不到一分半", s: "卡过 3 分钟：先选一个，有标记功能就做个记号，往下走", tint: "sunshine" },
  { t: "第 100 分钟", m: 100, h: "第一遍做完", s: "脑子一空，先只读最后一句；多选题先看清选几个", tint: "mint" },
  { t: "第 110 分钟", m: 110, h: "回头看做了记号的题", s: "没有新理由，别改答案。新理由是读到了漏掉的线索", tint: "coral" }
];

function Pace() {
  const step = useStep("pace");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 1, 1, 0, 2, 3][Math.min(step, 5)] : 0);
  const c = CLOCK[at];
  return (
    <Frame slideId="pace" eyebrow="一百二十分钟" title="时间怎么分？" compact>
      <div className="clock30"><i style={{ width: `${(100 / 120) * 100}%` }}>第一遍 100 分钟</i><i>回头</i><b style={{ left: `${(c.m / 120) * 100}%` }} aria-hidden /></div>
      <input className="range30 p30" type="range" min={0} max={3} value={at} aria-label="考试进行到哪儿" aria-valuetext={c.t} onChange={(e) => setMine(Number(e.target.value))} />
      <div className="ends30">{CLOCK.map((x) => <span key={x.t}>{x.t}</span>)}</div>
      <div className={`phase30 tint-${c.tint}`} key={at} role="status"><strong>{c.h}</strong><p>{c.s}</p></div>
    </Frame>
  );
}

/* ───────────── 11 · 六个域一页纸 ───────────── */

const DOM6 = [
  { n: "域一", cue: "Claude 给的东西不对味", say: "先看任务缺了什么：读者、约束，还是源材料", tint: "coral" },
  { n: "域二", cue: "要发出去的东西带着引用", say: "回到原文核；出错后果越大，核得越深", tint: "sky" },
  { n: "域三", cue: "一次性的问题，还是每周都做", say: "一次性开对话，反复做的做成 Project；effort 看质量、速度、成本", tint: "sunshine" },
  { n: "域四", cue: "该不该交给 AI", say: "能撤回吗？风险高吗？要人的判断和体贴吗？谁负责？", tint: "mint" },
  { n: "域五", cue: "输出越来越差", say: "查指令，查知识过期，查 Skill 版本，查累积的记忆", tint: "bubblegum" },
  { n: "域六", cue: "手里是敏感数据", say: "分级，查规定，在自己电脑上处理，再上传", tint: "sunshine" }
];

function Sheet6() {
  const step = useStep("sheet");
  const { isClassroom } = useLesson();
  const [opened, setOpened] = useState<number[]>([]);
  const [shaky, setShaky] = useState<number[]>([]);
  const open = (i: number) => opened.includes(i) || (isClassroom && step >= i);
  const mark = (i: number) => setShaky(shaky.includes(i) ? shaky.filter((x) => x !== i) : [...shaky, i]);
  return (
    <Frame slideId="sheet" eyebrow="一页纸" title="读到这个，就想到那个" compact>
      <div className="six30">{DOM6.map((d, i) => (
        <div key={d.n} className={`tint-${d.tint}${open(i) ? " open" : ""}${shaky.includes(i) ? " shaky" : ""}`}>
          <button type="button" aria-expanded={open(i)} onClick={() => setOpened([...new Set([...opened, i])])}><b>{d.n}</b><span>读到：{d.cue}</span></button>
          {open(i) && <p>{d.say}<button type="button" className="mark30" aria-pressed={shaky.includes(i)} onClick={() => mark(i)}>{shaky.includes(i) ? "念不顺，要翻" : "念不顺？点这"}</button></p>}
        </div>
      ))}</div>
      <p className="end30" role="status">{shaky.length ? <>念不顺的 {shaky.length} 条，<span className="marker">就是考前要翻的</span></> : "点开一张，出声念一遍"}</p>
    </Frame>
  );
}

/* ───────────── 12 · 成绩单 ───────────── */

const BARS = [["域一", 75], ["域二", 65], ["域三", 80], ["域四", 65], ["域五", 75], ["域六", 70]] as const;

function Score() {
  const step = useStep("score");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 3 ? 1 : null);
  return (
    <Frame slideId="score" eyebrow="成绩单" title="三样东西，各管各的" compact>
      <div className={`scale30 ${show(step, 1)}`}><p>量表分 100 到 1000</p><div><i /><b style={{ left: "68.9%" }}>720</b></div><p className="s30"><span>100</span><span>1000</span></p></div>
      <div className={`bars30 ${show(step, 2)}`} role="group" aria-label="各域答对百分比">{BARS.map(([n, v], i) => <button key={n} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setMine(i)}><span>{n}</span><i><u style={{ width: `${v}%` }} /></i><b>{v}%</b></button>)}</div>
      <p className="end30" role="status">{at !== null ? <>{BARS[at][0]}偏低？回错因表，<span className="marker">找那一域的洞</span></> : step >= 2 || !isClassroom ? "各域百分比只做诊断，点一条看看怎么用" : "720 是量表上的刻度，不是答对 72%"}</p>
    </Frame>
  );
}

/* ───────────── 13 · 两条路 ───────────── */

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
      <p className="b-mid foot30">{side === "yes" ? "在 Partner Academy 做评估，日历上先记一笔" : "12 个月最多考 4 次，每次重新付费，限制只算这一门"}</p>
      <p className={`b-moral ${show(step, 4)}`}>各域百分比，<span className="marker">就是补课单</span></p>
    </Frame>
  );
}

/* ───────────── 14 · 清单 ───────────── */

const LIST = [{ k: "时间", v: "周三 14:00，时区核对过", w: "时区最容易看错" }, { k: "证件", v: "护照，名字和资料一致", w: "一个字一个字对" }, { k: "系统测试", v: "周一晚上，考试那台电脑", w: "起不来，一天半多，够换办法" }, { k: "改不改期", v: "周二晚上拿主意", w: "最晚周三 13:00，不卡线" }, { k: "最后两天", v: "错因表，一页速查", w: "不学新东西" }];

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
        : <div className="list30"><p><s>好好准备</s></p><div role="group" aria-label="五行清单">{LIST.map((l, i) => <button key={l.k} type="button" aria-pressed={hot === i} className={hot === i || (hot === 0 && i === 1 && mine === null) ? "on" : ""} onClick={() => setMine(i)}><b>{l.k}</b><strong>{l.v}</strong><span>{hot === i || (hot === 0 && i === 1 && mine === null) ? l.w : "为什么？"}</span></button>)}</div>
          <p className={`tail30 ${show(step, 5)}`}>底下一行：第一遍 100 分钟，回头 20 分钟，卡住就做记号，往下走</p></div>}
    </Frame>
  );
}

/* ───────────── 15 · 你的清单 ───────────── */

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
      { say: "先付钱，占个日子", title: "先测系统", fix: "怕约不上，就早点开始：先测，测完当天就能约。", tint: "sky" as Tint },
      { say: "名字差一点，行吧", title: "进不了门", fix: "今天就改成一模一样，确认之前先看准。", tint: "sunshine" as Tint },
      { say: "考完在群里对答案", title: "一个字都别说", fix: "想聊，就聊怎么准备、手续怎么办，别聊题。", tint: "coral" as Tint }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Claude 认证考试页（Pearson VUE）", href: "https://www.pearsonvue.com/us/en/anthropic.html", length: "5 分钟" }} title="去考场吧"
    keeps={[
      { big: "先后", text: "姓名证件，系统测试，最后才付钱", tint: "mint" },
      { big: "改期线", text: "在家考 1 小时，去考场 48 小时", tint: "sky" },
      { big: "考完", text: "不对答案；没过，各域百分比是补课单", tint: "coral" }
    ]}
    next="照着清单，一行一行走"
    read={{ title: "Certification FAQ", why: "官方认证常见问题。考前再核一遍规则，改期、重考、续证都在里头。", href: "https://anthropic-partners.skilljar.com/page/faq-certifications", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>收拾行李，<br />去考场</>} lead="最后一课，不学新东西" orbit={["证件带了没", "几点来着？", "有点紧张", "哪个时区？"]} art={<div className="cover30"><Suitcase /></div>} />,
  <First />, <Venue />, <Idname />, <Date30 />, <Check />, <Deadline />, <Last48 />, <Room />, <Pace />, <Sheet6 />, <Score />, <After />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
