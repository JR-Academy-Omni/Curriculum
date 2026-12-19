import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow, useOpened, CopyButton, teacherReply } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, Highlighted, lift, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Sorter, Switch, Tabs } from "./play";

/** The part the teacher has reached; on its own (no classroom) `own` or the first part is shown. */
const taughtAt = <T,>(list: T[], step: number): T => list[Math.min(Number.isFinite(step) ? step : list.length - 1, list.length - 1)];

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 6 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["步骤固定", "要留记录", "出错很贵", "看情况再说"].map((text) => ({ text }))}><CoverSlab big={<>怎么还不<br />上 agent？</>} stamp="产品经理在群里问" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先做成 agent<br />再改回来</h1>
        <p className="lead cover-in">理赔收件箱，<br />一步步拆给你看</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：理赔系统的<b>最终样子</b></p>
      </div>
    </Frame>
  );
}

/* 同一笔理赔：一次调用、workflow 走同一条路，agent 每次自己选 */
const SPOTS = [["收到来件", 60, 190], ["读材料", 330, 70], ["查保单", 330, 310], ["估损金额", 640, 70], ["补材料", 640, 310], ["付款", 930, 190]] as const;
const ROUTES = [[0, 5], [0, 1, 2, 3, 5]];
const FREE = [[0, 1, 2, 3, 5], [0, 1, 3, 5], [0, 1, 4, 1, 2, 3, 5], [0, 2, 1, 3, 4, 3, 5]];
const MODES = ["一次调用：一步", "Workflow：代码定", "Agent：模型定"];

function WhoSlide() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<number | null>(null);
  const [own, setOwn] = useState<number | null>(null);
  const now = mode ?? (isClassroom ? taughtAt([0, 1, 2, 2, 2], step) : 0);
  const runs = own ?? (isClassroom && step >= 3 ? 1 : 0);
  const path = now === 2 ? FREE[runs % FREE.length] : ROUTES[now === 0 ? 0 : 1];
  const d = path.map((n, i) => `${i ? "L" : "M"}${SPOTS[n][1] + 85} ${SPOTS[n][2] + 45}`).join(" ");
  const skipped = now === 2 && !path.includes(2);
  return (
    <Frame slideId="who" eyebrow="同一笔理赔，走三遍" title="下一步，谁来定？" tone="night" compact>
      <div className="who-top"><Tabs names={MODES} now={now} pick={(i) => { setMode(i); setOwn(0); }} /><button type="button" className="big-btn run-btn" onClick={() => setOwn(runs + 1)}>跑一次</button></div>
      <svg className={`roads m${now}`} viewBox="0 0 1110 420" role="img" aria-label={path.map((n) => SPOTS[n][0]).join("，")}>
        <path key={`${now}-${runs}`} d={d} pathLength={1} />
        {SPOTS.map(([name, x, y], i) => <g key={name} className={path.includes(i) ? "hit" : ""}><rect x={x} y={y} width={170} height={90} rx={45} /><text x={x + 85} y={y + 57}>{name}</text></g>)}
      </svg>
      <p className="foot-line">{now === 2 ? <>第 {runs + 1} 次：{path.map((n) => SPOTS[n][0]).join(" → ")}{skipped && <span className="marker dark"> 没查保单</span>}</> : now === 1 ? <>第 {runs + 1} 次：<span className="marker dark">还是同一条路</span></> : <>就一步：材料交给 Claude，写出摘要</>}</p>
    </Frame>
  );
}

/* 各自付出什么 */
const COSTS = [
  { tab: "花费和时延", a: "这笔查两下就够，那笔绕好几圈。花多少钱、等多久，跟着步数浮动", w: "走几步是写好的。一笔大概多少钱、等多久，上线前能估" },
  { tab: "出错怎么查", a: "翻整条 trace：每一轮看到什么、调了什么工具、为什么这么走", w: "顺着固定的路往下看，哪一步的输出不对，一眼定位" },
  { tab: "同一封，两次", a: "两次可能走不同的路。测过一次没问题，不代表下一次也没问题", w: "同样的输入，同一条路，测过就是测过" },
  { tab: "没预料的情况", a: "能自己想办法绕过去，只是步数没有定数", w: "来了一封手写信的照片，流程里没有这一支，就卡住" }
];

