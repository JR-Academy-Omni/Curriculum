import { useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCards, WrapSlide, teacherReply, useFollow, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Say, Sorter, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 6 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["步骤固定", "要留记录", "出错很贵", "看情况再说"].map((text) => ({ text }))}><CoverFan items={["一次调用", "workflow", "agent"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先踩一脚<br />刹车</h1>
        <p className="lead cover-in">能用简单的，<br />就别请 agent 出山</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：你自己<b>三个需求的判断</b></p>
      </div>
    </Frame>
  );
}

/* 地图：六个点，workflow 走同一条路，agent 每次自己选 */
const SPOTS = [["收到", 60, 190], ["读资料", 330, 70], ["查订单", 330, 310], ["问用户", 640, 70], ["查库存", 640, 310], ["给结果", 930, 190]] as const;
const FIXED = [0, 1, 4, 5];
const FREE = [[0, 2, 3, 5], [0, 1, 2, 4, 5], [0, 3, 2, 5], [0, 2, 4, 1, 5]];

function WhoSlide() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<number | null>(null);
  const now = mode ?? (isClassroom && Number.isFinite(step) && step >= 2 ? 1 : 0);
  const [runs, setRuns] = useState(0);
  const path = now ? FREE[runs % FREE.length] : FIXED;
  const d = path.map((n, i) => `${i ? "L" : "M"}${SPOTS[n][1] + 85} ${SPOTS[n][2] + 45}`).join(" ");
  return (
    <Frame slideId="who" eyebrow="多跑几次" title="下一步，谁来定？" tone="night" compact>
      <div className="who-top"><Tabs names={["Workflow：代码定", "Agent：模型定"]} now={now} pick={(i) => { setMode(i); setRuns(0); }} /><button type="button" className="big-btn run-btn" onClick={() => setRuns((r) => r + 1)}>跑一次</button></div>
      <svg className={`roads m${now}`} viewBox="0 0 1110 420" role="img" aria-label={path.map((n) => SPOTS[n][0]).join("，")}>
        <path key={`${now}-${runs}`} d={d} pathLength={1} />
        {SPOTS.map(([name, x, y], i) => <g key={name} className={path.includes(i) ? "hit" : ""}><rect x={x} y={y} width={170} height={90} rx={45} /><text x={x + 85} y={y + 57}>{name}</text></g>)}
      </svg>
      <p className="foot-line">{now ? <>第 {runs + 1} 次：{path.map((n) => SPOTS[n][0]).join(" → ")}</> : <>第 {runs + 1} 次：<span className="marker dark">还是同一条路</span></>}</p>
    </Frame>
  );
}

const NEEDS = [
  { name: "发票分类", level: 0, why: "每张做的事都一样，一次调用，再批量跑" },
  { name: "合同摘要", level: 1, why: "提取、核对、写摘要，三步固定" },
  { name: "售后问题", level: 2, why: "先查什么，要看前面查到了什么" }
];
const LEVELS = ["一次调用", "workflow", "agent"];

function LadderSlide() {
  const { now, pick } = useFollow("ladder", 3, 1);
  const need = NEEDS[now];
  return (
    <Frame slideId="ladder" eyebrow="从简单往复杂走" title="够用，就停在这一级" compact>
      <Tabs names={NEEDS.map((n) => n.name)} now={now} pick={pick} />
      <div className="ladder">{LEVELS.map((l, i) => <div key={l} className={`rung r${i} ${i === need.level ? "stop" : i < need.level ? "pass" : "no"}`}><b>{l}</b><span>{i === need.level ? "停在这里" : i < need.level ? "不够用" : "用不上"}</span></div>)}</div>
      <Say>{need.why}</Say>
    </Frame>
  );
}

