import { useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, Pills, QuizPage, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 5 · 选部署面和 agent 运行时. One slide per narration section, same ids and order.

const DOORS = [
  { tone: "coral", name: "Anthropic API", at: "自家的门" },
  { tone: "sunshine", name: "Amazon Bedrock", at: "AWS" },
  { tone: "mint", name: "Vertex AI", at: "Google Cloud" },
  { tone: "sky", name: "Foundry", at: "Microsoft" }
];
const Door = ({ i, open }: { i: number; open?: boolean }) => <div className={`door tone-${DOORS[i].tone} ${open ? "open" : ""}`}><span className="door-in"><i>Claude</i></span><span className="door-leaf" data-clip aria-hidden><i /></span><b>{DOORS[i].name}</b><small>{DOORS[i].at}</small></div>;

const WelcomeSlide = () => (
  <Cover title={<>从哪个门<br />进去？</>} lead="下课的时候，你能替三家公司选好入口和运行时，还说得出代价。" chips={["四个入口", "三种跑法"]}
    orbit={[{ text: "数据驻留" }, { text: "Bedrock" }, { text: "Vertex AI" }, { text: "Foundry" }, { text: "谁值夜班" }, { text: "合同" }]}>
    <div className="doors small">{DOORS.map((d, i) => <Door key={d.name} i={i} open={i === 1} />)}</div>
  </Cover>
);

/* ───────────── surfaces ───────────── */

const NEEDS = [
  { text: "想第一时间用新功能", to: [0], why: "新功能往往先到这里" },
  { text: "身份、日志全在 AWS", to: [1], why: "审批过的那一套，直接沿用" },
  { text: "数据平台在 Google Cloud", to: [2], why: "数据和权限都在身边" },
  { text: "采购只认微软的合同", to: [3], why: "合同签得下来，项目才开得了工" }
];
function SurfacesSlide() {
  const step = useStep("surfaces");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, -1);
  const open = (i: number) => (now >= 0 ? NEEDS[now].to.includes(i) : isClassroom && (step === 0 ? i === 0 : step === 1 && i > 0));
  return (
    <Frame slideId="surfaces" eyebrow="讲解 · 部署面" title="同一个 Claude，四个门" tone="night">
      <div className="doors">{DOORS.map((d, i) => <Door key={d.name} i={i} open={open(i)} />)}</div>
      <div className="needs">{NEEDS.map((n, i) => <button key={n.text} type="button" aria-pressed={now === i} className={now === i ? "on" : ""} onClick={() => pick(i)}>{n.text}</button>)}</div>
      <p className="need-why" aria-live="polite">{now >= 0 ? NEEDS[now].why : "点一句话，看它把人带到哪个门口"}</p>
    </Frame>
  );
}

/* ───────────── residency ───────────── */

