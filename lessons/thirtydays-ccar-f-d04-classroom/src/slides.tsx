import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 4 facts: cca-f-cert-pack/thirty-days/day-04.md, Claude docs "Subagents in the SDK" and "Create custom subagents".

/* ───────────── 便条 ───────────── */

const PARTS = [
  { k: "对象在哪", v: "src/refund，重点看调网关的文件", lost: "它只能回来问你，或者自己随便挑一个。", big: "找不到门" },
  { k: "前面发现了什么", v: "超时集中在晚上，慢查询已排除", lost: "它从头再查一遍，还可能得出相反的结论。", big: "白干一遍" },
  { k: "交回什么", v: "文件、行号，为什么可疑", lost: "它回你一大段故事，你要的那个数不在里面。", big: "交错东西" }
];
function Note({ off = -1, onWipe }: { off?: number; onWipe?: (i: number) => void }) {
  return (
    <div className="memo">{PARTS.map((one, i) => onWipe
      ? <button key={one.k} type="button" aria-pressed={i === off} className={i === off ? "gone" : ""} onClick={() => onWipe(i === off ? -1 : i)}><b>{one.k}</b><span>{one.v}</span></button>
      : <p key={one.k} className={i === off ? "gone" : ""}><b>{one.k}</b><span>{one.v}</span></p>)}</div>
  );
}

/* ───────────── 新同事 ───────────── */

const ASKS = ["前面查到哪了？", "用户一开始要什么？", "哪些方向已经排除了？"];
function NewbieSlide() {
  const step = useStep("newbie");
  const taught = !Number.isFinite(step) ? 0 : step <= 0 ? 0 : 3;
  const [asked, setAsked] = useState<number[]>([]);
  useEffect(() => setAsked(range(taught)), [taught]);
  return (
    <Frame slideId="newbie" eyebrow="讲解" title="他第一天上班，你问问看" tone="night">
      <div className="newbie">
        <div className="asks">{ASKS.map((ask, i) => <button key={ask} type="button" className={asked.includes(i) ? "on" : ""} onClick={() => setAsked((all) => [...all.filter((x) => x !== i), i])}>{ask}</button>)}</div>
        <div className="desk" aria-hidden><svg viewBox="0 0 300 330"><circle cx="150" cy="92" r="66" className="skin" /><path className="body" d="M40 330 V260 a110 96 0 0 1 220 0 V330 Z" /><circle cx="126" cy="92" r="7" /><circle cx="174" cy="92" r="7" /><path d="M128 120 h44" className="mouth" /></svg></div>
        <div className="replies">{asked.length === 0 ? <p className="quiet">等你开口</p> : asked.map((i) => <p key={i}>不知道</p>)}</div>
      </div>
      <p className="big-say" key={asked.length}>{asked.length < 3 ? "点左边的问题，听听他怎么答。" : "他手里，只有你递过去的那张便条。"}</p>
    </Frame>
  );
}

function ThreeSlide() {
  const step = useStep("three");
  const taught = !Number.isFinite(step) || step <= 0 ? -1 : Math.min(step, 3) - 1;
  const [off, setOff] = useState(-1);
  useEffect(() => setOff(taught), [taught]);
  return (
    <Frame slideId="three" eyebrow="讲解" title="便条上，三样不能少">
      <div className="duo"><Note off={off} onWipe={setOff} /><div className="side-col">
        {off < 0 ? <Verdict good big="能开工">三样都在。点一行擦掉，看看会出什么事。</Verdict> : <Verdict good={false} big={PARTS[off].big}>{PARTS[off].lost}</Verdict>}
      </div></div>
    </Frame>
  );
}

/* ───────────── description 对不对得上 ───────────── */