function SignalsSlide() {
  return (
    <Frame slideId="signals" eyebrow="题干里的信号" title="听到这句话，往哪边走？" compact>
      <Sorter slideId="signals" at={2} bins={[{ id: "w", name: "Workflow", note: "代码定下一步" }, { id: "a", name: "Agent", note: "模型定下一步" }]} items={[
        { text: "“每一步都要留下记录，供审计”", bin: "w", why: "要审计，路径就得固定" },
        { text: "“下一步看哪里，取决于刚查到什么”", bin: "a", why: "路没法事先写好" },
        { text: "“一步都不能跳”", bin: "w", why: "不能跳，就别让模型决定跳不跳" },
        { text: "“每个人问的都不一样，一句话里三个问题”", bin: "a", why: "输入千差万别，要临场判断" },
        { text: "“做错一次，赔得很惨”", bin: "w", why: "出错贵，要可预测、好测试" },
        { text: "“每天两千份，做法一模一样”", bin: "w", why: "步骤固定，可能一次调用就够" }
      ]} done="固定、留痕、怕出错：代码定。看情况：模型定" />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来回产品经理" compact>
      <ExamQuestion practiceId="claims"
        en="An insurer must process every claim through the same review steps, record each step for regulators, and never skip one. Which design fits best?"
        zh="保险公司每一笔理赔都要走同样的审核步骤，每步留痕给监管，一步都不能跳。哪种设计最合适？"
        options={[
          { en: "A workflow: code fixes the steps, and Claude works inside some of them.", zh: "workflow：步骤由代码固定，Claude 在其中几步里干活。", outcome: "correct" },
          { en: "A single autonomous agent that decides which checks each claim really needs.", zh: "一个自主的 agent，自己决定每笔理赔要做哪些检查。", outcome: "wrong:agent" },
          { en: "A multi-agent system where several agents review and vote on every claim.", zh: "多 agent 系统，几个 agent 一起审、一起投票。", outcome: "wrong:vote" },
          { en: "A chat interface where reviewers can ask Claude anything about a claim.", zh: "一个聊天界面，审核员随便问。", outcome: "wrong:chat" }
        ]} />
    </Frame>
  );
}

const CASES = [
  { id: "tag", need: "每天早上，给昨天的工单按紧急程度打标签", pick: "一次调用 + 批量", why: "每张工单，做法都一样" },
  { id: "incident", need: "帮研发查线上故障：日志、监控、发布记录", pick: "agent", why: "先看哪个，取决于查到什么。设最大轮数，工具只读" },
  { id: "join", need: "新员工入职：开账号、发邮件、拉进群", pick: "workflow", why: "步骤固定，开账号还有后果" }
];