function CostSlide() {
  const { now, pick } = useFollow("cost", COSTS.length, 0);
  const c = COSTS[now];
  return (
    <Frame slideId="cost" eyebrow="两边都有账" title="各自付出什么？" compact>
      <Tabs names={COSTS.map((x) => x.tab)} now={now} pick={pick} />
      <div className="vs" key={now}>
        <div className="vs-card g-coral rise"><b>Agent</b><p>{c.a}</p></div>
        <div className="vs-card g-sky rise"><b>Workflow</b><p>{c.w}</p></div>
      </div>
      <Say>{now === 3 ? "workflow 不会变通，只会认认真真地卡住" : "没有哪边是白拿好处的"}</Say>
    </Frame>
  );
}

const NEEDS = [
  { name: "一句话摘要", level: 0, why: "老周的邮件整段交给 Claude，一次写出摘要，不需要流程" },
  { name: "标准理赔", level: 1, why: "读材料、核保单、估损、分流、付款：顺序固定，归代码管" },
  { name: "可疑理赔", level: 2, why: "先查什么，要看上一步查到什么，没法提前写成流程" }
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

/* workflow 常见的几种走法 */
const PATTERNS = [
  { name: "串起来", cols: [["读材料"], ["提取字段"], ["写摘要"]], say: "前一步的输出交给后一步，每一步都好检查" },
  { name: "按条件分流", cols: [["分类来件"], ["车险流程", "医疗险流程", "财产险流程"]], say: "分类交给 Claude，走哪条路由代码按结果选" },
  { name: "并行再汇总", cols: [["照片估损", "保单核对", "历史理赔"], ["汇总"]], say: "三件事互不依赖，同时做，最后合到一起" },
  { name: "不过就打回", cols: [["写赔付说明"], ["按清单检查"], ["通过，交出"]], say: "对不上就退回重写，还要设次数上限", back: "不过：带着问题退回重写" }
];

function PatternsSlide() {
  const { now, pick } = useFollow("patterns", PATTERNS.length, 1);
  const [runs, setRuns] = useState(0);
  const p = PATTERNS[now];
  return (
    <Frame slideId="patterns" eyebrow="常见的走法" title="线路怎么走？" tone="night" compact>
      <div className="who-top"><Tabs names={PATTERNS.map((x) => x.name)} now={now} pick={(i) => { pick(i); setRuns(0); }} /><button type="button" className="big-btn run-btn" onClick={() => setRuns(runs + 1)}>走一遍</button></div>
      <div className="pat-flow" key={`${now}-${runs}`}>
        {p.cols.map((col, i) => (
          <div key={i} className="pat-col" style={{ "--i": i } as React.CSSProperties}>
            {i > 0 && <span className="pat-arrow" aria-hidden>→</span>}
            <div className="pat-stack">{col.map((box) => <div key={box} className="pat-box">{box}</div>)}</div>
          </div>
        ))}
      </div>
      {"back" in p && <p className="pat-back">↩ {p.back}</p>}
      <Say className="pat-say">{p.say}</Say>
    </Frame>
  );
}

/* workflow 里面放一小块 agent */
const OUTER = ["读材料", "查保单", "估损", "判断", "调查", "付款"];
const LIMITS = [
  { name: "最多几轮", note: "到了轮数就停，把已经查到的交回来" },
  { name: "预算封顶", note: "花费到了上限就停，不会越查越贵" },
  { name: "只读工具", note: "只能查历史理赔、修理厂记录，不能付款、不能改单" }
];

function InsideSlide() {
  const step = useStep("inside");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  const [lim, setLim] = useState(0);
  const open = own ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="inside" eyebrow="边界由代码画" title="外面定死，里面放一小块" compact>
      <div className="ins-chain">{OUTER.map((name) => name === "调查"
        ? <button key={name} type="button" className={`ins-step agent ${open ? "open" : ""}`} aria-expanded={open} onClick={() => setOwn(!open)}>调查<i>{open ? "收起" : "点开"}</i></button>
        : <div key={name} className="ins-step">{name}</div>)}</div>
      {open ? (
        <div className="ins-panel pop-in">
          <div className="ins-tools"><b>小 agent 自己挑查什么</b><span>历史理赔</span><span>修理厂报价</span><span>照片拍摄信息</span></div>
          <div className="ins-limits"><Tabs names={LIMITS.map((l) => l.name)} now={lim} pick={setLim} /><p role="status">{LIMITS[lim].note}</p></div>
        </div>
      ) : <Say>外面的路是代码写死的。点开“调查”，看里面</Say>}
    </Frame>
  );
}

