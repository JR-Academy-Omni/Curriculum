import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Recall, Sorter, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 10 facts: cca-f-cert-pack/thirty-days/day-10.md, Claude docs "Define tools" (Forcing tool use, models that reject it).

const MODES = ["auto", "any", "tool", "none"] as const;
type Mode = (typeof MODES)[number];

/* ───────────── 旋钮 ───────────── */

function Knob({ mode, onTurn }: { mode: Mode; onTurn?: (m: Mode) => void }) {
  const at = MODES.indexOf(mode);
  return (
    <div className={`knob4 k-${mode}`} data-free>
      {MODES.map((one, i) => onTurn
        ? <button key={one} type="button" aria-pressed={one === mode} className={`p${i}${one === mode ? " on" : ""}`} onClick={() => onTurn(one)}>{one}</button>
        : <span key={one} className={`p${i}${one === mode ? " on" : ""}`}>{one}</span>)}
      <div className="knob4-dial" style={{ transform: `rotate(${[-54, -18, 18, 54][at]}deg)` }}><i /></div>
    </div>
  );
}
const ASKS = ["早上好呀", "帮我查下订单 74620"];
const OUT: Record<Mode, [string, string]> = {
  auto: ["“早上好！有什么可以帮你？”", "去查订单，再回答"],
  any: ["硬建了一张工单", "挑一个工具，去查订单"],
  tool: ["先跑“分诊”", "先跑“分诊”"],
  none: ["“早上好！”", "“抱歉，我现在查不了。”"]
};
const RULE: Record<Mode, string> = { auto: "它看着办", any: "必须用一个，它挑", tool: "只能用点名的", none: "一个都不许碰" };
function KnobSlide() {
  const step = useStep("knob");
  const taught: Mode = !Number.isFinite(step) || step <= 1 ? "auto" : step === 2 || step === 4 ? "any" : "tool";
  const [mode, setMode] = useState<Mode>(taught);
  useEffect(() => setMode(taught), [taught]);
  return (
    <Frame slideId="knob" eyebrow="讲解" title="一个旋钮，四个档" tone="night">
      <div className="duo even">
        <Knob mode={mode} onTurn={setMode} />
        <div className="side-col knob-out" key={mode}><p className="knob-rule">{RULE[mode]}</p>{ASKS.map((ask, i) => <div key={ask}><b>{ask}</b><span>{OUT[mode][i]}</span></div>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 工作台 ───────────── */

const RACK = [{ id: "news", name: "搜新闻", need: true }, { id: "read", name: "读网页", need: true }, { id: "mail", name: "发邮件", need: false }, { id: "write", name: "写文件", need: false }];
function BenchSlide() {
  const step = useStep("bench");
  const [on, setOn] = useState(["news", "read"]);
  useEffect(() => { if (Number.isFinite(step)) setOn(step === 2 ? ["news", "read", "mail"] : step >= 3 ? ["news"] : ["news", "read"]); }, [step]);
  const extra = RACK.filter((t) => on.includes(t.id) && !t.need).length, missing = RACK.filter((t) => t.need && !on.includes(t.id)).length;
  const state = missing ? 1 : extra ? 2 : 0;
  return (
    <Frame slideId="bench" eyebrow="讲解" title="多给一个，它就可能用">
      <div className="duo">
        <div className="rack"><p>新闻 subagent 的工具</p><div>{RACK.map((t) => <button key={t.id} type="button" aria-pressed={on.includes(t.id)} className={on.includes(t.id) ? (t.need ? "on" : "on extra") : ""} onClick={() => setOn((all) => all.includes(t.id) ? all.filter((x) => x !== t.id) : [...all, t.id])}><b>{t.name}</b><span>{on.includes(t.id) ? "拿走" : "给它"}</span></button>)}</div></div>
        <Verdict good={state === 0} big={["刚刚好", "不够用", "多了"][state]}>{["搜得到，读得到，别的它也碰不着。", "看不到内容，它只能瞎猜。", "它可能“好心”顺手就用了，你的系统多了一个意外。"][state]}</Verdict>
      </div>
    </Frame>
  );
}

/* ───────────── 焊死的 any ───────────── */

function PinnedSlide() {
  const step = useStep("pinned");
  const [mode, setMode] = useState("pin");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "free" : "pin"); }, [step]);
  const ok = mode === "free";
  const turns = ok ? [["第 1 步", "拉清单", "tool"], ["第 2 步", "看代码", "auto"], ["第 3 步", "看代码", "auto"], ["收尾", "“查完了”", "auto"]] : [["第 1 步", "拉清单", "any"], ["第 2 步", "看代码", "any"], ["想收尾", "又查一次", "any"], ["想收尾", "又查一次", "any"]];
  return (
    <Frame slideId="pinned" eyebrow="讲解" title="别把 any 焊死">
      <div className={`turns ${mode}`} key={mode}>{turns.map(([when, what, how], i) => <div key={i} className={!ok && i > 1 ? "stuck" : ok && i === 3 ? "done" : ""}><em>{how}</em><b>{what}</b><span>{when}</span></div>)}</div>
      <div className="duo even turns-foot"><Switch value={mode} onChange={setMode} options={[{ id: "pin", label: "一直 any", good: false }, { id: "free", label: "只强制第一步", good: true }]} /><Verdict good={ok} big={ok ? "停得下来" : "停不下来"}>{ok ? "第一步点名，后面拧回 auto。" : "它想说句“办好了”，any 不许它光说话。"}</Verdict></div>
    </Frame>
  );
}

const Team = () => <div className="squad"><p className="boss"><b>coordinator</b><span>Agent</span></p>{[["评价", "搜评价"], ["博客", "搜博客"], ["员工", "搜履历"], ["新闻", "搜新闻"]].map(([who, tool]) => <p key={who}><b>{who}</b><span>{tool}</span></p>)}</div>;

export const slides = [
  <Cover title={["工具分给谁", "旋钮拧到哪"]} lead="给少了不够用，给多了会闯祸。今天把这两件事定下来。" chips={["2 次提问", "动手做 2 件", "判据卡第二页"]} orbit={["auto", "any", "tool", "none", "Agent"]} art={<Knob mode="any" />} />,
  <BenchSlide />,
  <Frame slideId="team" eyebrow="讲解" title="四路人马，各拿各的" tone="night"><Team /><p className="big-say">哪一路结果不对，只查那一路的两三个工具。</p></Frame>,
  <KnobSlide />,
  <Frame slideId="three" eyebrow="讲解" title="问自己三个问题"><Steps slideId="three" look="rows" rows={[
    { k: "必须用工具吗？", v: "不必", tone: "mint", note: "auto" }, { k: "定了是哪个吗？", v: "定了，名字都有了", tone: "coral", note: "tool" }, { k: "没定？", v: "必须用，让它自己挑", tone: "sun", note: "any" }, { k: "这一步别碰？", v: "只许说话，不许动手", tone: "sky", note: "none" }
  ]} says={["大多数对话，停在这里。", "永远先走的那一步，就点名。", "类别事先不知道，就交给它。", "比如最后写总结的那一轮。"]} /></Frame>,
  <PinnedSlide />,
  <Frame slideId="model" eyebrow="讲解" title="写代码时，多看一眼型号" tone="night"><Tabs slideId="model" follow={[0, 1, 1]} panels={[
    { tab: "Opus 5.5、Sonnet 5.5", big: "400", text: "这些新模型不接受 any 和 tool。", tone: "coral", code: "tool_choice: any  →  400" }, { tab: "那怎么办", big: "auto 加 strict", text: "再用代码检查，这一次它到底调了没有。", tone: "mint", code: "strict: true" }
  ]} /></Frame>,
  <Check slideId="check" practiceId="none-turn" question="For this turn, tool_choice is none. A learner asks where an order is. What happens?" options={[
    ["Claude looks the order up.", "wrong:look"], ["The request returns an error.", "wrong:error"], ["Claude replies in text only.", "correct"], ["Claude calls the first tool.", "wrong:first"]
  ]} art={<Knob mode="none" />} />,
  <Check slideId="check2" practiceId="too-few" question="A subagent must check figures in a report, but it keeps making numbers up. Its tool list has no way to read files. What is wrong?" options={[
    ["It has too few tools for the job.", "correct"], ["It has too many tools.", "wrong:many"], ["tool_choice should be any.", "wrong:any"], ["The prompt needs “never invent”.", "wrong:prompt"]
  ]} art={<div className="blindfold"><p>报告.pdf</p><b>看不见</b><span>所以它猜：37%？</span></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="三个场景，一个一个拧"><Tabs slideId="demo" side panels={[
    { tab: "聊天客服", big: "auto", text: "有时查订单，有时只是打招呼。不是必须。", tone: "mint" }, { tab: "发票抽取", big: "any", text: "每张都要有结果，可不知道是哪种票。", tone: "sun" }, { tab: "流水线第一步", big: "tool", text: "永远先拉变更清单。走完，拧回 auto。", tone: "coral" }
  ]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="这些工具，给谁"><Sorter practiceId="hand-out-tools" ask="给谁？点下面的格子。" done="每个人，刚好够用" bins={[{ id: "boss", label: "coordinator", sub: "拆活、派活、汇总", tone: "sun" }, { id: "rev", label: "评价那一路", sub: "看员工怎么说", tone: "sky" }, { id: "new", label: "新闻那一路", sub: "看近期新闻", tone: "mint" }, { id: "nobody", label: "谁也不给", sub: "调研用不上", tone: "coral" }]} items={[
    { id: "news", text: "搜新闻", tag: "搜新闻", bin: "new", why: "对，这就是它的活。" }, { id: "agent", text: "Agent：派出 subagent", tag: "Agent", bin: "boss", why: "对，没有它，派活不会自动放行。" }, { id: "mail", text: "发邮件", tag: "发邮件", bin: "nobody", why: "对，给了就可能被用。" }, { id: "review", text: "搜员工评价", tag: "搜评价", bin: "rev", why: "对，各拿各的。" }, { id: "del", text: "删文件", tag: "删文件", bin: "nobody", why: "对，放着就是隐患。" }, { id: "merge", text: "读四路交回来的结果", tag: "读结果", bin: "boss", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="旋钮拧到哪"><Sorter practiceId="turn-the-knob" ask="拧到哪一档？点下面的格子。" done="必须吗？定了吗？" bins={[{ id: "auto", label: "auto", sub: "它看着办", tone: "mint" }, { id: "any", label: "any", sub: "必须用，它挑", tone: "sun" }, { id: "tool", label: "tool", sub: "点名", tone: "coral" }, { id: "none", label: "none", sub: "不许碰", tone: "sky" }]} items={[
    { id: "chat", text: "闲聊助手，偶尔查一下天气", tag: "闲聊助手", bin: "auto", why: "对，不是每句都要用。" }, { id: "ticket", text: "每条消息必须建一张工单，四类事先不知道", tag: "建工单", bin: "any", why: "对，必须建，它来挑。" }, { id: "perm", text: "每次都要先跑权限检查，再做别的", tag: "权限检查", bin: "tool", why: "对，第一步就点名。" }, { id: "sum", text: "最后一轮，只写总结，别再动工具", tag: "写总结", bin: "none", why: "对，只许说话。" }, { id: "invoice", text: "每张票都要有结构化结果，不知是哪种票", tag: "抽发票", bin: "any", why: "" }
  ]} /></Frame>,
  <Frame slideId="card" eyebrow="你来做" title="判据卡：第二页" tone="night"><Recall slideId="card" cards={[
    { q: "想拦住一个动作？", a: "PreToolUse，装在工具前面", tone: "coral" }, { q: "旧会话还能用吗？", a: "看读过的，还算不算数", tone: "sky" }, { q: "它挑错工具，先干嘛？", a: "改描述，再看 system prompt", tone: "mint" }, { q: "查到零条，算失败吗？", a: "不算，空结果也是答案", tone: "sun" }, { q: "必须用，没定哪个？", a: "tool_choice: any", tone: "pink" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "拜托它", wrong: "用 auto，再写一句“请务必调用工具”。", right: "那是拜托，不是保证", why: "题目说“必须”，就看 any 或者 tool。" },
    { short: "焊死 any", wrong: "把 any 一开到底，省得它偷懒。", right: "只强制某一步", why: "该收尾的那一轮，它也得能说话。" },
    { short: "发全套", wrong: "每个 subagent 都发全套工具。", right: "按职责给", why: "给得越多，挑错的机会越多。" }
  ]} />,
  <Wrap lines={[["刚好够用", "按职责给，coordinator 要有 Agent"], ["四个档", "看着办，必须用，点名，不许碰"], ["只管一步", "强制完第一步，就拧回 auto"]]} tomorrow="同一套工具，怎么给好几个应用用？" />,
  <ClosingSlide links={[
    { kind: "Notebook", title: "Tool choice", why: "Auto、Any、点名各跑了一遍，看输出差在哪", time: "25 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/tool_choice.ipynb" },
    { kind: "官方文档", title: "Define tools", why: "看 Forcing tool use，哪些模型不接受强制调用", time: "10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { kind: "推荐观看", title: "Strict tool use: Stop rejecting your own calls", why: "Anthropic 官方 YouTube，从 1:07 看起，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=iX5OdlZnmec&t=67s", pick: true }
  ]} />
];
