import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 23 · 风险排序. One slide per narration section, same ids and order.

/** The ten risks of the main case, in the order the lesson ranks them. */
type Cat = "攻击面" | "失败模式" | "配额耗尽" | "依赖与供应链";
const TONE23: Record<Cat, string> = { 攻击面: "coral", 失败模式: "sunshine", 配额耗尽: "sky", 依赖与供应链: "bubblegum" };
const TEN23: { s: string; t: string; who: string; then: string; l1: string; l2: string; cat: Cat }[] = [
  { s: "租户编号由模型填", t: "租户编号由模型从对话里填", who: "所有租户", then: "查到别家数据", l1: "所有租户都碰得到，模型填什么就查谁", l2: "填错或被诱导，就查到别家的数据，这是跨租户泄露", cat: "攻击面" },
  { s: "上传文件加外发邮件", t: "读上传文件，还能发邮件到任意地址", who: "任何一个租户", then: "数据被发出去", l1: "任何一个租户都能上传文件", l2: "一份构造过的文件就能让它把数据发到外面，收不回来", cat: "攻击面" },
  { s: "共用配额没有上限", t: "全部租户共用配额，请求没有轮数上限", who: "所有租户", then: "全部停机", l1: "一家的请求，就碰得到所有人的额度", l2: "一家陷入循环，全部停机，不过恢复以后数据还在", cat: "配额耗尽" },
  { s: "MCP server 自动更新", t: "第三方 MCP server 自动更新", who: "每次发版", then: "多出新能力", l1: "供应商每发一次版，就碰到一次", l2: "新版悄悄多出没人审过的能力，不过钉住版本就能补上", cat: "依赖与供应链" },
  { s: "subagent 失败被吞", t: "subagent 失败被吞，汇总照常发出", who: "读汇总的人", then: "错结果被当真", l1: "每一个读汇总的租户", l2: "悄悄发生，错的结果被当成真的，不过汇总可以重发", cat: "失败模式" },
  { s: "模型名取自共用设置", t: "模型名取自共用设置，谁都能改", who: "所有租户", then: "行为悄悄变", l1: "所有租户，一起碰到", l2: "输出的行为悄悄变了，没人察觉", cat: "依赖与供应链" },
  { s: "评估集半年没更新", t: "评估集已经半年没更新", who: "开发团队", then: "变差测不出", l1: "只有开发团队碰得到", l2: "变差了也测不出来，它的分量来自和上一条搭在一起", cat: "失败模式" },
  { s: "答错不重要的问题", t: "助手答错一个不重要的问题", who: "提问的人", then: "当场看得出", l1: "提问的那一个人", l2: "当场看得出来，改掉就行，后果轻", cat: "失败模式" },
  { s: "内部报表格式乱", t: "内部报表助手偶尔格式不对", who: "内部几个人", then: "手动调一下", l1: "内部的几个人", l2: "手动调一下就好，后果轻", cat: "失败模式" },
  { s: "周报漏次要信息", t: "周报摘要偶尔漏了次要信息", who: "读周报的人", then: "少看一句", l1: "读周报的人", l2: "少看一句，主要内容都在", cat: "失败模式" }
];

const WelcomeSlide = () => (
  <Cover title={<>三十条风险，<br />先修哪五条？</>} lead="下课的时候，给你一张全是“高”的清单，你能排出先后，还说得出理由。" chips={["四类风险", "医院的清单"]}
    orbit={[{ text: "谁碰得到？" }, { text: "会怎样？" }, { text: "配额" }, { text: "供应链" }, { text: "收得回吗" }, { text: "多贵？" }]}>
    <div className="hero23">{["高", "高", "高", "高", "？", "高", "高", "高", "高"].map((x, i) => <b key={i} className={x === "？" ? "q" : ""}>{x}</b>)}</div></Cover>
);

/* ───────────── allhigh ───────────── */

const LV23 = ["先修", "排进计划", "记下来"];
function AllHighSlide() {
  const step = useStep("allhigh");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const open = mine ?? (isClassroom ? step >= 3 : true);
  return (
    <Frame slideId="allhigh" eyebrow="讲解 · 全是高" title={open ? "加两列，自己浮上来" : "全是高，就是没排"} compact>
      <div className={`wall23 ${open ? "open" : ""}`}>{TEN23.map((r, i) => { const lv = i < 3 ? 0 : i < 7 ? 1 : 2; return <div key={r.s} className={open ? ["up", "mid", "down"][lv] : ""}><b>{r.s}</b>{open ? <><span><i>碰到</i>{r.who}</span><span><i>后果</i>{r.then}</span><u>{LV23[lv]}</u></> : <em>高</em>}</div>; })}</div>
      <div className="bar"><p aria-live="polite">{open ? "同样是这十条，三条自己浮了上来" : "这季度只修得了五条，你修哪五条？"}</p><button type="button" className="run-btn" onClick={() => setMine(!open)}>{open ? "换回全是高" : "加上两列"}</button></div>
    </Frame>
  );
}

