import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 24 facts: cca-f-cert-pack/thirty-days/day-24.md; six scenarios, four drawn: CLAUDE_CERT_FAMILY.md.

/* ───────────── 抽签 ───────────── */

const SIX = ["客服工单", "用 Claude Code 写代码", "多 agent 做研究", "帮开发者干活的工具", "放进 CI/CD", "从文件里抽数据"];
const DRAWS = [[], [0, 2, 3, 5], [1, 2, 4, 5], [0, 1, 3, 4], [0, 2, 4, 5]];
function DrawSlide() {
  const step = useStep("draw");
  const [n, setN] = useState(1);
  useEffect(() => { if (Number.isFinite(step)) setN(step === 0 ? 1 : 2); }, [step]);
  return (
    <Frame slideId="draw" eyebrow="讲解" title="六个场景，抽四个" tone="night">
      <div className="deal">{SIX.map((s, i) => <div key={s} className={DRAWS[n].includes(i) ? "up" : ""}><i>{i + 1}</i><b>{s}</b></div>)}</div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setN((n % 4) + 1)}>再抽一次</button><p className="say" key={n}>亮的这四个，就是你那天的卷子。</p></div>
    </Frame>
  );
}

/* ───────────── 圈约束 ───────────── */

type Bit = string | [string, string];
const STEM: Bit[] = ["一个课程平台，开学", ["选课高峰", "量大"], "，客服", ["变慢了", "等不起"], "。另外，", ["退款", "涉及钱"], "超过限额，", ["绝对不能", "硬要求"], "没有人批准就退。"];
function CircleSlide() {
  const step = useStep("circle");
  const marks = STEM.filter((b) => typeof b !== "string").length;
  const [on, setOn] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setOn(step >= 2 ? [1, 3, 5, 7] : []); }, [step]);
  return (
    <Frame slideId="circle" eyebrow="讲解" title="第一步，先圈约束">
      <p className="stem24">{STEM.map((b, i) => typeof b === "string" ? <span key={i}>{b}</span> : <span key={i} className="word24"><button type="button" className={on.includes(i) ? "ring" : ""} aria-pressed={on.includes(i)} onClick={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}>{b[0]}</button>{on.includes(i) && <em data-free>{b[1]}</em>}</span>)}</p>
      <p className="say big-say">{on.length === marks ? "四个词，就是你的尺子。" : "拿笔圈。哪几个词，不是废话？"}</p>
    </Frame>
  );
}

/* ───────────── 划雷 ───────────── */

const OPTS = [{ text: "Claude 不支持接外部工具", why: "不是真的" }, { text: "退款之后，用 PostToolUse 拦", why: "方向反了" }, { text: "退款之前，用 PreToolUse 拦", why: "" }, { text: "聊天太长，把 prompt 写好一点", why: "开错了药" }];
function StrikeSlide() {
  const step = useStep("strike");
  const [cut, setCut] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setCut(step === 0 ? [] : step === 1 ? [0, 1] : [0, 1, 3]); }, [step]);
  return (
    <Frame slideId="strike" eyebrow="讲解" title="第三步，先划掉雷" tone="night">
      <ol className="mines">{OPTS.map((o, i) => <li key={o.text}><button type="button" className={cut.includes(i) ? "cut" : cut.length === 3 ? "left" : ""} onClick={() => o.why && setCut(cut.includes(i) ? cut.filter((x) => x !== i) : [...cut, i])}><i>{"ABCD"[i]}</i><b>{o.text}</b>{cut.includes(i) && <em>{o.why}</em>}</button></li>)}</ol>
      <p className="say big-say">{cut.length === 3 ? "剩下的，慢慢看。" : "题目问：退款绝对不能漏批，怎么办？"}</p>
    </Frame>
  );
}

/* ───────────── 挑最贴 ───────────── */

