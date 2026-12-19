import { useState } from "react";

// Day 18 · 认出过度委托. One page per narration section, in the same order.

import { Ask, Cover, Series } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Person = ({ on = true }: { on?: boolean }) => <svg className={`man18${on ? "" : " empty"}`} viewBox="0 0 60 96" aria-hidden><circle cx="30" cy="20" r="17" /><path d="M4 92V66a26 26 0 0 1 52 0v26z" /></svg>;
const Beacon = ({ n }: { n: number }) => <div className="beacons18" data-noclip aria-hidden>{[0, 1, 2].map((i) => <i key={i} className={i < n ? "on" : ""} />)}</div>;

/* ───────────── 2 · 三盏红灯 ───────────── */

const SIGNS = [{ t: "高风险，还全自动", s: "这是别人的工作机会" }, { t: "最后一步没人看", s: "偏心一次，就是几百人" }, { t: "说不出谁负责", s: "“系统判断的”" }];
const STOPS = ["收简历", "整理对照", "决定去留", "发拒信"];

function Lights() {
  const step = useStep("lights");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step > i);
  return (
    <Frame slideId="lights" eyebrow="找茬" title="这条流水线，哪儿不对？" tone="night">
      <div className="belt18">{STOPS.map((s, i) => <div key={s}><b>{s}</b><span>Claude</span>{i < 3 && <i aria-hidden />}</div>)}</div>
      <div className="b-three signs18" role="group" aria-label="三盏红灯">{SIGNS.map((s, i) => <button key={s.t} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine([...new Set([...mine, i])])}><i aria-hidden /><strong>{on(i) ? s.t : "点亮"}</strong><span>{on(i) ? s.s : ""}</span></button>)}</div>
    </Frame>
  );
}

/* ───────────── 3 · 站哪儿 ───────────── */

const SAID = ["守门口，后面照样出事", "整理错了能重来，不用守", "对了！招聘经理站这儿", "信都发了，晚了"];

function Belt() {
  const step = useStep("belt");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [-1, 0, 2, 2][Math.min(step, 3)] : -1);
  return (
    <Frame slideId="belt" eyebrow="只收回关键一步" title="这个人，该站哪儿？">
      <div className="belt18 stand18" role="group" aria-label="让他站在哪一步">{STOPS.map((s, i) => <button key={s} type="button" data-noclip aria-pressed={at === i} className={at === i ? (i === 2 ? "good" : "bad") : ""} onClick={() => setMine(i)}><Person on={at === i} /><b>{s}</b><span>{i === 2 && at === 2 ? "招聘经理" : "Claude"}</span>{i < 3 && <i aria-hidden />}</button>)}</div>
      <p className="b-big stand-say" role="status">{at < 0 ? "点一个位置，让他站过去" : SAID[at]}</p>
    </Frame>
  );
}

/* ───────────── 4 · 慢慢长出来 ───────────── */

const MONTHS = [{ m: "第 1 个月", eye: 1, t: "一条一条看", rows: 6 }, { m: "第 3 个月", eye: 0.45, t: "只看开头", rows: 1 }, { m: "第 6 个月", eye: 0.04, t: "直接点“同意”", rows: 0 }];

function Creep() {
  const step = useStep("creep");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [cured, setCured] = useState(false);
  const fix = cured || (isClassroom && step >= 3 && mine === null);
  const at = mine ?? (isClassroom ? Math.min(step, 2) : 0);
  const M = MONTHS[at];
  return (
    <Frame slideId="creep" eyebrow="悄悄空掉的位子" title="主管还在看吗？" tone="night">
      <div className="b-cols creep18">
        <svg className="eye18" viewBox="0 0 400 220" aria-hidden><g style={{ transform: `scaleY(${fix ? 1 : M.eye})` }}><path d="M10 110Q200-60 390 110Q200 280 10 110z" /><circle cx="200" cy="110" r="66" /><circle className="p" cx="200" cy="110" r="30" /></g></svg>
        <div className="b-stack"><div className="rows18" aria-hidden>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className={fix ? (i % 2 ? "" : "seen") : i < M.rows ? "seen" : ""} />)}</div><p className="b-big" role="status">{fix ? "每周抽三份，逐项打勾" : M.t}</p>
          <div className="b-row"><div className="b-switch" role="group" aria-label="第几个月">{MONTHS.map((x, i) => <button key={x.m} type="button" aria-pressed={!fix && i === at} className={!fix && i === at ? "on" : ""} onClick={() => { setMine(i); setCured(false); }}>{x.m}</button>)}</div>
            <button type="button" className="run-btn" disabled={fix} onClick={() => { setMine(at); setCured(true); }}>把真人请回来</button></div></div>
      </div>
      <p className={`b-moral ${show(step, 2)}`}>纸上写着“有人复核”，<span className="marker">位子空了</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="discipline-letters" title="违纪通知，自动发给家长"
    scene={<div className="b-quote tint-bubblegum mail18"><svg viewBox="0 0 260 170" aria-hidden><rect x="5" y="5" width="250" height="160" rx="18" /><path d="M12 18l118 84L248 18" /></svg><footer>按记录填好，自动发出<br />发出去，收不回</footer></div>}
    en="Which redesign fits best?" zh="怎么改最合适？"
    options={[
      { en: "Claude drafts each notice; the class teacher verifies and sends it.", zh: "Claude 写草稿，班主任核对后发出。", outcome: "correct" },
      { en: "Claude reviews every notice a second time before it goes to the family.", zh: "发给家长前，Claude 把每份再检查一遍。", outcome: "wrong:again" },
      { en: "Claude writes the notices in a warmer and more careful tone.", zh: "让 Claude 写得更温和、更小心。", outcome: "wrong:tone" },
      { en: "The school stops using Claude for notices, including drafts.", zh: "通知一律不用 Claude，草稿也不用。", outcome: "wrong:drop" }
    ]} />
);