function ResidencySlide() {
  const step = useStep("residency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ here: boolean; keep: boolean } | null>(null);
  const { here, keep } = mine ?? { here: isClassroom && step >= 3, keep: !(isClassroom && step >= 2) };
  return (
    <Frame slideId="residency" eyebrow="讲解 · 最容易混的一对" title="在哪处理，和留不留，是两件事">
      <div className={`route ${here ? "home" : "away"}`}>
        <div className="land in"><small>规定的地区</small><Icon name="db" /><b>客户数据</b></div>
        <div className="land out"><small>别的地区</small></div>
        <div className="engine"><Icon name="cloud" /><b>处理</b><em>{keep ? "处理完，留一份" : "处理完，不留"}</em></div>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden><path d="M8 10H92" className="wire-run" /></svg>
      </div>
      <div className="two switches">
        <div><p>数据驻留：在哪儿处理？</p><Pills label="在哪儿处理" value={here ? 1 : 0} onPick={(v) => setMine({ here: v === 1, keep })} options={[{ id: 1, text: "规定的地区" }, { id: 0, text: "别的地区" }]} /></div>
        <div><p>零数据保留：处理完，留不留？</p><Pills label="留不留" value={keep ? 1 : 0} onPick={(v) => setMine({ here, keep: v === 1 })} options={[{ id: 1, text: "留" }, { id: 0, text: "不留" }]} /></div>
      </div>
      <p className={`rule-light ${here ? "yes" : "no"}`} aria-live="polite"><Icon name={here ? "check" : "cross"} />{here ? "驻留要求：满足了" : keep ? "驻留要求：没满足，数据出去了" : "驻留要求：还是没满足，不留也出去过了"}</p>
    </Frame>
  );
}

/* ───────────── runtimes ───────────── */

const LAYERS = ["循环怎么转", "重试和日志", "沙箱在哪", "半夜谁修"];
const RUNS = [
  { tone: "coral", name: "自己写循环", en: "Messages API", who: ["你写", "你做", "你搭", "你"], text: "最灵活，也最费人" },
  { tone: "sunshine", name: "自己托管", en: "Agent SDK / headless Claude Code", who: ["现成的", "你做", "你的机器", "你"], text: "循环现成，运维归你" },
  { tone: "mint", name: "交给托管", en: "Claude Managed Agents", who: ["它管", "它管", "它那边，也能放你家", "它"], text: "省心，合规要先问清" }
];
function RuntimesSlide() {
  const step = useStep("runtimes");
  const [now, pick] = useFocus(step, at(step, 2) - 1);
  return (
    <Frame slideId="runtimes" eyebrow="讲解 · 运行时" title="循环在哪儿跑？坏了谁修？" tone="night">
      <div className="towers">
        {RUNS.map((r, i) => (
          <button key={r.name} type="button" aria-pressed={now === i} className={`tower5 tone-${r.tone} ${now === i ? "on" : ""}`} onClick={() => pick(i)}>
            <b>{r.name}</b><small>{r.en}</small>
            {LAYERS.map((l, k) => <span key={l} className={/^你/.test(r.who[k]) ? "you" : "they"}><i>{l}</i>{r.who[k]}</span>)}
          </button>
        ))}
      </div>
      <p className="need-why" aria-live="polite">{now >= 0 ? RUNS[now].text : "黄块是你的活，灰块不用你管"}</p>
    </Frame>
  );
}

/* ───────────── quotes ───────────── */

const SAID = [
  { icon: "shield", who: "安全团队", text: "“我们只批准了一家云的账号体系。”", sets: "入口", note: "就用那家云上的门" },
  { icon: "doc", who: "法务", text: "“客户数据不能出这个国家。”", sets: "入口", note: "那个地区要有你要的模型" },
  { icon: "team", who: "工程团队", text: "“就五个人，谁也不想半夜修服务器。”", sets: "运行时", note: "没有驻留限制，就交给托管" }
];
function QuotesSlide() {
  const step = useStep("quotes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? [[], [0], [0, 1, 2], [0, 1, 2]][Math.min(step, 3)] ?? [0, 1, 2] : [])])];
  return (
    <Frame slideId="quotes" eyebrow="讲解 · 选型会" title="三句话，替你定了大半">
      <div className="three said">{SAID.map((s, i) => <button key={s.who} type="button" aria-pressed={open.includes(i)} className={`said-card ${open.includes(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={s.icon} /><small>{s.who}</small><b>{s.text}</b><span>{open.includes(i) ? <><i>定下{s.sets}</i>{s.note}</> : "它定下了什么？"}</span></button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>写上白板，对着打勾，就不用吵了</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="新功能，馋不馋？" practiceId="residency-vs-feature"
    question={inLang("指定地区还没有这个新功能，怎么办？", "The required region does not have the new feature yet. What now?")}
    options={[
      { label: inLang("守住驻留，功能等它来", "Keep residency, wait for the feature"), outcome: "correct" },
      { label: inLang("换到有新功能的入口，先用起来", "Switch to the surface that has it"), outcome: "wrong:feature" },
      { label: inLang("换过去，再开零数据保留", "Switch, and turn on zero data retention"), outcome: "wrong:zdr" }
    ]}
    rightNote="对，硬约束定答案，代价就是等一等" retryNote="右边那张规定里，有一个“只能”">
    <div className="rule-sheet flip"><small>公司数据规定 · 第 3 条</small><p>客户数据<span className="marker">只能</span>在指定地区处理。</p></div><p className="quote wish">“那个新功能好香啊，什么时候能用？”</p>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const FIRMS = [
  { tone: "coral", icon: "shield", name: "医疗科技公司", facts: ["系统全在 AWS", "数据留在指定区域"], hard: 2, surface: "Bedrock，指定区域", runtime: "Agent SDK，自己的账号", cost: "功能可能晚到，运维自己来" },
  { tone: "mint", icon: "bolt", name: "五个人的创业公司", facts: ["没有驻留要求", "谁也不想值夜班"], hard: 0, surface: "Anthropic API", runtime: "Managed Agents", cost: "深度定制受限，先确认接得上" },
  { tone: "sky", icon: "box", name: "大型零售企业", facts: ["数据平台在 Azure", "采购只认 Azure 的合同"], hard: 1, surface: "Microsoft Foundry", runtime: "自托管在 Azure", cost: "功能节奏跟着它走，运维自己来" }
];
function DemoSlide() {
  const step = useStep("demo");
  const [now, pick] = useFocus(step, Math.min(at(step, 0), 2));
  const [cut, setCut] = useState(false);
  const f = FIRMS[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="三家公司，各选一次" compact>
      <div className="firm-tabs">{FIRMS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`tone-${x.tone} ${i === now ? "on" : ""}`} onClick={() => pick(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="firm" key={now}>
        <div className="firm-facts"><small>它说</small>{f.facts.map((x, i) => <p key={x} className={f.hard === 2 || (f.hard === 1 && i === 1) ? "hard" : ""}>{x}{(f.hard === 2 || (f.hard === 1 && i === 1)) && <i className="pop">硬</i>}</p>)}</div>
        <div className="firm-arrow" aria-hidden>→</div>
        <dl className="firm-pick"><div><dt>入口</dt><dd>{f.surface}</dd></div><div><dt>运行时</dt><dd>{f.runtime}</dd></div><div className="cost"><dt>代价</dt><dd>{f.cost}</dd></div></dl>
      </div>
      <div className="bar"><p>{now === 2 ? (cut ? "合同签不下来，项目就不存在了" : "没有驻留要求，用 Anthropic API 更省事？") : "代价写得出来，才算真的想过"}</p>{now === 2 ? <button type="button" className="run-btn" onClick={() => setCut(!cut)}>{cut ? "收起来" : "这么选行吗"}</button> : <button type="button" className="run-btn" onClick={() => pick(now + 1)}>下一家</button>}</div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const S = ["Anthropic API", "Bedrock", "Vertex AI", "Foundry"];
const CASES: Case[] = [
  { id: "bank", icon: "money", tone: "mint", title: "一家银行", facts: ["数据必须留在本国处理", "数据平台在 Google Cloud", "有自己的平台运维组"], why: "驻留靠入口和区域满足，零数据保留替不了它。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 2, wrong: "surface" }, { id: "r", text: "循环在哪儿跑？", options: ["自己的 Google Cloud 里", "Managed Agents 的云端沙箱", "开零数据保留就都行"], answer: 0, wrong: "runtime" }, { id: "c", text: "接受什么代价？", options: ["数据会出境", "有些新功能要等", "没有代价"], answer: 1, wrong: "cost" }] },
  { id: "game", icon: "flag", tone: "bubblegum", title: "一家出海游戏公司", facts: ["没有驻留要求", "想最快用上新功能", "有专门的平台组，要细调循环"], why: "没有硬约束拦着，就按最想要的来选。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 0, wrong: "surface" }, { id: "r", text: "循环在哪儿跑？", options: ["跑在实习生的电脑上", "全交给托管，不用细调", "平台组自己写、自己跑"], answer: 2, wrong: "runtime" }, { id: "c", text: "接受什么代价？", options: ["重试、沙箱、日志自己做", "永远用不上新功能", "不能调用工具"], answer: 0, wrong: "cost" }] },
  { id: "law", icon: "lock", tone: "sky", title: "一家律所", facts: ["要读内网文件服务器", "原始文件不能上传到外面", "IT 已经管着一批机器，账号都在 Azure"], why: "动手读文件的部分在内网里跑。文字还是要发给模型，所以入口也要法务点头。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 3, wrong: "surface" }, { id: "r", text: "循环在哪儿跑？", options: ["把文件传到云端沙箱", "律所内网，用 Agent SDK", "律师自己复制粘贴"], answer: 1, wrong: "runtime" }, { id: "c", text: "接受什么代价？", options: ["文件要传出去", "模型会变笨", "机器和升级自己管"], answer: 2, wrong: "cost" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="替三家公司拍板" compact><CaseBoard practiceId="pick-surface" cases={CASES} unit="家" doneText="三家都定了" /></Frame>;

/* ───────────── traps ───────────── */

const LINES = [["数据必须留在本国", 1], ["希望界面好看一点", 0], ["采购只能签现有的云", 1], ["最好不用自己管服务器", 0], ["想尽快用上新功能", 0], ["下个季度，要进入一个有驻留规定的市场", 2]] as const;
const STAMP = ["软", "硬", "快硬了"];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? (step >= 2 ? [0, 1, 2, 3, 4, 5] : step >= 1 ? [0, 1, 2, 3, 4] : []) : [])])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="给每句话盖个章">
      <div className="stamps">{LINES.map(([t, k], i) => <button key={t} type="button" aria-pressed={open.includes(i)} onClick={() => setMine((m) => [...m, i])}><span>{t}</span>{open.includes(i) && <em className={`s${k}`}>{STAMP[k]}</em>}</button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>撞上硬约束的选项，先划掉。剩下的，再比代价</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="硬约束定答案" today="找一段你公司的背景介绍，把硬约束圈出来"
    cards={[{ tone: "coral", name: "入口", text: "驻留、合同、审批，替你定", icon: "gate" }, { tone: "mint", name: "运行时", text: "谁能碰数据，谁来值班", icon: "server" }, { tone: "sky", name: "代价", text: "写得出来，才算想过", icon: "money" }]}
    links={[{ href: "https://code.claude.com/docs/en/third-party-integrations", title: "Enterprise deployment overview", note: "官方文档 · 看 “Compare deployment options” 那张表" }, { href: "https://platform.claude.com/docs/en/managed-agents/overview", title: "Claude Managed Agents overview", note: "官方文档 · 看 “When to use Claude Managed Agents”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SurfacesSlide key="surfaces" />, <ResidencySlide key="residency" />, <RuntimesSlide key="runtimes" />, <QuotesSlide key="quotes" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
