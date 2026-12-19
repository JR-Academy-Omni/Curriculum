import { type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverFan, Runner, Say, Sorter, Stage, Steps, Switch, Tabs, TryFix } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 7 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["目标", "标准", "已知信息", "输出格式"].map((text) => ({ text }))}><CoverFan items={["C-118 已标出", "C-119 已标出", "C-120 没标出"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">读到第 120 份，<br />标准不见了</h1>
        <p className="lead cover-in">拆给 subagent，<br />再选谁来跑循环</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一张<b>带交接说明的拆分图</b></p>
      </div>
    </Frame>
  );
}

/* 窗口：合同全文往里装，标准被挤没；换成清单就不会 */
const MARKS = [0, 1, 20, 60, 100, 120, 160, 200];
const WHY_TAUGHT = [{ split: false, read: 0 }, { split: false, read: 20 }, { split: false, read: 120 }, { split: false, read: 120 }, { split: true, read: 200 }, { split: true, read: 200 }];

function WhySlide() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step) ? WHY_TAUGHT[Math.min(step, 5)] : { split: false, read: 0 };
  const [own, setOwn] = useState<{ split: boolean; read: number } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const { split, read } = own ?? taught;
  const level = split ? 10 + read * 0.07 : Math.min(100, 6 + read * 0.5);
  const lost = !split && read >= 120;
  const next = MARKS.find((m) => m > read);
  return (
    <Frame slideId="why" eyebrow="盯着那张标准" title="两百份合同，往窗口里装" tone="night" compact>
      <div className="split mid d7-why">
        <div className="col">
          <Tabs names={["自己全读", "交给 subagent"]} now={split ? 1 : 0} pick={(i) => setOwn({ split: i === 1, read: 0 })} />
          <div className="row"><button type="button" className="big-btn run-btn" disabled={next === undefined} onClick={() => next !== undefined && setOwn({ split, read: next })}>{read < 5 ? "读一份" : "再读一批"}</button><b className="d7-count">{read} / 200</b></div>
          <p className="say" role="status">{read === 0 ? "点一下，读第一份" : lost ? "窗口满了，标准快看不见了" : split ? "只带回一张短清单" : "合同全文，都留在窗口里"}</p>
        </div>
        <div className={`d7-jar ${split ? "thin" : ""}`}><div className={`d7-rule ${lost ? "lost" : ""}`}>评判标准</div><i style={{ height: `${level}%` }} /></div>
      </div>
      <p className={`foot-line ${show(step, 5)}`}>拆，有两个理由：<span className="marker dark">隔离上下文</span>，和<span className="marker dark">并行</span></p>
    </Frame>
  );
}