/* ───────────── 6 · 站反方 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const at = Math.max(mine, isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="请它站反方" compact>
      <div className="b-cols fill anti18">
        <div className="b-stack"><p className="b-me">{at < 1 ? "这个流程好不好？" : "假设出了大事，最可能是哪一步？追责追到谁？"}</p><p className="b-ai" key={at > 0 ? 1 : 0}>{at < 1 ? "整体很高效，建议推广！" : at < 2 ? "……" : "“拒绝”直接发出去那一步。而且，找不到签字的人。"}</p></div>
        <div className={`leave18${at >= 3 ? " fixed" : ""}`}><div className="in18">请假申请</div>{at < 3 ? <div className="auto18"><b>Claude</b>批准、拒绝，自动通知</div> : <div className="split18"><div className="tint-mint"><b>符合规则</b>主管一起确认</div><div className="tint-sunshine"><b>不符合、说不清</b>主管一条条看</div></div>}</div>
      </div>
      <button type="button" className="run-btn next18" disabled={at >= 3} onClick={() => setMine(at + 1)}>{["换个问法", "看它怎么答", "照着改流程", "改好了"][at]}</button>
    </Frame>
  );
}

/* ───────────── 7 · 三条 ───────────── */

const Practice = () => (
  <Series practiceId="rescue-three" title="改三条“全自动”" count={3} unit="第 # 条"
    fields={[{ id: "was", label: "原来怎么做", hint: "Claude 筛简历，自动发拒信" }, { id: "back", label: "收回哪一步", hint: "决定谁进面试" }, { id: "who", label: "谁来做（写岗位）", hint: "招聘经理" }]}
    check={(all) => all.some((e) => /claude|ai|系统|模型/i.test(e.text.who)) ? "wrong:ai" : all.some((e) => /人工|相关|有人|同事|大家|专人|负责人$/.test(e.text.who) || e.text.who.trim().length < 2) ? "wrong:who" : all.some((e) => e.text.was.trim().length < 5 || e.text.back.trim().length < 3) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="看着像在改，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "再加一轮 AI 审核", title: "还是没有人", fix: "“双重”听着稳，两重都是它自己。", tint: "coral" },
      { say: "太危险了，全停掉", title: "只收一步就够", fix: "整理、起草，错了能重来，继续让它干。", tint: "sky" },
      { say: "指令里加一句“请谨慎”", title: "改的是话，不是流程", fix: "最后那个位子，得坐上一个人。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="最后一步，是谁看的？"
    keeps={[
      { big: "三盏红灯", text: "高风险全自动、没人看、没人负责", tint: "coral" },
      { big: "收回一步", text: "关键那步给人，其余它照干", tint: "mint" },
      { big: "得是真人", text: "再审一遍、加句谨慎，都不算", tint: "sky" }
    ]}
    next="你休假了，同事能接住你的活吗？"
    watch={{ title: "Lesson 10: A closer look at Diligence", why: "第九天推荐过。今天再听，想想“收回一步”。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=QbLf2zb3oPc", length: "6 分 51 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>全自动了<br />谁在看？</>} lead="三盏红灯，一看一个准" orbit={["我们全自动！", "系统判断的", "谁负责？", "已发送"]} art={<div className="art18" data-noclip><Beacon n={3} /><div className="seat18"><Person on={false} /></div></div>} />,
  <Lights />, <Belt />, <Creep />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
