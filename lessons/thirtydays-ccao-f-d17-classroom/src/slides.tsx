import { useState } from "react";

// Day 17 · 哪步交给 AI、哪步留给人. One page per narration section, in the same order.

import { Ask, Cover, Judge, Series, Swaps, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LAMPS = ["撤不回", "风险高", "要体谅人", "要人签字"];
const Bulbs = ({ lit }: { lit: number[] }) => <div className="bulbs17" data-noclip>{LAMPS.map((l, i) => <div key={l} className={lit.includes(i) ? "lit" : ""}><svg viewBox="0 0 80 110" aria-hidden><path d="M40 6a32 32 0 0 0-18 58c5 4 6 8 6 14h24c0-6 1-10 6-14A32 32 0 0 0 40 6z" /><path d="M29 86h22M31 96h18" /></svg><b>{l}</b></div>)}</div>;

const LANES = [
  { name: "全交给它", you: "你扫一眼总人数", eg: "汇总报名数据", ai: 94, tint: "mint" },
  { name: "它做，人复核", you: "你对课表，你改，你发", eg: "写学员周通知", ai: 60, tint: "sky" },
  { name: "人来做，它帮忙", you: "它只帮你理事实", eg: "劝退总迟到的学员", ai: 22, tint: "coral" }
] as const;

/* ───────────── 2 · Delegation ───────────── */

const D4 = [
  { en: "Delegation", zh: "决定交什么", eg: "退费申请，交不交给它？", tint: "coral", at: 0 },
  { en: "Description", zh: "把活交代清楚", eg: "周通知，怎么跟它说", tint: "sky", at: 2 },
  { en: "Discernment", zh: "判断交回来的靠不靠谱", eg: "周报里的数字，对不对", tint: "mint", at: 3 },
  { en: "Diligence", zh: "对结果负责到底", eg: "发出去的，署的是我的名字", tint: "sunshine", at: 3 }
] as const;

function Fluency() {
  const step = useStep("fluency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const focus = mine ?? (isClassroom && step >= 4 ? 0 : null);
  return (
    <Frame slideId="fluency" eyebrow="AI Fluency" title="四项能力，先讲第一项">
      <div className="b-four fl17" role="group" aria-label="四项能力">{D4.map((d, i) => <button key={d.en} type="button" aria-pressed={focus === i} className={`b-card tint-${d.tint} ${show(step, d.at)}${focus === i ? " on" : ""}${focus !== null && focus !== i ? " dim" : ""}`} onClick={() => setMine(focus === i ? null : i)}><i aria-hidden>{i + 1}</i><strong>{d.en}</strong><span>{d.zh}</span></button>)}</div>
      <p className="b-mid fl-say" role="status">{focus === null ? "点一张，看小林的例子" : <>小林：<span className="marker">{D4[focus].eg}</span></>}</p>
    </Frame>
  );
}

/* ───────────── 3 · 撤得回、错了多贵 ───────────── */

const CELLS = [{ name: "两盏都灭", tint: "mint" }, { name: "撤不回亮了", tint: "sky" }, { name: "错了贵亮了", tint: "sunshine" }, { name: "两盏都亮", tint: "coral" }] as const;
const UNDO = [
  { t: "课表提醒写错时间", lit: [] as number[], note: "讲师看到了回一句，改过来就行。" },
  { t: "通知发给八百位学员", lit: [0], note: "有人已经照着错的时间请好了假，撤回的只是字。" },
  { t: "合同条款错一句", lit: [1], note: "还在草稿里能改，可这一句错了，价码很高。" },
  { t: "退费打款", lit: [0, 1], note: "钱出去撤不回，数目也不小。" },
  { t: "会议记录错一个词", lit: [], note: "没人受伤，改一下就好。" }
];
const cellOf = (lit: number[]) => (lit.includes(0) ? 1 : 0) + (lit.includes(1) ? 2 : 0);

function Undo() {
  const step = useStep("undo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 1, 1, 2, 1, 3][Math.min(step, 5)] : 1);
  return (
    <Frame slideId="undo" eyebrow="前两盏灯" title="撤得回吗，错了多贵" compact>
      <div className="quad17" data-noclip>{CELLS.map((c, ci) => (
        <div key={c.name} className={`tint-${c.tint}${cellOf(UNDO[at].lit) === ci ? " on" : ""}`}><b>{c.name}</b><div>{UNDO.map((u, i) => cellOf(u.lit) === ci && <button key={u.t} type="button" aria-pressed={i === at} className={`chip17${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{u.t}</button>)}</div></div>
      ))}</div>
      <p className="b-mid" role="status">{UNDO[at].note}</p>
    </Frame>
  );
}

/* ───────────── 4 · 体谅、签字 ───────────── */

const Human = () => (
  <Frame slideId="human" eyebrow="后两盏灯" title="谁站出来？" compact>
    <Judge yes="对" no="不对" items={[
      { say: "Claude 能帮你理清事实、想几遍措辞，站到学员面前的还得是你。", truth: true, why: "事实和措辞它帮得上，那份体谅得由你来给。" },
      { say: "周报的数字错了，老板会去问 Claude。", truth: false, why: "老板问的是小林。点发送的人，要能回答。" },
      { say: "回复写得工整，学员就觉得被认真对待了。", truth: false, why: "工整是文字，被认真对待是对方的感受，这个判断得你自己做。" }
    ]} />
  </Frame>
);

/* ───────────── 5 · 点一点 ───────────── */

const THINGS = [{ t: "整理会议纪要", lit: [] }, { t: "给全公司发通知", lit: [0] }, { t: "改一条合同条款", lit: [0, 1, 3] }, { t: "安慰气坏了的客户", lit: [0, 2] }, { t: "决定录不录用", lit: [0, 1, 2, 3] }, { t: "周报发给老板", lit: [3] }, { t: "已被读到的道歉信", lit: [2] }] as { t: string; lit: number[] }[];

function Lamps() {
  const step = useStep("lamps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [4, 0, 2, 5, 6][Math.min(step, 4)] : 0);
  const lit = THINGS[at].lit;
  return (
    <Frame slideId="lamps" eyebrow="四盏灯" title="这件事，哪几盏会亮？" tone="night">
      <div className="b-row" role="group" aria-label="几件事">{THINGS.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{x.t}</button>)}</div>
      <Bulbs lit={lit} />
      <p className={`b-moral ${show(step, 2)}`} role="status">{lit.length ? <>有灯亮，<span className="marker">最后一棒留给人</span></> : "一盏没亮，放手让它做"}</p>
    </Frame>
  );
}

/* ───────────── 6 · 三种分法 ───────────── */

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [1, 0, 1, 2, 2, 1][Math.min(step, 5)] : 1);
  return (
    <Frame slideId="three" eyebrow="三种分法" title="最后一棒，在谁手里？">
      <div className="lanes17" role="group" aria-label="三种分法">{LANES.map((l, i) => <button key={l.name} type="button" aria-pressed={i === at} className={`tint-${l.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><i aria-hidden style={{ width: `${l.ai}%` }} /><strong>{l.name}</strong><span>{i === at ? l.eg : ""}</span><em>{i === at ? l.you : ""}</em></button>)}</div>
      <p className={`b-moral ${show(step, 5)}`}>汇总的数字要交给财务做预算？<span className="marker">升一格</span></p>
    </Frame>
  );
}

/* ───────────── 7 · 离职面谈 ───────────── */

const HR3 = [
  { task: "整理成分类表", lane: 0, ai: "把二十份记录合成一张表", you: "抽几行对一对原文" },
  { task: "给管理层写总结", lane: 1, ai: "起草总结", you: "读过原始记录，核对概括，再发" },
  { task: "哪些原因要整改", lane: 2, ai: "列几个选项和各自的后果", you: "选哪个，签字" }
];

function Hr() {
  const step = useStep("hr");
  const { isClassroom } = useLesson();
  const [m, setM] = useState<Record<number, boolean>>({});
  const open = (i: number) => m[i] ?? (isClassroom && step > i + 1);
  return (
    <Frame slideId="hr" eyebrow="换个行当" title="二十份离职面谈，三件事">
      <div className="b-three">{HR3.map((h, i) => <button key={h.task} type="button" aria-pressed={open(i)} className={`hr17 tint-${LANES[h.lane].tint} ${show(step, i + 1)}`} onClick={() => setM({ ...m, [i]: !open(i) })}>
        <strong>{h.task}</strong><em>{LANES[h.lane].name}</em>
        {open(i) ? <p><b>Claude</b>{h.ai}<b>你</b>{h.you}</p> : <span>点开，看各干什么</span>}
      </button>)}</div>
      <p className={`b-moral ${show(step, 4)}`}>分格看的是：<span className="marker">出错之后会怎样</span></p>
    </Frame>
  );
}

/* ───────────── 8 · 委托不足 ───────────── */

const SPAN = [{ id: "m", text: "一个月", h: "10" }, { id: "q", text: "一个季度", h: "30" }, { id: "y", text: "一年", h: "125" }];

function Under() {
  const step = useStep("under");
  const [span, setSpan] = useState("m");
  return (
    <Frame slideId="under" eyebrow="另一头" title="灯全灭，还全靠手工">
      <div className="b-cols">
        <div><Bulbs lit={[]} /></div>
        <div className="b-stack">
          <p className="b-mid">每天半小时，把新报名的学员手工抄进课程日历</p>
          <Switch label="算多久" value={span} onChange={setSpan} options={SPAN.map((s) => ({ id: s.id, text: s.text }))} />
          <p className={`b-num ${show(step, 3)}`}>{SPAN.find((s) => s.id === span)!.h}<small> 小时</small></p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>交过头，交不够：<span className="marker">两头都看</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="essay-grades" title="四十份作文，直接录分？"
    scene={<div className="b-quote tint-sky stack17"><div aria-hidden><i /><i /><i /><b>87</b></div><footer>Claude 打分，直接进成绩系统<br />家长马上能看到</footer></div>}
    en="Which division of work fits best?" zh="怎么分工最合适？"
    options={[
      { en: "Claude grades and records them, since this saves the most time.", zh: "Claude 打分并录入，这样最省时间。", outcome: "wrong:auto" },
      { en: "Claude proposes scores with reasons; the teacher decides.", zh: "Claude 给初评和理由，老师来定。", outcome: "correct" },
      { en: "The teacher grades all forty essays without any help.", zh: "老师自己批完四十份，不用任何帮助。", outcome: "wrong:hand" },
      { en: "Claude grades every essay twice, then records the average.", zh: "Claude 每份打两次分，录平均分。", outcome: "wrong:twice" }
    ]} />
);

/* ───────────── 10 · 读题 ───────────── */

const CLUES = [{ w: "sent to", m: "东西会到别人手里" }, { w: "recorded", m: "结果被记下来，不容易改" }, { w: "sign off", m: "要有人签字" }, { w: "sensitive", m: "内容敏感，涉及人" }];
const OPTS = [
  { t: "Claude 打分并直接录入", why: "分数一录家长就看到，撤不回，也没人为成绩负责。" },
  { t: "老师自己批完四十份", why: "初评和理由 Claude 帮得上，老师全包，是委托不足。" },
  { t: "Claude 再批一遍，取平均", why: "Claude 检查 Claude，复核的人和签字的人都没出现。" },
  { t: "Claude 给初评和理由，老师定", why: "老师看过、调整，再录。人站在最后一棒。" }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [clue, setClue] = useState<number | null>(null);
  const [mine, setMine] = useState<number | null>(null);
  const opt = mine ?? (isClassroom && step >= 2 ? Math.min(step - 2, 3) : null);
  return (
    <Frame slideId="exam" eyebrow="读题" title="先找线索，再看选项" compact>
      <div className="b-cols exam17">
        <div className="b-stack">
          <p className="b-wash b-mid">老师让 Claude 批四十份作文，分数直接录进成绩系统，自己不再看。</p>
          <div className="b-row" role="group" aria-label="线索词">{CLUES.map((c, i) => <button key={c.w} type="button" aria-pressed={clue === i} className={`b-pill${clue === i ? " on" : ""}`} onClick={() => setClue(clue === i ? null : i)}>{c.w}</button>)}</div>
          <p className="b-text clue17" role="status">{clue === null ? "点一个词，看它在提醒什么" : CLUES[clue].m}</p>
        </div>
        <div className="b-stack">{OPTS.map((o, i) => <button key={o.t} type="button" aria-pressed={opt === i} className={`opt17${opt === i ? " on" : ""}${i === 3 && opt === 3 ? " good" : ""}`} onClick={() => setMine(opt === i && mine !== null ? null : i)}>{o.t}</button>)}
          <p className="b-text why17" role="status">{opt === null ? "点一个选项，看它错在哪" : OPTS[opt].why}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · 凳子 ───────────── */

const LEGS17 = [{ t: "有时间", gone: "一分钟看三十页，只够点“通过”" }, { t: "看得懂", gone: "不了解客户，看不出哪句不能承诺" }, { t: "有权改", gone: "看出错了，也不敢动你的数字" }];

function Review() {
  const step = useStep("review");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null | undefined>(undefined);
  const off = mine === undefined ? (isClassroom && step >= 2 ? 0 : isClassroom && step >= 1 ? 1 : null) : mine;
  return (
    <Frame slideId="review" eyebrow="它做，人复核" title="真复核，有三条腿">
      <div className="b-cols stoolrow">
        <div className={`stool17${off === null ? "" : ` fall f${off}`}`} data-noclip><div className="seat17">复核</div><div className="legs17">{LEGS17.map((l, i) => <i key={l.t} className={off === i ? "off" : ""}>{l.t}</i>)}</div></div>
        <div className="b-stack" role="group" aria-label="抽掉一条">{LEGS17.map((l, i) => <button key={l.t} type="button" aria-pressed={off === i} className={`pull17${off === i ? " on" : ""}`} onClick={() => setMine(off === i ? null : i)}>{off === i ? "装回去" : `抽掉“${l.t}”`}</button>)}<p className="b-big" role="status">{off === null ? "稳稳的" : LEGS17[off].gone}</p></div>
      </div>
      <p className={`b-mid ${show(step, 3)}`}>缺哪样补哪样：挪时间，给资料，明说能改。</p>
    </Frame>
  );
}

/* ───────────── 12 · 切开 ───────────── */

const CUTS = [{ t: "把投诉分类", l: 0, worst: "分错了，重分，灯不亮" }, { t: "写回复初稿", l: 1, worst: "语气不对，你来改" }, { t: "要赔钱、人已经很气", l: 2, worst: "赔偿撤不回，还要体谅" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState(false);
  const [worst, setWorst] = useState(false);
  const open = cut || (isClassroom && step >= 1);
  const ask = worst || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="一步里再拆" title="回复学员投诉，谁来做？" compact>
      <div className={`cut17${open ? " open" : ""}`} data-noclip>{CUTS.map((c, i) => <div key={c.t} className={`tint-${LANES[c.l].tint}`}><p>{open ? c.t : ["回复", "学员", "投诉"][i]}</p>{open && <strong>{LANES[c.l].name}</strong>}{open && ask && <span>{c.worst}</span>}</div>)}</div>
      <div className="b-row cut-row">{!open ? <button type="button" className="run-btn" onClick={() => setCut(true)}>切开</button> : <button type="button" className="run-btn" disabled={ask} onClick={() => setWorst(true)}>看每块的灯</button>}<p className="b-mid" role="status">{!open ? "一整块，没法答" : ask ? <>一封里灯最高的那块，<span className="marker">说了算</span></> : "切开，就好分了"}</p></div>
    </Frame>
  );
}

/* ───────────── 13 · 分工表 ───────────── */

const TABLE = [
  { t: "汇总报名数据", lane: 0, worst: "漏几条，扫一眼总数就发现。" },
  { t: "写学员周通知", lane: 1, worst: "时间写错，复核时对课表。" },
  { t: "处理退费申请", lane: 2, worst: "钱出去撤不回。它建议标准退费自动回复，小林改了：例外它不知道，先由他确认。" },
  { t: "发讲师课表提醒", lane: 0, worst: "时间写错，讲师回一句就改。" },
  { t: "整理学员反馈", lane: 0, worst: "归错类，重分一遍。" },
  { t: "写周报给老板", lane: 1, worst: "数字错了，老板问的是小林。" }
];

function Table() {
  const step = useStep("table");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [null, null, 2, 0, 0][Math.min(step, 4)] : 2);
  return (
    <Frame slideId="table" eyebrow="请 Claude 帮忙" title="分工表，建议在它，决定在你" compact>
      <div className="b-cols">
        <div className="b-stack">
          <p className="b-me">我是培训公司运营，每周做这六件事。请按四条标准逐件分析，再分进三种。</p>
          <p className={`b-wash b-text tb-worst ${show(step, 2)}`} role="status">{at === null ? "" : <><b>最坏会怎样</b>{TABLE[at].worst}</>}</p>
        </div>
        <div className={`tb17 ${show(step, 1)}`} role="group" aria-label="六件事">{TABLE.map((r, i) => <button key={r.t} type="button" aria-pressed={i === at} className={`tint-${LANES[r.lane].tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><span>{r.t}</span><em>{LANES[r.lane].name}</em></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 六小步 ───────────── */

const Practice = () => (
  <Series practiceId="delegation-six" title="一项工作，拆六步" count={6} unit="第 # 步"
    fields={[{ id: "job", label: "这一步做什么", hint: "汇总上周的报名数据" }]}
    picks={[{ id: "lit", ask: "哪几盏灯亮（可以点好几盏）", multi: true, options: [...LAMPS.map((name) => ({ name, tint: "sunshine" as const })), { name: "都不亮", tint: "mint" }] }, { id: "lane", ask: "走哪条道", options: LANES.map((l) => ({ name: l.name, tint: l.tint })) }]}
    check={(all) => all.every((e) => e.pick.lane === "全交给它") ? "wrong:all" : all.some((e) => e.pick.lane === "全交给它" && e.pick.lit !== "都不亮") ? "wrong:lit" : !all.some((e) => e.pick.lane === "全交给它") ? "wrong:none" : all.some((e) => e.text.job.trim().length < 3) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个念头，划掉" tone="night">
    <Swaps items={[
      { say: "它写得这么好，交给它吧", title: "看做错了多贵", fix: "写得好，说的是本事。该不该交，看的是代价。", tint: "coral" },
      { say: "我扫一眼，就算复核了", title: "三条腿，少一条都倒", fix: "有时间、看得懂、有权改。缺一条，补上，或者换个人。", tint: "sky" },
      { say: "能撤回，没事", title: "撤得回字，撤不回伤心", fix: "四盏灯一起看，别只看第一盏。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Project planning and Delegation", href: "https://academy.claude.com/courses/ai-fluency-framework-foundations/project-planning-and-delegation", length: "3 分钟" }} title="灯亮的地方，有你"
    keeps={[
      { big: "四盏灯", text: "撤不回、风险高、要体谅人、要人签字", tint: "sunshine" },
      { big: "三种分法", text: "全给它、它做人复核、人做它帮忙", tint: "mint" },
      { big: "两头", text: "交过头会出事，不敢交白耗时间", tint: "sky" }
    ]}
    next="有人说：我们全自动了。你来找茬。"
    watch={{ title: "Lesson 4: A closer look at Delegation", why: "哪些给 AI，哪些留给人，官方怎么说。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=EljzyfdYkrc", length: "5 分 49 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这一步<br />归谁做？</>} lead="四盏灯，量一量" orbit={["全给它！", "不敢给", "谁签字？", "撤不回了"]} art={<Bulbs lit={[0, 3]} />} />,
  <Fluency />, <Undo />, <Human />, <Lamps />, <Three />, <Hr />, <Under />, <Check />, <Exam />, <Review />, <Demo />, <Table />, <Practice />, <Pitfalls />, <Close />
]);
