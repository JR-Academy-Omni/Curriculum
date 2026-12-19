import { type CSSProperties, useEffect, useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, MapBoard, type MapNode, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 4 · 选模式. One slide per narration section, same ids and order.

/** Segment being spoken, or all of it when the page is opened on its own. */
const spoken = (step: number, list: number[]) => (Number.isFinite(step) ? list[Math.min(step, list.length - 1)] : 0);
/** The learner's own pick wins until the narration moves on. */
function usePick<T>(step: number, told: T) {
  const [mine, setMine] = useState<T | null>(null);
  useEffect(() => setMine(null), [step]);
  return [mine ?? told, setMine] as const;
}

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
  { tone: "sky", name: "一次调用", en: "augmented LLM", rows: ["查资料，调一次，答完结束", "没有下一步", "这一次调用，加上查来的资料", "看查到了什么、回了什么", "要连着做好几步的时候"] },
  { tone: "mint", name: "workflow", en: "轨道提前铺好", rows: ["按代码写好的顺序，一步接一步", "代码", "每步一次调用，次数事先数得出", "哪一步错，就看那一步的输入输出", "分支写不完，下一步要看中间结果"] },
  { tone: "coral", name: "agent", en: "走到岔路口再说", rows: ["每一轮，由模型挑下一步", "模型，边走边定", "轮数不定，多一轮多一份 token", "翻整条轨迹，看每一轮为什么这样选", "步骤本来就固定，又要稳定的承诺"] },
  { tone: "sunshine", name: "Skills", en: "一个工具包", rows: ["它不规定怎么跑", "不管下一步；要不要加载，看描述对不对得上", "平时只有名字和描述，用到才加载正文", "看有没有被加载，描述写清了没有", "每次都要用的几句话，直接写进 prompt"] }
];
const ROWS = ["怎么跑", "谁定下一步", "钱花在哪", "坏了怎么查", "什么时候不用"];

const WelcomeSlide = () => (
  <Cover title={<>一定要<br />上 agent？</>} lead="下课的时候，你看一眼需求，就知道它该怎么搭。" chips={["四样东西", "审一张多 agent 图"]}
    orbit={[{ text: "workflow" }, { text: "agent" }, { text: "Skills" }, { text: "orchestrator" }, { text: "subagent" }, { text: "清单" }]}>
    <div className="cover-modes">{MODES.map((m, i) => <div key={m.name} className={`tone-${m.tone}`}><Track kind={i} /><b>{m.name}</b></div>)}</div>
  </Cover>
);

/* ───────────── modes ───────────── */

function ModesSlide() {
  const step = useStep("modes");
  const told = spoken(step, [0, 0, 1, 1, 2, 2, 3]);
  const [tab, setTab] = usePick<number | null>(step, null);
  const now = tab ?? told;
  const m = MODES[now];
  const first = [0, 2, 4, 6][now];
  const all = tab !== null && tab !== told;
  return (
    <Frame slideId="modes" eyebrow="讲解 · 四样东西" title="四样东西，各管什么" tone="night">
      <div className="mode-tabs4">{MODES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`tone-${x.tone} ${i === now ? "on" : ""}`} onClick={() => setTab(i)}>{x.name}</button>)}</div>
      <div className="stage4">
        <div className={`pic4 tone-${m.tone}`} key={now}><Track kind={now} /><small>{m.en}</small></div>
        <ul className="rows4">{ROWS.map((r, i) => <li key={r} className={show(all || !Number.isFinite(step) ? Infinity : step, Math.min(first + (i < 2 ? 0 : 1), 6))}><small>{r}</small><b>{m.rows[i]}</b></li>)}</ul>
      </div>
    </Frame>
  );
}

/* ───────────── llm ───────────── */