const iso = (
  <Frame key="iso" slideId="iso" eyebrow="派出去，再收回来" title="subagent 隔开了什么" compact>
    <Runner slideId="iso" nodes={["主 agent", "交接说明", "subagent", "结论"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 1]]} tracks={[
      { name: "读一批合同", frames: [
        { on: 0, say: "主 agent 把第 1–70 份交出去", log: "task: 第 1–70 份，找风险条款" },
        { on: 2, say: "subagent 从空白开始，只认这份说明", tone: "warn" },
        { on: 2, say: "它自己一份份读，原文都留在它这边", log: "read C-001 … C-070" },
        { on: 3, say: "只把结论交回来", log: "C-017 · 第 9 条 · 自动续约三年", tone: "good" },
        { on: 0, say: "主线里多了几行，不是七十份全文", tone: "good" }
      ] },
      { name: "代价", frames: [
        { on: 1, say: "说明里没写的，它就是不知道", tone: "warn" },
        { on: 2, say: "每个 subagent 都花自己的 token", log: "tokens: 主线 + 每个 subagent", tone: "warn" },
        { on: 0, say: "总量不一定变少，有时更多", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* 并行：用时缩短，花费不缩；有依赖就退回去 */
const PARA = [
  { name: "一个人读", time: 100, cost: 100, t: "要等很久", c: "一大堆 token" },
  { name: "分 4 批", time: 28, cost: 102, t: "快不少", c: "差不多，略多" },
  { name: "分 8 批", time: 16, cost: 104, t: "更快", c: "差不多，略多" }
];
const PARA_TAUGHT = [{ w: 0, dep: false }, { w: 2, dep: false }, { w: 2, dep: false }, { w: 2, dep: true }, { w: 2, dep: false }];

function ParaSlide() {
  const step = useStep("para");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step) ? PARA_TAUGHT[Math.min(step, 4)] : { w: 0, dep: false };
  const [own, setOwn] = useState<{ w: number; dep: boolean } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const { w, dep } = own ?? taught;
  const stuck = dep && w > 0;
  const time = stuck ? 100 : PARA[w].time;
  return (
    <Frame slideId="para" eyebrow="两根条，看哪一根缩" title="同时读，省的是什么" tone="night" compact>
      <Tabs names={PARA.map((x) => x.name)} now={w} pick={(i) => setOwn({ w: i, dep })} />
      <div className="d7-bars">
        <div className="d7-bar"><span>用时</span><div className="d7-track"><i style={{ width: `${time}%` }} /></div><em>{stuck ? "排队，又变长了" : PARA[w].t}</em></div>
        <div className="d7-bar"><span>花费</span><div className="d7-track"><i className="cost" style={{ width: `${PARA[w].cost}%` }} /></div><em>{PARA[w].c}</em></div>
      </div>
      <div className="row"><Switch on={dep} onChange={(v) => setOwn({ w, dep: v })}>第二批要等第一批的结果</Switch></div>
      <Say>{stuck ? "批和批互相依赖，并行就没有意义了" : w === 0 ? "先点“分 4 批”" : "用时短了，花费一点没缩"}</Say>
    </Frame>
  );
}

const when = (
  <Frame key="when" slideId="when" eyebrow="你来判断" title="这件事，拆不拆？" compact>
    <Sorter slideId="when" at={4} bins={[{ id: "yes", name: "拆", note: "各干各的" }, { id: "no", name: "别拆", note: "要来回商量" }]} items={[
      { text: "80 份简历，每份挑出三条工作经历", bin: "yes", why: "互不相干，可以同时做" },
      { text: "和作者来回改一段文案，改三轮", bin: "no", why: "一步靠一步，拆开反而丢信息" },
      { text: "翻遍整个代码仓库，只要一句话：哪里在发邮件", bin: "yes", why: "读很多，主线只要一句结论" },
      { text: "前端和后端的字段名，要边写边对", bin: "no", why: "要一直对细节，别硬拆" },
      { text: "三个人同时改同一份文件的不同段落", bin: "no", why: "互相看不到，改完前后对不上" }
    ]} done="互不相干、原文很长：拆。要来回商量，或者改同一处：别拆" />
  </Frame>
);

const broke = (
  <Frame key="broke" slideId="broke" eyebrow="三个 subagent，一份文件" title="拆坏了，是什么样" tone="night" compact>
    <Runner slideId="broke" nodes={["任务", "第 8 条", "第 3 条", "合起来"]} follow={[[0, 0], [0, 1], [0, 3], [0, 4], [0, 5], [1, 2]]} tracks={[
      { name: "三个同时改", frames: [
        { on: 0, say: "目标：把合同模板改一版", log: "改第 8 条、第 3 条、第 12 条" },
        { on: 0, say: "三个 subagent，同时改同一个文件", log: "template.md ← A、B、C" },
        { on: 1, say: "A 把赔偿上限写成“不超过合同金额”", log: "A 第 8 条：上限 = 合同金额" },
        { on: 2, say: "B 同时把“合同金额”改成了“年费”", log: "B 第 3 条：合同金额 = 年费", tone: "warn" },
        { on: 3, say: "C 保存时写回整份文件，A 的改动被盖掉", log: "C: write(template.md)", tone: "bad" },
        { on: 3, say: "合起来，条文前后矛盾", log: "第 8 条的“合同金额”指什么？", tone: "bad" }
      ] },
      { name: "一个人改", frames: [
        { on: 2, say: "先把名词定义好", log: "第 3 条：合同金额 = 年费" },
        { on: 1, say: "再写赔偿，接着上一步", log: "第 8 条：上限 = 年费" },
        { on: 3, say: "三条互相对得上", log: "前后一致", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const PARTS = ["目标：找出风险条款", "标准：三种情况算风险", "已知信息：我方是采购方", "输出格式：每份一行", "不要做：不改合同，不给意见", "拿不准：标“待确认”，别猜"];
const HAND_OUT = [
  "“这批合同排版很整齐，条款也很完整。”",
  "“第 8 条的违约金好像有点高？”，可你没说过多少算高",
  "找出了条款，可它站在了供应商那一边",
  "内容都对，写成了六页散文，没法合并",
  "一边找一边顺手把条款改写了一版",
  "拿不准的那条，它悄悄判成了“没风险”"
];
const HAND_TAUGHT = [0, 1, 2, 3, 4, 5, 6, 6];

function HandoffSlide() {
  const step = useStep("handoff");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const n = isClassroom && Number.isFinite(step) ? HAND_TAUGHT[Math.min(step, 7)] : 0;
  const on = own ?? PARTS.map((_, i) => i < n);
  const first = on.findIndex((x) => !x);
  const all = first < 0;
  const out = all ? "C-208 · 第 8 条 · 无上限赔偿 · “乙方承担全部损失”\nC-209 · 第 12 条 · 待确认" : HAND_OUT[first];
  return (
    <Frame slideId="handoff" eyebrow="交接说明" title="一样一样加，看它交回什么" compact>
      <div className="split wide-l d7-hand">
        <div className="col center">{PARTS.map((part, i) => <Switch key={part} on={on[i]} onChange={(v) => setOwn(on.map((x, k) => (k === i ? v : x)))}>{part}</Switch>)}</div>
        <Stage tone={all ? "good" : "warn"}><div className="col pop-in" key={out}><p>subagent 交回来</p><b className="out">{out}</b>{all && <p>模型没换，换的是交接</p>}</div></Stage>
      </div>
    </Frame>
  );
}

const merge = (
  <Frame key="merge" slideId="merge" eyebrow="三批收回来，一批没到" title="没有结果，不等于没有风险" compact>
    <Runner slideId="merge" nodes={["派出去", "交回来", "清点", "合并"]} follow={[[0, 0], [0, 2], [0, 3], [1, 2], [1, 3], [1, 4], [1, 4]]} tracks={[
      { name: "直接合并", frames: [
        { on: 0, say: "三批派出去，各回一份清单", log: "批 1、批 2、批 3 ← 任务说明" },
        { on: 1, say: "批 1、批 3 按格式回来了", log: "批 1 ✓   批 3 ✓", tone: "good" },
        { on: 2, say: "批 2 被限流打断，什么也没回来", log: "批 2：无返回", tone: "warn" },
        { on: 3, say: "直接合并，写成“71–140 份没有风险”", log: "总结：71–140 无风险条款", tone: "bad" }
      ] },
      { name: "清点，重派，抽查", frames: [
        { on: 0, say: "三批派出去，说好每份合同回一行", log: "要求：每份一行" },
        { on: 1, say: "批 1、批 3 按格式回来", log: "批 1 ✓   批 3 ✓", tone: "good" },
        { on: 2, say: "清点：缺的是批 2，也就是 71–140 份", log: "missing: C-071 … C-140", tone: "warn" },
        { on: 2, say: "只把这一批重派", log: "retry: C-071 … C-140" },
        { on: 3, say: "抽查几行，对照原文，再合并", log: "spot-check C-088 ✓  C-103 ✓", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const CFG_LINES: CodeLine[] = [
  { t: "---" },
  { t: "name: contract-reviewer", k: 0 },
  { t: "description: Reviews supplier contracts for", k: 1 },
  { t: "  risk clauses. Use for any contract batch.", k: 1 },
  { t: "tools: Read, Grep, Glob", k: 2 },
  { t: "model: sonnet", k: 3 },
  { t: "---" },
  { t: "You review one batch of supplier contracts.", k: 4 },
  { t: "Flag only the risks named in the task.", k: 4 },
  { t: "Reply with one line per contract.", k: 4 },
  { t: "Mark unclear clauses as needs review.", k: 4 },
  { t: "Never edit a contract.", k: 4 }
];
const config = (
  <Frame key="config" slideId="config" eyebrow="拆分图落到代码" title="一份 subagent 的配置" tone="night" compact>
    <CodeLens slideId="config" offset={1} file=".claude/agents/contract-reviewer.md" lines={CFG_LINES} notes={[
      { title: "name：它的名字", text: "必填。主 agent 和你都靠它点名。" },
      { title: "description：什么时候用它", text: "必填。主 agent 靠这一段决定派不派活。" },
      { title: "tools：它手里有什么", text: "这里只读。不写就继承全部，给了 Bash 就能改文件。" },
      { title: "model：可选", text: "别名、完整 ID 或 inherit。不写，通常跟着主线。" },
      { title: "prompt：常驻的规矩", text: "每次都一样的写这里，每批不同的放任务说明。" }
    ]} />
  </Frame>
);

const RT = [
  { name: "自己写循环", line: "循环、工具、进程，全是你的代码", facts: ["Messages API，一次请求一次回应", "模型回 tool_use，你的代码去执行", "tool runner（beta）能替你转循环"] },
  { name: "Agent SDK", line: "把 Claude Code 的 agent 当库来用", facts: ["自带读写文件、跑命令的内置工具", "自带权限、会话、hooks、subagents", "Python、TypeScript，进程在你这边"] },
  { name: "Managed Agents", line: "Anthropic 托管 agent 的循环", facts: ["你定义 agent、选环境、收事件", "适合跑几分钟到几个小时的任务", "目前是 beta"] }
];
const RT_TAUGHT = [0, 0, 0, 1, 2, 2];

function RuntimeSlide() {
  const step = useStep("runtime");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? RT_TAUGHT[Math.min(step, 5)] : 0);
  return (
    <Frame slideId="runtime" eyebrow="三种方式" title="循环，谁来跑" compact>
      <Tabs names={RT.map((r) => r.name)} now={now} pick={setOwn} />
      <Stage><div key={now} className="pop-in"><b>{RT[now].line}</b><ul className="d7-facts">{RT[now].facts.map((f) => <li key={f}>{f}</li>)}</ul></div></Stage>
    </Frame>
  );
}

const WHO_ROWS = [
  { q: "谁转循环", cells: [["你的代码", 0], ["SDK 现成的", 1], ["Anthropic 托管", 2]] },
  { q: "谁执行工具", cells: [["你的函数", 0], ["内置，在你环境", 1], ["沙箱：云端或自家", 2]] },
  { q: "进程在哪", cells: [["你的环境", 0], ["你的环境", 0], ["循环在平台，沙箱可选", 2]] },
  { q: "会话存哪", cells: [["你自己存", 0], ["你机器上的文件", 0], ["服务端，直到删除", 2]] }
] as const;

function WhoSlide() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? Math.min(Math.max(step - 1, 0), 3) : 0);
  return (
    <Frame slideId="who" eyebrow="点一行，看三种答案" title="谁管什么" tone="night" compact>
      <div className="d7-mx">
        <div className="d7-mx-row head"><span /><b>自己写循环</b><b>Agent SDK</b><b>Managed Agents</b></div>
        {WHO_ROWS.map((row, i) => (
          <button key={row.q} type="button" className={`d7-mx-row ${now === i ? "on" : ""}`} aria-pressed={now === i} onClick={() => setOwn(i)}>
            <span>{row.q}</span>{row.cells.map(([text, kind], c) => <b key={c} className={kind === 2 ? "theirs" : ""}>{text}</b>)}
          </button>
        ))}
      </div>
      <Say>{["循环：三种各管各的", "工具：沙箱可以放在自己机器上", "进程：只有托管这一种，循环不在你手里", "会话：留在谁手里，谁就要负责"][now]}</Say>
    </Frame>
  );
}

const MG = [
  { name: "云端沙箱", title: "默认环境：Anthropic 管", text: "预装常用软件包，能联网。读写文件、跑命令、搜索网页。没人运维，选它最省事。" },
  { name: "自己的沙箱", title: "self-hosted sandbox", text: "循环还是 Anthropic 在跑，工具执行放在你自己的基础设施上。为合规，或数据必须留在某处。" },
  { name: "会话数据", title: "存在服务端，直到你删除", text: "历史、沙箱状态和产出都保留。目前不适用零数据保留，也不在 HIPAA BAA 范围内。" },
  { name: "beta", title: "managed-agents-2026-04-01", text: "请求要带这个 beta 请求头，官方 SDK 会自动带上。beta 期间行为可能调整。" }
];
const MG_TAUGHT = [0, 0, 1, 2, 3];

function ManagedSlide() {
  const step = useStep("managed");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? MG_TAUGHT[Math.min(step, 4)] : 0);
  return (
    <Frame slideId="managed" eyebrow="考试里的约束，多半落在这里" title="Managed Agents 的四个细节" compact>
      <Tabs names={MG.map((m) => m.name)} now={now} pick={setOwn} />
      <Stage tone={now === 3 ? "warn" : undefined}><div key={now} className="pop-in"><b>{MG[now].title}</b><p>{MG[now].text}</p></div></Stage>
    </Frame>
  );
}

const CN = [
  { need: "每一步都要按公司规矩审批、记日志", pick: "自己写循环", why: "循环在你手里，想在哪一步停、记什么，都由你定。", other: "Agent SDK 有 hooks 和权限，也能做；规矩细到每一步，自己写最直接。" },
  { need: "工具和数据不能离开自己的机器", pick: "Agent SDK", why: "现成的循环，进程跑在你自己的环境里。", other: "循环可以托管时，Managed Agents 配自己的沙箱也行。" },
  { need: "没人运维，任务要跑几个小时", pick: "Managed Agents", why: "循环和默认云端沙箱，都由平台来管。", other: "自己写循环，得先造队列、重试和状态保存。" },
  { need: "只要一次问答，不需要工具", pick: "直接调 Messages API", why: "一次请求，一次回应，不需要 agent 循环。", other: "Agent SDK 和 Managed Agents 都是杀鸡用牛刀。" },
  { need: "必须是 Python 进程，嵌进现有应用", pick: "Agent SDK", why: "它是个库，直接在你的 Python 程序里调用。", other: "Managed Agents 的循环不在你的进程里。" }
];

function ConstraintsSlide() {
  const { now, pick } = useFollow("constraints", 5, 1);
  return (
    <Frame slideId="constraints" eyebrow="点一条约束，看它指向谁" title="挑硬约束，又最省事的" tone="night" compact>
      <div className="split wide-r">
        <div className="col center d7-cn-list">{CN.map((c, i) => <button key={c.need} type="button" className={`d7-cn ${i === now ? "on" : ""}`} aria-pressed={i === now} onClick={() => pick(i)}>{c.need}</button>)}</div>
        <Stage><div className="col pop-in" key={now}><p>选这一种</p><b className="d7-pick">{CN[now].pick}</b><p>{CN[now].why}</p><p className="d7-other">{CN[now].other}</p></div></Stage>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来修" compact>
      <ExamQuestion practiceId="suppliers"
        en="A research agent reads 50 full annual reports into its main context. After about 20 suppliers it stops following the scoring criteria. Which change addresses this most directly?"
        zh="研究 agent 把 50 份年报全文读进主上下文。读到第 20 家左右，就不按评分标准来了。哪个改法最直接？"
        options={[
          { en: "Repeat the scoring criteria after every single report it reads.", zh: "每读一份，就把评分标准重复一遍。", outcome: "wrong:repeat" },
          { en: "Switch to a model with a larger context window.", zh: "换一个上下文窗口更大的模型。", outcome: "wrong:window" },
          { en: "Give each report to a subagent that gets the criteria and returns a short summary.", zh: "每份交给一个 subagent，写明标准，只带回短摘要。", outcome: "correct" },
          { en: "Ask the user to split the request into several smaller questions before starting.", zh: "让用户先把问题拆成几个小问题。", outcome: "wrong:user" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  const step = useStep("demo");
  const lines = [["目标", "找出这批合同里的风险条款", 2], ["标准", "无上限赔偿、单方解约、自动续约超过一年", 2], ["已知信息", "我方是采购方", 3], ["输出格式", "每份一行：编号、位置、类型、原文", 3], ["不要做", "不改合同，不给法律意见", 4], ["拿不准", "标成“待确认”，不要猜", 4]] as const;
  return (
    <Frame slideId="demo" eyebrow="老师画一张" title="200 份合同，找出风险条款" compact>
      <div className="split wide-r">
        <div className="tree">
          <div className={`tree-top g-coral ${lift(step, 1)}`}><b>主 agent</b><span>分合同，收结果，写总结</span></div>
          <svg viewBox="0 0 560 90" aria-hidden className={step >= 1 ? "" : "pending"}><path d="M280 0 V34 M90 90 V34 H470 V90 M280 34 V90" /></svg>
          <div className={`tree-kids ${lift(step, 1)}`}>{["1–70", "71–140", "141–200"].map((t) => <div key={t} className="g-sky"><b>{t}</b><span>只带清单</span></div>)}</div>
          <p className={`d7-merge-note ${show(step, 5)}`}>收回来：按批清点，缺哪批重派哪批，再抽查</p>
        </div>
        <ol className="lines d7-lines">{lines.map(([k, v, at]) => <li key={k} className={step >= at ? "rise" : "pending"}><span>{k}</span><b>{v}</b></li>)}</ol>
      </div>
      <p className={`foot-line ${show(step, 6)}`}>它们之间要对细节吗？不用。<span className="marker">那就拆</span></p>
    </Frame>
  );
}

/* 考题：四个选项，点开看原因；课堂里跟着老师的讲解走 */
type Opt = { t: string; ok: boolean; why: string };

function ExamPick({ slideId, eyebrow, title, ask, opts, taught, children }: {
  slideId: string; eyebrow: string; title: string; ask: string; opts: Opt[]; taught: number[]; children: (sel: number, step: number) => ReactNode;
}) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : -1);
  return (
    <Frame slideId={slideId} eyebrow={eyebrow} title={title} compact>
      {children(sel, step)}
      <p className="d7-ask">{ask}</p>
      <div className="d7-opts">{opts.map((o, i) => (
        <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{"ABCD"[i]}</b><span>{o.t}</span></button>
      ))}</div>
      <p className="d7-reason" role="status">{sel >= 0 ? opts[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const EX1_OPTS: Opt[] = [
  { t: "Switch each subagent to a more capable model", ok: false, why: "判断也许更细，可没人说过什么算崩溃，各判各的。" },
  { t: "Say what counts as a crash in each handoff", ok: true, why: "对。缺的是标准，写上去，四批用同一把尺子。" },
  { t: "Paste the main agent's whole conversation into each one", ok: false, why: "窗口被塞满，隔离就白做了，对话里也不一定有标准。" },
  { t: "Add a fifth subagent that re-reads every review", ok: false, why: "多一个人，只是多一份各凭理解的结论。" }
];
const EX2_OPTS: Opt[] = [
  { t: "Managed Agents with the default cloud sandbox", ok: false, why: "循环和沙箱都在 Anthropic 那边，不在你的服务里。" },
  { t: "A hand-written Messages API loop with a tool runner", ok: false, why: "能做，可文件、命令、权限都得自己写，不是最省事。" },
  { t: "The Agent SDK, called from the Python service", ok: true, why: "对。它是库，自带内置工具、权限和 hooks，跑在你的进程里。" },
  { t: "Claude Code in a terminal, run by hand", ok: false, why: "给日常交互用的，没法嵌进一个运行中的服务。" }
];

const exam1 = (
  <ExamPick key="exam1" slideId="exam1" eyebrow="拆分图找缺口" title="交接里，缺了什么？" taught={[-1, -1, -1, -1, 0, 2, 1]} opts={EX1_OPTS}
    ask="Four subagents sort 400 app reviews for crash reports, and their results disagree. What is missing from the handoff?">
    {(sel, step) => (
      <div className="d7-x-mat">
        <ul className="d7-x-card">
          <li><span>目标</span><b>找出提到崩溃的评论</b></li>
          <li className={`gap ${sel === 1 || (Number.isFinite(step) && step >= 6) ? "on" : ""}`}><span>标准</span><b>{sel === 1 || (Number.isFinite(step) && step >= 6) ? "什么算崩溃？" : "　"}</b></li>
          <li><span>已知信息</span><b>iOS 版本 4.2</b></li>
          <li><span>输出格式</span><b>每条评论一行</b></li>
        </ul>
        <ul className="d7-x-card warn">
          <li><span>批 1</span><b>把“卡顿”算成崩溃</b></li>
          <li><span>批 2</span><b>只算闪退</b></li>
          <li><span>合起来</span><b>对不上</b></li>
        </ul>
      </div>
    )}
  </ExamPick>
);

const exam2 = (
  <ExamPick key="exam2" slideId="exam2" eyebrow="运行方式，看约束" title="五条要求，选谁？" taught={[-1, -1, 0, 1, 3, 2]} opts={EX2_OPTS}
    ask="A team wants a ready-made agent loop inside its own Python service, on its own servers. Which approach fits best?">
    {() => (
      <div className="d7-chips">{["现成的 Python 服务", "内置读写文件和命令", "权限确认和 hooks", "跑在自己的服务器", "不想自己写循环"].map((c, i) => <span key={c} style={{ animationDelay: `${i * 0.06}s` }}>{c}</span>)}</div>
    )}
  </ExamPick>
);

const practice = (
  <Steps key="practice" practiceId="split-map" title="你的交接说明" file="CCDV-F Day 7 · 拆分图的交接说明"
    teacher={["原文太长，别挤进主线；互不相干，可以同时做", "找出这批合同里的风险条款", "无上限赔偿、单方解约、自动续约超过一年", "每份一行：编号、条款位置、风险类型、原文一句", "不改合同；拿不准的标成“待确认”，不要猜", "记下缺的是哪一批，只重派这一批", "Agent SDK"]}
    foot="找个不了解背景的人读一遍"
    steps={[
      { kind: "multi", label: "为什么拆", ask: "哪些是拆给 subagent 的正当理由？", outcome: "wrong:why", hint: "只有两个算数", options: [{ text: "原文太长，别挤进主线", ok: true }, { text: "拆开看着更专业", ok: false }, { text: "互不相干，可以同时做", ok: true }, { text: "agent 越多越聪明", ok: false }] },
      { kind: "write", label: "目标", ask: "你要它做成什么事？", like: "比如：找出这批合同里的风险条款", hint: "写一句能判断做没做完的话" },
      { kind: "write", label: "标准", ask: "什么算，什么不算？", outcome: "wrong:criteria", like: "比如：无上限赔偿、单方解约、自动续约超过一年，算风险", hint: "写具体一点，带个例子", min: 10 },
      { kind: "write", label: "输出格式", ask: "交回来长什么样？", outcome: "wrong:format", like: "比如：每份一行，合同编号、条款位置、风险类型、原文一句", hint: "几行？每行哪几项？", min: 8 },
      { kind: "write", label: "不要做，拿不准", ask: "它不能做什么？拿不准时怎么报告？", outcome: "wrong:limits", like: "比如：不改合同；拿不准的标成“待确认”，不要猜", hint: "两样都要写", min: 8 },
      { kind: "pick", label: "缺了一批", ask: "有一批没有交回来。主 agent 先做什么？", outcome: "wrong:merge", hint: "没有结果，不等于没有风险", options: [{ text: "按回来的写总结，缺的当作没有风险", ok: false }, { text: "记下缺的是哪一批，只重派这一批", ok: true }, { text: "让别的 subagent 猜一猜", ok: false }] },
      { kind: "pick", label: "谁来跑循环", ask: "合同不能离开公司的机器，又想要现成的循环。选谁？", outcome: "wrong:run", hint: "两条约束都要满足", options: [{ text: "默认的 Managed Agents", ok: false }, { text: "Agent SDK", ok: true }, { text: "每人在浏览器里贴合同", ok: false }] }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="一段 trace" title="换了三次模型，还是不对" compact>
    <div className="d7-trace">
      <code>model: haiku → sonnet → opus</code>
      <code className="hot">task: "Review these files."</code>
      <code>result: "排版很整齐，条款很完整。"</code>
    </div>
    <TryFix slideId="traps" at={3} start={{ title: "还是答非所问", text: "交回来的话，和你要的对不上。" }} fixes={[
      { label: "换成更强的模型", title: "还是答非所问", text: "它读到的，依然只有那一句 Review these files。" },
      { label: "再换一个，开到最高档", title: "还是答非所问", text: "模型换了，说明没换，它仍然不知道要找什么。" },
      { label: "同一个任务，多跑几次", title: "跑几次都一样", text: "每次读到的都是同一句话，答案只是换着花样跑偏。" },
      { label: "看 task 那一行，补交接", good: true, title: "补齐就对了", text: "目标、标准、已知信息、格式，再加不要做的和拿不准的。原来的模型多半就够用。" }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["两个理由", "交接写全", "看约束"]} links={[
    { name: "Using subagents effectively", from: "Claude Academy", note: "10 分钟", url: "https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively" },
    { name: "Agent SDK overview", from: "Claude Code 文档", note: "看那张对比表", url: "https://code.claude.com/docs/en/agent-sdk/overview" },
    { name: "Claude Managed Agents overview", from: "Claude 平台文档", note: "看 How it works", url: "https://platform.claude.com/docs/en/managed-agents/overview" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, iso, <ParaSlide key="para" />, when, broke, <HandoffSlide key="handoff" />, merge, config, <RuntimeSlide key="runtime" />,
  <WhoSlide key="who" />, <ManagedSlide key="managed" />, <ConstraintsSlide key="constraints" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, exam1, exam2, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