function DescSlide() {
  const step = useStep("desc");
  const [mode, setMode] = useState("vague");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "clear" : "vague"); }, [step]);
  const ok = mode === "clear";
  return (
    <Frame slideId="desc" eyebrow="讲解" title="description 是写给 Claude 看的">
      <div className="duo">
        <div className="match" key={mode}>
          <p className="want">“帮我审一下迁移脚本”</p>
          <i className={ok ? "ok" : "no"} aria-hidden>{ok ? "✓" : "?"}</i>
          <div className="badge"><b>db-migration-reviewer</b><span>{ok ? "审查数据库迁移脚本时使用" : "一个帮忙的助手"}</span></div>
        </div>
        <div className="side-col">
          <Switch value={mode} onChange={setMode} options={[{ id: "vague", label: "写得含糊", good: false }, { id: "clear", label: "写清时机", good: true }]} />
          <Verdict good={ok} big={ok ? "对上了" : "没人找它"}>{ok ? "用户的话和它的时机对得上，活就派过去了。" : "Claude 看不出什么时候该用它，只好自己干。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 工具和出事范围 ───────────── */

const TOOLS = [["读文件", false], ["搜索", false], ["写文件", true], ["跑命令", true]] as const;
function ToolsSlide() {
  const step = useStep("tools");
  const [on, setOn] = useState<number[]>([0, 1]);
  useEffect(() => { if (Number.isFinite(step)) setOn(step === 1 ? [0, 1, 2, 3] : [0, 1]); }, [step]);
  const risky = on.filter((i) => TOOLS[i][1]).length;
  return (
    <Frame slideId="tools" eyebrow="讲解" title="工具给得越少，出事范围越小" tone="night">
      <div className="duo even">
        <div className="toggles">{TOOLS.map(([name, risk], i) => <button key={name} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? (risk ? "hot" : "on") : ""} onClick={() => setOn((all) => all.includes(i) ? all.filter((x) => x !== i) : [...all, i])}>{name}<i aria-hidden /></button>)}</div>
        <div className={`blast r${risky}`} data-free><i /><i /><i /><b>{["只能看", "能改文件了", "什么都能动"][risky]}</b></div>
      </div>
      <p className="big-say" key={risky}>{["判断错了，也弄不坏东西。", "多开一样，错一次的代价就大一圈。", "一个查原因的活，用得着这么多吗？"][risky]}</p>
    </Frame>
  );
}

/* ───────────── 二十个文件堆在谁桌上 ───────────── */

function PileSlide() {
  const step = useStep("pile");
  const [mode, setMode] = useState("self");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "sub" : "self"); }, [step]);
  const ok = mode === "sub";
  const files = <div className="files">{range(20).map((i) => <i key={i} />)}</div>;
  return (
    <Frame slideId="pile" eyebrow="讲解" title="脏活留在它那边">
      <div className="piles" key={mode}>
        <div className="table"><h2>主对话</h2>{ok ? <p className="slip">问题在三个文件里，原因是……</p> : files}</div>
        <div className={`table side${ok ? "" : " idle"}`}><h2>subagent</h2>{ok ? files : <p>没派活</p>}</div>
      </div>
      <div className="pile-foot"><Switch value={mode} onChange={setMode} options={[{ id: "self", label: "自己翻", good: false }, { id: "sub", label: "交给它翻", good: true }]} /><p className="big-say">{ok ? "翻二十个，只带回一段话。" : "二十个文件，全堆在你桌上。"}</p></div>
    </Frame>
  );
}



