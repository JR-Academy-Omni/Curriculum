import { type CSSProperties, useState } from "react";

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
/** The index spoken at this step, or `rest` when the page is opened on its own. */
const pick = (step: number, list: number[], rest: number) => list[Math.min(Math.max(at(step, list.length), 0), list.length - 1)] ?? rest;

const WelcomeSlide = () => (
  <Cover title={<>从哪个门<br />进去？</>} lead="下课的时候，你能替几家公司选好入口和运行时，还说得出代价。" chips={["四个入口", "三种跑法"]}
    orbit={[{ text: "数据驻留" }, { text: "零数据保留" }, { text: "Bedrock" }, { text: "Foundry" }, { text: "谁值夜班" }, { text: "合同" }]}>
    <div className="doors small">{DOORS.map((d, i) => <Door key={d.name} i={i} open={i === 1} />)}</div>
  </Cover>
);

/* ───────────── why ───────────── */

const WHYS = [
  { tone: "coral", icon: "shield", k: "合规", set: "数据在哪处理，谁是数据处理方", chg: "重走合规审批，核对新区域有没有模型" },
  { tone: "sunshine", icon: "doc", k: "日志", set: "落在 CloudTrail、Azure Monitor，还是别处", chg: "日志管道、告警、留存全部重做" },
  { tone: "mint", icon: "key", k: "权限", set: "用 IAM 角色、Entra ID，还是 API key", chg: "账号、角色、密钥换一遍" },
  { tone: "sky", icon: "bolt", k: "功能节奏", set: "哪些功能有，什么时候到", chg: "依赖的功能，新入口上可能没有" },
  { tone: "bubblegum", icon: "tool", k: "谁来修", set: "循环和机器归谁", chg: "值班表、监控、故障流程重写" }
];
function WhySlide() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && (step >= 2 || (step === 1 && i < 2)));
  return (
    <Frame slideId="why" eyebrow="讲解 · 为什么要早定" title="入口一选，五样跟着定">
      <div className="five05">{WHYS.map((w, i) => <button key={w.k} type="button" aria-pressed={open(i)} className={`tone-${w.tone} ${open(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={w.icon} /><b>{w.k}</b>{open(i) ? <><p className="pop"><em>跟着定</em>{w.set}</p><p className="pop"><em>换的时候</em>{w.chg}</p></> : <p>点开看看</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>要在一开始摆上桌，别等上线前被否决</p>
    </Frame>
  );
}

/* ───────────── surfaces ───────────── */

const INFO = [
  { who: "控制台里生成的 API key", bill: "Anthropic", log: "控制台里的用量和费用", proc: "Anthropic" },
  { who: "AWS 的 IAM 角色", bill: "并进 AWS 账单", log: "CloudWatch 和 CloudTrail", proc: "AWS" },
  { who: "Google 的 IAM 角色", bill: "Google Cloud 开发票", log: "自己打开 request response logging", proc: "Google" },
  { who: "Azure 角色权限，可配 Entra ID", bill: "Azure Marketplace，记在 Azure 账单", log: "Azure Monitor", proc: "Anthropic，可选跑在 Azure 上" }
];
function SurfacesSlide() {
  const step = useStep("surfaces");
  const [now, choose] = useFocus(step, pick(step, [0, 1, 2, 3, 3, 3], 0));
  return (
    <Frame slideId="surfaces" eyebrow="讲解 · 四个入口各归谁" title="身份、账单、日志，各归谁？" tone="night" compact>
      <div className="doors mid05">{DOORS.map((d, i) => <button key={d.name} type="button" aria-pressed={now === i} className="doorbtn05" onClick={() => choose(i)}><Door i={i} open={now === i} /></button>)}</div>
      <dl className="info05"><div><dt>身份</dt><dd>{INFO[now].who}</dd></div><div><dt>账单</dt><dd>{INFO[now].bill}</dd></div><div><dt>日志</dt><dd>{INFO[now].log}</dd></div><div className={show(step, 5)}><dt>数据处理方</dt><dd>{INFO[now].proc}</dd></div></dl>
      <p className={`foot-line ${show(step, 4)}`}>AWS 和 Google Cloud 上，还有 Anthropic 自己运营的入口</p>
    </Frame>
  );
}

/* ───────────── gates ───────────── */

const NEEDS = [
  { text: "想第一时间用新功能", to: [0], why: "有些功能 Bedrock 文档列为不支持，先看这扇门" },
  { text: "身份、日志全在 AWS", to: [1], why: "审批过的那一套，直接沿用" },
  { text: "数据平台在 Google Cloud", to: [2], why: "数据和权限都在身边" },
  { text: "采购只认微软的合同", to: [3], why: "合同签不下来，项目就开不了工" },
  { text: "安全团队只批了 AWS 的账号", to: [1], why: "批准的范围是硬的，别争功能" }
];
function GatesSlide() {
  const step = useStep("gates");
  const { isClassroom } = useLesson();
  const [now, choose] = useFocus(step, pick(step, [-1, 0, 2, 4, 4], -1));
  const open = (i: number) => (now >= 0 ? NEEDS[now].to.includes(i) : isClassroom && false);
  return (
    <Frame slideId="gates" eyebrow="讲解 · 谁走哪扇门" title="什么样的公司，走哪扇门" tone="night" compact>
      <div className="doors gates05">{DOORS.map((d, i) => <Door key={d.name} i={i} open={open(i)} />)}</div>
      <div className="needs">{NEEDS.map((n, i) => <button key={n.text} type="button" aria-pressed={now === i} className={now === i ? "on" : ""} onClick={() => choose(i)}>{n.text}</button>)}</div>
      <p className="need-why" aria-live="polite">{now >= 0 ? NEEDS[now].why : "点一句话，看它把人带到哪个门口"}</p>
    </Frame>
  );
}

/* ───────────── residency ───────────── */

function ResidencySlide() {
  const step = useStep("residency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ here: boolean; keep: boolean } | null>(null);
  const said = !isClassroom || step < 3 ? { here: false, keep: true } : step === 3 ? { here: true, keep: false } : { here: false, keep: false };
  const { here, keep } = mine ?? said;
  const msg = here ? (keep ? "地区满足了，留着的事要另外谈" : "两样都满足了") : keep ? "两样都没满足" : "不留也出去过了：驻留没满足";
  return (
    <Frame slideId="residency" eyebrow="讲解 · 最容易混的一对" title="病历走一遍：在哪处理，留不留">
      <div className={`route ${here ? "home" : "away"}`}>
        <div className="land in"><small>澳大利亚</small><Icon name="db" /><b>病历</b></div>
        <div className="land out"><small>别的国家</small></div>
        <div className="engine"><Icon name="cloud" /><b>处理</b><em>{keep ? "处理完，留一份" : "处理完，不留"}</em></div>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden><path d="M8 10H92" className="wire-run" /></svg>
      </div>
      <div className="two switches">
        <div><p>数据驻留：在哪儿处理？</p><Pills label="在哪儿处理" value={here ? 1 : 0} onPick={(v) => setMine({ here: v === 1, keep })} options={[{ id: 1, text: "澳大利亚" }, { id: 0, text: "别的国家" }]} /></div>
        <div><p>零数据保留：处理完，留不留？</p><Pills label="留不留" value={keep ? 1 : 0} onPick={(v) => setMine({ here, keep: v === 1 })} options={[{ id: 1, text: "留" }, { id: 0, text: "不留" }]} /></div>
      </div>
      <p className={`rule-light ${here ? "yes" : "no"}`} aria-live="polite"><Icon name={here ? "check" : "cross"} />{msg}</p>
    </Frame>
  );
}

/* ───────────── zdr ───────────── */

const ZS = [
  { say: "数据不存，就不会出事", real: "规定问在哪处理，它答的是处理完留不留" },
  { say: "控制台里点一下就开", real: "要向销售团队申请，批准后按组织启用" },
  { say: "所有功能、所有模型都在里面", real: "有一张功能表；少数模型要求保留三十天" },
  { say: "签了，就什么都不留", real: "守法和防滥用的内容，仍可能被保留" }
];
function ZdrSlide() {
  const step = useStep("zdr");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i);
  return (
    <Frame slideId="zdr" eyebrow="讲解 · 零数据保留" title="听上去很强，真相是这样">
      <div className="zs05">{ZS.map((z, i) => <button key={z.say} type="button" aria-pressed={open(i)} className={open(i) ? "on" : ""} onClick={() => setMine((m) => [...m, i])}><small>听上去</small><b>{z.say}</b>{open(i) ? <p className="pop"><em>实际上</em>{z.real}</p> : <p>点开看实际上</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>在 Bedrock 上，处理方是 AWS，规则看 AWS 的文档</p>
    </Frame>
  );
}

/* ───────────── geo ───────────── */

const GEO = [
  { can: "推理在美国，还是全球；工作区存放地目前只有美国", mind: "没有别的国家；选只在美国，多收百分之十", au: "给不了澳大利亚", ok: false },
  { can: "全球端点，或区域端点：美国、欧盟、日本、澳大利亚配置，或单一区域", mind: "区域端点贵百分之十；要查区域里有没有你的模型", au: "有澳大利亚配置，悉尼和墨尔本", ok: true },
  { can: "全球，美国或欧盟多区域，或单一区域", mind: "单区域端点今天只给较旧的模型", au: "要查区域和模型", ok: false },
  { can: "全球，或 US Data Zone，推理留在美国", mind: "Data Zone 只有 Azure 托管的部署才有", au: "文档只列了全球和美国", ok: false }
];
function GeoSlide() {
  const step = useStep("geo");
  const [now, choose] = useFocus(step, pick(step, [0, 0, 0, 1, 2, 1], 0));
  const g = GEO[now];
  return (
    <Frame slideId="geo" eyebrow="讲解 · 驻留管到哪" title="每扇门，管得到哪儿？" compact>
      <Pills label="哪个入口" value={now} onPick={choose} options={DOORS.map((d, i) => ({ id: i, text: d.name }))} />
      <div className="three geo05" key={now}>
        <div className="tone-mint pop"><small>管得到</small><p>{g.can}</p></div>
        <div className="tone-sunshine pop"><small>要留意</small><p>{g.mind}</p></div>
        <div className={`tone-${g.ok ? "mint" : "coral"} pop`}><small>我们的医疗公司</small><p><Icon name={g.ok ? "check" : "cross"} />{g.au}</p></div>
      </div>
      <p className={`foot-line ${show(step, 5)}`}>入口选对了，模型不在那个区域，一样走不通</p>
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

/* ───────────── runtimes ───────────── */

const LAYERS = ["循环怎么转", "重试和日志", "沙箱在哪", "半夜谁修"];
const RUNS = [
  { tone: "coral", name: "自己写循环", en: "Messages API", who: ["你写", "你做", "你搭", "你"], text: "最灵活，也最费人" },
  { tone: "sunshine", name: "自己托管", en: "Agent SDK / headless Claude Code", who: ["现成，起子进程", "你做", "你的机器", "你"], text: "循环现成，运维归你；对话记录要存到别处" },
  { tone: "mint", name: "交给托管", en: "Claude Managed Agents", who: ["它管", "服务保存", "它的云，可放你家", "机器它管"], text: "省心，合规要先问清" }
];
function RuntimesSlide() {
  const step = useStep("runtimes");
  const [now, choose] = useFocus(step, pick(step, [-1, 0, 1, 1, 2, -1], -1));
  return (
    <Frame slideId="runtimes" eyebrow="讲解 · 运行时" title="循环在哪儿跑？坏了谁修？" tone="night">
      <div className="towers">
        {RUNS.map((r, i) => (
          <button key={r.name} type="button" aria-pressed={now === i} className={`tower5 tone-${r.tone} ${now === i ? "on" : ""}`} onClick={() => choose(i)}>
            <b>{r.name}</b><small>{r.en}</small>
            {LAYERS.map((l, k) => <span key={l} className={/^你/.test(r.who[k]) ? "you" : "they"}><i>{l}</i>{r.who[k]}</span>)}
          </button>
        ))}
      </div>
      <p className="need-why" aria-live="polite">{now >= 0 ? RUNS[now].text : "黄块是你的活，灰块不用你管"}</p>
    </Frame>
  );
}

/* ───────────── managed ───────────── */

function ManagedSlide() {
  const step = useStep("managed");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const home = mine ?? (isClassroom && step >= 2);
  const box = (name: string, sub: string, tone: string, there?: boolean) => <div className={`box05 tone-${tone} ${there ? "yours" : ""}`}><b>{name}</b><small>{sub}</small></div>;
  return (
    <Frame slideId="managed" eyebrow="讲解 · 托管和合规" title="沙箱放回自己家，就够了吗？" compact>
      <div className="zones05">
        <div className="zone05 far"><small>Anthropic 那边</small>{box("循环", "模型在这里读结果", "sky")}{box("会话记录", "存到你删为止", "sunshine")}{!home && box("云端沙箱", "工具在这里跑", "coral")}</div>
        <div className={`zone05 near ${home ? "has" : ""}`}><small>你家</small>{home ? box("自己的沙箱", "工具和文件留在这里", "mint", true) : <p>空的</p>}</div>
      </div>
      <div className="bar"><Pills label="沙箱放哪儿" value={home ? 1 : 0} onPick={(v) => setMine(v === 1)} options={[{ id: 0, text: "云端沙箱" }, { id: 1, text: "放回自己家" }]} /></div>
      <div className="three flags05"><div className={`tone-coral ${show(step, 1)}`}><b>零数据保留</b><p>不在范围，自托管整套是例外</p></div><div className={`tone-sunshine ${show(step, 3)}`}><b>读到的内容</b><p>随工具结果传给循环那边</p></div><div className={`tone-sky ${show(step, 4)}`}><b>哪些门有</b><p>API、Bedrock 有；Google 托管、Foundry 没有</p></div></div>
    </Frame>
  );
}

/* ───────────── match ───────────── */

const COLS = ["Anthropic API", "Bedrock", "Google", "Foundry"];
const ROWS = ["自己写 Messages 循环", "Agent SDK / headless Claude Code", "Managed Agents"];
const CELLS: { s: "ok" | "ask" | "no"; t: string }[][] = [
  [{ s: "ok", t: "接口一样，循环和工具都自己写" }, { s: "ok", t: "能做，但代码执行等服务器端工具不能用，自己实现" }, { s: "ok", t: "能做，代码执行和 Files API 不在" }, { s: "ok", t: "能做，Azure 托管的部署没有代码执行和 Files API" }],
  [{ s: "ok", t: "SDK 默认连这里" }, { s: "ok", t: "文档写明可连 Bedrock 的区域端点" }, { s: "ok", t: "文档写明可连 Google Cloud 的区域端点" }, { s: "ask", t: "SDK 文档没写，Claude Code 文档有 Foundry，要查" }],
  [{ s: "ok", t: "能用，beta" }, { s: "ok", t: "能用，beta，有自己的客户端；区域名单要核对" }, { s: "no", t: "文档把它列为不支持" }, { s: "no", t: "文档把它列为不支持" }]
];
const MARK = { ok: "能", ask: "要查", no: "不能" };
function MatchSlide() {
  const step = useStep("match");
  const [now, choose] = useFocus(step, pick(step, [-1, 1, 7, 10, -1], -1));
  const c = now >= 0 ? CELLS[Math.floor(now / 4)][now % 4] : null;
  return (
    <Frame slideId="match" eyebrow="讲解 · 配得上吗" title="入口和运行时，能配成对吗？" compact>
      <div className="mx05">
        <div className="mh05">{COLS.map((x) => <span key={x}>{x}</span>)}</div>
        {ROWS.map((r, ri) => <div key={r} className="mr05"><b>{r}</b>{CELLS[ri].map((cell, ci) => { const k = ri * 4 + ci; return <button key={COLS[ci]} type="button" aria-label={`${r} ${COLS[ci]}`} aria-pressed={now === k} className={`m-${cell.s} ${now === k ? "on" : ""}`} onClick={() => choose(k)}>{MARK[cell.s]}</button>; })}</div>)}
      </div>
      <p className="need-why note05" aria-live="polite">{c ? c.t : "点一格，看文档怎么说"}</p>
      <p className={`foot-line ${show(step, 4)}`}>查不到的格子，就老实写要查</p>
    </Frame>
  );
}

/* ───────────── steps ───────────── */

const STEPS = [
  { k: "抄约束", ex: "病历留在澳大利亚；安全团队只批 AWS 账号；平台组六人，半夜一人轮值" },
  { k: "标硬软", ex: "硬：前两条。软：希望新功能早到，最好少值夜班" },
  { k: "先划硬的", ex: "十二格划掉九格，只剩 Bedrock 那一排" },
  { k: "再比代价", ex: "自己写循环，还是 Agent SDK？平台组才六个人，选现成的" },
  { k: "写下来", ex: "放弃新功能早到和省心，换来病历留在澳大利亚、审批直接沿用" }
];
function StepsSlide() {
  const step = useStep("steps");
  const [now, choose] = useFocus(step, pick(step, [0, 1, 2, 4], 0));
  return (
    <Frame slideId="steps" eyebrow="讲解 · 选的步骤" title="五步选法" tone="night">
      <div className="five05 st05">{STEPS.map((s, i) => <button key={s.k} type="button" aria-pressed={now === i} className={now === i ? "on" : ""} onClick={() => choose(i)}><em>{i + 1}</em><b>{s.k}</b></button>)}</div>
      <p className="need-why" aria-live="polite">{STEPS[now].ex}</p>
    </Frame>
  );
}

/* ───────────── walk ───────────── */

const WCOL = ["自己写循环", "Agent SDK", "Managed Agents"];
const WROW = ["Anthropic API", "Bedrock", "Google", "Foundry"];
const WHY = [
  ["不在批准的账号里；地区选项只有美国和全球", "同左", "同左"],
  ["能做，但重试、沙箱、日志全自己写，平台组才六个人", "循环现成，跑在自己的 AWS 账号和澳大利亚区域里：选它", "会话记录存在托管服务，不在零数据保留和 HIPAA 覆盖里，合规没点头"],
  ["不是 AWS 的账号", "同左", "同左"],
  ["不是 AWS 的账号", "同左", "同左"]
];
function WalkSlide() {
  const step = useStep("walk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? pick(step, [-1, 0, 5, 4, 4], -1);
  const outAll = (r: number, c: number) => (r !== 1 ? !isClassroom || step >= 1 : c === 2 && (!isClassroom || step >= 2));
  const chosen = (r: number, c: number) => r === 1 && c === 1 && (!isClassroom || step >= 3);
  return (
    <Frame slideId="walk" eyebrow="老师演示 · 医疗科技公司" title="十二格，划到只剩一格" compact>
      <div className="grid05">
        <span /> {WCOL.map((c) => <b key={c}>{c}</b>)}
        {WROW.map((r, ri) => <div key={r} className="gr05"><b>{r}</b>{WCOL.map((c, ci) => { const n = ri * 3 + ci; return <button key={c} type="button" aria-label={`${r} ${c}`} aria-pressed={k === n} className={`${outAll(ri, ci) ? "out" : ""} ${chosen(ri, ci) ? "pick" : ""} ${k === n ? "on" : ""}`} onClick={() => setMine(n)}>{chosen(ri, ci) ? "选它" : outAll(ri, ci) ? "划掉" : "留着"}</button>; })}</div>)}
      </div>
      <p className="need-why note05" aria-live="polite">{k >= 0 ? WHY[Math.floor(k / 3)][k % 3] : "点一格，看它为什么被划掉或留下"}</p>
      <p className={`foot-line ${show(step, 4)}`}>代价：功能可能晚到；服务器端工具自己搭；半夜的故障归六个人</p>
    </Frame>
  );
}

/* ───────────── future ───────────── */

function FutureSlide() {
  const step = useStep("future");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<"scatter" | "one" | null>(null);
  const [moved, setMoved] = useState<boolean | null>(null);
  const m = mode ?? (isClassroom && step === 0 ? "scatter" : "one");
  const mv = moved ?? (isClassroom ? step >= 1 : false);
  return (
    <Frame slideId="future" eyebrow="讲解 · 将来的约束" title="下个季度，要进有驻留法规的市场" compact>
      <Pills label="代码怎么写" value={m} onPick={(v) => setMode(v)} options={[{ id: "scatter", text: "到处写死入口" }, { id: "one", text: "调用集中在一处" }]} />
      <div className={`code05 ${m} ${mv ? "moved" : ""}`} aria-hidden>
        {m === "one" && <i className="hub05">调用层</i>}
        {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}
      </div>
      <div className="bar"><p>{mv ? (m === "one" ? "只改调用层这一处" : "每一处调用都要改") : "新市场来了，要换入口"}</p><button type="button" className="run-btn" onClick={() => setMoved(!mv)}>{mv ? "收起来" : "下个季度到了"}</button></div>
      <div className={`three flags05 ${show(step, 2)}`}><div className="tone-mint"><b>查模型</b><p>新区域有没有你要的</p></div><div className="tone-sunshine"><b>查价格</b><p>区域端点要多付百分之十左右</p></div><div className="tone-sky"><b>别绑死</b><p>少用某个入口独有的功能</p></div></div>
    </Frame>
  );
}

/* ───────────── cost ───────────── */

const OPTS = [
  { k: "A", name: "Bedrock，Agent SDK 自托管", claim: "代价：新功能可能晚到，运维自己来", verdict: "写出了放弃的东西，可信", ok: true },
  { k: "B", name: "Anthropic API，Managed Agents", claim: "代价：没有，又快又省心", verdict: "说没有缺点，多半是没把约束算进去", ok: false },
  { k: "C", name: "Bedrock，自己写循环", claim: "代价：工作量大一点", verdict: "只说累，没说放弃了什么，换来什么", ok: false }
];
function CostSlide() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const open = (o: (typeof OPTS)[number]) => mine.includes(o.k) || (isClassroom && step >= 2 && o.k === "B");
  return (
    <Frame slideId="cost" eyebrow="讲解 · 写代价" title="哪个选项，把代价写成了没有？" compact>
      <div className="three opts05">{OPTS.map((o) => { const on = open(o); return <button key={o.k} type="button" aria-pressed={on} className={on ? (o.ok ? "ok" : "out") : ""} onClick={() => setMine((m) => [...m, o.k])}><i>{o.k}</i><b>{o.name}</b><p>{o.claim}</p><em>{on ? o.verdict : "点开看判断"}</em></button>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>我们放弃了 ____，换来了 ____</p>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const FIRMS = [
  { tone: "coral", icon: "shield", name: "医疗科技公司", facts: ["系统全在 AWS", "病历留在澳大利亚"], hard: 2, surface: "Bedrock，澳大利亚", runtime: "Agent SDK，自己的账号", cost: "功能可能晚到，运维自己来" },
  { tone: "mint", icon: "bolt", name: "五个人的创业公司", facts: ["没有驻留要求", "谁也不想值夜班"], hard: 0, surface: "Anthropic API", runtime: "Managed Agents", cost: "深度定制受限，先确认接得上" },
  { tone: "sky", icon: "box", name: "大型零售企业", facts: ["数据平台在 Azure", "采购只认 Azure 的合同"], hard: 1, surface: "Microsoft Foundry", runtime: "自托管在 Azure", cost: "功能节奏跟着它走，运维自己来" }
];
function DemoSlide() {
  const step = useStep("demo");
  const [now, choose] = useFocus(step, pick(step, [0, 1, 2, 2, 2], 0));
  const [cut, setCut] = useState(false);
  const f = FIRMS[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="再看两家，当作对照" compact>
      <div className="firm-tabs">{FIRMS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`tone-${x.tone} ${i === now ? "on" : ""}`} onClick={() => choose(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="firm" key={now}>
        <div className="firm-facts"><small>它说</small>{f.facts.map((x, i) => <p key={x} className={f.hard === 2 || (f.hard === 1 && i === 1) ? "hard" : ""}>{x}{(f.hard === 2 || (f.hard === 1 && i === 1)) && <i className="pop">硬</i>}</p>)}</div>
        <div className="firm-arrow" aria-hidden>→</div>
        <dl className="firm-pick"><div><dt>入口</dt><dd>{f.surface}</dd></div><div><dt>运行时</dt><dd>{f.runtime}</dd></div><div className="cost"><dt>代价</dt><dd>{f.cost}</dd></div></dl>
      </div>
      <div className="bar"><p>{now === 2 ? (cut ? "合同签不下来，项目就不存在了" : "没有驻留要求，用 Anthropic API 更省事？") : "代价写得出来，才算真的想过"}</p>{now === 2 ? <button type="button" className="run-btn" onClick={() => setCut(!cut)}>{cut ? "收起来" : "这么选行吗"}</button> : <button type="button" className="run-btn" onClick={() => choose(now + 1)}>下一家</button>}</div>
    </Frame>
  );
}

const ZCheckSlide = () => (
  <CheckPage slideId="zcheck" title="签了零数据保留，能用托管沙箱吗？" practiceId="zdr-managed"
    question={inLang("它不想自己管机器，想用 Managed Agents 的云端沙箱。你怎么看？", "It wants Managed Agents with the cloud sandbox so it need not run machines. What do you say?")}
    options={[
      { label: inLang("不能直接用，要自己托管运行时，或让合规确认自托管的安排", "Not directly. Self-host the runtime, or have compliance confirm a self-hosted setup"), outcome: "correct" },
      { label: inLang("可以，零数据保留覆盖 Anthropic 所有产品", "Yes, zero data retention covers every product"), outcome: "wrong:covered" },
      { label: inLang("可以，把沙箱放回自己家就行", "Yes, just move the sandbox to its own site"), outcome: "wrong:sandbox" }
    ]}
    rightNote="对，会话记录存在服务里，不在范围内" retryNote="Managed Agents 的会话记录，存在哪儿？">
    <div className="rule-sheet flip"><small>已签的安排</small><p>零数据保留</p></div><p className="quote wish">“我们不想半夜修服务器，用托管吧。”</p>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const S = ["Anthropic API", "Bedrock", "Vertex AI", "Foundry"];
const CASES: Case[] = [
  { id: "bank", icon: "money", tone: "mint", title: "一家银行", facts: ["数据必须留在本国处理", "数据平台在 Google Cloud", "有自己的平台运维组"], why: "走 Google，循环跑在自己的 Google Cloud 里。代价是单区域端点今天只给较旧的模型，新功能要等，还要查本国区域有哪些模型。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 2, wrong: "bank-surface" }, { id: "r", text: "循环在哪儿跑？", options: ["自己的 Google Cloud 里", "Managed Agents 的云端沙箱", "开零数据保留就都行"], answer: 0, wrong: "bank-runtime" }, { id: "c", text: "接受什么代价？", options: ["数据会出境", "有些新功能要等", "没有代价"], answer: 1, wrong: "bank-cost" }] },
  { id: "game", icon: "flag", tone: "bubblegum", title: "一家出海游戏公司", facts: ["没有驻留要求", "想最快用上新功能", "有专门的平台组，要细调循环"], why: "没有硬约束拦着，就按最想要的来选。代价是重试、沙箱、日志都要平台组自己做。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 0, wrong: "game-surface" }, { id: "r", text: "循环在哪儿跑？", options: ["跑在实习生的电脑上", "全交给托管，不用细调", "平台组自己写、自己跑"], answer: 2, wrong: "game-runtime" }, { id: "c", text: "接受什么代价？", options: ["重试、沙箱、日志自己做", "永远用不上新功能", "不能调用工具"], answer: 0, wrong: "game-cost" }] },
  { id: "law", icon: "lock", tone: "sky", title: "一家律所", facts: ["要读内网文件服务器", "原始文件不能上传", "账号都在 Azure"], why: "读文件在内网跑。文字仍发给模型，送去哪、存不存，要问法务。",
    asks: [{ id: "s", text: "从哪个门进？", options: S, answer: 3, wrong: "law-surface" }, { id: "r", text: "循环在哪儿跑？", options: ["托管，沙箱在家", "内网 Agent SDK", "传到云端沙箱"], answer: 1, wrong: "law-runtime" }, { id: "c", text: "接受什么代价？", options: ["机器自管，问清送出的文字", "没有代价，都在内网", "模型变笨"], answer: 0, wrong: "law-cost" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="替三家公司拍板" compact><CaseBoard practiceId="pick-surface" cases={CASES} unit="家" doneText="三家都定了" /></Frame>;

/* ───────────── traps ───────────── */

const LINES = [["病历必须留在澳大利亚处理", 1], ["希望新功能一发布就能用", 0], ["采购只能和现在这家云签合同", 1], ["最好不用自己值夜班", 0], ["原始文件不能离开办公室内网", 1], ["下个季度，要进入一个有驻留规定的市场", 2]] as const;
const STAMP = ["软", "硬", "快硬了"];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? (step >= 3 ? [0, 1, 2, 3, 4, 5] : step >= 1 ? [0, 1, 2, 3, 4] : []) : [])])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="给每句话盖个章" compact>
      <div className="stamps">{LINES.map(([t, k], i) => <button key={t} type="button" aria-pressed={open.includes(i)} onClick={() => setMine((m) => [...m, i])}><span>{t}</span>{open.includes(i) && <em className={`s${k}`}>{STAMP[k]}</em>}</button>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>撞上硬约束的选项，先划掉。剩下的，再比代价</p>
      <div className={`three flags05 ${show(step, 4)}`}><div className="tone-coral"><b>圈套一</b><p>拿零数据保留当驻留</p></div><div className="tone-sunshine"><b>圈套二</b><p>读内网的 agent 跑在外面</p></div><div className="tone-sky"><b>圈套三</b><p>只答入口，忘了运行时</p></div></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="入口和运行时，一起答" today="找一段你公司的背景介绍，把硬约束圈出来，再写一行代价"
    cards={[{ tone: "coral", name: "入口", text: "身份、账单、日志归谁；驻留和保留是两个开关", icon: "gate" }, { tone: "mint", name: "运行时", text: "循环、沙箱、值班归谁；托管要先问合规", icon: "server" }, { tone: "sky", name: "代价", text: "放弃了什么，换来了什么，写下来", icon: "money" }]}
    links={[{ href: "https://code.claude.com/docs/en/third-party-integrations", title: "Enterprise deployment overview", note: "官方文档 · 看 “Compare deployment options” 那张表" }, { href: "https://platform.claude.com/docs/en/managed-agents/overview", title: "Claude Managed Agents overview", note: "官方文档 · 看 “When to use Claude Managed Agents”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, <SurfacesSlide key="surfaces" />, <GatesSlide key="gates" />, <ResidencySlide key="residency" />, <ZdrSlide key="zdr" />, <GeoSlide key="geo" />,
  <CheckSlide key="check" />, <RuntimesSlide key="runtimes" />, <ManagedSlide key="managed" />, <MatchSlide key="match" />, <StepsSlide key="steps" />, <WalkSlide key="walk" />, <FutureSlide key="future" />,
  <CostSlide key="cost" />, <DemoSlide key="demo" />, <ZCheckSlide key="zcheck" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" title="圈完硬约束，再选" />, <WrapSlide key="wrap" />
];