const ADDONS = [
  { tone: "sky", icon: "search", name: "检索", eg: "去合同模板库，找出讲保密期限的几条" },
  { tone: "mint", icon: "tool", name: "工具", eg: "调合同系统的查询，看这份合同签了没有" },
  { tone: "sunshine", icon: "user", name: "记忆", eg: "记下她只关心和采购相关的合同" }
];
function LlmSlide() {
  const step = useStep("llm");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="llm" eyebrow="讲解 · 带资料的一次调用" title="一次调用，也能带三样东西">
      <p className="quote ask4">“我们的标准保密期限，写几年？”</p>
      <div className="three add4" data-clip>{ADDONS.map((a, i) => <button key={a.name} type="button" aria-pressed={on(i)} className={`tile tone-${a.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={a.icon} /><b>{a.name}</b><p>{on(i) ? a.eg : "点开，看它接在哪里"}</p></button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>Claude 自己挑查什么，可只为这一个回答找材料，答完就结束</p>
    </Frame>
  );
}

/* ───────────── skills ───────────── */

const HOME = [
  ["一次调用", "规范跟着这一次回答进来，答完就收走"],
  ["workflow 的比对步", "只有比对那一步加载规范，抽条款和写风险不带它"],
  ["agent", "agent 判断要审合同时，才把规范加载进来"]
];
function SkillsSlide() {
  const step = useStep("skills");
  const { isClassroom } = useLesson();
  const [load, setLoad] = useState<boolean | null>(null);
  const [home, setHome] = useState(1);
  const loaded = load ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="skills" eyebrow="讲解 · Skills" title="Skills：不是跑法，是打包">
      <div className="two sk4">
        <div className="ctx4"><small>Claude 的上下文</small>
          <div className="blk">system prompt</div><div className="blk">这一轮的对话</div>
          <div className="blk skill"><b>审合同规范</b><span>描述：审供应商合同时使用</span></div>
          {loaded && <div className="blk body pop"><b>规范正文，60 页</b><span>现在才加载进来</span></div>}
        </div>
        <div className="side4">
          <button type="button" className={loaded ? "ghost-btn" : "run-btn"} onClick={() => setLoad(!loaded)}>{loaded ? "收回去" : "有人说：审这份合同"}</button>
          <div className={show(step, 2)}><small>配在哪一种跑法上？</small><Pills label="配在哪" value={home} onPick={setHome} options={HOME.map(([t], i) => ({ id: i, text: t }))} /><p aria-live="polite">{HOME[home][1]}</p></div>
        </div>
      </div>
      <div className="notes4"><p className={show(step, 3)}>每次都要用，又只有半页：直接写进 prompt</p><p className={show(step, 4)}>出错先查：加载了吗？描述写清了吗？</p></div>
    </Frame>
  );
}

/* ───────────── list ───────────── */

const JOBS = [
  { name: "审供应商合同", icon: "doc", lines: ["抽出条款", "和模板比对", "写出风险摘要"], end: "写得完 → workflow", ok: true },
  { name: "分析一条安全告警", icon: "search", lines: ["看相关日志", "然后……要看日志里有什么"], end: "写不下去 → agent", ok: false }
];
function ListSlide() {
  const step = useStep("list");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState([0, 0]);
  const told = isClassroom ? [step >= 1 ? 3 : 0, step >= 2 ? 2 : 0] : [0, 0];
  return (
    <Frame slideId="list" eyebrow="讲解 · 怎么选" title="开工之前，写得成清单吗">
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
const FLOW = [["抽条款", "仍会抽错，比如漏掉附件里的条款"], ["比模板", "代码保证它一定会跑"], ["写风险", "只写前两步给它的东西"]];
function DriftSlide() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const [runs, setRuns] = useState(1);
  const [tested, setTested] = useState<number[]>([]);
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
      {flow && <div className={`unit4 ${show(step, 3)}`}>{FLOW.map(([t, s], i) => <button key={t} type="button" aria-pressed={tested.includes(i)} className={tested.includes(i) ? "on" : ""} onClick={() => setTested((x) => [...new Set([...x, i])])}><b>{t}</b><span>{tested.includes(i) ? "已拿标准答案单独测" : s}</span></button>)}</div>}
    </Frame>
  );
}

/* ───────────── wide ───────────── */

const STEPS3 = ["抽条款", "比对", "写风险"];
function WideSlide() {
  const step = useStep("wide");
  const { isClassroom } = useLesson();
  const [n0, setN] = useState<number | null>(null);
  const [hy0, setHy] = useState<boolean | null>(null);
  const n = n0 ?? (isClassroom && step >= 1 ? 40 : 8);
  const hy = hy0 ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="wide" eyebrow="讲解 · workflow 撑不住" title="分支写不完，怎么办">
      <div className="two wide4">
        <div className="br4">
          <Slide label="补充条款有多少种写法？" min={3} max={50} value={n} onChange={setN} ends={["3 种", "50 种"]} />
          <div className="dots4" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>
          <p aria-live="polite" className={n > 12 ? "bad" : ""}>{n > 12 ? `${n} 个分支，还会有新写法冒出来` : `${n} 个分支，还写得下`}</p>
        </div>
        <div className="line4">
          {STEPS3.map((t, i) => <div key={t} className={`st4 ${i === 1 && hy ? "agent" : ""}`}><b>{t}</b><span>{i === 1 && hy ? "里面放一个 agent，轮数有上限" : "代码定顺序"}</span></div>)}
          <button type="button" className={hy ? "ghost-btn" : "run-btn"} onClick={() => setHy(!hy)}>{hy ? "换回 workflow" : "把比对这一步换成 agent"}</button>
        </div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>不确定的地方，关在一小块里</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="核对订单，要翻聊天记录" practiceId="hybrid-way"
    question={inLang("退货流程四步里，只有核对订单的路径不固定。怎么搭？", "Only the order check varies among the four return steps. How do you build it?")}
    options={[
      { label: inLang("整条流程交给一个 agent", "One agent runs the whole flow"), outcome: "wrong:all" },
      { label: inLang("外面固定四步，核对订单这一步里放一个有轮数上限的 agent", "A fixed four-step workflow, with a capped agent inside the order-check step"), outcome: "correct" },
      { label: inLang("把核对订单的每种情况写成分支，写到一百个", "Write every order-check case as a branch, up to a hundred"), outcome: "wrong:branch" }
    ]}
    rightNote="不确定的地方，只关在一步里" retryNote="四步里，哪几步每次都一样？">
    <div className="flow4">{["收到申请", "核对订单", "办理退款", "通知用户"].map((t, i) => <div key={t} className={i === 1 ? "hot" : ""}><b>{t}</b>{i === 1 && <span>翻聊天记录和物流单</span>}</div>)}</div>
  </CheckPage>
);

/* ───────────── patterns ───────────── */

const PATS = [
  { tone: "sky", name: "一步接一步", en: "prompt chaining", eg: "抽条款，比模板，写风险", fit: "一件事能清楚拆成几步", art: [1, 1, 1] },
  { tone: "mint", name: "先分流再处理", en: "routing", eg: "来信先分成审合同、签保密协议、普通咨询，再各走各的", fit: "不同类别要不同处理", art: [3] },
  { tone: "sunshine", name: "分头做再汇总", en: "parallelization", eg: "付款、保密、违约三个角度同时审，再合并", fit: "几块互不依赖；分几路由代码定，仍是 workflow", art: [2] }
];
function PatternsSlide() {
  const step = useStep("patterns");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="patterns" eyebrow="讲解 · 官方文章里的三种" title="官方文章里的三种 workflow">
      <div className="three pat4" data-clip>{PATS.map((p, i) => <button key={p.name} type="button" aria-pressed={on(i)} className={`tile tone-${p.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}>
        <span className={`art4 a${i}`} aria-hidden><i /><i /><i /></span><b>{p.name}</b><small>{p.en}</small>
        {on(i) ? <><p className="pop">云帆：{p.eg}</p><p>适合：{p.fit}</p></> : <p>点开，看云帆的例子</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>拿不准，先试最简单的，不够用再往上加</p>
    </Frame>
  );
}

const Check2Slide = () => (
  <CheckPage slideId="check2" title="来信先分三类" practiceId="route-way"
    question={inLang("法务邮箱每天几百封来信，先分成审合同、签保密协议、普通咨询三类。分类这一步怎么搭？", "Legal mail must be sorted into three kinds first. How do you build the sorting step?")}
    options={[
      { label: inLang("三个 subagent，一个管一类", "Three subagents, one per kind"), outcome: "wrong:multi" },
      { label: inLang("让 agent 自己决定怎么分、交给谁", "An agent decides how to sort and who gets it"), outcome: "wrong:agent" },
      { label: inLang("一次调用分类，再由代码按类别分发", "One call to sort, then code hands each kind on"), outcome: "correct" }
    ]}
    rightNote="分类只有一步，分发交给代码" retryNote="数一数，分类一共几步？">
    <div className="route4"><p className="quote">“附件里是贵司的保密协议草稿，请审。”</p><div aria-hidden>↓</div><div className="tags">{["审合同", "签保密协议", "普通咨询"].map((t, i) => <span key={t} className={i === 1 ? "hit" : ""}>{t}</span>)}</div></div>
  </CheckPage>
);

/* ───────────── split ───────────── */

const SPLIT = [
  ["上下文", "三份材料挤在同一个上下文里", "各读各的，总调度只收摘要"],
  ["等多久", "三个查询一个接一个", "三个同时查，看最慢的那个"],
  ["总花费", "一个 agent 的调用", "通常更高，每个都有自己的调用"],
  ["交接", "没有交接", "多了三次交接，细节只剩摘要"]
];
function SplitSlide() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const [mode0, setMode] = useState<number | null>(null);
  const mode = mode0 ?? (isClassroom && step >= 1 ? 1 : 0);
  return (
    <Frame slideId="split" eyebrow="讲解 · orchestrator 和 subagent" title="为什么要拆成多个">
      <Pills label="怎么搭" value={mode} onPick={setMode} options={[{ id: 0, text: "一个 agent 包办" }, { id: 1, text: "总调度加三个 subagent" }]} />
      <div className="two split4">
        <div className={`ctxs4 m${mode}`} aria-hidden>
          {mode === 0 ? <div className="one"><i className="a" /><i className="b" /><i className="c" /></div>
            : <><div className="top"><i /></div>{["a", "b", "c"].map((k) => <div key={k} className="sub"><i className={k} /></div>)}</>}
        </div>
        <ul className="facts4">{SPLIT.map(([k, a, b], i) => <li key={k} className={show(step, [1, 2, 3, 3][i])}><small>{k}</small><b>{mode === 0 ? a : b}</b></li>)}</ul>
      </div>
    </Frame>
  );
}

/* ───────────── pits ───────────── */

const PITS = [
  { icon: "eye", name: "没留痕", said: "登录记录，没有发现异常。", ask: "你用什么条件查的？", truth: "方案只记了总调度的输入和结论，没法复查" },
  { icon: "cross", name: "失败被吞掉", said: "（空）", ask: "是没查到，还是没查成？", truth: "超时了，却长得像没发现，下一页追一遍" },
  { icon: "mail", name: "交接丢约束", said: "我翻了很久以前的记录。", ask: "谁让你翻那么久？", truth: "“过去 24 小时”没传过去，它只好自己猜" }
];
function PitsSlide() {
  const step = useStep("pits");
  const [tab, setTab] = usePick<number | null>(step, null);
  const now = tab ?? spoken(step, [0, 0, 1, 2]);
  const p = PITS[now];
  return (
    <Frame slideId="pits" eyebrow="讲解 · 多 agent" title="拆开以后，漏在这三处">
      <div className="pit-tabs">{PITS.map((x, i) => <button key={x.name} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} onClick={() => setTab(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="pit-talk" key={now}>
        <div className="who sub"><Icon name="search" /><b>subagent</b></div>
        <p className="quote">{p.said}</p>
        <div className="pit-mid"><p className="pop">{p.truth}</p></div>
        <p className="quote mine">{p.ask}</p>
        <div className="who boss"><Icon name="team" /><b>总调度</b></div>
      </div>
    </Frame>
  );
}

/* ───────────── swallow ───────────── */

const CHAIN = [
  { icon: "cloud", tone: "sunshine", name: "网络日志 subagent", t: "查询超时，一条数据也没拿到" },
  { icon: "doc", tone: "sky", name: "返回", t: "返回空结果，空的，和没发现一样" },
  { icon: "team", tone: "mint", name: "总调度", t: "写下：三处都查过了，没有异常" },
  { icon: "user", tone: "coral", name: "值班工程师", t: "看到一切正常，去睡觉" }
];
function SwallowSlide() {
  const step = useStep("swallow");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step + 1, 4) : 0);
  return (
    <Frame slideId="swallow" eyebrow="讲解 · 失败被吞掉" title="失败是怎么被吞掉的">
      <div className="four chain4">{CHAIN.map((c, i) => <div key={c.name} className={`tone-${c.tone} ${i < n ? "on" : ""} ${i === 3 && n > 3 ? "last" : ""}`}><Icon name={c.icon} /><b>{c.name}</b><p>{i < n ? c.t : "？"}</p></div>)}</div>
      <div className="bar"><p aria-live="polite">{n === 0 ? "先让它超时一次" : n < 4 ? "再往下走一步，看箭头指向哪里" : "坏消息走了一路，变成了好消息"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 4 ? 0 : n + 1)}>{n >= 4 ? "重新走一遍" : "往下走一步"}</button></div>
    </Frame>
  );
}

/* ───────────── fix ───────────── */

const STATES = [
  { id: "ok", text: "查了，确实没发现", say: "登录记录：查过，没有发现异常", next: "不用重试，可以放心" },
  { id: "fail", text: "没查成", say: "网络日志：没查成，原因是超时", next: "代码重试一两次；还不行，交给值班工程师补查" },
  { id: "part", text: "查了一部分", say: "部署记录：5 份里读了 2 份", next: "能补的补查，其余连同已查到的交给人" }
];
const RULES = [["状态字段", "分三种，不能只有一堆内容", 0], ["约束明说", "编号、时间范围、只读，写进任务", 2], ["查询留痕", "条件和结果都记下来", 3], ["汇总写明", "没查成、只查一半的，原样写出来", 3], ["重试和人工", "重试在总调度外面的代码里，最后交给人", 4]] as const;
function FixSlide() {
  const step = useStep("fix");
  const [st, setSt] = useState("fail");
  const s = STATES.find((x) => x.id === st)!;
  return (
    <Frame slideId="fix" eyebrow="讲解 · 修法" title="每个零件，要说清自己的状态">
      <div className="two fix4">
        <div className={`state4 ${show(step, 0)}`}>
          <Pills label="状态" value={st} onPick={setSt} options={STATES.map((x) => ({ id: x.id, text: x.text }))} />
          <div className="say4 pop" key={st} aria-live="polite"><small>汇总里写</small><b>{s.say}</b><small>接下来</small><p>{s.next}</p></div>
        </div>
        <ol className="rules4">{RULES.map(([a, b, at], i) => <li key={a} className={show(step, at)}><span>{i + 1}</span><b>{a}</b><em>{b}</em></li>)}</ol>
      </div>
    </Frame>
  );
}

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
const KINDS = [["超时", "超时了，返回空结果"], ["返回乱码", "返回了乱码，被当成没有命中"], ["权限不够", "被拒绝访问，被当成没有记录"]];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ broken: string | null; fixed: boolean } | null>(null);
  const [kind, setKind] = useState(0);
  const told = { broken: isClassroom ? (step >= 3 ? "dep" : step === 2 ? "login" : step === 1 ? "net" : null) : null, fixed: isClassroom && step >= 3 };
  const { broken, fixed } = mine ?? told;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先让每个零件坏一次" compact>
      <MapBoard nodes={NODES} links={LINKS} height={370} phoneHeight={560}
        look={(id) => (id === broken ? "down" : broken && id === "eng" ? (fixed ? "warm" : "ok") : "")}
        linkLook={(a, b) => (a === broken && b === "eng" ? (fixed ? "hot" : "ok") : "")}
        onPick={(id) => SUBS[id] && setMine({ broken: id, fixed })} />
      <Pills label="怎么坏" value={kind} onPick={setKind} options={KINDS.map(([t], i) => ({ id: i, text: t }))} />
      <div className="report">
        <div className={`report-card ${broken ? (fixed ? "honest" : "lie") : ""}`} key={`${broken}${fixed}${kind}`} aria-live="polite"><small>工程师收到的结论</small>
          <b>{!broken ? "三处都查过了，没有异常" : fixed ? `${SUBS[broken]}没查成：${KINDS[kind][0]}。其余两处无异常` : "三处都查过了，没有异常"}</b>
          <p>{!broken ? "点一个 subagent，让它坏一次" : fixed ? "失败写明了，人知道该补查哪里" : `${SUBS[broken]}其实${KINDS[kind][1]}`}</p></div>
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
  { id: "script", icon: "box", tone: "sunshine", title: "50 页的退款话术手册", facts: ["只有处理退款对话才用", "别的客服任务用不上它"], why: "处理退款时才打开，平时不占上下文。",
    asks: [{ id: "mode", text: "怎么搭？", options: M, answer: 3, wrong: "pack" }, { id: "why", text: "哪句话让你这么选？", options: ["手册写了 50 页", "客服每天都在用", "别的任务用不上"], answer: 2, wrong: "reason" }] },
  { id: "multi", icon: "team", tone: "bubblegum", title: "一份告警报告", facts: ["三个 subagent 分头去查", "报告写：“部署记录，无异常”", "其实查部署的那个没有权限"], why: "没权限查，和查了没事，是两回事。",
    asks: [{ id: "leak", text: "最要命的是哪一处？", options: ["报告写得太短", "失败被当成了正常", "subagent 太少"], answer: 1, wrong: "swallow" }, { id: "fix", text: "先改什么？", options: ["没权限就返回错误，写进结论", "换更大的模型", "再派一个去查"], answer: 0, wrong: "swallow" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="五件活，各归各位" compact><CaseBoard practiceId="pick-mode" cases={CASES} unit="件" doneText="五件都归位了" /></Frame>;

/* ───────────── bloat ───────────── */

const ASKS3 = ["上下文会互相干扰吗？", "能同时做吗？", "要不同的工具或权限吗？"];
function BloatSlide() {
  const step = useStep("bloat");
  const { isClassroom } = useLesson();
  const [t0, setT] = useState<number | null>(null);
  const [yes, setYes] = useState<number[]>([]);
  const tools = t0 ?? (isClassroom && step >= 1 ? 20 : 5);
  return (
    <Frame slideId="bloat" eyebrow="讲解 · 两种常见的坏样子" title="大总管，和为了高级而拆">
      <div className="two bloat4">
        <div className="tools4">
          <Slide label="总调度手里有几个工具？" min={3} max={24} value={tools} onChange={setT} ends={["3 个", "24 个"]} />
          <div className="chips4" aria-hidden>{Array.from({ length: tools }, (_, i) => <i key={i} />)}</div>
          <p aria-live="polite" className={tools > 14 ? "bad" : ""}>{tools <= 6 ? "工具少，选得准" : tools <= 14 ? "越来越难挑对" : "每次选工具都要读一大堆说明，上下文越堆越多"}</p>
        </div>
        <div className={`why4 ${show(step, 2)}`}>
          <small>拆之前问三句</small>
          {ASKS3.map((q, i) => <button key={q} type="button" aria-pressed={yes.includes(i)} className={yes.includes(i) ? "on" : ""} onClick={() => setYes((y) => (y.includes(i) ? y.filter((x) => x !== i) : [...y, i]))}>{q}<em>{yes.includes(i) ? "是" : "点一下，选是"}</em></button>)}
          <p className={`verdict4 ${yes.length ? "go" : ""}`} aria-live="polite">{yes.length ? "有拆的理由：可以拆，同时把约束、返回格式和状态写清楚" : "三句都不是：别拆，一个 agent 做完"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const SIGNALS = [["“每次都按同样的顺序”", 1], ["“事先不知道要查什么”", 2], ["“规范很长，只有部分任务用”", 3], ["“查一下资料，答一个问题”", 0]] as const;
const RISKS = ["失败被当成没事", "没有留痕", "约束没传全", "只查了一部分"];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? (step >= 1 ? [0, 1, 2, 3] : [0]) : [])])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="题干会透露做法" tone="night">
      <div className="signals">{SIGNALS.map(([t, k], i) => { const on = open.includes(i); return <button key={t} type="button" aria-pressed={on} className={on ? `on tone-${MODES[k].tone}` : ""} onClick={() => setMine((m) => [...m, i])}><span>{t}</span><em>{on ? MODES[k].name : "它在说哪一种？"}</em></button>; })}</div>
      <p className={`why-line4 ${show(step, 2)}`}>这些词都在说：谁来决定下一步</p>
      <div className={`risks4 ${show(step, 3)}`}><small>“最大的风险是什么”，先找哪一处没处理</small>{RISKS.map((r) => <span key={r}>{r}</span>)}</div>
    </Frame>
  );
}

/* ───────────── walk ───────────── */

const OPTS = [
  { k: "A", t: "The subagent's model is too small for contract language", at: 2, need: "题干得说它读不懂条款", real: "题干写的是读不完，额度用光了", ok: false },
  { k: "B", t: "The orchestrator does no review of its own", at: 2, need: "题干得说总调度该审却没审", real: "三类条款本来就该分给 subagent 审", ok: false },
  { k: "C", t: "A partial result is reported as complete, so unread attachments go unnoticed", at: 4, need: "题干得说读了一部分，报告却写全部", real: "读了两份，报告写着所有附件均已审阅", ok: true },
  { k: "D", t: "There is no second subagent to check the first one", at: 3, need: "题干得说缺人手复查", real: "复查的人看到的，还是那份写着全部审阅的报告", ok: false }
];
function WalkSlide() {
  const step = useStep("walk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const on = (o: (typeof OPTS)[number]) => mine.includes(o.k) || (isClassroom && step >= o.at);
  return (
    <Frame slideId="walk" eyebrow="讲解 · 英文题走一遍" title="最大的风险，逐项排" compact>
      <p className="stem-walk" data-clip>A contract-review orchestrator starts three subagents for payment, confidentiality, and liability clauses, then merges their reports. The liability subagent had five attachments, used up its token budget after two, and returned its findings with no note. The merged report says all attachments were reviewed. What is the greatest risk in this design?</p>
      <div className="flipo4">{OPTS.map((o) => { const open = on(o); return <button key={o.k} type="button" aria-pressed={open} className={open ? (o.ok ? "ok" : "out") : ""} onClick={() => setMine((m) => [...m, o.k])}><b>{o.k}</b><span>{o.t}</span><em>{open ? <>要选它，{o.need}<br />{o.ok ? "" : "可是"}{o.real}</> : "点开，看它要成立，题干得写什么"}</em></button>; })}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="步骤写得成清单吗？" today="拿一件手上的活，把步骤写成清单，看看写到第几行卡住"
    cards={[{ tone: "mint", name: "写得成", text: "代码定顺序，Claude 做每一步，每步单独测", icon: "check" }, { tone: "coral", name: "写不成", text: "才请 agent，让它边走边看，设轮数上限", icon: "search" }, { tone: "sky", name: "拆了多个", text: "状态、约束、留痕、汇总，挨个问", icon: "team" }]}
    links={[{ href: "https://www.anthropic.com/engineering/building-effective-agents", title: "Building effective agents", note: "官方文章 · 看 “Building blocks, workflows, and agents”" }, { href: "https://www.youtube.com/watch?v=mWvtOHlZM-I", title: "Tool, skill, or subagent?", note: "推荐观看 · Anthropic 官方 YouTube · 45:06" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ModesSlide key="modes" />, <LlmSlide key="llm" />, <SkillsSlide key="skills" />, <ListSlide key="list" />, <DriftSlide key="drift" />, <WideSlide key="wide" />, <CheckSlide key="check" />,
  <PatternsSlide key="patterns" />, <Check2Slide key="check2" />, <SplitSlide key="split" />, <PitsSlide key="pits" />, <SwallowSlide key="swallow" />, <FixSlide key="fix" />, <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />, <BloatSlide key="bloat" />, <TrapsSlide key="traps" />, <WalkSlide key="walk" />, <QuizPage key="quiz" title="圈出口风，再选" />, <WrapSlide key="wrap" />
];