/* ───────────── reach ───────────── */

const WHO23 = ["5 个管理员", "所有租户", "任何人"], THEN23 = ["答错一句话", "看到别家的数据", "把钱转走"];
function ReachSlide() {
  const step = useStep("reach");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState<number | null>(null);
  const [then, setThen] = useState<number | null>(null);
  const w = who ?? (isClassroom && step < 1 ? 0 : 2), t = then ?? (isClassroom && step < 2 ? 0 : 2);
  const s = w + t;
  return (
    <Frame slideId="reach" eyebrow="讲解 · 暴露程度" title="谁碰得到？碰到会怎样？">
      <div className="reach23"><div><p className="ask23">谁碰得到</p><Pills label="谁碰得到" value={w} onPick={setWho} options={WHO23.map((x, i) => ({ id: i, text: x }))} /><p className="ask23">碰到会怎样</p><Pills label="碰到会怎样" value={t} onPick={setThen} options={THEN23.map((x, i) => ({ id: i, text: x }))} />
        <p key={s} className={`say23 pop l${s}`} aria-live="polite">{["记下来就行", "排进下个月", "这周要看", "今天就动手", "今晚别睡了"][s]}</p></div>
        <div className="heat23" aria-hidden>{[2, 1, 0].flatMap((r) => [0, 1, 2].map((c) => <i key={`${r}${c}`} className={`l${r + c} ${r === t && c === w ? "here" : ""}`} />))}<small className="x">碰得到的人越来越多 →</small></div></div>
    </Frame>
  );
}

/* ───────────── harm ───────────── */

const SAY_HARM = ["记下来就行", "记下来就行", "排进计划", "排进计划", "这周要看", "今天就动手", "今天就动手"];
function HarmSlide() {
  const step = useStep("harm");
  const { isClassroom } = useLesson();
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const [c, setC] = useState<number | null>(null);
  const va = a ?? (isClassroom ? (step >= 1 ? 1 : 0) : 1), vb = b ?? (isClassroom ? (step >= 2 ? 2 : 0) : 1), vc = c ?? (isClassroom ? (step >= 2 ? 2 : 0) : 1);
  const score = va * 2 + vb + vc;
  return (
    <Frame slideId="harm" eyebrow="讲解 · 碰到以后，再拆三问" title="三个问题，三个开关">
      <div className="hm23">
        <div className={show(step, 1)}><p className="ask23">能不能挽回</p><Pills label="能不能挽回" value={va} onPick={setA} options={[{ id: 0, text: "改回来就行" }, { id: 1, text: "收不回来" }]} /></div>
        <div className={show(step, 2)}><p className="ask23">影响多少人</p><Pills label="影响多少人" value={vb} onPick={setB} options={[{ id: 0, text: "一个人" }, { id: 1, text: "一家租户" }, { id: 2, text: "所有租户" }]} /></div>
        <div className={show(step, 2)}><p className="ask23">多快发现</p><Pills label="多快发现" value={vc} onPick={setC} options={[{ id: 0, text: "当天" }, { id: 1, text: "几周后" }, { id: 2, text: "几个月后" }]} /></div>
      </div>
      <div className="meter23" aria-hidden>{Array.from({ length: 6 }, (_, i) => <i key={i} className={i < score ? `on l${score}` : ""} />)}</div>
      <p key={score} className={`verd23 pop l${score}`} aria-live="polite">{SAY_HARM[score]}</p>
    </Frame>
  );
}

/* ───────────── samebug ───────────── */

const BUG23 = [
  { name: "内部管理后台", who: "5 个运营管理员，实名账号", gate: "得先成为这五个人之一，或者骗其中一个", trace: "查得到是谁上传的", verdict: "排进下个月", tone: "mint" },
  { name: "公开入口", who: "任何注册的人", gate: "一个邮箱就够，几乎零成本", trace: "匿名，很难追", verdict: "今天就修", tone: "coral" }
];
function SameBugSlide() {
  const step = useStep("samebug");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom && step < 2 ? 0 : 1);
  const g = BUG23[k];
  return (
    <Frame slideId="samebug" eyebrow="演示 · 同一个漏洞" title="漏洞没变，位置变了" compact>
      <p className="first23"><b>漏洞</b>助手会照着上传文件里的话办事</p>
      <Pills label="漏洞放在哪儿" value={k} onPick={setMine} options={BUG23.map((x, i) => ({ id: i, text: x.name }))} />
      <div key={k} className={`bug23 tone-${g.tone} rise`}>
        <p><i>谁能上传</i>{g.who}</p><p><i>门槛</i>{g.gate}</p><p><i>出事能追到吗</i>{g.trace}</p><b>{g.verdict}</b>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>后台也不是安全区，账号被盗，入口就又开了</p>
    </Frame>
  );
}