function SignalsSlide() {
  return (
    <Frame slideId="signals" eyebrow="题干里的信号" title="听到这句话，往哪边走？" compact>
      <Sorter slideId="signals" at={4} bins={[{ id: "w", name: "Workflow", note: "代码定下一步" }, { id: "a", name: "Agent", note: "模型定下一步" }]} items={[
        { text: "“做错一次，赔得很惨”", bin: "w", why: "出错贵，要可预测、好测试" },
        { text: "“每一步都要留下记录，供审计”", bin: "w", why: "要审计，路径就得固定" },
        { text: "“一步都不能跳”", bin: "w", why: "不能跳，就别让模型决定跳不跳" },
        { text: "“来件千奇百怪，没法每种都写一支”", bin: "a", why: "输入变化大，要临场判断" },
        { text: "“下一步查什么，取决于刚查到什么”", bin: "a", why: "路径依赖中间结果，没法事先画好" },
        { text: "“每天两千份，做法一模一样”", bin: "w", why: "步骤固定，可能一次调用就够" }
      ]} done="固定、留痕、怕出错：代码定。看情况：模型定" />
    </Frame>
  );
}

function AuditSlide() {
  return (
    <Frame slideId="audit" eyebrow="日志不等于保证" title="agent 也能记日志，为什么还选 workflow？" compact>
      <Runner slideId="audit" nodes={["读材料", "查保单", "估损", "付款"]}
        follow={[[0, 0], [0, 2], [0, 3], [1, 1], [1, 3]]}
        tracks={[
          { name: "agent + 日志", frames: [
            { on: 0, say: "它先读了材料", log: "read_claim ok" },
            { on: 2, say: "接着直接去估损了", log: "estimate_damage 4,800" },
            { on: 3, say: "付了款，日志写得整整齐齐", log: "pay_claim done", tone: "bad" },
            { on: 1, say: "翻日志才发现：查保单那一步根本没出现", log: "（没有 check_policy）", tone: "warn" }] },
          { name: "workflow", frames: [
            { on: 0, say: "读材料，代码调用", log: "read_claim ok" },
            { on: 1, say: "查保单是代码里的一行，没执行就到不了下一步", log: "check_policy ok" },
            { on: 2, say: "估损", log: "estimate_damage 4,800" },
            { on: 3, say: "每一步都经过了，才会走到付款", log: "pay_claim done", tone: "good" }] }
        ]} />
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
  { id: "tag", need: "每天早上，给昨天的工单按紧急程度打标签", pick: "一次调用 + 批量", why: "每张工单做法一样，出错也不贵" },
  { id: "incident", need: "帮研发查线上故障：日志、监控、发布记录", pick: "agent", why: "先看哪个，取决于查到什么。设最大轮数，工具只读" },
  { id: "join", need: "新员工入职：开账号、发邮件、拉进群", pick: "workflow", why: "步骤固定，开账号还有后果，不让模型决定开不开" }
];

function DemoSlide() {
  const { isOpen, toggle } = useOpened("demo");
  return (
    <Frame slideId="demo" eyebrow="老师来判断" title="先猜，再点开看" tone="night" compact>
      <div className="cases">{CASES.map((c, i) => {
        const open = isOpen(c.id, i + 1);
        return <button key={c.id} type="button" className={`case ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(c.id)}><b>{c.need}</b>{open ? <span className={`g-${["mint", "sunshine", "sky"][i]} pop-in`}><em>{c.pick}</em>{c.why}</span> : <i>你猜是哪种？</i>}</button>;
      })}</div>
    </Frame>
  );
}

/* 选了 agent，要一起交的四样 */
const BOUNDS = [
  { id: "stop", name: "终止条件和轮数", note: "Claude 说查完了就停，到了轮数上限也停" },
  { id: "budget", name: "预算", note: "轮数管步数，预算管总价，两个互相补位" },
  { id: "tools", name: "工具权限", note: "调查只需要读，就只给读的工具，不给付款" },
  { id: "human", name: "人工确认点", note: "拒赔、大额付款这类不好撤回的，人看一眼再放行" }
];

function BoundsSlide() {
  const { isOpen, toggle } = useOpened("bounds");
  return (
    <Frame slideId="bounds" eyebrow="选了 agent，就要交这四样" title="边界跟着决定一起交付" compact>
      <div className="bd-grid">{BOUNDS.map((b, i) => {
        const open = isOpen(b.id, i + 1);
        return <button key={b.id} type="button" className={`bd-card g-${["sky", "mint", "sunshine", "bubblegum"][i]} ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(b.id)}><b>{b.name}</b><span>{open ? b.note : "点开看"}</span></button>;
      })}</div>
      <p className="bd-eval">评估怎么做，也在交付清单上</p>
    </Frame>
  );
}

/* 考试怎么考：英文需求题 */
const EXAM_STEM = "A retailer wants a system that runs every night. It pulls the day's warehouse receipts and shipments, compares them with the inventory ledger using fixed rules, and writes a one-line explanation for each mismatch for the morning team. Finance requires that every run applies the same checks in the same order. Which design should the team choose?";
const EXAM_ZH = "零售商要做一套每晚运行的系统：取出当天仓库的入库和出库记录，按固定规则和库存账本对账，再给每处差异写一句说明，供早班团队查看。财务要求每次都用同样的检查、同样的顺序。团队该选哪种设计？";
const MARKS = ["every night", "fixed rules", "one-line explanation", "same checks in the same order"];
const MARK_NOTES = [["every night", "每晚跑，没人盯着"], ["fixed rules", "规则固定"], ["same checks in the same order", "检查和顺序每次一样"], ["one-line explanation", "唯一要语言能力的地方"]];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  const [zh, setZh] = useState(false);
  const on = own ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="exam" eyebrow="一道需求题，先划信号词" title="哪些词在指路？" compact>
      <p className="exm-stem">{zh ? EXAM_ZH : <Highlighted text={EXAM_STEM} marks={MARKS} on={on} />}</p>
      <div className="exm-notes">{on && MARK_NOTES.map(([k, v]) => <span key={k} className="pop-in"><code>{k}</code>{v}</span>)}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(!on)}>{on ? "收起信号词" : "划信号词"}</button><button type="button" className="big-btn ghost" onClick={() => setZh(!zh)}>{zh ? "English" : "看中文"}</button></div>
    </Frame>
  );
}