export const slides = [
  <Cover title={["一张便条", "定成败"]} lead="subagent 没开过前面的会。它知道什么，全看你写了什么。" chips={["2 次提问", "动手写 1 张便条"]} orbit={["prompt", "tools", "name", "description", "subagent"]} art={<Note />} />,
  <NewbieSlide />, <ThreeSlide />,
  <Frame slideId="relay" eyebrow="讲解" title="信息是抄过去的，不会自己飘过去" tone="night"><Steps slideId="relay" look="path" follow={[0, 0, 1, 3]} rows={[
    { k: "在职员工", v: "这一路先做完", tone: "mint" }, { k: "交回名单", v: "回到 coordinator 手里", tone: "sun" }, { k: "抄一份", v: "挑出有用的，写进新便条", tone: "sun", note: "关键一步" }, { k: "技术博客", v: "拿着新便条出发", tone: "sky" }
  ]} says={["每个人的便条，都要自己写完整。", "先交回来，别直接传。", "coordinator 来挑，也由它来写。", "它看到的，还是只有自己那一张。"]} /></Frame>,
  <Frame slideId="file" eyebrow="讲解" title="给它建一张岗位卡"><Steps slideId="file" look="code" follow={[0, 0, 2, 4]} rows={[
    { k: ".claude/agents/reviewer.md", v: "放在项目里，大家共用", tone: "ink" }, { k: "name: reviewer", v: "它叫什么", tone: "mint", note: "必填" }, { k: "description: 审查迁移脚本时使用", v: "什么时候找它", tone: "mint", note: "必填" }, { k: "tools: Read, Grep, Glob", v: "能用哪些工具", tone: "sky", note: "可选" }, { k: "model: haiku", v: "用哪个模型", tone: "sky", note: "可选" }
  ]} says={["只给自己用，就放 ~/.claude/agents/。", "必填第一个。", "必填的就这两个，考试会问。", "不写，它就继承主对话的工具。", "探路的活，可以配个便宜点的模型。"]} /></Frame>,
  <DescSlide />, <ToolsSlide />, <PileSlide />,
  <Check slideId="check" practiceId="missing-part" question="A subagent spent its time on slow database queries that you had already ruled out. What was missing from its prompt?" options={[
    ["The path to the module.", "wrong:path"], ["The format of the report.", "wrong:format"], ["The findings so far.", "correct"], ["The name of a larger model.", "wrong:model"]
  ]} art={<Note off={1} />} />,
  <Check slideId="check2" practiceId="messy-desk" question="Your main chat is full of search results, and 20 more files must be read to find one bug. What helps most?" options={[
    ["Send a subagent to look and report.", "correct"], ["Move to a larger context window.", "wrong:window"], ["Ask Claude to search more carefully.", "wrong:ask"], ["Give the main agent write access.", "wrong:write"]
  ]} art={<div className="table mini"><h2>主对话</h2><div className="files">{range(20).map((i) => <i key={i} />)}</div></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="“去分析一下退款模块”"><Steps slideId="demo" look="rows" rows={[
    { k: "原来", v: "去分析一下退款模块", tone: "coral", note: "看不懂" }, { k: "对象", v: "src/refund，重点看调支付网关的文件", tone: "mint" }, { k: "线索", v: "超时集中在晚上对账时，慢查询已排除", tone: "mint" }, { k: "任务", v: "找没设超时、重试没有上限的地方", tone: "mint" }, { k: "交回", v: "文件、行号、理由，还有看过哪几处", tone: "mint" }, { k: "工具", v: "只给读取和搜索", tone: "sky" }
  ]} says={["哪个目录？分析什么？一概不知。", "他能直接打开那个目录了。", "查过的，不用再查一遍。", "他知道做到哪里算完。", "没发现问题，也要说看过哪。", "只分析，就别给动手的本事。"]} /></Frame>,
  <Frame slideId="manifest" eyebrow="老师演示" title="流程太长，靠一张清单" tone="night"><Steps slideId="manifest" look="path" rows={[
    { k: "断了", v: "跑到一半，流程停了", tone: "coral" }, { k: "各自记", v: "每个 agent 写下做到哪一步", tone: "sky" }, { k: "先读清单", v: "coordinator 看完，再写新便条", tone: "sun", note: "manifest" }, { k: "接着干", v: "subagent 还是只看自己那张", tone: "mint" }
  ]} says={["从头再来，太亏了。", "写到约好的位置，别散在各处。", "清单是 coordinator 的记忆。", "它不用去翻别人的状态。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="付款通知发了两遍，派人去查"><Builder practiceId="write-the-note" name="给新同事的便条" slots={[
    { id: "where", label: "对象", ask: "第一行：对象在哪？", right: "src/notify 目录，重点看 send 相关的文件", wrong: ["就是我们上次说的那个模块", "通知那一块，你找一下就知道"], seat: 1 },
    { id: "known", label: "线索", ask: "第二行：已经知道什么？", right: "只在网关超时后出现，前端重复点击已排除", wrong: ["情况比较复杂，你先看看", "前面的同事已经查过一些了"], seat: 0 },
    { id: "todo", label: "任务", ask: "第三行：这次要它做什么？", right: "找出超时后会再发一次通知的地方", wrong: ["把整个模块全面分析一遍", "顺便看看还有什么可以优化"], seat: 2 },
    { id: "back", label: "交回", ask: "第四行：要交回什么？", right: "每处的文件和行号，加一句理由", wrong: ["写一份详细的分析报告", "查完以后告诉我一声"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="只查原因，给它哪些工具"><Sorter practiceId="give-tools" ask="给，还是不给？点下面的格子。" done="只查原因，两样就够" bins={[{ id: "yes", label: "给它", sub: "查原因用得上", tone: "mint" }, { id: "no", label: "不给", sub: "用不上，还多一份风险", tone: "coral" }]} items={[
    { id: "read", text: "读文件", tag: "读文件", bin: "yes", why: "对，不读怎么查。" }, { id: "edit", text: "写文件", tag: "写文件", bin: "no", why: "对，这次不动手改。" }, { id: "grep", text: "搜索代码", tag: "搜索", bin: "yes", why: "对，它得找出哪里调了通知。" }, { id: "bash", text: "跑命令", tag: "跑命令", bin: "no", why: "对，能做的事太多了。" }, { id: "refund", text: "给学员退款", tag: "退款", bin: "no", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，别踩" play="strike" pits={[
    { short: "以为它记得", wrong: "历史被压缩了，所以它忘了文件在哪。", right: "它压根没拿到", why: "普通 subagent 不继承历史。只有一种叫 fork 的特殊类型，会带上对话。" },
    { short: "让他们互传", wrong: "让 subagent 去问同伴要信息。", right: "先回 coordinator", why: "看到“向同伴要上下文”，直接排除。" },
    { short: "权限给太宽", wrong: "把所有工具都给它，省得不够用。", right: "只给够用的", why: "分析的活，给读取和搜索就行。" }
  ]} />,
  <Wrap lines={[["只有便条", "没写进去的，它都不知道"], ["写三样", "对象在哪，前面发现了什么，交回什么"], ["给够用的", "工具别多给，description 写清时机"]]} tomorrow="哪一步必须强制？什么时候交给人？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Subagents in the SDK", why: "看 What subagents inherit，能继承什么、拿不到什么", time: "10 分钟", url: "https://code.claude.com/docs/en/agent-sdk/subagents" },
    { kind: "官方课程", title: "Designing effective subagents", why: "重点看描述和输出格式怎么写", time: "10 分钟", url: "https://academy.claude.com/courses/introduction-to-subagents/designing-effective-subagents" },
    { kind: "官方 prompt", title: "research_lead_agent.md", why: "看官方主控怎么要求把任务说明写全", time: "10 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/prompts/research_lead_agent.md" }
  ]} />
];