/* ───────────── surface ───────────── */

const ENT23 = ["公开对话框", "用户上传的文件", "外部网页", "内部后台"], REACH23 = [3, 3, 2, 1];
const CAP23: { t: string; w: number }[] = [{ t: "只读帮助文档", w: 0 }, { t: "查租户数据", w: 1 }, { t: "发邮件到任意地址", w: 2 }, { t: "删除项目", w: 2 }];
const LVL23 = ["还没接上任何能力", "最坏也就是答错，先放着", "排进下个月", "排进下个月", "这周就要处理", "今天就动手"];
function SurfaceSlide() {
  const step = useStep("surface");
  const { isClassroom } = useLesson();
  const [ent, setEnt] = useState<number | null>(null);
  const [caps, setCaps] = useState<boolean[] | null>(null);
  const e = ent ?? (isClassroom ? (step >= 2 ? 0 : 1) : 1);
  const on = caps ?? (isClassroom ? (step >= 3 ? [true, true, true, false] : [true, false, false, false]) : [true, true, true, false]);
  const m = Math.max(-1, ...CAP23.map((c, i) => (on[i] ? c.w : -1)));
  const lv = m < 0 ? 0 : m === 0 ? 1 : REACH23[e] + m;
  return (
    <Frame slideId="surface" eyebrow="讲解 · 攻击面" title="入口加能力，才是暴露">
      <div className={`surf23 ${show(step, 1)}`}>
        <div><p className="ask23">外面的内容从哪儿进</p><Pills label="入口" value={e} onPick={setEnt} options={ENT23.map((x, i) => ({ id: i, text: x }))} /></div>
        <div><p className="ask23">门后接着什么能力</p><div className="caps23">{CAP23.map((c, i) => <button key={c.t} type="button" aria-pressed={on[i]} className={on[i] ? "on" : ""} onClick={() => setCaps(on.map((v, j) => (j === i ? !v : v)))}>{c.t}</button>)}</div></div>
      </div>
      <p key={`${e}${lv}`} className={`lvl23 pop l${lv}`} aria-live="polite">{LVL23[lv]}</p>
      <div className={`three ctl23 ${show(step, 4)}`}><div className="tone-coral"><b>能力给最小</b><p>用不到的不接</p></div><div className="tone-sky"><b>参数系统来填</b><p>租户编号取自登录身份</p></div><div className="tone-sunshine"><b>外发删除要拦</b><p>白名单，或者人点头</p></div></div>
    </Frame>
  );
}

/* ───────────── silent ───────────── */

function SilentSlide() {
  const step = useStep("silent");
  const { isClassroom } = useLesson();
  const [loud, setLoud] = useState<boolean | null>(null);
  const [days, setDays] = useState<number | null>(null);
  const l = loud ?? (isClassroom ? step < 2 : false), d = days ?? (isClassroom ? (step >= 3 ? 14 : 0) : 14);
  return (
    <Frame slideId="silent" eyebrow="讲解 · 失败模式" title="大声报错好办，悄悄地错难办">
      <Pills label="出错的样子" value={l ? 0 : 1} onPick={(v) => setLoud(v === 0)} options={[{ id: 0, text: "大声报错" }, { id: 1, text: "悄悄吞掉" }]} />
      <div className="two silent23">
        <div className={`rep23 ${l ? "loud" : "quiet"}`}><small>每日汇总</small><p>甲项目线<span>无风险</span></p><p>乙项目线<span>无风险</span></p><p>丙项目线<span>{l ? "查询失败，已报警" : "一个字都没提"}</span></p></div>
        <div className="cnt23"><Slide label="没人发现，过了几天？" min={0} max={30} value={d} onChange={setDays} ends={["当天", "30 天"]} />
          <div className="strip23" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={!l && i < d ? "bad" : ""} />)}</div>
          <p className="n23" aria-live="polite">{l ? "当天就有人看到，重跑一次，错的汇总 0 份" : `已经有 ${d} 份错的汇总发给了租户`}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── quota ───────────── */