const OPTS = [
  { t: "A single Claude call that receives every record and returns the mismatches.", ok: false, why: "数据在两个系统里，要有代码去取。对账又是确定的算术，用代码比用模型稳，也保证每次一致" },
  { t: "A fixed workflow: code fetches and compares the records, and Claude writes each explanation.", ok: true, why: "代码取数、对账，只有写说明用 Claude。顺序固定，每晚一致，哪一步出问题都好单独查" },
  { t: "An agent with query tools that decides each night which checks to run.", ok: false, why: "检查是固定的，用不着模型临场挑。而且财务要同样的顺序，agent 这晚先查这个、下晚先查那个" },
  { t: "A team of agents, one per warehouse, coordinated by an orchestrator.", ok: false, why: "在 agent 之上又叠了一层，成本和排查难度都往上加，需求里没有哪处需要" }
];
const OPT_TAUGHT = [0, 2, 3, 1, 1];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const sel = own ?? (isClassroom ? taughtAt(OPT_TAUGHT, step) : -1);
  return (
    <Frame slideId="options" eyebrow="同一份需求，四个选项" title="一个个点开看" compact>
      <p className="exm-ask">Which design should the team choose?</p>
      <div className="exm-opts">{OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={`${sel === i ? (o.ok ? "yes" : "no") : ""}`} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{"ABCD"[i]}</b>{o.t}</button>)}</div>
      <p className="exm-why" role="status">{sel >= 0 ? OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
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

/* 三份设计稿，你批一句 */
const DRAFTS = [
  { id: "cool", title: "设计稿一", body: "理赔收件箱整个做成 agent。理由：agent 更高级。",
    notes: [{ t: "很好，agent 能适应以后的变化", ok: false }, { t: "高级不是理由，先用简单的做基线", ok: true }], why: "能用简单的却上了复杂的，考试里就是错。测试和审计还更难" },
  { id: "model", title: "设计稿二", body: "流水线每一步都调 Claude，所以叫它 agent 系统。",
    notes: [{ t: "路径是代码写的，它是 workflow", ok: true }, { t: "调用多，就算 agent", ok: false }], why: "看谁定下一步。调十次模型，路径还是代码定的" },
  { id: "open", title: "设计稿三", body: "调查是开放任务，不设轮数和预算，查到底。",
    notes: [{ t: "开放任务不该设限，否则查不全", ok: false }, { t: "越开放，越要设上限", ok: true }], why: "没有上限的 agent，遇到查不出结果的案子会一直查" }
];

function TrapsSlide() {
  const { isOpen } = useOpened("traps");
  const [picks, setPicks] = useState<Record<string, number>>({});
  return (
    <Frame slideId="traps" eyebrow="你来当审稿人" title="三份设计稿，批一句" tone="night" compact>
      <div className="dr-grid">{DRAFTS.map((d, i) => {
        const right = d.notes.findIndex((n) => n.ok);
        const picked = picks[d.id] ?? (isOpen(d.id, i + 1) ? right : undefined);
        return (
          <section key={d.id} className="dr-card">
            <h2>{d.title}</h2><p className="dr-body">{d.body}</p>
            <div className="dr-notes">{d.notes.map((n, j) => <button key={n.t} type="button" data-a={import.meta.env.DEV ? (n.ok ? "1" : "0") : undefined} className={picked === j ? (n.ok ? "yes" : "no") : ""} onClick={() => setPicks({ ...picks, [d.id]: j })}>{n.t}</button>)}</div>
            <p className="dr-why" role="status">{picked === undefined ? "挑一句批语" : picked === right ? `批对了。${d.why}` : "再想想，这句批语把问题放过了"}</p>
          </section>
        );
      })}</div>
    </Frame>
  );
}

/* 收尾：把这套系统画出来 */
const BLOCKS = [
  { name: "读来件", sub: "Claude 读", why: "邮件和照片五花八门，读懂它是 Claude 的活。读完交给下一步，走哪条路不归它管" },
  { name: "分流", sub: "代码选路", why: "分成车险、医疗险、财产险。分类可以交给 Claude，往哪条路走，由代码按结果来选" },
  { name: "查保单", sub: "固定一步", why: "监管要求每笔都查、不能跳，所以它是代码里的一行，不让模型决定查不查" },
  { name: "判断", sub: "规则判断", why: "金额和规则一查就知道要不要调查。绝大多数来件在这里就走通了，用不着 agent" },
  { name: "调查", sub: "小 agent", why: "只有这里下一步取决于刚查到什么，所以放 agent，并限定轮数、预算和只读工具" },
  { name: "付款", sub: "代码放行", why: "付款不好撤回，由外面的路放行，大额的再让人点头" }
];

function SystemSlide() {
  const step = useStep("system");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const sel = own ?? (isClassroom ? taughtAt([-1, 1, 4, -1], step) : -1);
  return (
    <Frame slideId="system" eyebrow="最后的样子" title="外面 workflow，里面一小块 agent" tone="night" compact>
      <div className="sy-chain">{BLOCKS.map((b, i) => <button key={b.name} type="button" className={`sy-block ${i === 4 ? "agent" : ""} ${sel === i ? "on" : ""}`} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{b.name}</b><span>{b.sub}</span></button>)}</div>
      <p className="sy-why" role="status">{sel >= 0 ? BLOCKS[sel].why : "点一块，先自己说为什么这样选，再看理由"}</p>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["谁来定", "够用就停", "画边界"]} links={[
    { name: "One request, a workflow, or an agent", from: "Claude Academy", note: "10 分钟", url: "https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent" },
    { name: "Basic Multi-LLM Workflows", from: "官方 Notebook", note: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/basic_workflows.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhoSlide key="who" />, <CostSlide key="cost" />, <LadderSlide key="ladder" />, <PatternsSlide key="patterns" />, <InsideSlide key="inside" />,
  <SignalsSlide key="signals" />, <AuditSlide key="audit" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <BoundsSlide key="bounds" />, <ExamSlide key="exam" />, <OptionsSlide key="options" />,
  <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <SystemSlide key="system" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
