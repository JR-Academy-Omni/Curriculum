import { useEffect, useState } from "react";

import { ClosingSlide, Reply } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame, usePractice } from "./kit";
import { useStep } from "./lessonContext";

// Day 3 facts: cca-f-cert-pack/thirty-days/day-03.md, Anthropic "Building effective agents",
// "How we built our multi-agent research system", Claude docs "Subagents in the SDK".

const TEAM = ["员工评价", "技术博客", "在职员工", "近期新闻"];

/* ───────────── 分工图：中间一个，四周四个 ───────────── */

function Hub({ lines = "spoke", off }: { lines?: "spoke" | "mesh"; off?: number }) {
  const at = [[20, 18], [80, 18], [80, 82], [20, 82]];
  return (
    <div className={`hub ${lines}`} data-free>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {at.map(([x, y], i) => i !== off && <line key={i} x1="50" y1="50" x2={x} y2={y} />)}
        {lines === "mesh" && at.map(([x, y], i) => at.slice(i + 1).map(([a, b], j) => <line key={`${i}-${j}`} className="wild" x1={x} y1={y} x2={a} y2={b} />))}
      </svg>
      <span className="hub-core">coordinator</span>
      {TEAM.map((name, i) => <span key={name} className={`hub-node h${i}${i === off ? " off" : ""}`}>{name}</span>)}
    </div>
  );
}

/* ───────────── 楼梯 ───────────── */

const STAIRS = [
  { name: "一次调用", text: "把提示写好，配上检索和例子", tone: "mint" },
  { name: "workflow", text: "步骤由你的代码写死", tone: "sky" },
  { name: "一个 agent", text: "流程由模型自己决定", tone: "sun" },
  { name: "多 agent", text: "一队人，一起干", tone: "coral" }
];
function StairsSlide() {
  const step = useStep("stairs");
  const taught = Number.isFinite(step) ? [0, 0, 2, 3][Math.max(0, Math.min(step, 3))] : 0;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="stairs" eyebrow="讲解" title="先站在最低的那一级">
      <div className="stairs">
        {STAIRS.map((one, i) => (
          <button key={one.name} type="button" aria-pressed={i === at} className={`stair s${i} t-${one.tone}${i === at ? " on" : ""}`} onClick={() => setAt(i)}>
            {i === at && <i className="climber" aria-hidden><svg viewBox="0 0 60 90"><circle cx="30" cy="18" r="16" /><path d="M10 84 V56 a20 20 0 0 1 40 0 V84 Z" /></svg></i>}
            <b>{one.name}</b><span>{one.text}</span>
          </button>
        ))}
      </div>
      <p className="stairs-say" key={at}>{["很多需求，站在这里就够了。", "步骤固定，就别让模型自己想路线。", "路线说不准，才交给它自己走。", "下面三级都顶不住，才上来。"][at]}</p>
    </Frame>
  );
}

/* ───────────── 一个一个查，还是同时查 ───────────── */

function SplitSlide() {
  const step = useStep("split");
  const [mode, setMode] = useState("one");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "team" : "one"); }, [step]);
  const team = mode === "team";
  return (
    <Frame slideId="split" eyebrow="讲解" title="第一问：能不能预先切干净">
      <div className="lane-view">
        <div className="lanes" key={mode}>
          {TEAM.map((name, i) => <div key={name} className={`lane l${i} ${mode}`}><b>{name}</b><span><i /></span></div>)}
        </div>
        <div className="split-side">
          <Switch value={mode} onChange={setMode} options={[{ id: "one", label: "派一个", good: false }, { id: "team", label: "派四个", good: true }]} />
          <Verdict good={team} big={team ? "同时出发" : "一路一路来"}>{team ? "四路谁也不等谁，最慢的那一路回来，就能汇总。" : "每一路都要等前一路查完，其实它们根本不用等。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 十五倍 ───────────── */

function CostSlide() {
  const step = useStep("cost");
  const [many, setMany] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setMany(step >= 1); }, [step]);
  return (
    <Frame slideId="cost" eyebrow="讲解" title="第二问：值不值那份成本" tone="night">
      <div className="cost">
        <div className="coins" key={String(many)}>{range(15).map((i) => <i key={i} className={i === 0 || many ? "lit" : ""} />)}</div>
        <div className="cost-side">
          <p className="cost-big"><b>{many ? "15" : "1"}</b><span>倍</span></p>
          <p className="cost-text">{many ? "多 agent 系统的 token，大约是普通对话的十五倍。" : "普通对话，算一份 token。"}</p>
          <button type="button" className="go-btn" onClick={() => setMany((on) => !on)}>{many ? "从头再看" : "换成多 agent"}</button>
        </div>
      </div>
      <p className="cost-ask">先问一句：这件事，值十五份吗？</p>
    </Frame>
  );
}