const TNT23 = ["甲", "乙", "丙", "丁"];
function QuotaSlide() {
  const step = useStep("quota");
  const { isClassroom } = useLesson();
  const [cap, setCap] = useState<boolean | null>(null);
  const [spin, setSpin] = useState<number | null>(null);
  const c = cap ?? (isClassroom ? step >= 4 : false);
  const n = spin ?? (isClassroom ? (step === 0 ? 0 : step === 1 ? 2 : step >= 4 ? 0 : 4) : 4);
  const used = c ? Math.min(n * 25, 25) : n * 25, left = 100 - (c ? 0 : used);
  return (
    <Frame slideId="quota" eyebrow="讲解 · 配额耗尽" title="乙在打转，丙丁也遭殃" tone="night" compact>
      <Pills label="怎么分" value={c ? 1 : 0} onPick={(v) => { setCap(v === 1); setSpin(0); }} options={[{ id: 0, text: "共用一桶，没上限" }, { id: 1, text: "每家一份，转几圈就停" }]} />
      <div className="tank23">{c ? <div className="cups23">{TNT23.map((t, i) => <div key={t}><i style={{ height: `${i === 1 ? 100 - used * 4 : 100}%` }} /><b>{t}</b></div>)}</div> : <div className="pool23"><i style={{ height: `${left}%` }} /><b>还剩 {left}%</b></div>}
        <div className="users23">{TNT23.map((t, i) => { const dead = c ? i === 1 && n > 0 : left === 0; return <p key={t} className={i === 1 && n > 0 && !dead ? "loop" : dead ? "dead" : ""}><b>{t}</b><span>{i === 1 ? (n === 0 ? "正常提问" : c ? "转到上限，停了" : dead ? "打转，停不下来" : `转了 ${n * 50} 圈`) : dead ? "用不了了" : "正常使用"}</span></p>; })}</div></div>
      <div className="bar"><p aria-live="polite">{c ? (n ? "它只喝光了自己那一份" : "现在再让它转转看") : left === 0 ? "没做错事的人，也停了" : "桶是大家的，谁都能喝"}</p><button type="button" className="run-btn" disabled={n >= 4} onClick={() => setSpin(n + 1)}>让乙再转 50 圈</button></div>
      <p className={`org23 ${show(step, 3)}`}>限额按组织算，一个组织里的租户共用；月度花费到顶，请求就停到下个月初。可以给 workspace 单独设限。</p>
    </Frame>
  );
}

/* ───────────── supply ───────────── */

const BASE23 = ["查行业报价", "查公司资料"];
function SupplySlide() {
  const step = useStep("supply");
  const { isClassroom } = useLesson();
  const [pin, setPin] = useState<boolean | null>(null);
  const [only, setOnly] = useState<boolean | null>(null);
  const [out, setOut] = useState<boolean | null>(null);
  const p = pin ?? (isClassroom ? step >= 4 : false), o = only ?? (isClassroom ? step >= 4 : false), shipped = out ?? (isClassroom ? step >= 2 : false);
  const state = !shipped ? "none" : p ? "held" : o ? "off" : "live";
  const say = { none: "现在只有两个读数据的工具", live: "助手已经能用它了，没人审过", off: "新工具来了，助手碰不到", held: "新版先放着，等人审，助手还在用旧版" }[state];
  return (
    <Frame slideId="supply" eyebrow="讲解 · 依赖与供应链" title="没人改代码，助手却多了一个工具" compact>
      <div className="sup23"><div><p className="ask23">更新方式</p><Pills label="更新方式" value={p ? 1 : 0} onPick={(v) => setPin(v === 1)} options={[{ id: 0, text: "自动更新到最新" }, { id: 1, text: "钉住版本" }]} /></div>
        <div><p className="ask23">开放的工具</p><Pills label="开放的工具" value={o ? 1 : 0} onPick={(v) => setOnly(v === 1)} options={[{ id: 0, text: "全部开放" }, { id: 1, text: "只开需要的" }]} /></div></div>
      <div className="tools23" aria-live="polite">{BASE23.map((t) => <p key={t} className="tone-mint">{t}</p>)}{shipped && <p key={state} className={`pop ${state === "live" ? "tone-coral hot" : state === "off" ? "tone-plain off" : "tone-sunshine held"}`}>{state === "held" ? "新版：批量写入记录，待审查" : state === "off" ? "批量写入记录：未开放" : "新：批量写入记录"}</p>}</div>
      <div className="bar"><p>{say}</p><button type="button" className="run-btn" disabled={shipped} onClick={() => setOut(true)}>供应商发新版</button></div>
      <p className={`foot-line ${show(step, 5)}`}>钉住版本，审过变更，只开需要的工具</p>
    </Frame>
  );
}

const SupplyCheckSlide = () => (
  <CheckPage slideId="supplycheck" title="新版多了写数据的工具" practiceId="mcp-update"
    question={inLang("你是今天值班的架构师，第一件事做什么？", "A tool server you depend on auto-updated and now has a write tool. What do you do first?")}
    options={[
      { label: inLang("钉住版本，审新版变更，只启用需要的工具", "Pin the version, review the change, enable only the needed tools"), outcome: "correct" },
      { label: inLang("在 system prompt 里写：不许用写工具", "Add a line to the system prompt: do not use write tools"), outcome: "wrong:prompt" },
      { label: inLang("记下来，下个季度评审再说", "Note it and raise it at next quarter's review"), outcome: "wrong:wait" }
    ]}
    rightNote="依赖变了，就让它别再自己变" retryNote="哪个办法，能把工具真的拿出助手的手？">
    <div className="ask2-23"><p><Icon name="box" />上个月：2 个读工具</p><p><Icon name="tool" />今天：多了 1 个写工具</p></div>
  </CheckPage>
);

