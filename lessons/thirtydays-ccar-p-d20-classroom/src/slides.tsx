import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 20 · 成本账和模型下线. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>账单到了，<br />模型要下线</>} lead="下课的时候，你能说清钱花在哪儿，还能排出一张赶得上的迁移计划。" chips={["拆一份账单", "八周迁移计划"]}
    orbit={[{ text: "输入 token" }, { text: "命中率" }, { text: "长尾" }, { text: "钉住 ID" }, { text: "60 天" }, { text: "404" }]}>
    <div className="hero20"><div className="bill20"><small>本月账单</small><b>比上月多</b><i /><i /><i /><em>？？？</em></div><div className="mail20"><Icon name="mail" /><b>您在用的模型，即将下线</b></div></div></Cover>
);

/* ───────────── split ───────────── */

const FEATS = [{ id: "cs", name: "客服", pct: 70, tone: "coral", parts: [["输入，从头读", 54], ["输入，走缓存", 4], ["输出", 12]] }, { id: "rev", name: "代码审查", pct: 20, tone: "sky", parts: [["输入，从头读", 11], ["输入，走缓存", 4], ["输出", 5]] }, { id: "wk", name: "周报", pct: 10, tone: "mint", parts: [["输入，从头读", 4], ["输入，走缓存", 2], ["输出", 4]] }] as const;
function SplitSlide() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const open = mine ?? (isClassroom && step < 1 ? "" : "cs");
  const f = FEATS.find((x) => x.id === open);
  return (
    <Frame slideId="split" eyebrow="讲解 · 先拆账" title="100 块钱，花到哪儿去了？">
      <div className="split20">{FEATS.map((x) => <button key={x.id} type="button" aria-pressed={open === x.id} className={`tone-${x.tone} ${open === x.id ? "on" : ""}`} style={{ flex: x.pct + 8 }} onClick={() => setMine(open === x.id ? "" : x.id)}><b>{x.pct}</b><span>{x.name}</span></button>)}</div>
      <div className="deep20">{f ? f.parts.map(([n, v], i) => <div key={f.id + n} className={i === 0 ? "big" : ""}><span>{n}</span><i><em className="grow20" style={{ width: `${Math.max(v / f.pct * 100, 3)}%` }} /></i><b>{v} 块</b></div>) : <p>点一块，再拆一层</p>}</div>
      <p className={`foot-line ${show(step, 2)}`}>大头是输入：每次都把规则和资料从头读一遍</p>
    </Frame>
  );
}

/* ───────────── cache ───────────── */