/* ───────────── allowedTools ───────────── */

function HireSlide() {
  const step = useStep("hire");
  const [on, setOn] = useState(true);
  useEffect(() => { if (Number.isFinite(step)) setOn(step !== 1); }, [step]);
  return (
    <Frame slideId="hire" eyebrow="讲解" title="coordinator 靠什么派人">
      <div className="hire">
        <div className="tool-belt">
          <p>allowedTools</p>
          {["Read", "Grep"].map((name) => <span key={name}>{name}</span>)}
          <button type="button" aria-pressed={on} className={on ? "on" : ""} onClick={() => setOn((x) => !x)}><b>Agent</b><i aria-hidden /></button>
        </div>
        <div className="hire-side">
          <Verdict good={on} big={on ? "自动放行" : "卡在门口"}>{on ? "coordinator 调用 Agent，subagent 就出发了。" : "清单里没有 Agent，派活的调用不会自动放行。"}</Verdict>
          <p className="rename"><s>Task</s><i aria-hidden>→</i><b>Agent</b><span>改过名，两个都要认</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 一堵墙 ───────────── */

const PARCELS = [
  { id: "prompt", name: "派活的 prompt", pass: true, say: "过去了。这是你唯一能写给它的话。" },
  { id: "claudemd", name: "项目 CLAUDE.md", pass: true, say: "过去了。项目规则，它自己会读。" },
  { id: "history", name: "聊过的历史", pass: false, say: "弹回来了。前面聊过什么，它不知道。" },
  { id: "system", name: "coordinator 的 system prompt", pass: false, say: "弹回来了。它有自己的一份。" },
  { id: "peer", name: "别的 subagent 的结果", pass: false, say: "弹回来了。谁也看不见谁。" }
];
function WallSlide() {
  const step = useStep("wall");
  const taught = !Number.isFinite(step) ? 0 : step <= 0 ? 0 : step === 1 ? 2 : 5;
  const [sent, setSent] = useState<string[]>([]);
  useEffect(() => setSent(PARCELS.slice(0, taught).map((one) => one.id)), [taught]);
  const last = PARCELS.find((one) => one.id === sent[sent.length - 1]);
  return (
    <Frame slideId="wall" eyebrow="讲解" title="subagent 面前有一堵墙" tone="night">
      <div className="wall">
        <div className="wall-side"><h2>coordinator</h2>{PARCELS.map((one) => {
          const gone = sent.includes(one.id);
          return <button key={one.id} type="button" className={gone ? (one.pass ? "gone" : "back") : ""} onClick={() => setSent((all) => [...all.filter((x) => x !== one.id), one.id])}>{one.name}</button>;
        })}</div>
        <div className="bricks" aria-hidden>{range(24).map((i) => <i key={i} />)}</div>
        <div className="wall-side far"><h2>subagent</h2>{PARCELS.filter((one) => one.pass && sent.includes(one.id)).map((one) => <span key={one.id}>{one.name}</span>)}</div>
      </div>
      <p className="wall-say" key={last?.id ?? "none"}>{last ? last.say : "点一张，看它过不过得去。"}</p>
    </Frame>
  );
}

/* ───────────── 通信路线 ───────────── */

function RouteSlide() {
  const step = useStep("route");
  const [mode, setMode] = useState("mesh");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "spoke" : "mesh"); }, [step]);
  const ok = mode === "spoke";
  return (
    <Frame slideId="route" eyebrow="讲解" title="谁也别绕过 coordinator">
      <div className="route">
        <Hub lines={ok ? "spoke" : "mesh"} />
        <div className="split-side">
          <Switch value={mode} onChange={setMode} options={[{ id: "mesh", label: "互相直连", good: false }, { id: "spoke", label: "都走中间", good: true }]} />
          <Verdict good={ok} big={ok ? "看得见" : "看不见了"}>{ok ? "每条消息都经过中间，下一步由它来定。" : "谁告诉了谁什么，没人说得清，也没人管下一步。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 缺了一块的报告 ───────────── */

const REPORT = [
  { name: "员工评价", say: "完整，有出处。干活的人没问题。" },
  { name: "技术栈", say: "空的。没有人交错，是没有人被派去。", hole: true },
  { name: "在职员工", say: "完整，有出处。也没问题。" },
  { name: "近期新闻", say: "完整，有出处。还是没问题。" }
];
function HoleSlide() {
  const step = useStep("hole");
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => { if (Number.isFinite(step)) setAt(step <= 0 ? null : step === 1 ? 0 : 1); }, [step]);
  return (
    <Frame slideId="hole" eyebrow="老师演示" title="报告缺了一整块，先怪谁？">
      <div className="report">{REPORT.map((one, i) => (
        <button key={one.name} type="button" aria-pressed={at === i} className={`${one.hole ? "gap" : "full"}${at === i ? " on" : ""}`} onClick={() => setAt(i)}><b>{one.name}</b>{one.hole ? <em>空的</em> : <span><i /><i /><i /></span>}</button>
      ))}</div>
      <p className="hole-say" key={at ?? "x"}>{at === null ? "一块一块点开，看看是谁的问题。" : REPORT[at].say}</p>
      <p className={`hole-fix${at === 1 ? " on" : ""}`}><b>去修任务分解</b><span>给技术栈补上一路</span></p>
    </Frame>
  );
}

/* ───────────── 连线 ───────────── */

const SPOTS = [[20, 18], [80, 18], [80, 82], [20, 82]];
const WIRES = [
  ...TEAM.map((name, i) => ({ id: `s${i}`, good: true, from: [50, 50], to: SPOTS[i], label: name })),
  ...[[0, 1], [1, 2], [2, 3], [3, 0]].map(([a, b]) => ({ id: `r${a}`, good: false, from: SPOTS[a], to: SPOTS[b], label: `${TEAM[a]}和${TEAM[b]}` }))
];
function WireSlide() {
  const { outcome, revealed, submit } = usePractice("wire-the-team");
  const [on, setOn] = useState<string[]>([]);
  const [cut, setCut] = useState<string[]>([]);
  const [last, setLast] = useState(true);
  const finished = revealed || on.length === 4;
  const tap = (wire: (typeof WIRES)[number]) => {
    setLast(wire.good);
    if (!wire.good) { setCut((all) => [...all, wire.id]); return submit("wrong:rim"); }
    setOn((all) => [...all, wire.id]);
    if (on.length === 3) submit("correct");
  };
  return (
    <Frame slideId="practice2" eyebrow="你来做" title="把线连对">
      <div className="wires" data-play data-done={finished || undefined}>
        <div className="wire-map" data-free>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>{WIRES.map((w) => <line key={w.id} className={finished ? (w.good ? "on" : "gone") : on.includes(w.id) ? "on" : cut.includes(w.id) ? "gone" : ""} x1={w.from[0]} y1={w.from[1]} x2={w.to[0]} y2={w.to[1]} />)}</svg>
          <span className="hub-core">coordinator</span>
          {TEAM.map((name, i) => <span key={name} className={`hub-node h${i}`}>{name}</span>)}
          {WIRES.map((w) => {
            const state = on.includes(w.id) || (finished && w.good) ? "set" : cut.includes(w.id) ? "tried" : "";
            return <button key={w.id} type="button" data-try aria-label={w.good ? `连 coordinator 和${w.label}` : `连${w.label}`} disabled={finished || state !== ""} className={`wire w-${w.id} ${state}`} onClick={() => tap(w)}>{state === "set" ? "✓" : state === "tried" ? "×" : "+"}</button>;
          })}
        </div>
        <div className="wire-side">
          <p className="draft-ask">{finished ? "任务交出去，结论交回来" : `要连四条，已连 ${on.length} 条`}</p>
          {finished ? <ul><li><b>出去</b>对象、要查什么、交回什么</li><li><b>回来</b>一条最终消息</li><li><b>不要</b>subagent 之间直连</li></ul> : <p className="wire-tip">点加号，就连上一条线。</p>}
          {(finished || !last) && <Reply practiceId="wire-the-team" outcome={outcome} revealed={revealed} />}
        </div>
      </div>
    </Frame>
  );
}

const DEMO = [
  { k: "先想清楚", v: "一份合格的情报，要覆盖哪几块？", tone: "sun" as const },
  { k: "列清单", v: "评价、技术博客、在职员工、新闻", tone: "sun" as const, note: "最值得花心思" },
  { k: "一起派出去", v: "每人一份自己的任务说明", tone: "sky" as const },
  { k: "只收结论", v: "每一路交回一条最终消息", tone: "mint" as const },
  { k: "汇总", v: "不够的那一块，再派一轮", tone: "coral" as const }
];

export const slides = [
  <Cover title={["一个人干", "还是派一队"]} lead="任务很大，要不要上多 agent？今天给你两句话，用来判断。" chips={["2 次提问", "动手做 2 件"]} orbit={["coordinator", "subagent", "Agent", "15×", "prompt"]} art={<Hub />} />,
  <StairsSlide />, <SplitSlide />, <CostSlide />, <HireSlide />, <WallSlide />, <RouteSlide />,
  <Check slideId="check" practiceId="chain-of-three" question="Each step needs the result of the step before it. How many agents should you use?" options={[
    ["Three, with one agent for each step.", "wrong:three"],
    ["One agent that works in order.", "correct"],
    ["A coordinator plus three subagents.", "wrong:coord"],
    ["Three, each on a stronger model.", "wrong:model"]
  ]} art={<ol className="chain">{["查订单", "按订单查快递", "按快递写回复"].map((name) => <li key={name}>{name}</li>)}</ol>} />,
  <Check slideId="check2" practiceId="who-decides" question="The news subagent finds a lead worth another round of research. Who decides whether to start it?" options={[
    ["The news subagent, on its own.", "wrong:self"],
    ["Another subagent it messages.", "wrong:peer"],
    ["The user, every single time.", "wrong:user"],
    ["The coordinator.", "correct"]
  ]} art={<Hub off={3} />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="先列清单，再派活" tone="night"><Steps slideId="demo" rows={DEMO} look="path" says={["先别急着派人。", "清单列全了，报告才够宽。", "四路谁也不等谁。", "翻过的网页，留在它那边。", "要不要再派，中间这个人说了算。"]} /></Frame>,
  <HoleSlide />,
  <Frame slideId="practice" eyebrow="你来做" title="派一个，还是派一队"><Sorter practiceId="one-or-team" ask="点下面一个格子，把这张需求放进去。" done="值得派一队的，只有两件" bins={[{ id: "one", label: "派一个", sub: "切不开，或者不值", tone: "sky" }, { id: "team", label: "派一队", sub: "能同时开工，也值得", tone: "coral" }]} items={[
    { id: "date", text: "学员问：“下一期开班是几号？”", tag: "开班日期", bin: "one", why: "对，一次工具调用就有答案。" },
    { id: "brief", text: "调研一家公司：评价、博客、在职员工、新闻", tag: "面试情报", bin: "team", why: "对，四路谁也不等谁。" },
    { id: "mail", text: "把一封求职邮件改成更正式的语气", tag: "改邮件", bin: "one", why: "对，一个人写，语气才统一。" },
    { id: "vendors", text: "给五家供应商各做一份背景调查，再排名", tag: "五家供应商", bin: "team", why: "对，五份可以同时查。" },
    { id: "chain", text: "先查订单，再按单号查快递，最后写回复", tag: "查快递", bin: "one", why: "" }
  ]} /></Frame>,
  <WireSlide />,
  <Pits title="三句话，你说对不对" play="judge" pits={[
    { short: "上来就派一队", wrong: "任务一复杂，就该上多 agent。", right: "从最简单的开始", why: "看到“单步任务”配“多 agent”，先怀疑它是干扰项。" },
    { short: "怪错人", wrong: "报告缺一块，就换个更强的 subagent。", right: "先查任务分解", why: "缺一整块，多半是这一路没人被派去。" },
    { short: "以为它都知道", wrong: "subagent 看得到前面聊过什么。", right: "它只看得到你写的", why: "没写进 prompt 的历史和结论，它都不知道。" }
  ]} />,
  <Wrap lines={[["先问两句", "切不切得干净？值不值那份 token？"], ["都走中间", "全新对话，只回一条消息，通信经过 coordinator"], ["先查切分", "报告缺了一整块，看任务是怎么拆的"]]} tomorrow="派活的那张便条，到底该写什么？" />,
  <ClosingSlide links={[
    { kind: "官方文章", title: "How we built our multi-agent research system", why: "看 Architecture overview，官方自己是怎么拆的", time: "10 分钟", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { kind: "Notebook", title: "Orchestrator-Workers Workflow", why: "先读“什么时候用”，再看主控怎么分活", time: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/orchestrator_workers.ipynb" },
    { kind: "推荐观看", title: "Building more effective AI agents", why: "Anthropic 官方 YouTube，从 9:30 看到 11:40，选看", time: "2 分钟", url: "https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=570s", pick: true }
  ]} />
];
