import { useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, MapBoard, type MapNode, QuizPage, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 4 · 选模式. One slide per narration section, same ids and order.

/* Small moving pictures of the four choices. */
function Track({ kind }: { kind: number }) {
  return (
    <svg className={`track4 k${kind}`} viewBox="0 0 300 150" aria-hidden>
      {kind === 0 && <><path d="M30 75H270" className="rail" /><circle r="15" cy="75" className="ball one" /></>}
      {kind === 1 && <><path d="M30 75H270" className="rail" />{[40, 150, 260].map((x) => <rect key={x} x={x - 20} y="55" width="40" height="40" rx="11" className="stop" />)}<circle r="13" cy="75" className="ball rails" /></>}
      {kind === 2 && <><path d="M30 120H100V70H50V30H170V75H130V120H230V50H270" className="rail" /><circle r="13" className="ball maze" /></>}
      {kind === 3 && <><rect x="75" y="62" width="150" height="72" rx="16" className="stop" /><path d="M120 62V42a30 22 0 0 1 60 0v20" className="rail" /><g className="papers"><rect x="100" y="26" width="30" height="40" rx="5" /><rect x="136" y="16" width="30" height="50" rx="5" /><rect x="172" y="26" width="30" height="40" rx="5" /></g></>}
    </svg>
  );
}

const MODES = [
  { tone: "sky", name: "一次调用", en: "augmented LLM", text: "带着资料，答一次就完" },
  { tone: "mint", name: "workflow", en: "轨道提前铺好", text: "顺序由代码定，可预测" },
  { tone: "coral", name: "agent", en: "走到岔路口再说", text: "自己决定下一步，更贵更难测" },
  { tone: "sunshine", name: "Skills", en: "一个工具包", text: "用到才打开，平时不占地方" }
];

const WelcomeSlide = () => (
  <Cover title={<>一定要<br />上 agent？</>} lead="下课的时候，你看一眼需求，就知道它该怎么搭。" chips={["四种选择", "审一张多 agent 图"]}
    orbit={[{ text: "workflow" }, { text: "agent" }, { text: "Skills" }, { text: "orchestrator" }, { text: "subagent" }, { text: "清单" }]}>
    <div className="cover-modes">{MODES.map((m, i) => <div key={m.name} className={`tone-${m.tone}`}><Track kind={i} /><b>{m.name}</b></div>)}</div>
  </Cover>
);

function ModesSlide() {
  const step = useStep("modes");
  const [now, pick] = useFocus(step, at(step, 0));
  const m = MODES[now];
  return (
    <Frame slideId="modes" eyebrow="讲解 · 四种选择" title="三种跑法，一个工具包" tone="night">
      <div className="modes">
        <div className={`mode-stage tone-${m.tone}`} key={now}><Track kind={now} /><div><small>{m.en}</small><b>{m.name}</b><p>{m.text}</p></div></div>
        <div className="mode-tabs">{MODES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`tone-${x.tone} ${i === now ? "on" : ""}`} onClick={() => pick(i)}>{x.name}</button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── list ───────────── */

const JOBS = [
  { name: "处理供应商发票", icon: "doc", lines: ["抽出金额、税号、日期", "和采购单比对", "标出对不上的，交给人"], end: "写完了 → workflow", ok: true },
  { name: "排查没见过的故障", icon: "search", lines: ["看日志", "然后……要看日志里有什么"], end: "写不下去 → agent", ok: false }
];
function ListSlide() {
  const step = useStep("list");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState([0, 0]);
  const told = isClassroom ? [step >= 1 ? 3 : 0, step >= 2 ? 2 : 0] : [0, 0];
  return (
    <Frame slideId="list" eyebrow="讲解 · 怎么选" title="开工之前，写得成清单吗？">
      <div className="two">
        {JOBS.map((j, k) => {
          const n = Math.max(mine[k], told[k]), full = n >= j.lines.length;
          return (
            <div key={j.name} className={`pad ${full ? (j.ok ? "done" : "stuck") : ""}`}>
              <p className="pad-head"><Icon name={j.icon} />{j.name}</p>
              <ol>{[0, 1, 2].map((i) => <li key={i} className={i < n ? "on" : ""}>{i < n ? j.lines[i] ?? "" : ""}</li>)}</ol>
              {full ? <p className="pad-end pop">{j.end}</p> : <button type="button" className="run-btn" onClick={() => setMine((m) => m.map((v, i) => (i === k ? Math.max(v, told[k]) + 1 : v)))}>写下一行</button>}
            </div>
          );
        })}
      </div>
      <p className={`foot-line ${show(step, 3)}`}>灵活要付钱：多绕一圈，就多一次调用，多一个会出错的地方</p>
    </Frame>
  );
}

/* ───────────── drift ───────────── */

const RUNS = [8, 5, 7, 5];
function DriftSlide() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const [runs, setRuns] = useState(1);
  const flow = mine ?? (isClassroom && step >= 2);
  const count = Math.max(runs, isClassroom && step >= 1 ? 2 : 1);
  const list = Array.from({ length: Math.min(count, 4) }, (_, i) => (flow ? 8 : RUNS[i]));
  return (
    <Frame slideId="drift" eyebrow="讲解 · 稳不稳" title="同一份合同，再跑一次" tone="night">
      <div className="switch" role="group" aria-label="怎么搭"><button type="button" className={flow ? "" : "on"} aria-pressed={!flow} onClick={() => { setMine(false); setRuns(1); }}>agent 自己定顺序</button><button type="button" className={flow ? "on" : ""} aria-pressed={flow} onClick={() => { setMine(true); setRuns(1); }}>workflow 固定三步</button></div>
      <div className="runs">
        {list.map((n, i) => (
          <div key={`${flow}${i}`} className={`run rise ${n < 8 ? "low" : ""}`}><small>第 {i + 1} 次</small><b>{n}<i>条风险</i></b>
            <ul><li>抽条款</li><li className={n < 8 ? "skip" : ""}>比模板</li><li>写风险</li></ul></div>
        ))}
        {list.length < 4 && <button type="button" className="run-again" onClick={() => setRuns(count + 1)}>再跑一次</button>}
      </div>
      <div className="bar"><p aria-live="polite">{flow ? "顺序由代码定，跑几次都一样" : list.length > 1 ? "它有时候会跳过“比模板”，条数就跟着变" : "第一次跑，挺像样"}</p></div>
    </Frame>
  );
}

/* ───────────── pits ───────────── */

const PITS = [
  { icon: "eye", name: "没留痕", said: "没发现异常。", ask: "你查了什么？", truth: "没有记录，谁也说不清" },
  { icon: "cross", name: "失败被吞掉", said: "（空白）", ask: "是没查到，还是没查成？", truth: "超时了，却被当成没问题" },
  { icon: "mail", name: "交接丢信息", said: "我翻了一个月的日志！", ask: "谁让你查一个月？", truth: "“过去 24 小时”没传过去" }
];
function PitsSlide() {
  const step = useStep("pits");
  const [now, pick] = useFocus(step, at(step, 2) - 1);
  const p = PITS[now];
  return (
    <Frame slideId="pits" eyebrow="讲解 · 多 agent" title="拆开以后，漏在这三处">
      <div className="pit-tabs">{PITS.map((x, i) => <button key={x.name} type="button" className={`${i === now ? "on" : ""}`} aria-pressed={i === now} onClick={() => pick(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="pit-talk" key={now}>
        <div className="who sub"><Icon name="search" /><b>subagent</b></div>
        <p className="quote">{p ? p.said : "活派给我了？"}</p>
        <div className="pit-mid">{p && <p className="pop">{p.truth}</p>}</div>
        <p className="quote mine">{p ? p.ask : "你去查，查完告诉我。"}</p>
        <div className="who boss"><Icon name="team" /><b>总调度</b></div>
      </div>
    </Frame>
  );
}

/* ───────────── check ───────────── */

const CheckSlide = () => (
  <CheckPage title="这件活，怎么搭？" practiceId="tag-mode"
    question={inLang("给每条客服对话贴一个标签", "Give each support chat one label")}
    options={[
      { label: inLang("agent，让它自己决定怎么分", "An agent that decides how to sort"), outcome: "wrong:agent" },
      { label: inLang("一次调用，读完就贴", "One call: read it, label it"), outcome: "correct" },
      { label: inLang("12 个 subagent，一人管一类", "Twelve subagents, one per label"), outcome: "wrong:multi" }
    ]}
    rightNote="对，只有一步，就别铺铁路" retryNote="数一数，它一共有几步？">
    <div className="tagger"><p className="quote">“我的包裹显示签收了，可我没收到。”</p><div className="tag-arrow" aria-hidden>↓</div><div className="tags">{["退款", "物流", "发票", "账号", "投诉", "……共 12 类"].map((t, i) => <span key={t} className={i === 1 ? "hit" : ""}>{t}</span>)}</div></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const NODES: MapNode[] = [
  { id: "alert", icon: "flag", name: "告警", x: 8, y: 50, px: 50, py: 7 },
  { id: "orch", icon: "team", name: "总调度", x: 31, y: 50, px: 50, py: 29 },
  { id: "net", icon: "cloud", name: "网络日志", x: 58, y: 14, px: 17, py: 56 },
  { id: "login", icon: "key", name: "登录记录", x: 58, y: 50, px: 50, py: 56 },
  { id: "dep", icon: "code", name: "最近部署", x: 58, y: 86, px: 83, py: 56 },
  { id: "eng", icon: "user", name: "值班工程师", x: 88, y: 50, px: 50, py: 90 }
];
const LINKS: [string, string][] = [["alert", "orch"], ["orch", "net"], ["orch", "login"], ["orch", "dep"], ["net", "eng"], ["login", "eng"], ["dep", "eng"]];
const SUBS: Record<string, string> = { net: "网络日志", login: "登录记录", dep: "最近部署" };
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ broken: string | null; fixed: boolean } | null>(null);
  const told = { broken: isClassroom && step >= 1 ? "net" : null, fixed: isClassroom && step >= 3 };
  const { broken, fixed } = mine ?? told;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先让它坏一次" compact>
      <MapBoard nodes={NODES} links={LINKS} height={430} phoneHeight={600}
        look={(id) => (id === broken ? "down" : broken && id === "eng" ? (fixed ? "warm" : "ok") : SUBS[id] ? "" : "")}
        linkLook={(a, b) => (a === broken && b === "eng" ? (fixed ? "hot" : "ok") : "")}
        onPick={(id) => SUBS[id] && setMine({ broken: id, fixed })} />
      <div className="report">
        <div className={`report-card ${broken ? (fixed ? "honest" : "lie") : ""}`} key={`${broken}${fixed}`} aria-live="polite"><small>工程师收到的结论</small>
          <b>{!broken ? "三处都查过了，没有异常" : fixed ? `${SUBS[broken]}没查成：超时。其余两处无异常` : "三处都查过了，没有异常"}</b>
          <p>{!broken ? "点一个 subagent，让它超时" : fixed ? "失败写明了，人知道该补查哪里" : `${SUBS[broken]}其实超时了，返回一张白纸`}</p></div>
        <button type="button" className={fixed ? "ghost-btn" : "run-btn"} onClick={() => setMine({ broken: broken ?? "net", fixed: !fixed })}>{fixed ? "看原来的方案" : "补上三处"}</button>
        {fixed && <ul className="fixes"><li>失败返回错误状态</li><li>每次查询都留痕</li><li>时间范围一起传</li></ul>}
      </div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const M = ["一次调用", "workflow", "agent", "做成 Skill"];
const CASES: Case[] = [
  { id: "kb", icon: "chat", tone: "sky", title: "员工问年假怎么算", facts: ["查一下政策文档", "回答一个问题，结束"], why: "查一次，答一次，没有第二步。",
    asks: [{ id: "mode", text: "怎么搭？", options: M, answer: 0, wrong: "steps" }, { id: "why", text: "哪句话让你这么选？", options: ["回答一个问题就结束", "政策文档可能会更新", "问的人很多"], answer: 0, wrong: "reason" }] },
  { id: "deploy", icon: "bolt", tone: "coral", title: "部署失败，原因没见过", facts: ["用户只说“上线就报错”", "要一边查一边想下一步"], why: "第二步查什么，要看第一步查到了什么。",
    asks: [{ id: "mode", text: "怎么搭？", options: M, answer: 2, wrong: "agent" }, { id: "why", text: "哪句话让你这么选？", options: ["用户着急", "上线会影响客户", "一边查一边想下一步"], answer: 2, wrong: "reason" }] },
  { id: "weekly", icon: "chart", tone: "mint", title: "每周一的销售周报", facts: ["从同一张表取数", "格式固定，老板要看"], why: "取数、汇总、填模板，三行就写完了。",
    asks: [{ id: "mode", text: "怎么搭？", options: M, answer: 1, wrong: "steps" }, { id: "why", text: "哪句话让你这么选？", options: ["老板要看", "数据同源，格式固定", "每周只做一次"], answer: 1, wrong: "reason" }] },
  { id: "brand", icon: "box", tone: "sunshine", title: "40 页的品牌写作规范", facts: ["对外文案都要遵守", "别的任务用不上它"], why: "写文案时才打开，平时不占上下文。",
    asks: [{ id: "mode", text: "怎么搭？", options: M, answer: 3, wrong: "pack" }, { id: "why", text: "哪句话让你这么选？", options: ["规范写了 40 页", "对外的文案", "别的任务用不上"], answer: 2, wrong: "reason" }] },
  { id: "multi", icon: "team", tone: "bubblegum", title: "一份告警报告", facts: ["三个 subagent 分头去查", "报告写：“部署记录，无异常”", "其实查部署的那个没有权限"], why: "没权限查，和查了没事，是两回事。",
    asks: [{ id: "leak", text: "最要命的是哪一处？", options: ["报告写得太短", "失败被当成了正常", "subagent 太少"], answer: 1, wrong: "swallow" }, { id: "fix", text: "先改什么？", options: ["没权限就返回错误，写进结论", "换更大的模型", "再派一个去查"], answer: 0, wrong: "swallow" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="五件活，各归各位" compact><CaseBoard practiceId="pick-mode" cases={CASES} unit="件" doneText="五件都归位了" /></Frame>;

/* ───────────── traps ───────────── */

const SIGNALS = [["“每次都按同样的顺序”", 1], ["“事先不知道要查什么”", 2], ["“规范很长，只有部分任务用”", 3], ["“查一下资料，答一个问题”", 0]] as const;
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? (step >= 2 ? [0, 1, 2, 3] : step >= 0 ? [0] : []) : [])])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="题干会漏口风" tone="night">
      <div className="signals">{SIGNALS.map(([t, k], i) => { const on = open.includes(i); return <button key={t} type="button" aria-pressed={on} className={on ? `on tone-${MODES[k].tone}` : ""} onClick={() => setMine((m) => [...m, i])}><span>{t}</span><em>{on ? M[k].replace("做成 ", "") : "它在说哪一种？"}</em></button>; })}</div>
      <div className={`boss-line ${show(step, 2)}`}><Icon name="tool" /><p><b>总调度攥着二十个工具？</b>让它只管派活和汇总，脏活交下去</p></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="步骤写得成清单吗？" today="拿一件手上的活，把步骤写成清单，看看写到第几行卡住"
    cards={[{ tone: "mint", name: "写得成", text: "代码定顺序，Claude 做每一步", icon: "check" }, { tone: "coral", name: "写不成", text: "才请 agent，让它边走边看", icon: "search" }, { tone: "sky", name: "拆了多个", text: "留痕、失败、约束，挨个问", icon: "team" }]}
    links={[{ href: "https://www.anthropic.com/engineering/building-effective-agents", title: "Building effective agents", note: "官方文章 · 看 “Building blocks, workflows, and agents”" }, { href: "https://www.youtube.com/watch?v=mWvtOHlZM-I", title: "Tool, skill, or subagent?", note: "推荐观看 · Anthropic 官方 YouTube · 45:06" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ModesSlide key="modes" />, <ListSlide key="list" />, <DriftSlide key="drift" />, <PitsSlide key="pits" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