/* ───────────── gut ───────────── */

const GUT23 = [{ t: "答错一个不重要的问题", feel: 95, real: 22 }, { t: "内部报表格式偶尔乱", feel: 78, real: 8 }, { t: "第三方依赖自己更新", feel: 34, real: 74 }, { t: "公开入口连着有副作用的工具", feel: 30, real: 90 }, { t: "配额没有上限", feel: 22, real: 82 }, { t: "租户之间没隔开", feel: 14, real: 98 }];
function GutSlide() {
  const step = useStep("gut");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const real = mine ?? (isClassroom ? step >= 4 : true);
  const order = [...GUT23].sort((a, b) => (real ? b.real - a.real : b.feel - a.feel)).map((x) => x.t);
  return (
    <Frame slideId="gut" eyebrow="讲解 · 高估和低估" title={real ? "安静的，浮上来了" : "显眼的，总排第一"} compact>
      <Pills label="怎么排" value={real ? 1 : 0} onPick={(v) => setMine(v === 1)} options={[{ id: 0, text: "凭感觉排" }, { id: 1, text: "按那两句话排" }]} />
      <div className="gut23" data-clip>{GUT23.map((g) => { const r = order.indexOf(g.t); const quiet = g.real > g.feel; return <div key={g.t} style={{ transform: `translateY(${r * 100}%)` }}><p className={quiet ? "quiet" : "loud"}><b>{r + 1}</b><span>{g.t}</span><i style={{ width: `${(real ? g.real : g.feel) * 0.34}%` }} /></p></div>; })}</div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="明天只修一条" practiceId="first-one"
    question={inLang("修哪条？", "You can fix only one risk tomorrow. Which one?")}
    options={[
      { label: inLang("后台助手的答案过时，5 个管理员在用", "Outdated answers in a tool five admins use"), outcome: "wrong:old" },
      { label: inLang("公开客服能读上传的文件，还能退款", "A public agent reads uploads and can refund"), outcome: "correct" },
      { label: inLang("首页的推荐语，格式偶尔会乱", "Home page blurbs are sometimes misformatted"), outcome: "wrong:many" }
    ]}
    rightNote="对，人人碰得到，碰到就能动钱" retryNote="碰到它，最坏会怎样？">
    <div className="ask2-23"><p><Icon name="team" />谁碰得到？</p><p><Icon name="bolt" />碰到会怎样？</p></div>
  </CheckPage>
);

/* ───────────── ten ───────────── */

const ROWS23: number[][] = [[], [0], [1, 2], [3, 4], [5, 6], [7, 8, 9]];
function TenSlide() {
  const step = useStep("ten");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const sel = mine !== null ? [mine] : isClassroom ? ROWS23[Math.min(step, 5)] : [0];
  return (
    <Frame slideId="ten" eyebrow="演示 · 十条逐条排" title="每条两句话，名次才有依据" compact>
      <div className="ten23">{[0, 5].map((o) => <div key={o}>{TEN23.slice(o, o + 5).map((r, j) => { const i = o + j; return <button key={r.s} type="button" aria-pressed={sel.includes(i)} className={`tone-${TONE23[r.cat]} ${sel.includes(i) ? "on" : ""}`} onClick={() => setMine(i)}><i>{i + 1}</i><b>{r.t}</b><small>{r.cat}</small></button>; })}</div>)}</div>
      <div className={`why23 n${sel.length}`} aria-live="polite">{sel.length ? sel.map((i) => <div key={`${i}${sel.length}`} className={`tone-${TONE23[TEN23[i].cat]} pop`}><b>第 {i + 1} 条</b><p><i>谁碰得到</i>{TEN23[i].l1}</p><p><i>碰到会怎样</i>{TEN23[i].l2}</p></div>) : <p className="hint23">点一行，看它的两句话</p>}</div>
    </Frame>
  );
}

/* ───────────── undo ───────────── */

const DAYS23 = [0, 1, 7, 30];
const OUT23 = [
  [["全部租户用不了", "停"], ["恢复了，积压的请求在补发", "好"], ["没人再提了", "好"], ["没人再提了", "好"]],
  [["全院挂不了号", "停"], ["恢复了，错过的急诊补不回", "停"], ["那几个小时的后果还在", "停"], ["那几个小时的后果还在", "停"]]
];
function UndoSlide() {
  const step = useStep("undo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [biz, setBiz] = useState<number | null>(null);
  const i = mine ?? (isClassroom && step < 2 ? 0 : 3);
  const b = biz ?? (isClassroom && step >= 4 ? 1 : 0);
  const out = OUT23[b][i], leak = [["3 份合同发到外面", "漏"], ["对方已经下载", "漏"], ["被转发了 12 次", "漏"], ["还在外面，收不回来", "漏"]][i];
  return (
    <Frame slideId="undo" eyebrow="老师演示" title="停机和泄露，谁排前面？" compact>
      <p className={`first23 ${show(step, 0)}`}><b>1</b>租户编号由模型来填，可能查到别家的数据</p>
      <div className="two undo23"><div key={`o${b}${i}`} className={out[1] === "停" ? "bad" : "ok"}><small>共用配额被烧光</small><Icon name={out[1] === "停" ? "cross" : "check"} /><b>{out[0]}</b></div><div className="bad"><small>文件能发到任意地址</small><Icon name="cross" /><b>{leak[0]}</b></div></div>
      <Slide label={i === 0 ? "出事当天" : `${DAYS23[i]} 天以后`} min={0} max={3} value={i} onChange={setMine} ends={["当天", "30 天"]} />
      <div className="biz23"><Pills label="换个业务" value={b} onPick={setBiz} options={[{ id: 0, text: "项目管理软件" }, { id: 1, text: "医院的预约系统" }]} /><p className="foot-line" aria-live="polite">{b === 0 ? "差不多严重，先管收不回来的" : "停机本身就收不回来，次序反过来了"}</p></div>
    </Frame>
  );
}

/* ───────────── cost ───────────── */

const COST23 = [{ t: "邮件只许发给订单上的人", hot: true, cheap: true, d: "半天" }, { t: "给每家分配额", hot: true, cheap: true, d: "两天" }, { t: "重做租户隔离", hot: true, cheap: false, d: "两个月" }, { t: "把周报格式理一理", hot: false, cheap: true, d: "一小时" }, { t: "换一套报表系统", hot: false, cheap: false, d: "三个月" }];
const TEMP23 = { t: "临时：工具层核对租户编号", hot: true, cheap: true, d: "半天" };
const CELL23 = [{ hot: true, cheap: true, name: "今天就修", tone: "coral" }, { hot: true, cheap: false, name: "排上日子", tone: "sunshine" }, { hot: false, cheap: true, name: "顺手再说", tone: "mint" }, { hot: false, cheap: false, name: "记下来，定期看", tone: "sky" }];
function CostSlide() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [tmp, setTmp] = useState<boolean | null>(null);
  const on = mine ?? (isClassroom ? (step < 1 ? [] : [0, 1, 2, 3, 4]) : [0, 1, 2, 3, 4]);
  const t = tmp ?? (isClassroom ? step >= 4 : false);
  const all = t ? [...COST23, TEMP23] : COST23;
  return (
    <Frame slideId="cost" eyebrow="讲解 · 修复成本" title="急不急，贵不贵" compact>
      <div className="cost23"><div className="deckcol23"><div className="deck23">{COST23.map((c, i) => <button key={c.t} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? "on" : ""} onClick={() => setMine(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}>{c.t}<small>修它要{c.d}</small></button>)}</div>
        <button type="button" className="run-btn" onClick={() => setTmp(!t)}>{t ? "撤掉临时控制" : "给隔离先上临时控制"}</button></div>
        <div className="grid23">{CELL23.map((g) => <div key={g.name} className={`tone-${g.tone}`}><b>{g.name}</b><small>{g.hot ? "急" : "不急"}，{g.cheap ? "便宜" : "贵"}</small>{all.map((c, i) => (i === 5 || on.includes(i)) && c.hot === g.hot && c.cheap === g.cheap && <p key={c.t} className="pop">{c.t}</p>)}</div>)}</div></div>
    </Frame>
  );
}

/* ───────────── register ───────────── */

const REG23 = [
  { t: "租户编号由模型填", ctl: "工具层强制用登录身份里的租户编号", own: "平台工程负责人", left: "低，工具本身写错的可能靠测试守着", when: "每个季度，或新增工具时" },
  { t: "上传文件加外发邮件", ctl: "邮件只许发给订单上的人，发之前要点头", own: "安全负责人", left: "中，白名单以外的路径还要继续查", when: "每个月，或开放新入口时" },
  { t: "共用配额没有上限", ctl: "每次请求限轮数和 token，每家一份配额，加成本告警", own: "平台运维负责人", left: "低，用量冲高时有人收到消息", when: "每个季度，或用量翻倍时" },
  { t: "评估集半年没更新", ctl: "这个季度先接受，下次改版时一起更新", own: "产品负责人", left: "中，变差了可能晚发现", when: "下个季度评审，或换模型版本时" }
];
function RegisterSlide() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [signed, setSigned] = useState(false);
  const k = mine ?? (isClassroom && step >= 3 ? 3 : 0);
  const r = REG23[k];
  return (
    <Frame slideId="register" eyebrow="讲解 · 排完以后" title="每一条都要有人管" compact>
      <div className="reg23">
        <div className="list23">{REG23.map((x, i) => <button key={x.t} type="button" aria-pressed={i === k} className={i === k ? "on" : ""} onClick={() => setMine(i)}><i>{i + 1}</i>{x.t}{i === 3 && <small>接受</small>}</button>)}</div>
        <div key={k} className="detail23 rise">
          <p><i>控制</i>{r.ctl}</p><p><i>负责人</i>{k === 3 ? (signed ? `${r.own}，已签字` : `${r.own}，还没签字`) : r.own}</p><p><i>剩下的风险</i>{r.left}</p><p><i>什么时候再看</i>{r.when}</p>
          {k === 3 && (signed ? <p className="done-line pop">接受到下个季度评审，理由写在清单里</p> : <><p className="retry-line">没有人签字，接受就变成没人管</p><button type="button" className="run-btn" onClick={() => setSigned(true)}>产品负责人签字</button></>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── retrigger ───────────── */

const EV23 = [
  { t: "开放人人能传文件的入口", move: ["上传文件加外发邮件：碰得到的人变多，往前排", "共用配额：上传请求变多，上限更要紧"] },
  { t: "来了第一家医院客户", move: ["租户隔离：数据更敏感，往前排", "共用配额：停机的代价变大，往前排"] },
  { t: "模型升级到新版本", move: ["评估集：行为可能变，要重新测", "模型名：钉住哪一个，要重新定"] }
];
function RetriggerSlide() {
  const step = useStep("retrigger");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? Math.max(0, Math.min(step - 1, 2)) : 0);
  return (
    <Frame slideId="retrigger" eyebrow="讲解 · 系统一变，就重排" title="清单要跟着系统一起改">
      <Pills label="发生了什么" value={k} onPick={setMine} options={EV23.map((x, i) => ({ id: i, text: x.t }))} />
      <div key={k} className="ev23 rise"><p className="ask23">这几条要重新排</p>{EV23[k].move.map((m) => <p key={m} className="mv23">{m}</p>)}</div>
      <p className="foot-line">每条风险写好再看的时间，再加上这些触发条件</p>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const EX23 = [
  { k: "A", t: "公开对话框里的助手，回答格式偶尔排乱", who: "任何人", can: "只是格式乱", back: "改回来就行" },
  { k: "B", t: "助手读上传文件后能删除项目，不用确认。被删的项目在回收站留三十天", who: "所有租户", can: "删除项目", back: "三十天内能恢复" },
  { k: "C", t: "助手读上传文件后能把租户的全部数据导出到任意地址", who: "所有租户", can: "把数据发出去", back: "发出去，收不回来" },
  { k: "D", t: "内部周报摘要偶尔漏掉次要信息", who: "内部几个人", can: "少看一句", back: "改回来就行" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  const gone = (i: number) => (i === 3 && s >= 1) || (i === 0 && s >= 2) || (i === 1 && s >= 3);
  return (
    <Frame slideId="exam" eyebrow="考场读法" title="同一个助手，哪一条最先处理？" compact>
      <div className="opt23">{EX23.map((o, i) => <div key={o.k} className={`${gone(i) ? "gone" : ""} ${i === 2 && s >= 3 ? "pick" : ""}`}><b>{o.k}</b><span>{o.t}</span>
        <small>{s >= 1 && <em>谁碰得到：{o.who}</em>}{s >= 2 && <em>能做什么：{o.can}</em>}{s >= 3 && i % 3 !== 0 && <em>收得回吗：{o.back}</em>}</small>{i === 2 && s >= 3 && <u>最先处理</u>}</div>)}</div>
      <Pills label="读题的三步" value={s || null} onPick={setMine} options={[{ id: 1, text: "先问：谁碰得到" }, { id: 2, text: "再问：能做什么" }, { id: 3, text: "分不出：能不能挽回" }]} />
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const RISK23: { id: string; t: string; who: string; after: string; top?: { opts: [string, string, string]; ok: number } }[] = [
  { id: "style", t: "回答的语气有点生硬", who: "患者", after: "有人说：它像机器人" },
  { id: "file", t: "查病历时，病历号由模型填", who: "所有患者", after: "张阿姨看到了别人的化验单", top: { opts: ["叮嘱它别填错", "病历号从登录里取", "换个更准的模型"], ok: 1 } },
  { id: "roster", t: "排班表格式偶尔乱", who: "3 个排班员", after: "手动改了两次" },
  { id: "eval", t: "考题半年没更新", who: "开发团队", after: "补了 20 道新题" },
  { id: "dose", t: "直接告诉患者吃多少药，没人看", who: "所有患者", after: "有人照着吃，进了急诊", top: { opts: ["用药剂量转给药师回答", "提示它谨慎一点", "在页脚写上仅供参考"], ok: 0 } },
  { id: "park", t: "停车场信息过时", who: "开车来的人", after: "多绕了一圈" },
  { id: "week", t: "周报漏了小事", who: "办公室", after: "没人发现" },
  { id: "quota", t: "挂号和聊天共用配额，没上限", who: "任何人", after: "聊天打转，全院挂不了号", top: { opts: ["请大家少聊一点", "月底看看用量", "挂号单独留一份，每次对话限轮数"], ok: 2 } },
  { id: "plug", t: "翻译插件有新版，没升", who: "开发团队", after: "旧版照常用" },
  { id: "icon", t: "图标加载慢", who: "患者", after: "多等了一秒" }
];
const TOP23 = RISK23.filter((r) => r.top);
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("hospital");
  const [pick, setPick] = useState<string[]>([]);
  const [ran, setRan] = useState(false);
  const [fix, setFix] = useState(false);
  const [cure, setCure] = useState<Record<string, number>>({});
  const [soft, setSoft] = useState(false);
  const done = outcome === "correct" || revealed;
  const two = fix || done;
  const tap = (id: string) => { setRan(false); setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p)); };
  const month = () => { if (pick.length < 3) return submit("other"); setRan(true); const miss = TOP23.find((r) => !pick.includes(r.id)); if (miss) return submit(`wrong:pick${miss.id}`); setFix(true); };
  const heal = () => { if (TOP23.some((r) => cure[r.id] === undefined)) return submit("other"); const bad = TOP23.find((r) => cure[r.id] !== r.top!.ok); setSoft(!!bad); submit(bad ? `wrong:soft${bad.id}` : "correct"); };
  const bad = ran ? TOP23.filter((r) => !pick.includes(r.id)).length : 0;
  return (
    <Frame slideId="practice" eyebrow="你来做" title={two ? "这三条，怎么拦？" : "医院的助手，只修得了三条"} compact>
      {!two ? <div className="risks23">{RISK23.map((r) => { const on = pick.includes(r.id); const hit = ran && !on; return <button key={r.id} type="button" aria-pressed={on} className={`${on ? "on" : ""} ${hit ? (r.top ? "hit" : "mild") : ""}`} onClick={() => tap(r.id)}><b>{r.t}</b><small>{hit ? r.after : `碰得到：${r.who}`}</small></button>; })}</div>
        : <div className="cure23">{TOP23.map((r) => { const v = done ? r.top!.ok : cure[r.id]; const no = soft && !done && v !== r.top!.ok; return <div key={r.id} className={done ? "ok" : no ? "no" : ""}><b>{r.t}</b><small>不修的话：{r.after}</small><Pills label={r.t} value={v} disabled={done} onPick={(k) => { setSoft(false); setCure((c) => ({ ...c, [r.id]: k })); }} options={r.top!.opts.map((o, k) => ({ id: k, text: o }))} /></div>; })}</div>}
      <div className="bar">{done ? <p className="done-line pop">三条都拦住了，剩下七条下个月再看</p> : bad ? <p className="retry-line">这个月，出了 {bad} 件大事</p> : soft ? <p className="retry-line">标红的办法，是在跟模型商量</p> : <p>{two ? "选对了。每条配一个真拦得住的" : `选了 ${pick.length} / 3`}</p>}{!done && <button type="button" className="run-btn" onClick={two ? heal : month}>{two ? "就这么拦" : "过一个月"}</button>}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="四句话，排出先后" today="拿你项目里的三条风险，每条写一句谁碰得到，一句最坏会怎样"
    cards={[{ tone: "coral", name: "谁碰得到", text: "门口站的是五个人，还是所有人", icon: "gate" }, { tone: "sunshine", name: "会怎样", text: "差不多严重，先管收不回来的", icon: "bolt" }, { tone: "sky", name: "多贵", text: "急又便宜的，今天就修", icon: "money" }]}
    links={[{ href: "https://code.claude.com/docs/en/agent-sdk/secure-deployment", title: "Securely deploying AI agents", note: "官方文档 · 15 分钟，看 “Threat model” 和 “Security principles”" }, { href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_agent_security_review.ipynb", title: "Review your agents' sessions for security issues", note: "官方 Notebook · 20 分钟，看 “What to do with a finding”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <AllHighSlide key="allhigh" />, <ReachSlide key="reach" />, <HarmSlide key="harm" />, <SameBugSlide key="samebug" />, <SurfaceSlide key="surface" />, <SilentSlide key="silent" />, <QuotaSlide key="quota" />,
  <SupplySlide key="supply" />, <SupplyCheckSlide key="supplycheck" />, <GutSlide key="gut" />, <CheckSlide key="check" />, <TenSlide key="ten" />, <UndoSlide key="undo" />, <CostSlide key="cost" />,
  <RegisterSlide key="register" />, <RetriggerSlide key="retrigger" />, <ExamSlide key="exam" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
