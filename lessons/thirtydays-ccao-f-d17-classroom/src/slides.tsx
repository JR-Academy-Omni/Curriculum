import { useState } from "react";

// Day 17 · 哪步交给 AI、哪步留给人. One page per narration section, in the same order.

import { Ask, Cover, Series, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LAMPS = ["撤不回", "风险高", "要体谅人", "要人签字"];
const Bulbs = ({ lit }: { lit: number[] }) => <div className="bulbs17" data-noclip>{LAMPS.map((l, i) => <div key={l} className={lit.includes(i) ? "lit" : ""}><svg viewBox="0 0 80 110" aria-hidden><path d="M40 6a32 32 0 0 0-18 58c5 4 6 8 6 14h24c0-6 1-10 6-14A32 32 0 0 0 40 6z" /><path d="M29 86h22M31 96h18" /></svg><b>{l}</b></div>)}</div>;

/* ───────────── 2 · 四盏灯 ───────────── */

const THINGS = [{ t: "整理会议纪要", lit: [] }, { t: "给全公司发通知", lit: [0] }, { t: "改一条合同条款", lit: [0, 1, 3] }, { t: "安慰气坏了的客户", lit: [0, 2] }, { t: "决定录不录用", lit: [0, 1, 2, 3] }] as { t: string; lit: number[] }[];

function Lamps() {
  const step = useStep("lamps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [1, 2, 3, 2, 4][Math.min(step, 4)] : 0);
  const lit = mine === null && isClassroom && step < 4 ? [Math.max(0, step)] : THINGS[at].lit;
  return (
    <Frame slideId="lamps" eyebrow="四盏灯" title="这件事，哪几盏会亮？" tone="night">
      <div className="b-row" role="group" aria-label="几件事">{THINGS.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{x.t}</button>)}</div>
      <Bulbs lit={lit} />
      <p className={`b-moral ${show(step, 4)}`} role="status">{THINGS[at].lit.length ? <>有灯亮，<span className="marker">最后一棒留给人</span></> : "一盏没亮，放手让它做"}</p>
    </Frame>
  );
}

/* ───────────── 3 · 三条道 ───────────── */

const LANES = [
  { name: "全交给它", you: "你扫一眼", eg: "录音整理成初稿", ai: 94, tint: "mint" },
  { name: "它做，人复核", you: "你读、你改、你发", eg: "一封活动通知", ai: 60, tint: "sky" },
  { name: "人来做，它帮忙", you: "它只帮你理事实", eg: "和员工谈绩效", ai: 22, tint: "coral" }
] as const;

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= 4 ? 0 : step - 1) : 1);
  return (
    <Frame slideId="three" eyebrow="三条道" title="最后一棒，在谁手里？">
      <div className="lanes17" role="group" aria-label="三条道">{LANES.map((l, i) => <button key={l.name} type="button" aria-pressed={i === at} className={`tint-${l.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><i aria-hidden style={{ width: `${l.ai}%` }} /><strong>{l.name}</strong><span>{i === at ? l.eg : ""}</span><em>{i === at ? l.you : ""}</em></button>)}</div>
      <p className={`b-moral ${show(step, 4)}`}>每天手工归类，错了能重分？<span className="marker">放手吧</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 凳子 ───────────── */

const LEGS17 = [{ t: "有时间", gone: "一分钟看三十页，只够点“通过”" }, { t: "看得懂", gone: "不了解客户，看不出哪句不能说" }, { t: "有权改", gone: "看出错了，也不敢动你的数字" }];

function Review() {
  const step = useStep("review");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null | undefined>(undefined);
  const off = mine === undefined ? (isClassroom && step >= 2 ? 1 : isClassroom && step >= 1 ? 0 : null) : mine;
  return (
    <Frame slideId="review" eyebrow="它做，人复核" title="真复核，有三条腿">
      <div className="b-cols stoolrow">
        <div className={`stool17${off === null ? "" : ` fall f${off}`}`} data-noclip><div className="seat17">复核</div><div className="legs17">{LEGS17.map((l, i) => <i key={l.t} className={off === i ? "off" : ""}>{l.t}</i>)}</div></div>
        <div className="b-stack" role="group" aria-label="抽掉一条">{LEGS17.map((l, i) => <button key={l.t} type="button" aria-pressed={off === i} className={`pull17${off === i ? " on" : ""}`} onClick={() => setMine(off === i ? null : i)}>{off === i ? "装回去" : `抽掉“${l.t}”`}</button>)}<p className="b-big" role="status">{off === null ? "稳稳的" : LEGS17[off].gone}</p></div>
      </div>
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

/* ───────────── 6 · 切开 ───────────── */

const CUTS = [{ t: "把投诉分类", l: 0, worst: "分错了，重分" }, { t: "写回复初稿", l: 1, worst: "语气不对，你改" }, { t: "要赔钱、人气坏了", l: 2, worst: "说错一句，人就走了" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState(false);
  const [worst, setWorst] = useState(false);
  const open = cut || (isClassroom && step >= 1);
  const ask = worst || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="回复客户投诉，谁来做？" compact>
      <div className={`cut17${open ? " open" : ""}`} data-noclip>{CUTS.map((c, i) => <div key={c.t} className={`tint-${LANES[c.l].tint}`}><p>{open ? c.t : ["回复", "客户", "投诉"][i]}</p>{open && <strong>{LANES[c.l].name}</strong>}{open && ask && <span>{c.worst}</span>}</div>)}</div>
      <div className="b-row cut-row">{!open ? <button type="button" className="run-btn" onClick={() => setCut(true)}>切开</button> : <button type="button" className="run-btn" disabled={ask} onClick={() => setWorst(true)}>问：最坏会怎样？</button>}<p className="b-mid" role="status">{!open ? "一整块，没法答" : ask ? <>它说理由，<span className="marker">你来判断</span></> : "切开，就好分了"}</p></div>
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
      { say: "我扫一眼，就算复核了", title: "三条腿，少一条都倒", fix: "有时间、看得懂、有权改。缺一条，就换个人来。", tint: "sky" },
      { say: "能撤回，没事", title: "撤得回字，撤不回伤心", fix: "四盏灯一起看，别只看第一盏。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="灯亮的地方，有你"
    keeps={[
      { big: "四盏灯", text: "撤不回、风险高、要体谅人、要人签字", tint: "sunshine" },
      { big: "三条道", text: "全给它、它做人复核、人做它帮忙", tint: "mint" },
      { big: "三条腿", text: "复核的人，有时间、看得懂、有权改", tint: "sky" }
    ]}
    next="有人说：我们全自动了。你来找茬。"
    watch={{ title: "Lesson 4: A closer look at Delegation", why: "哪些给 AI，哪些留给人，官方怎么说。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=EljzyfdYkrc", length: "5 分 49 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这一步<br />归谁做？</>} lead="四盏灯，量一量" orbit={["全给它！", "不敢给", "谁签字？", "撤不回了"]} art={<Bulbs lit={[0, 3]} />} />,
  <Lamps />, <Three />, <Review />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