function DemoSlide() {
  const { isOpen, toggle } = useOpened("demo");
  return (
    <Frame slideId="demo" eyebrow="老师来判断" title="先猜，再点开看" tone="night" compact>
      <div className="cases">{CASES.map((c, i) => {
        const open = isOpen(c.id, i);
        return <button key={c.id} type="button" className={`case ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(c.id)}><b>{c.need}</b>{open ? <span className={`g-${["mint", "sunshine", "sky"][i]} pop-in`}><em>{c.pick}</em>{c.why}</span> : <i>你猜是哪种？</i>}</button>;
      })}</div>
    </Frame>
  );
}

/* 动手：自己的三个需求，自己选信号，自己判断；判断要和信号对得上 */
type Mine = { need: string; fixed: boolean; audit: boolean; depends: boolean; pick: string };
const EMPTY: Mine = { need: "", fixed: false, audit: false, depends: false, pick: "" };
const TEACHER: Mine[] = [{ need: "工单打标签", fixed: true, audit: false, depends: false, pick: "一次调用" }, { need: "查线上故障", fixed: false, audit: false, depends: true, pick: "agent" }, { need: "办新员工入职", fixed: true, audit: true, depends: false, pick: "workflow" }];
const reason = (m: Mine) => [m.fixed && "步骤固定", m.audit && "要留痕或出错贵", m.depends && "下一步看中间结果"].filter(Boolean).join("，");
const fits = (m: Mine) => (m.pick === "agent" ? m.depends && !m.fixed : m.fixed || m.audit || !m.depends);

function PracticeSlide() {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit } = usePractice("three-needs");
  const [list, setList] = useState<Mine[]>([]);
  const [mine, setMine] = useState(EMPTY);
  const [part, setPart] = useState(0);
  const [bad, setBad] = useState(false);
  const teacher = revealed && outcome !== "correct";
  if (list.length === 3 || teacher) {
    const rows = teacher ? TEACHER : list;
    return (
      <Frame slideId="practice" eyebrow="你来做" title="你的三个判断" compact>
        <ol className="kept rise">{rows.map((m, i) => <li key={i} className="need-row"><i className={`g-${["coral", "sky", "mint"][i]}`}>{i + 1}</i><b>{m.need}</b><em>{m.pick}</em><span>{reason(m)}</span></li>)}</ol>
        <div className="row sheet-actions practice-done">
          <CopyButton text={["CCDV-F Day 6 · 三个需求", ...rows.map((m) => `${m.need}：${m.pick}，因为${reason(m)}`)].join("\n")} label="复制带走" />
          {!teacher && <button type="button" className="big-btn ghost" onClick={() => { setList([]); setMine(EMPTY); setPart(0); }}>再做一遍</button>}
          <p className="reply right" role="status">{isClassroom ? "每个都有理由了" : teacherReply("three-needs", teacher ? "revealed" : "correct")}</p>
        </div>
      </Frame>
    );
  }
  const decide = (pick: string) => {
    const done = { ...mine, pick };
    if (!fits(done)) { setBad(true); submit("wrong:mismatch"); return; }
    setBad(false); setList([...list, done]); setMine(EMPTY); setPart(0);
    if (list.length === 2) submit("correct");
  };
  const signals = mine.fixed || mine.audit || mine.depends;
  return (
    <Frame slideId="practice" eyebrow="你来做" title={`第 ${list.length + 1} 个需求，共 3 个`} compact>
      <div className="fill-card pstep" key={`${list.length}-${part}`} data-practice="three-needs">
        {part === 0 && <><h2>你想让 Claude 做什么？</h2><p className="fill-like">比如：每周把客户反馈归类，发给产品组</p>
          <textarea rows={2} aria-label="需求" placeholder="写在这里" value={mine.need} onChange={(e) => setMine({ ...mine, need: e.target.value })} />
          <div className="row"><button type="button" className="big-btn go" disabled={mine.need.trim().length < 4} onClick={() => setPart(1)}>下一步</button></div></>}
        {part === 1 && <><h2>它有哪些信号？</h2>
          <Switch on={mine.fixed} onChange={(v) => setMine({ ...mine, fixed: v })}>每次的步骤都一样</Switch>
          <Switch on={mine.audit} onChange={(v) => setMine({ ...mine, audit: v })}>要留记录，或者出错代价高</Switch>
          <Switch on={mine.depends} onChange={(v) => setMine({ ...mine, depends: v })}>要看中间结果，才知道下一步</Switch>
          <div className="row"><button type="button" className="big-btn go" disabled={!signals} onClick={() => setPart(2)}>下一步</button><p className="fill-hint calm">至少打开一个</p></div></>}
        {part === 2 && <><h2>那你选哪一种？</h2><p className="fill-like">{reason(mine)}</p>
          <div className="choices">{LEVELS.map((l) => <button key={l} type="button" {...(import.meta.env.DEV ? { "data-a": fits({ ...mine, pick: l }) ? "1" : "0" } : {})} onClick={() => decide(l)}>{l}</button>)}</div>
          <div className="row">{bad ? <p className="fill-hint" role="status">{isClassroom ? "和你选的信号对不上" : teacherReply("three-needs", "wrong:mismatch")}</p> : null}<button type="button" className="step-back" onClick={() => { setPart(1); setBad(false); }}>← 改信号</button></div></>}
      </div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["谁来定", "够用就停", "听信号"]} links={[
    { name: "One request, a workflow, or an agent", from: "Claude Academy", note: "10 分钟", url: "https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent" },
    { name: "Basic Multi-LLM Workflows", from: "官方 Notebook", note: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/basic_workflows.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhoSlide key="who" />, <LadderSlide key="ladder" />, <SignalsSlide key="signals" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="很多人卡在这里" title="三个念头，翻过来看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "cool", front: "agent 更高级，默认选它", back: "能简单就简单", more: "考试里，多余的复杂就是错" },
      { id: "model", front: "用了模型，就是 agent", back: "看谁定下一步", more: "代码定路径，调十次也还是 workflow" },
      { id: "open", front: "任务是开放的，别设上限", back: "越开放越要设", more: "轮数、预算、只读权限" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
