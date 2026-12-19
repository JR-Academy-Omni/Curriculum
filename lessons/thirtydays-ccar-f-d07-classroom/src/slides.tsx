import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Dial, Order, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, vars } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 7 facts: cca-f-cert-pack/thirty-days/day-07.md, Claude docs "Work with sessions" and "Common workflows" (plan mode).

/* ───────────── 会话的三种走法 ───────────── */

function Line({ way }: { way: "resume" | "fork" | "fresh" }) {
  return (
    <svg className={`way ${way}`} viewBox="0 0 520 320" role="img" aria-label={{ resume: "一条线接着往前走", fork: "从一个点分出两条线", fresh: "旧线停下，带一张摘要开新线" }[way]}>
      <path className="old" d={way === "fresh" ? "M30 90 H230" : "M30 160 H230"} /><circle className="stop" cx="230" cy={way === "fresh" ? 90 : 160} r="20" />
      {way === "resume" && <path className="go" d="M250 160 H490" />}
      {way === "fork" && <><path className="go" d="M250 160 C330 160 330 60 490 60" /><path className="go two" d="M250 160 C330 160 330 260 490 260" /></>}
      {way === "fresh" && <><path className="go" d="M270 240 H490" /><rect className="card" x="150" y="185" width="110" height="110" rx="14" /><path className="ink" d="M172 220 h66 M172 242 h66 M172 264 h40" /></>}
    </svg>
  );
}

/* ───────────── 先列清单 ───────────── */

