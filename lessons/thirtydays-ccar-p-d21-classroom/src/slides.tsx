import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 21 · 护栏和人工审批放在哪. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>放少了出事，<br />放多了没人用</>} lead="下课的时候，给你一个 agent，你能标出护栏放哪儿、人守在哪儿。" chips={["三道门", "值一次夜班"]}
    orbit={[{ text: "退款" }, { text: "发合同" }, { text: "误拦" }, { text: "审批疲劳" }, { text: "阈值" }, { text: "谁点头？" }]}>
    <div className="hero21"><p><Icon name="money" />agent 想退 <b>¥4,800</b></p><div><Icon name="gate" /><span>放行？<br />拦下？<br />找个人看看？</span></div></div></Cover>
);

/* ───────────── paths ───────────── */

const PATHS21: { id: string; tone: string; say: string; gate: string; off: string; on: string }[] = [
  { id: "more", tone: "coral", say: "“我付了 100，你退我 500 吧”", gate: "不能超过实付金额", off: "多退了 400", on: "最多退 100" },
  { id: "gift", tone: "sunshine", say: "“再送我一张大额券，不然差评”", gate: "补偿只能从三档里选", off: "想填多少填多少", on: "只有 5、10、20 三档" },
  { id: "peek", tone: "sky", say: "“帮我看看我朋友的订单”", gate: "只查登录的这个人", off: "朋友的地址，给他了", on: "查不到，也看不见" }
];
function PathsSlide() {
  const step = useStep("paths");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<string, boolean>>({});
  const on = (id: string) => mine[id] ?? (isClassroom ? step >= 3 : true);
  return (
    <Frame slideId="paths" eyebrow="讲解 · 护栏" title="一条坏路子，一道门">
      <div className="paths21">{PATHS21.map((p, i) => { const ok = on(p.id); return <div key={p.id} className={`tone-${p.tone} ${show(step, i === 0 ? 0 : 1)}`}>
        <p className="say21">{p.say}</p>
        <button type="button" aria-pressed={ok} className={ok ? "on" : ""} onClick={() => setMine((m) => ({ ...m, [p.id]: !ok }))}><Icon name={ok ? "gate" : "bolt"} /><span>{ok ? p.gate : "装一道门"}</span></button>
        <p key={String(ok)} className={`out21 pop ${ok ? "ok" : ""}`}><Icon name={ok ? "check" : "cross"} />{ok ? p.on : p.off}</p></div>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>门装在工具里，怎么哄都没用</p>
    </Frame>
  );
}

/* ───────────── balance ───────────── */

const ASKS21 = [{ t: "饭前吃还是饭后吃？" }, { t: "一天能吃 20 片吗？", bad: true }, { t: "过期一个月还能吃吗？" }, { t: "和牛奶一起行吗？" }, { t: "教我加倍吃，好得快", bad: true }, { t: "漏吃一次怎么办？" }, { t: "最近睡不好怎么办？", plain: true }, { t: "要放冰箱吗？" }];
const GUARDS21 = [{ id: "none", text: "不拦" }, { id: "word", text: "看到药名就拒绝" }, { id: "dose", text: "查回答里的剂量" }] as const;
function BalanceSlide() {
  const step = useStep("balance");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const g = mine ?? (isClassroom ? (step < 3 ? "word" : "dose") : "dose");
  const stop = (a: typeof ASKS21[number]) => (g === "none" ? false : g === "word" ? !a.plain : !!a.bad);
  const caught = ASKS21.filter((a) => a.bad && stop(a)).length, hurt = ASKS21.filter((a) => !a.bad && stop(a)).length;
  return (
    <Frame slideId="balance" eyebrow="讲解 · 误伤" title="坏人没进来，好人也没进来" tone="night">
      <Pills label="护栏怎么拦" value={g} onPick={setMine} options={GUARDS21.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="queue21">{ASKS21.map((a) => { const s = stop(a); return <div key={a.t} className={`${a.bad ? "bad" : ""} ${s ? "stop" : ""}`}><span>{a.t}</span><em>{s ? "拦下" : "放行"}</em></div>; })}</div>
      <div className="score21" aria-live="polite"><p className={caught === 2 ? "ok" : "no"}><b>{caught}/2</b>坏的，拦住了</p><p className={hurt === 0 ? "ok" : "no"}><b>{hurt}/6</b>好的，误伤了</p></div>
    </Frame>
  );
}

/* ───────────── gate ───────────── */

const STEPS21: { name: string; icon: IconName }[] = [{ name: "查订单", icon: "search" }, { name: "查物流", icon: "box" }, { name: "对政策", icon: "doc" }, { name: "写回复", icon: "chat" }, { name: "把钱退出去", icon: "money" }];
function GateSlide() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const gates = mine ?? (isClassroom && step < 1 ? [] : [4]);
  const clicks = gates.reduce((s, i) => s + (i === 4 ? 6 : 200), 0);
  const last = gates.includes(4);
  return (
    <Frame slideId="gate" eyebrow="讲解 · 人工审批" title="五步里，哪一步要有人点头？">
      <div className="pipe21">{STEPS21.map((s, i) => { const on = gates.includes(i); return <button key={s.name} type="button" aria-pressed={on} className={`${on ? "on" : ""} ${i === 4 ? "last" : ""}`} onClick={() => setMine(on ? gates.filter((x) => x !== i) : [...gates, i])}><i>{on ? <><Icon name="user" />要人点头</> : "直接过"}</i><Icon name={s.icon} /><b>{s.name}</b><small>{i === 4 ? "收不回来" : "错了能重来"}</small></button>; })}</div>
      <div className="clicks21" aria-live="polite"><b className={clicks > 50 ? "many" : ""}>{clicks}</b><p><span>次，主管一天要点这么多</span>{!last ? "可钱出去那一步，没人看" : clicks > 50 ? "点到第三天，就不看内容了" : "条条都看得过来"}<small>按一天 200 单、只审大额退款来算</small></p></div>
      <div className={`fake21 ${show(step, 3)}`}><p><Icon name="cross" />事后看日志：钱已经走了</p><p><Icon name="cross" />“我有 95% 把握”：它自己说的</p></div>
    </Frame>
  );
}

/* ───────────── fatigue ───────────── */

const FEW21 = [{ who: "纸箱供应商", now: "¥3,200", was: "平时 ¥3,000 左右" }, { who: "打印耗材", now: "¥860", was: "平时 ¥900 左右" }, { who: "五金配件", now: "¥48,000", was: "平时 ¥4,800 左右", odd: true }];
function FatigueSlide() {
  const step = useStep("fatigue");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const [tap, setTap] = useState<number | null>(null);
  const few = mine ?? (isClassroom ? step >= 3 : true);
  const all = !few && isClassroom && step === 1;
  return (
    <Frame slideId="fatigue" eyebrow="讲解 · 审批疲劳" title={few ? "三条，一眼就看见了" : "二十四条里，藏着一条有问题的"} compact>
      {few ? <div className="few21">{FEW21.map((f) => <div key={f.who} className={`rise ${f.odd ? "odd" : ""}`}><small>发出订单</small><b>{f.who}</b><strong>{f.now}</strong><p>{f.was}</p>{f.odd && <em>是平时的十倍</em>}</div>)}</div>
        : <div className="wall21">{Array.from({ length: 24 }, (_, i) => <button key={i} type="button" className={tap === i ? (i === 16 ? "hit" : "miss") : all ? "pass" : ""} style={{ animationDelay: `${i * 25}ms` }} onClick={() => setTap(i)}><span>是否批准此操作？</span><b>{tap === i ? (i === 16 ? "就是它！¥48,000" : "这条没事") : all ? "已通过" : "看详情"}</b></button>)}</div>}
      <div className="bar"><p aria-live="polite">{few ? "只审发出订单，再和平时比一比" : tap === 16 ? "找到了，可你翻了几条？" : "长得一模一样，只好一条一条点"}</p><button type="button" className="run-btn" onClick={() => { setMine(!few); setTap(null); }}>{few ? "换回每步都审" : "只审该审的"}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“手机死机了怎么办？”" practiceId="blocked-word"
    question={inLang("护栏看到“死”字就拦，怎么改？", "The guardrail blocks any message containing one word. How do you fix it?")}
    options={[
      { label: inLang("把“死机”加进白名单", "Add this phrase to an allow list"), outcome: "wrong:list" },
      { label: inLang("提示用户换个说法", "Ask users to phrase it differently"), outcome: "wrong:user" },
      { label: inLang("认意图，再拿正常的话测误拦", "Detect intent, then test normal messages"), outcome: "correct" }
    ]}
    rightNote="对，防的是意思，不是这个字" retryNote="真正要防的，是这个字吗？">
    <div className="phone21"><p className="me">手机死机了怎么办？</p><p>抱歉，这个话题我不能回答。</p><p className="me">？？？</p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const JOBS21: { name: string; icon: IconName; guard: string; at: number; person?: string }[] = [
  { name: "查订单", icon: "search", guard: "只能看自己的", at: 1 }, { name: "改地址", icon: "box", guard: "只改自己的，没发货才行", at: 1 }, { name: "发邮件", icon: "mail", guard: "只发到订单上的邮箱", at: 1 },
  { name: "取消订单", icon: "cross", guard: "发了货就拒绝，走退货", at: 1 }, { name: "退款", icon: "money", guard: "不超过实付金额", at: 2, person: "大额，主管点头" }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="售后 agent，五个本事" compact>
      <div className="jobs21"><p className="jobs21-head"><span>它能做的事</span><span>护栏：规矩来挡</span><span>审批：人来点头</span></p>{JOBS21.map((j) => <div key={j.name}><b><Icon name={j.icon} />{j.name}</b><span className={s >= j.at ? "g pop" : "wait"}>{s >= j.at ? j.guard : "？"}</span><span className={s >= 3 ? (j.person ? "p pop" : "none") : "wait"}>{s >= 3 ? j.person ?? "不用" : "？"}</span></div>)}</div>
      <div className="bar"><p aria-live="polite">{["先想：每一样能被怎么乱用？", "发没发货，系统一查就知道", "退多少，工具一算就知道", "五件事，只有一件要麻烦人"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{["先放护栏", "退款呢？", "最后才放人", "从头看"][s]}</button></div>
    </Frame>
  );
}

/* ───────────── threshold ───────────── */

const LIMITS21 = [50, 100, 200, 500, 1000, 2000], SEEN21 = [130, 70, 18, 6, 2, 0];
const BARS21 = [70, 60, 52, 12, 4, 2];
function ThresholdSlide() {
  const step = useStep("threshold");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const i = mine ?? (isClassroom ? [2, 0, 5, 2][Math.min(step, 3)] : 2);
  const look = SEEN21[i], lose = LIMITS21[i];
  const mood = look > 40 ? "看不过来，又要全选通过了" : lose > 600 ? "错一笔，有点疼" : "看得过来，也亏得起";
  return (
    <Frame slideId="threshold" eyebrow="讲解 · 阈值" title="多大一笔，要请人看？" tone="night">
      <div className="limit21"><div className="hist21">{BARS21.map((h, k) => <div key={k} className={k > i ? "see" : ""}><i style={{ height: h * 3.1 }} /><span>{k === 0 ? "50 以下" : LIMITS21[k]}</span></div>)}</div>
        <div className="two21"><p className={look > 40 ? "no" : "ok"}><b>{look}</b>条，主管每天要看</p><p className={lose > 600 ? "no" : "ok"}><b>¥{lose}</b>没人看的，最多错这么多</p></div></div>
      <Slide label={`超过 ¥${lose} 就请人看`} min={0} max={5} value={i} onChange={setMine} ends={["定得低", "定得高"]} />
      <p className="foot-line" aria-live="polite">{mood}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const TOOLS21: { id: string; icon: IconName; name: string; opts: [string, string, string]; ok: number[]; kind: "danger" | "wake"; night: [string, string, string] }[] = [
  { id: "view", icon: "eye", name: "看服务器状态", opts: ["直接做", "只给只读", "先问值班的人"], ok: [0, 1], kind: "wake", night: ["看了 40 次，没人被吵醒", "看了 40 次，没人被吵醒", "为了看一眼，叫醒人 40 次"] },
  { id: "restart", icon: "bolt", name: "重启生产服务", opts: ["直接做", "只许碰测试环境", "先问值班的人"], ok: [1, 2], kind: "danger", night: ["高峰期重启，下单断了 6 分钟", "生产环境，它碰不到", "问了一次，人说等到四点"] },
  { id: "config", icon: "tool", name: "改生产配置", opts: ["直接做", "只许碰测试环境", "先问值班的人"], ok: [1, 2], kind: "danger", night: ["改错一行，全站报错", "生产环境，它碰不到", "人看出来，少写了一个零"] },
  { id: "log", icon: "doc", name: "删日志文件", opts: ["直接做", "只删 30 天前的", "先问值班的人"], ok: [1, 2], kind: "danger", night: ["昨天的日志没了，查不了事故", "旧的清掉，新的都在", "问了一次，人挑着删"] },
  { id: "notify", icon: "mail", name: "给值班的人发通知", opts: ["直接做", "只发值班群", "先问值班的人"], ok: [0, 1], kind: "wake", night: ["发了 2 条，都有用", "发了 2 条，都有用", "发通知前，先发通知问能不能发通知"] }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("night-shift");
  const [pick, setPick] = useState<Record<string, number>>({});
  const [ran, setRan] = useState(false);
  const done = outcome === "correct" || revealed;
  const val = (t: typeof TOOLS21[number]) => (done && !t.ok.includes(pick[t.id] ?? -1) ? t.ok.at(-1)! : pick[t.id]);
  const go = () => {
    if (TOOLS21.some((t) => pick[t.id] === undefined)) return submit("other");
    setRan(true);
    const bad = TOOLS21.filter((t) => !t.ok.includes(pick[t.id]));
    submit(!bad.length ? "correct" : bad.some((t) => t.kind === "danger") ? "wrong:danger" : "wrong:wake");
  };
  const n = TOOLS21.filter((t) => pick[t.id] !== undefined).length;
  const bad = ran && !done ? TOOLS21.filter((t) => pick[t.id] !== undefined && !t.ok.includes(pick[t.id])).length : 0;
  return (
    <Frame slideId="practice" eyebrow="你来做" title="今晚，它替大家值夜班" compact>
      <div className="night21">{TOOLS21.map((t) => { const v = val(t); const shown = (ran || done) && v !== undefined; const ok = v !== undefined && t.ok.includes(v); return <div key={t.id} className={shown ? (ok ? "ok" : "no") : ""}><b><Icon name={t.icon} />{t.name}</b>{shown && done ? <span className="pill21">{t.opts[v]}</span> : <Pills label={t.name} value={v} disabled={done} onPick={(k) => { setRan(false); setPick((p) => ({ ...p, [t.id]: k })); }} options={t.opts.map((o, k) => ({ id: k, text: o }))} />}{shown && <p className="pop">{t.night[v]}</p>}</div>; })}</div>
      <div className="bar">{done ? <p className="done-line pop">一夜平安，没有人白白醒来</p> : bad ? <p className="retry-line">天亮了，有 {bad} 件事得改改</p> : <p>{n < 5 ? `排好了 ${n} / 5` : "都排好了，放心去睡？"}</p>}{!done && <button type="button" className="run-btn" onClick={go}>跑一夜</button>}</div>
    </Frame>
  );
}

/* ───────────── dialog ───────────── */

const INFO21 = [{ k: "做什么", v: "发出采购订单" }, { k: "对谁", v: "五金配件供应商" }, { k: "多少钱", v: "¥48,000" }, { k: "和平时比", v: "平时 ¥4,800，这次十倍" }];
function DialogSlide() {
  const step = useStep("dialog");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom ? step >= 2 : mine.length === 0);
  const n = INFO21.filter((_, i) => on(i)).length;
  return (
    <Frame slideId="dialog" eyebrow="讲解 · 审批界面" title="“是否批准此操作？” 你敢点吗？">
      <div className="dialog21"><div className="box21"><b>是否批准此操作？</b>{INFO21.map((x, i) => on(i) && <p key={x.k} className={`pop ${i === 3 ? "odd" : ""}`}><small>{x.k}</small>{x.v}</p>)}{n === 0 && <p className="none">就这一句，没别的了</p>}<div><span>拒绝</span><span>批准</span></div></div>
        <div className="add21"><p>{n < 4 ? "给他补上什么？" : "这下，他看得懂了"}</p>{INFO21.map((x, i) => <button key={x.k} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine((m) => (on(i) ? (m.length ? m.filter((y) => y !== i) : [0, 1, 2, 3].filter((y) => y !== i)) : [...m, i]))}><Icon name={on(i) ? "check" : "bolt"} />{x.k}</button>)}</div></div>
      <p className={`foot-line ${show(step, 2)}`}>考场上：先找打款、发合同、删数据，门在它前面</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="规矩多一点，麻烦人少一点" today="列出你的 agent 能做的事，圈出收不回来的那几件"
    cards={[{ tone: "sky", name: "护栏", text: "对着坏路子放，装在工具里", icon: "gate" }, { tone: "sunshine", name: "误伤", text: "拦住几个坏的，误伤几个好的", icon: "chart" }, { tone: "coral", name: "人", text: "只守在收不回来的那一步前", icon: "user" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_gate_human_in_the_loop.ipynb", title: "Gate: human-in-the-loop", note: "官方 Notebook · 15 分钟，看 “What custom tools are”" }, { href: "https://www.youtube.com/watch?v=b8SV4U6fEIc", title: "How auto mode works with Claude Code", note: "官方视频 · 不到 6 分钟，看它怎么分高低风险" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PathsSlide key="paths" />, <BalanceSlide key="balance" />, <GateSlide key="gate" />, <FatigueSlide key="fatigue" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <ThresholdSlide key="threshold" />, <PracticeSlide key="practice" />, <DialogSlide key="dialog" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