function FitSlide() {
  const step = useStep("fit");
  const [mode, setMode] = useState("ten");
  useEffect(() => { if (Number.isFinite(step)) setMode("ten"); }, [step]);
  const ten = mode === "ten";
  return (
    <Frame slideId="fit" eyebrow="讲解" title="第四步，挑最贴的那个">
      <div className={`fit24${ten ? "" : " crowd"}`}>
        <div className="need"><em>题目里说</em>{(ten ? ["十个人用", "一周一次", "不着急"] : ["一万人用", "等着下单", "慢了就走"]).map((t) => <b key={t}>{t}</b>)}</div>
        <div className={`plan24${ten ? " win" : ""}`}><i className="one" /><b>一个 agent，一次写完</b><span>{ten ? "够了" : "先试它，顶不住再加"}</span></div>
        <div className="plan24"><div className="crew24">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</div><b>一群 agent，分工合并</b><span>{ten ? "做过头了" : "更慢，更花钱"}</span></div>
      </div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "ten", label: "十个人的周报", good: true }, { id: "many", label: "一万人下单", good: true }]} /><Verdict good big={ten ? "简单的就够" : "“慢”是硬约束"}>{ten ? "多出来的，都是白花的钱。" : "谁让它更慢，谁先出局。"}</Verdict></div>
    </Frame>
  );
}