const PARTS = ["学分", "开课学期", "先修条件", "往届评价"];
function ListSlide() {
  const step = useStep("list");
  const [mode, setMode] = useState("feel");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "list" : "feel"); }, [step]);
  const ok = mode === "list";
  return (
    <Frame slideId="list" eyebrow="讲解" title="先列清单，再派活">
      <div className="duo wide">
        <div className={`cover-map ${mode}`} key={mode}>{PARTS.map((name, i) => {
          const gap = !ok && i === 2;
          return <p key={name} className={gap ? "hollow" : ""}><b>{ok || !gap ? name : "？"}</b><i aria-hidden /><span>{gap ? "没人去" : `subagent ${ok ? i + 1 : i > 2 ? 3 : i + 1}`}</span></p>;
        })}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "feel", label: "凭感觉拆", good: false }, { id: "list", label: "先列清单", good: true }]} /><Verdict good={ok} big={ok ? "一格不空" : "漏了一路"}>{ok ? "一样一样对着派，空着的一眼就看见。" : "每个人都交了活，可先修条件没人去查。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 硬并行 ───────────── */

const CHAIN = ["查谁在用它", "定改哪些文件", "动手改"];
function WaitSlide() {
  const step = useStep("wait");
  const [mode, setMode] = useState("queue");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 1 || step === 2 ? "rush" : "queue"); }, [step]);
  const ok = mode === "queue";
  return (
    <Frame slideId="wait" eyebrow="讲解" title="只问一句：我要等谁吗" tone="night">
      <div className={`gantt ${mode}`} key={mode}>{CHAIN.map((name, i) => <p key={name} style={vars({ "--i": i })}><span>{name}</span>{!ok && i > 0 && <em>手里没东西</em>}</p>)}</div>
      <div className="duo even gantt-foot"><Switch value={mode} onChange={setMode} options={[{ id: "rush", label: "同时开工", good: false }, { id: "queue", label: "排队", good: true }]} /><Verdict good={ok} big={ok ? "一次做对" : "白做两份"}>{ok ? "前一步的结果，递到后一步手里。" : "后面两个人只能瞎猜，做完还得重来。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 旧记忆还剩多少能用 ───────────── */

function StaleSlide() {
  const step = useStep("stale");
  const [changed, setChanged] = useState(10);
  useEffect(() => { if (Number.isFinite(step)) setChanged(step >= 2 ? 80 : 10); }, [step]);
  const level = changed <= 25 ? 0 : changed <= 55 ? 1 : 2;
  return (
    <Frame slideId="stale" eyebrow="讲解" title="它都记得，可记的是旧的">
      <div className="duo">
        <div className="memory" data-free>{Array.from({ length: 30 }, (_, i) => <i key={i} className={(i * 7) % 30 < changed * 0.3 ? "old" : ""} />)}</div>
        <div className="side-col"><Dial min={0} max={100} value={changed} onChange={setChanged} label="代码改了多少" /><Verdict good={level === 0} big={["接着用", "先说清改了什么", "重新开一个"][level]}>{["旧记忆大半还算数，告诉它哪几个改了。", "改得不少了。说不清改了哪些，就别硬接着用。", "它记得的，大半是旧样子。带上摘要，另起一个。"][level]}</Verdict></div>
      </div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["活怎么拆", "会话怎么接"]} lead="两件每天都会碰到的事，今天各记一句话。" chips={["2 次提问", "动手做 2 件"]} orbit={["--resume", "fork", "plan mode", "Explore"]} art={<Line way="fork" />} />,
  <ListSlide />, <WaitSlide />,
  <Frame slideId="plan" eyebrow="讲解" title="先看清楚，还是直接动手"><Tabs slideId="plan" follow={[0, 0, 1, 2]} side panels={[
    { tab: "要动 45 个文件", big: "先 plan mode", text: "只看不改。方案定了，再动手。", tone: "sky" }, { tab: "一个文件，报错清楚", big: "直接改", text: "范围这么小，先写方案反而慢。", tone: "mint" }, { tab: "探路会翻出一大堆", big: "交给 Explore", text: "它去翻，只带一段摘要回来。", tone: "sun" }
  ]} /></Frame>,
  <Frame slideId="sessions" eyebrow="讲解" title="之前读到的，现在还算数吗" tone="night"><Tabs slideId="sessions" follow={[0, 0, 1, 2]} panels={[
    { tab: "还算数", big: "接着用", text: "昨天查了一半，代码基本没动。", tone: "mint", code: "claude --resume", art: <Line way="resume" /> }, { tab: "算数，想试两条路", big: "分叉", text: "分开的是对话，文件还是同一份。", tone: "sky", code: "--fork-session", art: <Line way="fork" /> }, { tab: "不算数了", big: "重新开", text: "带上确认过的结论，写成摘要。", tone: "sun", code: "新会话 + 摘要", art: <Line way="fresh" /> }
  ]} /></Frame>,
  <Frame slideId="tell" eyebrow="讲解" title="接着用，也要说一句"><Steps slideId="tell" look="chat" rows={[
    { k: "只说这句", v: "接着昨天的查。", tone: "coral", note: "它不知道有人改过" }, { k: "多说一句", v: "接着昨天的查。cart.ts 和 price.ts 昨晚改过，只重看这两个。", tone: "mint", note: "别的不用重来" }
  ]} says={["少了什么？它手里那份，是昨天的。", "两个文件名，省下一整轮重读。"]} /></Frame>,
  <StaleSlide />,
  <Check slideId="check" practiceId="one-liner" question="The error message is clear, and the fix is one line in one file. What should you do?" options={[
    ["Start with plan mode.", "wrong:plan"], ["Make the edit directly.", "correct"], ["Send a team of subagents.", "wrong:team"], ["Fork the session first.", "wrong:fork"]
  ]} art={<div className="one-line"><p>TypeError: price is undefined</p><p>cart.ts：42</p></div>} />,
  <Check slideId="check2" practiceId="old-name" question="You resumed yesterday's session, and it keeps using a function name that was changed this morning. What did you forget?" options={[
    ["To tell it which file changed.", "correct"], ["To compact the conversation.", "wrong:compact"], ["To switch to another model.", "wrong:model"], ["To start again from nothing.", "wrong:fresh"]
  ]} art={<div className="rename-card"><p><s>getPrice()</s></p><i aria-hidden>↓</i><p>readPrice()</p></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="把测试搬到新框架"><Steps slideId="demo" look="rows" follow={[0, 2, 4, 5]} rows={[
    { k: "清单", v: "搬好了，是什么样？", tone: "sun", note: "先写这个" }, { k: "第一排", v: "数清楚现在有哪些测试", tone: "sky", note: "一起走" }, { k: "第一排", v: "弄明白新框架怎么配置", tone: "sky", note: "一起走" }, { k: "第二排", v: "动手搬", tone: "mint", note: "等前面两件" }, { k: "第二排", v: "更新配置文档", tone: "mint", note: "只等配置" }, { k: "最后", v: "全部跑一遍，数量对得上", tone: "coral", note: "等搬完" }
  ]} says={["先看终点，再看路。", "这件不用等谁。", "这件也不用等谁。", "两件都有结果，才动手。", "它只等配置那一件。", "一个测试都不能丢。"]} /></Frame>,
  <Frame slideId="week" eyebrow="老师演示" title="这一周的会话" tone="night"><Steps slideId="week" look="path" rows={[
    { k: "周一", v: "开一个会话，把情况摸清楚", tone: "sun", note: "新开" }, { k: "周二", v: "同事改了两个文件", tone: "mint", note: "接着用" }, { k: "周三", v: "想比两种搬法", tone: "sky", note: "分叉" }, { k: "周四", v: "目录整个重排了", tone: "coral", note: "重新开" }
  ]} says={["先把地图画好。", "告诉它是哪两个。", "两条线，各走各的。", "结论写成摘要，带过去。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="换支付接口：谁先，谁后"><Order practiceId="order-the-work" ask="现在就能开工的，是哪一步？" done="先摸清楚，再定，再改，再测" pool={["change", "docs", "test", "find", "choose"]} steps={[
    { id: "find", text: "查哪里在用旧接口", rank: 1 }, { id: "docs", text: "读新接口的文档", rank: 1 }, { id: "choose", text: "定替换方案", rank: 2 }, { id: "change", text: "动手替换", rank: 3 }, { id: "test", text: "跑一遍付款测试", rank: 4 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这个旧会话，怎么办"><Sorter practiceId="which-session" ask="怎么办？点下面的格子。" done="就看一条：还算不算数" bins={[{ id: "resume", label: "接着用", sub: "大半还算数", tone: "mint" }, { id: "fork", label: "分叉", sub: "想试两条路", tone: "sky" }, { id: "fresh", label: "重新开", sub: "带上摘要", tone: "sun" }]} items={[
    { id: "moved", text: "上周聊的，之后目录整个重排了", tag: "目录重排", bin: "fresh", why: "对，它记得的路径打不开了。" }, { id: "half", text: "昨天查到一半，代码一点没动", tag: "查到一半", bin: "resume", why: "对，读到的全都算数。" }, { id: "two", text: "分析完了，想比适配层和逐个替换", tag: "比两种做法", bin: "fork", why: "对，同一个起点，两条线。" }, { id: "few", text: "昨天的排查，今早有两个文件变了", tag: "变了两个", bin: "resume", why: "对，告诉它是哪两个。" }, { id: "rewrite", text: "上个月读过的模块，现在重写了", tag: "模块重写", bin: "fresh", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "凭感觉拆", wrong: "活来了，先派人再说。", right: "先列清单", why: "空着的那一格，写下来才看得见。" },
    { short: "硬凑并行", wrong: "为了快，让所有步骤同时开工。", right: "要等的就排队", why: "省下来的时间，都会花在返工上。" },
    { short: "一律 resume", wrong: "接着用吧，反正它都记得。", right: "先看还算不算数", why: "它记得的，是改之前的样子。" }
  ]} />,
  <Wrap lines={[["先列清单", "不用等的一起走，要等的排队"], ["还算数吗", "之前读到的东西，现在还能不能信"], ["接、分、开", "没怎么变，想试两条路，大改过"]]} tomorrow="模型靠什么，从一堆工具里挑对那一个？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Work with sessions", why: "看 Continue, resume, and fork，三个词放在一起讲", time: "10 分钟", url: "https://code.claude.com/docs/en/agent-sdk/sessions" },
    { kind: "官方文档", title: "Prompting best practices", why: "看 Chain complex prompts，多步任务怎么拆", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { kind: "推荐观看", title: "Steering Claude Code Through Hours-Long Sessions", why: "Anthropic 官方 YouTube，长会话怎么不跑偏，选看", time: "4 分钟", url: "https://www.youtube.com/watch?v=RWH3Z0ROCVc", pick: true }
  ]} />
];