const WHYS = [
  { id: "top", text: "开头会变", seq: ["14:02，金卡会员", "规则", "资料", "问题"], bad: 0, fix: ["规则", "资料", "14:02，金卡会员", "问题"], tip: "把会变的挪到后面" },
  { id: "gap", text: "隔太久", seq: ["规则", "资料", "问题", "…6 小时后，再来"], bad: 3, fix: ["规则", "资料", "问题", "几分钟后，再来"], tip: "用得密才划算，或者选更长的保存时间" },
  { id: "mark", text: "断点放错", seq: ["规则", "断点", "资料", "问题"], bad: 1, fix: ["规则", "资料", "断点", "问题"], tip: "断点放在固定内容的最后" }
];
function CacheSlide() {
  const step = useStep("cache");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string>("top");
  const [fix, setFix] = useState<boolean | null>(null);
  const w = WHYS.find((x) => x.id === mine)!;
  const ok = fix ?? (isClassroom ? step >= 2 : true);
  const seq = ok ? w.fix : w.seq;
  return (
    <Frame slideId="cache" eyebrow="讲解 · 缓存命中率" title="明明每次都一样，为什么不命中？" tone="night">
      <Pills label="三个原因" value={mine} onPick={(v) => { setMine(v); setFix(false); }} options={WHYS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="seq20">{seq.map((s) => <div key={s} className={`rise ${s === w.seq[w.bad] && !ok ? "bad" : ""} ${s === "断点" ? "mark" : ""}`}>{s}</div>)}</div>
      <div className="gauge20"><span>命中率</span><i><em style={{ width: ok ? "88%" : w.id === "mark" ? "24%" : "5%" }} className={ok ? "ok" : ""} /></i><b aria-live="polite">{ok ? "上来了" : "很低"}</b></div>
      <div className="bar"><p>{ok ? w.tip : "毛病在哪儿？"}</p><button type="button" className="run-btn" onClick={() => setFix(!ok)}>{ok ? "改回去看看" : "修一下"}</button></div>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const TAIL = Array.from({ length: 30 }, (_, i) => (i < 27 ? 8 + i * 0.7 : [180, 250, 330][i - 27]));
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="平均两毛，哪里不对？" compact>
      <div className="demo20"><div className={`tail20 ${s > 0 ? "all" : ""}`}>{s === 0 ? <b className="pop">平均每次 2 毛</b> : TAIL.map((h, i) => <button type="button" key={i} aria-label={`第 ${i + 1} 条请求`} className={i > 26 ? "hot" : ""} style={{ height: h }} onClick={() => setMine(i > 26 ? 2 : 1)} />)}{s > 0 && <u><span>平均</span></u>}</div>
        <div className="loop20">{s < 2 ? <p>{s === 0 ? "先排个队看看" : "点最高的那条"}</p> : <>{[1, 2, 3, 4].map((n) => <p key={n} className="pop" style={{ animationDelay: `${n * 120}ms` }}><i>{n}</i>读 order.ts，1–200 行</p>)}<p className="more20">……一共 17 次，都是同一段</p></>}</div></div>
      <div className={`fix20 ${show(s, 3)}`}><p><Icon name="tool" />工具能指定从哪行读起</p><p><Icon name="gate" />设一个最大轮数</p></div>
      <div className="bar"><p aria-live="polite">{["看着挺正常", "右边几条，窜上天了", "同一个文件，读了又读", "没换模型，也修好了"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{["把每一条排出来", "点开最贵的", "怎么修", "从头看"][s]}</button></div>
    </Frame>
  );
}

/* ───────────── pin ───────────── */

function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const moved = mine ?? (isClassroom ? step >= 1 : true);
  return (
    <Frame slideId="pin" eyebrow="讲解 · 模型名字" title="你用的名字，会自己动吗？">
      <div className="pins20">
        <div className={`tone-coral ${moved ? "hit" : ""}`}><small>早些模型的别名</small><code>claude-haiku-4-5</code><p key={String(moved)} className="pop">现在指向：{moved ? "新快照" : "旧快照"}</p><em><Icon name="flag" />会动</em></div>
        <div className="tone-sky"><small>带日期的 ID</small><code>claude-haiku-4-5-20251001</code><p>一直是这一个</p><em><Icon name="lock" />钉住了</em></div>
        <div className={`tone-mint ${show(step, 2)}`}><small>4.6 这一代开始</small><code>claude-opus-5-5</code><p>没有日期，也一直是这一个</p><em><Icon name="lock" />钉住了</em></div>
      </div>
      <div className="bar"><p aria-live="polite">{moved ? "你什么都没改，分数却变了" : "今天，一切正常"}</p><button type="button" className="run-btn" onClick={() => setMine(!moved)}>{moved ? "回到昨天" : "出了一个新快照"}</button></div>
    </Frame>
  );
}

/* ───────────── retire ───────────── */

const PHASES = [{ from: 60, name: "查谁在用，跑回归", icon: "search" }, { from: 45, name: "变差的，重调 prompt", icon: "tool" }, { from: 25, name: "再测，重建基线", icon: "chart" }, { from: 12, name: "切过去，留点余地", icon: "flag" }] as const;
function RetireSlide() {
  const step = useStep("retire");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const gone = mine ?? (isClassroom ? [0, 30, 60][Math.min(step, 2)] : 60);
  const left = 60 - gone;
  const now = PHASES.reduce((a, p, i) => (left <= p.from ? i : a), 0);
  return (
    <Frame slideId="retire" eyebrow="讲解 · 下线通知" title="六十天，其实不宽松">
      <div className="count20"><p className={left === 0 ? "zero" : ""}><b>{left}</b><span>天后下线</span></p>{left === 0 ? <div className="dead20 pop"><code>404 not_found_error</code><span>请求直接失败，没人替你换</span></div> : <div className="phases20">{PHASES.map((p, i) => <div key={p.name} className={i === now ? "on" : i < now ? "past" : ""}><Icon name={i < now ? "check" : p.icon} /><span>{p.name}</span></div>)}</div>}</div>
      <Slide label="日子往后走" min={0} max={60} step={5} value={gone} onChange={setMine} ends={["收到通知", "下线日"]} />
      <p className={`foot-line ${show(step, 2)}`}>可以推迟，但推不过这一天</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“这个月怎么这么贵？”" practiceId="finance"
    question={inLang("哪种回答，财务能放心地走？", "Which answer lets finance leave reassured?")}
    options={[
      { label: inLang("用的人多了，很正常", "More people are using it, that is normal"), outcome: "wrong:more" },
      { label: inLang("七成在客服，没吃到缓存，下周修好", "70% is support, missing the cache, fixed next week"), outcome: "correct" },
      { label: inLang("马上换便宜的模型，下个月就降", "We will switch to a cheaper model right away"), outcome: "wrong:cheap" }
    ]}
    rightNote="对：在哪儿，为什么，哪天修好" retryNote="你要是财务，最想听到哪三样？">
    <div className="knock20"><Icon name="user" /><p>“我不懂 token。<br />你就告诉我，钱去哪儿了。”</p></div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const CARDS20 = [{ id: "tune", w: 2, text: "针对表格，重调 prompt" }, { id: "wait", w: 3, text: "先等等，看别人怎么做" }, { id: "audit", w: 1, text: "查清谁在用旧模型" }, { id: "base", w: 1, text: "再跑一遍，重建基线" }, { id: "jump", w: 1, text: "不测了，直接切过去" }, { id: "reg", w: 1, text: "新模型上跑一遍回归" }, { id: "go", w: 1, text: "钉住新 ID，切换" }];
const GOOD20 = ["audit", "reg", "tune", "base", "go"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("migrate-plan");
  const [mine, setMine] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const plan = done ? GOOD20 : mine;
  const used = plan.reduce((s, id) => s + CARDS20.find((c) => c.id === id)!.w, 0);
  const tap = (id: string) => { if (done) return; setNote(""); setMine((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id])); };
  const go = () => {
    const bad = (o: Parameters<typeof submit>[0], t: string) => { setNote(t); submit(o); };
    if (!mine.length) return bad("other", "先点第一步");
    if (mine.includes("wait")) return bad("wrong:wait", "有一张，只是在等");
    if (mine.includes("jump")) return bad("wrong:jump", "有一张，跳过了测试");
    if (mine.some((id, i) => i > 0 && GOOD20.indexOf(id) < GOOD20.indexOf(mine[i - 1]))) return bad("wrong:order", "顺序不太对");
    if (mine.length < 5) return bad("wrong:missing", "还少了一步");
    setNote(""); submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="八周后下线，怎么排？" compact>
      <div className="weeks20" data-clip><div>{plan.map((id, i) => { const c = CARDS20.find((x) => x.id === id)!; return <button type="button" key={id} className={`tone-${["sky", "mint", "sunshine", "bubblegum", "coral", "sky", "mint"][i]} pop`} style={{ flex: `0 0 ${Math.min(c.w, 8) * 12.5}%` }} onClick={() => tap(id)} aria-label={`拿掉：${c.text}`}><b>{i + 1}</b><span>{c.w} 周</span></button>; })}</div><p>{Array.from({ length: 8 }, (_, i) => <i key={i}>第 {i + 1} 周</i>)}</p><em className={used > 8 ? "over" : ""}>下线日</em></div>
      <div className="cards20">{CARDS20.map((c) => { const at = plan.indexOf(c.id); return <button type="button" key={c.id} disabled={done} aria-pressed={at >= 0} className={at >= 0 ? "on" : ""} onClick={() => tap(c.id)}><i>{at >= 0 ? at + 1 : "+"}</i><span>{c.text}</span><small>{c.w} 周</small></button>; })}</div>
      <div className="bar">{done ? <p className="done-line pop">六周做完，还剩两周机动</p> : note ? <p className="retry-line">{note}</p> : <p>{used > 8 ? "超过下线日了" : plan.length ? `用了 ${used} 周` : "表格计算变差了，别的都不差"}</p>}{!done && <button type="button" className="run-btn" onClick={go}>就这么排</button>}</div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS = [{ tone: "sky", name: "不会的", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏的", fix: "练圈“没做过什么”" }, { tone: "bubblegum", name: "被带跑的", fix: "说出它错在哪儿" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 4 阶段测" title="先找：什么还没做过？">
      <div className="stem20"><p>新版跑了<u>一遍</u>，评委说它赢了七成。评委用了半年，<mark>从来没跟人工对过分</mark>。</p><span className={show(step, 1)}>↑ 没做过的那件事，多半就是答案</span></div>
      <div className="three pace20"><div><Icon name="lock" /><b>关掉资料</b></div><div><Icon name="clock" /><b>一题不到 1 分 45 秒</b></div><div><Icon name="flag" /><b>先写“我为什么选它”</b></div></div>
      <div className={`three heaps20 ${show(step, 2)}`}>{HEAPS.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="账要拆，日子要倒着排" today="查一下，你项目里写的模型名字，是别名还是钉住的 ID"
    cards={[{ tone: "coral", name: "拆账", text: "先找大头，再看命中率", icon: "money" }, { tone: "sunshine", name: "看长尾", text: "排个队，从最贵的查起", icon: "chart" }, { tone: "sky", name: "下线日", text: "先测、再调、重建基线、切", icon: "clock" }]}
    links={[{ href: "https://platform.claude.com/docs/en/about-claude/model-deprecations", title: "Model deprecations", note: "官方文档 · 看 “Auditing model usage” 和 “Best practices”" }, { href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/usage_cost_api.ipynb", title: "Usage & Cost Admin API Cookbook", note: "官方 Notebook · 15 分钟，学怎么分组查账" }, { href: "https://www.youtube.com/watch?v=bJKdXhnw7NU", title: "Architecting for model step-changes", note: "官方视频 · 27 分钟，换模型不用推倒重来" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SplitSlide key="split" />, <CacheSlide key="cache" />, <DemoSlide key="demo" />, <PinSlide key="pin" />, <RetireSlide key="retire" />, <CheckSlide key="check" />,
  <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