const Face = ({ kind }: { kind: "shout" | "again" | "laps" | "big" }) => (
  <div className={`face24 ${kind}`}>{kind === "shout" ? <b>必须！一定！！</b> : kind === "again" ? <><i>↻</i><i>↻</i><i>↻</i></> : kind === "laps" ? <><b>10</b><i>→</i><b>30</b></> : [0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
);

export const slides = [
  <Cover title={["场景题", "四步拆开"]} lead="一大段故事，四个都像对的。别慌，一步一步来。" chips={["2 次提问", "动手做 2 件"]} orbit={["hook", "stop_reason", "15×"]} art={<div className="steps24">{["圈", "判", "划", "贴"].map((t, i) => <b key={t} className={`s${i}`}>{t}</b>)}</div>} />,
  <DrawSlide />, <CircleSlide />,
  <Frame slideId="domain" eyebrow="讲解" title="第二步，这是考哪一域" tone="night">
    <ol className="domains">{[["循环、转给人、绝对不能", "第一域 · agent 架构", "coral"], ["选哪个工具、MCP", "第二域 · 工具", "sky"], ["配置放哪、权限、CI", "第三域 · Claude Code", "mint"], ["格式飘、误报、编内容", "第四域 · prompt", "sun"], ["塞不下、忘事、出处", "第五域 · 上下文", "pink"]].map(([k, v, t], i) => <DomainRow key={v} k={k} v={v} t={t} i={i} />)}</ol>
  </Frame>,
  <StrikeSlide />, <FitSlide />,
  <Frame slideId="faces" eyebrow="讲解" title="雷，翻来覆去就四张脸" tone="night"><Tabs slideId="faces" panels={[
    { tab: "大声嘱咐", big: "它是在拜托", text: "题目要“绝不”，就得用 hook 拦。", tone: "coral", art: <Face kind="shout" /> }, { tab: "再试一次", big: "试了也没有", text: "资料里没有的，试多少遍都没有。", tone: "sun", art: <Face kind="again" /> }, { tab: "多转几圈", big: "病不在圈数", text: "它停早了，去看 stop_reason。", tone: "sky", art: <Face kind="laps" /> }, { tab: "越大越好", big: "做过头了", text: "多 agent 的 token 约是聊天的 15 倍。", tone: "pink", art: <Face kind="big" /> }
  ]} /></Frame>,
  <Check slideId="check" practiceId="capital-letters-option" question="The stem says “must never refund before identity is verified”. One option adds “ALWAYS VERIFY” to the system prompt. What do you do with it?" options={[
    ["Keep it as the likely answer.", "wrong:keep"], ["Choose it, since it is the simplest.", "wrong:best"], ["Cross it out.", "correct"], ["Keep it if it also adds examples.", "wrong:example"]
  ]} art={<Face kind="shout" />} />,
  <Check slideId="check2" practiceId="many-agents-at-peak" question="The stem says “peak season, already too slow”. One option moves every lookup to a team of agents, “for stability”. What do you think?" options={[
    ["Right: more agents, more stable.", "wrong:stable"], ["Suspicious: it makes the delay worse.", "correct"], ["Right, if a cache is added later.", "wrong:later"], ["The stem gives no clue either way.", "wrong:none"]
  ]} art={<Face kind="big" />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="拆一道给你看"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "圈", v: "高峰，变慢；退款，偶尔漏", tone: "sun", note: "一个求快，一个求稳" }, { k: "判", v: "转给人，绝不能漏", tone: "sky", note: "第一域" }, { k: "划", v: "prompt 叮嘱一句；全拆成一群 agent", tone: "coral", note: "两个雷" }, { k: "贴", v: "退款前 hook 拦；查课程还是一个 agent", tone: "mint", note: "都对上了" }
  ]} says={["选项先不看。", "掏第一张判据卡。", "一个拦不住，一个更慢。", "回头对一遍圈的词，齐了。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="手写收据没税号，它总是编"><Builder practiceId="four-steps" name="四步走一遍" slots={[
    { id: "circle", label: "圈", ask: "圈哪几个字？", right: "“常常没有税号”", wrong: ["“抽发票”", "“手写”，字太丑"], seat: 1 },
    { id: "domain", label: "判", ask: "考的是哪一域？", right: "第四域，怎么让它填对", wrong: ["第二域，选工具", "第五域，聊天太长"], seat: 0 },
    { id: "mine", label: "划", ask: "哪个是雷，先划掉？", right: "prompt 加一句“别编”", wrong: ["把税号改成可以空着", "两个都留着"], seat: 2 },
    { id: "pick", label: "贴", ask: "那选哪个？", right: "税号不必填，可以是 null", wrong: ["没有税号就重试五次", "换一个更大的模型"], seat: 0 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="它是哪张脸" tone="night"><Sorter practiceId="which-face" ask="哪张脸？点下面的格子。" done="四张脸，全认识了" bins={[{ id: "shout", label: "大声嘱咐", tone: "coral" }, { id: "again", label: "再试一次", tone: "sun" }, { id: "laps", label: "多转几圈", tone: "sky" }, { id: "big", label: "越大越好", tone: "pink" }]} items={[
    { id: "caps", text: "在 prompt 里用大写写上“绝不能转账”", tag: "写大字", bin: "shout", why: "对，它在拜托。" }, { id: "taxid", text: "收据上没有税号，那就重试五次", tag: "重试五次", bin: "again", why: "对，没有就是没有。" }, { id: "weekly", text: "每周一份周报，拆给六个 agent", tag: "六个 agent", bin: "big", why: "对，杀鸡用牛刀。" }, { id: "loops", text: "它提前结束了，把上限从 10 调到 30", tag: "调到 30", bin: "laps", why: "对，该看 stop_reason。" }, { id: "window", text: "客服忘了订单号，换个更大的窗口", tag: "换大窗口", bin: "big", why: "对，晚一点忘而已。" }, { id: "always", text: "加一句“请务必每次都先验证身份”", tag: "请务必", bin: "shout", why: "" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "先看选项", wrong: "先看选项，再回头读题。", right: "不对，先圈约束", why: "不然会被最高级的那个吸走。" },
    { short: "选最全的", wrong: "选看着最全面的。", right: "不对，选最贴的", why: "最全面的，常常做过头了。" },
    { short: "背答案", wrong: "把答案记住就行。", right: "不对，记那个词", why: "凭哪个词选的，换个故事也能用。" }
  ]} />,
  <Wrap lines={[["圈、判、划、贴", "一步一步，别跳"], ["四张脸", "嘱咐、重试、加圈、变大"], ["挑简单的", "再跟圈的词对一遍"]]} tomorrow="关卡。六个场景，一个一个走。" />,
  <ClosingSlide links={[
    { kind: "官方 Notebook", title: "Customer Service Agent", why: "遮住说明，用四步自己讲一遍", time: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb" },
    { kind: "官方文章", title: "Building effective agents", why: "看 When not to use agents，专治方案太重", time: "10 分钟", url: "https://www.anthropic.com/engineering/building-effective-agents" }
  ]} />
];

function DomainRow({ k, v, t, i }: { k: string; v: string; t: string; i: number }) {
  const step = useStep("domain");
  const at = [1, 1, 2, 2, 2][i];
  return <li className={`c-${t} ${lift(step, at)}`}><span>{k}</span><i>→</i><b>{v}</b></li>;
}
