import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 20 · 成本账和模型下线. One slide per narration section, same ids and order.
// Main case: one company, three Claude features, a bill of 10,000 a month (so one share is 1%).

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const WelcomeSlide = () => (
  <Cover title={<>账单到了，<br />模型要下线</>} lead="下课的时候，你能说清钱花在哪儿，还能排出一张赶得上的迁移计划。" chips={["拆一份账单", "八周迁移计划"]}
    orbit={[{ text: "输入 token" }, { text: "命中率" }, { text: "长尾" }, { text: "钉住名字" }, { text: "60 天" }, { text: "404" }]}>
    <div className="hero20"><div className="bill20"><small>本月账单</small><b>比上月多</b><i /><i /><i /><em>？？？</em></div><div className="mail20"><Icon name="mail" /><b>您在用的模型，即将下线</b></div></div></Cover>
);

/* ───────────── lens ───────────── */

const LENSES = [
  { id: "feat", name: "按功能", rows: [["客服", 70, "coral"], ["代码审查", 20, "sky"], ["周报", 10, "mint"]], says: "先查哪一块，但没说它为什么贵" },
  { id: "type", name: "按 token 类型", rows: [["输入，没吃到缓存", 72, "coral"], ["输入，吃到缓存", 4, "mint"], ["输出", 24, "sunshine"]], says: "贵在输入，而且多数没吃到缓存" },
  { id: "tier", name: "按模型档位", rows: [["中档：客服、周报", 80, "sky"], ["高档：代码审查", 20, "bubblegum"]], says: "换档位最多动 20，还得重测质量" },
  { id: "dist", name: "按单次请求", rows: [["98% 的普通请求", 49, "sky"], ["最贵的 2%", 51, "coral"]], says: "尾巴花掉一半，排了队才看得见", note: "代码审查这一块里" }
] as const;
function LensSlide() {
  const step = useStep("lens");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? LENSES[isClassroom ? clamp(step - 1, 0, 3) : 0].id;
  const l = LENSES.find((x) => x.id === id)!;
  return (
    <Frame slideId="lens" eyebrow="讲解 · 拆账" title="同一张账，四种拆法" compact>
      <Pills label="拆法" value={id} onPick={setMine} options={LENSES.map((x) => ({ id: x.id, text: x.name }))} />
      <div className="rows20">{l.rows.map(([n, v, t]) => <div key={id + n} className={`tone-${t}`}><span>{n}</span><i><em className="grow20" style={{ width: `${Math.max(v, 4)}%` }} /></i><b>{v}</b></div>)}</div>
      <p className="sum20">{"note" in l ? `${l.note}，` : ""}合计 100</p>
      <p className={`foot-line ${show(step, 1)}`}>{l.says}</p>
    </Frame>
  );
}

/* ───────────── input ───────────── */

const inTok = (k: number) => 4000 + 1000 * (k - 1);
const newTok = (k: number) => (k === 1 ? 4000 : 1000);
const priced = (n: number) => { let t = 0; for (let k = 1; k <= n; k++) t += k === 1 ? 4000 * 1.25 : inTok(k - 1) * 0.1 + 1000 * 1.25; return t; };
function InputSlide() {
  const step = useStep("input");
  const { isClassroom } = useLesson();
  const [turns, setTurns] = useState<number | null>(null);
  const [cache, setCache] = useState<boolean | null>(null);
  const n = turns ?? 5;
  const c = cache ?? (isClassroom && step >= 3);
  const paid = Array.from({ length: n }, (_, i) => inTok(i + 1)).reduce((a, b) => a + b, 0);
  const fresh = Array.from({ length: n }, (_, i) => newTok(i + 1)).reduce((a, b) => a + b, 0);
  return (
    <Frame slideId="input" eyebrow="讲解 · 输入为什么是大头" title="每一轮，都把历史重发一遍" compact>
      <div className="cols20">{Array.from({ length: 10 }, (_, i) => { const k = i + 1, on = k <= n; return <div key={k} className={on ? "on" : ""} style={{ height: `${(inTok(k) / 13000) * 100}%` }}><i style={{ flex: inTok(k) - newTok(k) }} /><b style={{ flex: newTok(k) }} /><span>{k}</span></div>; })}</div>
      <p className="legend20"><i className="old" />重发的旧内容<i className="new" />这一轮新写的</p>
      <div className="stats20"><div><small>输入要付</small><b>{fmt(paid)}</b></div><div><small>真正新写的</small><b>{fmt(fresh)}</b></div><div className="hot"><small>重发的</small><b>{fmt(paid - fresh)}</b></div>{c && <div className="mint pop"><small>用了缓存，折合约</small><b>{fmt(priced(n))}</b></div>}</div>
      <Slide label="agent 跑了几轮" min={1} max={10} step={1} value={n} onChange={setTurns} ends={["1 轮", "10 轮"]} />
      <div className="bar"><p aria-live="polite">{c ? "每一轮重发的部分读缓存，只花一个零头" : n >= 10 ? "轮数翻了一倍，输入却近三倍" : "每多一轮，旧内容又发一遍"}</p><button type="button" className="run-btn" onClick={() => setCache(!c)}>{c ? "关掉缓存" : "打开缓存"}</button></div>
    </Frame>
  );
}

/* ───────────── cache ───────────── */

const CASES = [
  { id: "top", text: "前缀变了", before: [2000, 38000, 600], after: [40000, 0, 680], seq: ["14:02 金卡会员", "规则", "资料", "断点", "问题"], bad: 0, fixed: ["规则", "资料", "断点", "14:02 金卡会员", "问题"], tip: "会变的挪到断点后面" },
  { id: "gap", text: "隔太久", before: [0, 40000, 600], after: [40000, 0, 600], seq: ["规则", "资料", "断点", "问题", "6 小时后再来"], bad: 4, fixed: ["规则", "资料", "断点", "问题", "几分钟后再来"], tip: "请求隔得密一点，或者换一小时保存" },
  { id: "mark", text: "断点放错", before: [0, 40600, 0], after: [40000, 0, 600], seq: ["规则", "资料", "问题", "断点"], bad: 3, fixed: ["规则", "资料", "断点", "问题"], tip: "断点放在固定内容的最后" },
  { id: "short", text: "太短没缓存", before: [0, 0, 1400], after: [1200, 0, 200], seq: ["规则，只有 800 token", "断点", "问题"], bad: 0, fixed: ["规则，补到 1,200 token", "断点", "问题"], tip: "补到最短长度；本来就短，就不用管" }
] as const;
function CacheSlide() {
  const step = useStep("cache");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [fix, setFix] = useState<boolean | null>(null);
  const id = mine ?? CASES[isClassroom ? clamp(step - 2, 0, 3) : 0].id;
  const w = CASES.find((x) => x.id === id)!;
  const ok = fix ?? (isClassroom && step >= 6);
  const [rd, wr, nw] = ok ? w.after : w.before;
  const pct = (rd / (rd + wr + nw)) * 100;
  const seq = ok ? w.fixed : w.seq;
  return (
    <Frame slideId="cache" eyebrow="讲解 · 缓存命中率" title="命中率怎么算，低了查什么" tone="night" compact>
      <Pills label="四个原因" value={id} onPick={(v) => { setMine(v); setFix(false); }} options={CASES.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="seq20">{seq.map((s, i) => <div key={s} className={`rise ${i === w.bad && !ok ? "bad" : ""} ${s === "断点" ? "mark" : ""}`}>{s}</div>)}</div>
      <div className="tiles20"><div><small>缓存读取</small><b>{fmt(rd)}</b></div><div><small>缓存写入</small><b>{fmt(wr)}</b></div><div><small>新输入</small><b>{fmt(nw)}</b></div></div>
      <div className="gauge20 rate20"><span>命中率</span><i><em style={{ width: `${Math.max(pct, 1)}%` }} className={ok ? "ok" : ""} /></i><b aria-live="polite">{pct.toFixed(1)}%，{ok ? "上来了" : "很低"}</b></div>
      <div className="bar"><p>{ok ? w.tip : "读取 ÷（读取 + 写入 + 新输入）"}</p><button type="button" className="run-btn" onClick={() => setFix(!ok)}>{ok ? "改回去看看" : "修复一下"}</button></div>
    </Frame>
  );
}

/* ───────────── output ───────────── */

const LEVERS = [
  { id: "cache", text: "加缓存", hit: "in", say: "只动输入这一段，输出一个字也不会变便宜" },
  { id: "effort", text: "调低 effort，限制输出长度", hit: "out", say: "动输出这一段：写得更短，想得更少。评估显示质量没掉，才降" },
  { id: "batch", text: "走批处理", hit: "both", say: "两段一起打五折，条件是不急着要结果" }
] as const;
function OutputSlide() {
  const step = useStep("output");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? ([null, "effort", "batch", null] as const)[Math.min(step, 3)] : null);
  const l = LEVERS.find((x) => x.id === id);
  const lit = (part: "in" | "out") => (l && (l.hit === part || l.hit === "both") ? "lit" : l ? "dim" : "");
  return (
    <Frame slideId="output" eyebrow="讲解 · 输出为主的时候" title="大头在输出，缓存帮不上" compact>
      <p className="cap20">周报生成，10 份里：</p>
      <div className="out20"><div className={`tone-sky ${lit("in")}`}><b>输入 4</b><span>缓存只能动这里</span></div><div className={`tone-coral ${lit("out")}`}><b>输出 6</b><span>周报写得长</span></div>{l?.id === "batch" && <em className="pop">× 0.5</em>}</div>
      <div className="pills" role="group" aria-label="办法">{LEVERS.map((x) => <button key={x.id} type="button" aria-pressed={id === x.id} className={id === x.id ? "on" : ""} onClick={() => setMine(id === x.id ? "" : x.id)}>{x.text}</button>)}</div>
      <p className="say20" aria-live="polite">{l ? l.say : "点一个办法，看它动到哪一段"}</p>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const TAIL = Array.from({ length: 30 }, (_, i) => (i < 27 ? 8 + i * 0.7 : [180, 250, 330][i - 27]));
const BAR_SAY = ["一个月 10,000 次，一共 2,000 块", "按花费排开，右边几根窜上了天", "百分之二的请求，花了一半多", "同一个文件，读了又读", "工具每次只给开头一段", "上限只是保险，工具才是病根", "没换模型，也修好了"];
const BTN_SAY = ["把每一条排出来", "算一遍账", "打开最贵的那条", "为什么读不到后面", "怎么修", "估一估能省多少", "从头看"];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [fixed, setFixed] = useState(false);
  const s = mine ?? (isClassroom ? Math.min(step, 6) : 0);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="平均两毛，哪里不对？" compact>
      <div className="demo20">
        <div className={`tail20 ${s > 0 ? "all" : ""}`}>{s === 0 ? <b className="pop">平均每次 2 毛</b> : TAIL.map((h, i) => <button type="button" key={i} aria-label={`第 ${i + 1} 条请求`} className={`${i > 26 ? "hot" : ""} ${pick === i ? "sel" : ""}`} style={{ height: h }} onClick={() => setPick(i)} />)}{s > 0 && <u><span>平均</span></u>}</div>
        <div className="panel20">
          {s === 0 && <p className="pop">一个月 10,000 次请求，一共 2,000 块，是账单的两成</p>}
          {s === 1 && <p className="pop">{pick === null ? "点一根柱子，看它花了多少" : `这一条：${pick > 26 ? "5.1 元" : "0.1 元"}`}</p>}
          {s === 2 && <div className="calc20 pop"><p>9,800 条 × 0.1 元 = <b>980</b></p><p>200 条 × 5.1 元 = <b>1,020</b></p><p className="hot">2% 的请求，花了 51%</p></div>}
          {s === 3 && <>{[1, 2, 3, 4].map((n) => <p key={n} className="pop line20" style={{ animationDelay: `${n * 120}ms` }}><i>{n}</i>读 order.ts，1–200 行</p>)}<p className="more20">……一共 17 次，都是同一段</p></>}
          {s === 4 && <div className="calc20 pop"><p>工具返回：order.ts 第 1–200 行，共 900 行</p><p>agent：想看后面，却不能指定从哪行读</p><p className="hot">只好再读一遍，每一轮历史还要重发</p></div>}
          {s === 5 && <div className="calc20 pop"><p className={fixed ? "okline" : "hot"}>{fixed ? "修工具，再加上限：第 3 次读到文件末尾，审查完成" : "只加上限：读满 10 次就停，审查还是没做完"}</p><button type="button" className="ghost-btn" onClick={() => setFixed(!fixed)}>{fixed ? "看只加上限" : "看修了工具"}</button></div>}
          {s === 6 && <div className="calc20 pop"><p>这 200 条降到普通水平，一个月省 <b>1,000</b> 上下</p><p className="okline">是整张账单的一成，没有换模型</p></div>}
        </div>
      </div>
      <div className="bar"><p aria-live="polite">{BAR_SAY[s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 6 ? 0 : s + 1)}>{BTN_SAY[s]}</button></div>
    </Frame>
  );
}

/* ───────────── latency ───────────── */

const lat = (p: number) => (p <= 50 ? 1 + p * 0.04 : p <= 90 ? 3 + (p - 50) * 0.1 : p <= 95 ? 7 + (p - 90) * 3 : p <= 99 ? 22 + (p - 95) * 9.75 : 61 + (p - 99) * 79);
const secs = (v: number) => (v < 10 ? v.toFixed(1) : String(Math.round(v)));
function LatencySlide() {
  const step = useStep("latency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const p = mine ?? (isClassroom && step >= 1 ? 95 : 50);
  return (
    <Frame slideId="latency" eyebrow="讲解 · 延迟" title="中位数不够，要看最慢的一截" compact>
      <div className="lat20"><p><b>{secs(lat(p))}</b> 秒<span>{p >= 100 ? "最慢的那一条" : `排在第 ${p} 位的回答，等了这么久`}</span></p>
        <div className="hist20" aria-hidden>{Array.from({ length: 20 }, (_, i) => { const q = (i + 1) * 5; return <i key={q} className={`${q <= p ? "on" : ""} ${q > 95 ? "slow" : ""}`} style={{ height: Math.max(8, Math.sqrt(lat(q) / 140) * 190) }} />; })}</div></div>
      <Slide label="把回答按耗时排开，看第几位" min={1} max={100} step={1} value={p} onChange={setMine} ends={["最快", "最慢"]} />
      <div className={`two ttf20 ${show(step, 2)}`}><div className="tone-sky"><small>首字，聊天界面看这个</small><b>约 1 秒就开始出字</b></div><div className="tone-mint"><small>全部完成，批量任务看这个</small><b>约 20 秒写完</b></div></div>
    </Frame>
  );
}

/* ───────────── check ───────────── */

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

/* ───────────── answer ───────────── */

const LINES = [
  { k: "ok", t: "七成花在客服，大部分是输入", src: "按功能、按类型拆出来的两张表，直接读出来的" },
  { k: "ok", t: "缓存命中率不到 5%", src: "响应里读取、写入、新输入三个数，算出来的" },
  { k: "ok", t: "原因：请求最前面写着会员等级和时间", src: "打开请求原文，亲眼看到的" },
  { k: "ok", t: "代码审查最贵的 2%，花了那一块的一半多", src: "把请求按花费排开，再分别加总得出" },
  { k: "est", t: "修好前缀，客服这块降到三分之一左右", src: "按命中率九成估算。修完一周后，用同样三个数复查" },
  { k: "est", t: "修好循环，一个月省 1,000 上下", src: "假设这 200 条降到普通水平，实际要看修完后的数据" },
  { k: "unk", t: "这个月为什么比上月高", src: "上个月没留这么细的明细，还没拆出来，不硬编一个原因" }
] as const;
const TAG = { ok: "查实", est: "估计", unk: "还不知道" } as const;
const TAGTONE = { ok: "mint", est: "sunshine", unk: "sky" } as const;
function AnswerSlide() {
  const step = useStep("answer");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 3, 4, 6][Math.min(step, 3)] : 0);
  const cur = LINES[at];
  return (
    <Frame slideId="answer" eyebrow="讲解 · 怎么回答财务" title="对财务，这样说" compact>
      <div className="two ans20">
        <div className="lines20">{LINES.map((l, i) => <button key={l.t} type="button" aria-pressed={at === i} className={`tone-${TAGTONE[l.k]} ${at === i ? "on" : ""}`} onClick={() => setMine(i)}><em>{TAG[l.k]}</em><span>{l.t}</span></button>)}</div>
        <div className={`src20 tone-${TAGTONE[cur.k]}`} key={at}><small>这句话从哪儿来</small><b className="pop">{cur.src}</b><em>{TAG[cur.k]}</em></div>
      </div>
    </Frame>
  );
}

/* ───────────── notice ───────────── */

const STATES = [
  { id: "active", name: "现役", say: "完全支持，推荐使用。表里写的是“不早于”某一天，是暂定的" },
  { id: "legacy", name: "遗留", say: "不再更新，将来可能被弃用" },
  { id: "deprecated", name: "弃用", say: "还能用，但不再推荐。官方给出替代模型和下线日" },
  { id: "retired", name: "下线", say: "请求失败。在 Claude API 上，返回 404 not_found_error" }
] as const;
function NoticeSlide() {
  const step = useStep("notice");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? STATES[isClassroom ? ([2, 3, 2, 2, 0] as const)[Math.min(step, 4)] : 2].id;
  const st = STATES.find((x) => x.id === id)!;
  return (
    <Frame slideId="notice" eyebrow="讲解 · 模型下线通知" title="官方怎么通知，到期会怎样" compact>
      <Pills label="四个状态" value={id} onPick={setMine} options={STATES.map((x) => ({ id: x.id, text: x.name }))} />
      <div className={`state20 ${id === "retired" ? "dead" : ""}`} aria-live="polite" key={id}>{id === "retired" && <code>404 not_found_error</code>}<p className="pop">{st.say}</p></div>
      <div className={`strip20 ${show(step, 3)}`}><div><small>11 月 23 日</small><b>发出通知</b></div><i><span>60 天</span></i><div className="end"><small>1 月 22 日</small><b>下线</b></div></div>
      <p className={`foot-line ${show(step, 3)}`}>Opus 4.5 的真实通知：替代是 Opus 5.5，去掉日期的名字也一起下线</p>
    </Frame>
  );
}

/* ───────────── pin ───────────── */

function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const ph = mine ?? (isClassroom ? ([0, 1, 1, 2] as const)[Math.min(step, 3)] : 0);
  const dead = ph === 2;
  return (
    <Frame slideId="pin" eyebrow="讲解 · 钉版本" title="钉住的是选择，不是寿命">
      <div className="pins20">
        <div className={`tone-coral ${ph === 1 ? "hit" : ""}`}><small>跟着共用设置走</small><code>model = shared.default</code><p key={ph} className="pop">{ph === 0 ? "现在用：旧模型" : "现在用：新模型，没人通知你"}</p><em><Icon name="flag" />{ph === 1 ? "分数变了" : ph === 2 ? "从没测过" : "看着正常"}</em></div>
        <div className={`tone-sky ${dead ? "hit" : ""}`}><small>带日期的名字</small><code>claude-opus-4-5-20251101</code><p key={ph} className="pop">{dead ? "404 not_found_error" : "一直是这一个"}</p><em><Icon name={dead ? "flag" : "lock"} />{dead ? "钉住也下线" : "钉住了"}</em></div>
        <div className={`tone-mint ${dead ? "hit" : ""}`}><small>同一个模型，去掉日期</small><code>claude-opus-4-5</code><p key={ph} className="pop">{dead ? "404，一起下线" : "同一个模型"}</p><em><Icon name={dead ? "flag" : "lock"} />{dead ? "一起失效" : "同一个模型"}</em></div>
      </div>
      <div className="bar"><p aria-live="polite">{["今天，一切正常", "你什么都没改，分数却变了", "下线日一到，钉住的名字也一样失败"][ph]}</p><button type="button" className="run-btn" onClick={() => setMine(ph >= 2 ? 0 : ph + 1)}>{["别的团队改了默认值", "到了 1 月 22 日", "回到开头"][ph]}</button></div>
    </Frame>
  );
}

/* ───────────── options ───────────── */

const OPTS = [
  { tone: "sky", name: "钉版本", when: "几乎每次都要", how: "旧模型钉住再测，新模型钉住再切，换模型永远是你主动的决定" },
  { tone: "coral", name: "重调 prompt", when: "回归发现某一类变差", how: "只针对变差的那一类改，改完重跑回归" },
  { tone: "mint", name: "重建评估基线", when: "几乎每次换模型", how: "评委和分数线是照旧模型校准的，换了要重新对" },
  { tone: "sunshine", name: "推迟", when: "时间有富余，关键用例变差又一时修不好", how: "留在旧模型上同时去修，不能越过下线日" }
] as const;
function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="options" eyebrow="讲解 · 四张牌" title="四选一？不，要搭配" compact>
      <div className="four opts20">{OPTS.map((o, i) => { const on = open(i); return <button key={o.name} type="button" aria-pressed={on} className={`tone-${o.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]))}><b>{o.name}</b>{on ? <><small className="pop">{o.when}</small><p className="pop">{o.how}</p></> : <p>点开，看什么时候用</p>}</button>; })}</div>
      <p className={`foot-line ${show(step, 5)}`}>常见搭配：钉版本，回归，重调，重建基线，切换</p>
    </Frame>
  );
}

/* ───────────── decide ───────────── */

const RES = [
  [{ t: "按计划迁移", l: ["钉住新名字，灰度放量", "同时重建评估基线"] }, { t: "先重调，再回归", l: ["针对变差的那一类改 prompt", "修好就迁；修不好又不急，可以推迟，但排在下线日前"] }],
  [{ t: "尽快迁移", l: ["灰度别省", "基线边迁边重建"] }, { t: "先保关键用例", l: ["关键用例的变差先修", "非关键的轻微变差先接受", "下线日一到，旧模型就没了"] }]
] as const;
function DecideSlide() {
  const step = useStep("decide");
  const { isClassroom } = useLesson();
  const [t, setT] = useState<number | null>(null);
  const [r, setR] = useState<number | null>(null);
  const auto = ([[0, 0], [0, 0], [0, 1], [1, 1], [1, 1]] as const)[Math.min(step, 4)];
  const tt = t ?? (isClassroom ? auto[0] : 0), rr = r ?? (isClassroom ? auto[1] : 0);
  const res = RES[tt][rr];
  return (
    <Frame slideId="decide" eyebrow="讲解 · 怎么决定" title="时间表，加回归结果" compact>
      <div className="two pick20">
        <div className="knobs20"><div><b>离下线日还有多久？</b><Pills label="时间" value={tt} onPick={setT} options={[{ id: 0, text: "时间够" }, { id: 1, text: "时间紧" }]} /></div><div><b>回归结果怎么样？</b><Pills label="回归" value={rr} onPick={setR} options={[{ id: 0, text: "没变差" }, { id: 1, text: "有变差" }]} /></div></div>
        <div className={`result20 tone-${tt ? (rr ? "coral" : "sunshine") : rr ? "sky" : "mint"} pop`} key={`${tt}${rr}`} aria-live="polite"><b>{res.t}</b><ul>{res.l.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>推迟能挪的是你的安排，挪不动的是下线日</p>
    </Frame>
  );
}

/* ───────────── timeline ───────────── */

const PH = [
  { a: 0, b: 0, wk: "第 1 周", name: "查谁在用旧模型", sub: "导出用量表，核对请求参数", icon: "search" },
  { a: 1, b: 1, wk: "第 2 周", name: "跑回归，找变差的类别", sub: "这一轮的分数只当线索", icon: "chart" },
  { a: 2, b: 3, wk: "第 3–4 周", name: "针对表格重调", sub: "调完再回归，别的类别别变差", icon: "tool" },
  { a: 4, b: 4, wk: "第 5 周", name: "重建评估基线", sub: "人和评委对分，记下新基线", icon: "check" },
  { a: 5, b: 5, wk: "第 6 周", name: "灰度，先放 5% 流量", sub: "盯质量、成本、缓存命中率", icon: "flag" },
  { a: 6, b: 7, wk: "第 7–8 周", name: "机动，留着退路", sub: "旧模型还在，随时切回去", icon: "clock" }
] as const;
function TimelineSlide() {
  const step = useStep("timeline");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const w = mine ?? (isClassroom ? ([0, 0, 1, 2, 6, 0] as const)[Math.min(step, 5)] : 0);
  const now = PH.findIndex((p) => w >= p.a && w <= p.b);
  return (
    <Frame slideId="timeline" eyebrow="讲解 · 迁移时间线" title="从下线日往回倒着排" compact>
      <div className="count20"><p className={w === 8 ? "zero" : ""}><b>{8 - w}</b><span>周后下线</span></p>
        {w === 8 ? <div className="dead20 pop"><code>404 not_found_error</code><span>请求直接失败，退路也没了</span></div>
          : <div className="phases20">{PH.map((p, i) => <div key={p.wk} className={i === now ? "on" : i < now ? "past" : ""}><Icon name={i < now ? "check" : p.icon} /><span><small>{p.wk}</small>{p.name}{i === now && <em className="pop">{p.sub}</em>}</span></div>)}</div>}</div>
      <Slide label="已经过去几周" min={0} max={8} step={1} value={w} onChange={setMine} ends={["收到通知", "下线日"]} />
      <p className={`foot-line ${w >= 5 && w < 8 ? "reveal on" : "reveal"}`}>旧模型还在，灰度出问题能切回去</p>
    </Frame>
  );
}

/* ───────────── table ───────────── */

const ROUTES = [
  { id: "read", text: "读错：看错列、认错单位", title: "先调 prompt", tag: "先试这个，便宜", steps: ["把列名和单位写清楚", "要求先逐行列出要用的数字", "加一两个做对的例子", "先跑表格这一类，再跑完整回归"] },
  { id: "calc", text: "算错：加总、百分比不准", title: "让代码去算", tag: "调了回不到及格线，再用", steps: ["模型只负责把数字取出来", "交给计算工具或代码加总", "模型把结果写进周报", "重跑完整回归，别的类别不能变差"] }
] as const;
function TableSlide() {
  const step = useStep("table");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? ROUTES[isClassroom ? ([0, 0, 1, 0] as const)[Math.min(step, 3)] : 0].id;
  const r = ROUTES.find((x) => x.id === id)!;
  return (
    <Frame slideId="table" eyebrow="讲解 · 表格计算变差" title="先看错在哪儿，再选修法" compact>
      <Pills label="错在哪" value={id} onPick={setMine} options={ROUTES.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="route20" key={id}><div className="head"><b>{r.title}</b><em>{r.tag}</em></div><ol>{r.steps.map((s) => <li key={s} className="rise">{s}</li>)}</ol></div>
      <p className={`foot-line ${show(step, 3)}`}>先试便宜的，回不到及格线，再把计算交给代码</p>
    </Frame>
  );
}

/* ───────────── baseline ───────────── */

function BaselineSlide() {
  const step = useStep("baseline");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? (step >= 2 ? "redo" : "keep") : "keep");
  return (
    <Frame slideId="baseline" eyebrow="讲解 · 评估基线" title="评委是照旧模型校准的" compact>
      <Pills label="做不做" value={id} onPick={setMine} options={[{ id: "keep", text: "不重建，直接比" }, { id: "redo", text: "重建基线" }]} />
      {id === "keep" ? (
        <div className="base20 three" key="keep"><div className="tone-sky rise"><small>旧模型的回答</small><b>评委对着它校准，分数线 4 分</b></div><div className="tone-sunshine rise"><small>新模型的回答，更长、格式变了</small><b>同一个评委，平均掉了 3 分</b></div><div className="tone-coral rise"><small>然后呢</small><b>模型变差了，还是评委不适应？分不清</b></div></div>
      ) : (
        <div className="base20" key="redo"><ol>{["新模型在固定测试集上跑一遍", "抽一批样本，让人来打分", "人和评委对分，不一致就改标准和分数线", "记下新基线，带上模型名和日期"].map((x) => <li key={x} className="rise">{x}</li>)}</ol><p className={`note20 ${show(step, 3)}`}>业务标准不会变，要重新对的，是评委的分数怎么对应它</p></div>
      )}
    </Frame>
  );
}

/* ───────────── calibrate ───────────── */

const CalibrateSlide = () => (
  <CheckPage slideId="calibrate" title="分数掉了三分" practiceId="judge-drop"
    question={inLang("接下来怎么做最稳妥？", "What is the safest next step?")}
    options={[
      { label: inLang("新模型变差了，马上回滚", "The new model is worse, roll back now"), outcome: "wrong:rollback" },
      { label: inLang("把分数线降三分，让数字好看", "Lower the pass line by three points"), outcome: "wrong:lower" },
      { label: inLang("先让人和评委各打一批样本，对分再下结论", "Have humans and the judge score a sample, compare, then decide"), outcome: "correct" }
    ]}
    rightNote="对：先验证分数准不准，再决定" retryNote="分数低了三分，评委没动，有哪两种可能？">
    <div className="score20" data-clip><div><small>旧模型</small><b>82</b></div><i>→</i><div className="drop"><small>新模型</small><b>79</b></div><p>评委、分数线，都没动过</p></div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const CARDS20 = [{ id: "tune", w: 2, text: "针对表格，重调 prompt" }, { id: "wait", w: 3, text: "先等等，看别人怎么做" }, { id: "audit", w: 1, text: "查清谁在用旧模型" }, { id: "base", w: 1, text: "再跑回归，重建基线" }, { id: "jump", w: 1, text: "不测了，直接切过去" }, { id: "reg", w: 1, text: "新模型上跑一遍回归" }, { id: "go", w: 1, text: "钉住新名字，灰度后全切" }];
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

const READS = [
  { id: "cost", text: "成本题", rows: [["输入大头，命中率低", "调前缀顺序，断点放固定内容后"], ["输出大头", "看输出长度和 effort，能等就批处理"], ["少数请求特别贵", "查循环，修工具，设轮数上限"]], trap: "干扰项：直接换最便宜的模型，砍功能" },
  { id: "retire", text: "下线题", rows: [["时间够，没变差", "按计划迁移，重建基线"], ["时间够，有变差", "先重调，再回归"], ["时间紧，有变差", "先保关键用例，下线日前切"]], trap: "错的：无限期推迟，不测就切" }
] as const;
const DOMAIN4 = ["评估缺了哪个维度", "评委的偏差", "两种配置怎么对比", "从 trace 找根因", "成本和延迟", "模型下线"];
const HEAPS = [{ tone: "sky", name: "不会的", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏的", fix: "圈出“没做过什么”" }, { tone: "bubblegum", name: "被带跑的", fix: "说出它错在哪儿" }];
function StageSlide() {
  const step = useStep("stage");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? (["cost", "cost", "retire", "stage", "stage"] as const)[Math.min(step, 4)] : "cost");
  const read = READS.find((x) => x.id === id);
  return (
    <Frame slideId="stage" eyebrow="讲解 · 考场读法，Domain 4 阶段检查" title="先找大头，再找“没做过的事”" compact>
      <Pills label="看哪一块" value={id} onPick={setMine} options={[...READS.map((x) => ({ id: x.id, text: x.text })), { id: "stage", text: "阶段检查" }]} />
      {read ? <div className="read20" key={id}>{read.rows.map(([a, b]) => <div key={a} className="rise"><span>{a}</span><i>→</i><b>{b}</b></div>)}<p className="trap20">{read.trap}</p></div>
        : <div className="read20" key="stage"><div className="chips20">{DOMAIN4.map((d) => <span key={d} className="rise">{d}</span>)}</div><p className="trap20">关掉资料，一题 1 分 45 秒内，错题分三堆：{HEAPS.map((h) => h.name).join("，")}</p><div className="three heaps20">{HEAPS.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div></div>}
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="账要拆，日子要倒着排" today="查一下项目里写的模型名，是写死的具体名字，还是共用设置里取的"
    cards={[{ tone: "coral", name: "拆账", text: "四种拆法找大头，再查命中率和输出", icon: "money" }, { tone: "sunshine", name: "看尾巴", text: "请求排开，从最贵的查起", icon: "chart" }, { tone: "sky", name: "下线日", text: "查谁在用，回归，重调，重建基线，灰度", icon: "clock" }]}
    links={[{ href: "https://platform.claude.com/docs/en/about-claude/model-deprecations", title: "Model deprecations", note: "官方文档 · 看 “Auditing model usage” 和 “Best practices”" }, { href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/usage_cost_api.ipynb", title: "Usage & Cost Admin API Cookbook", note: "官方 Notebook · 15 分钟，学怎么分组查账" }, { href: "https://www.youtube.com/watch?v=bJKdXhnw7NU", title: "Architecting for model step-changes", note: "官方视频 · 27 分钟，换模型不用推倒重来" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <LensSlide key="lens" />, <InputSlide key="input" />, <CacheSlide key="cache" />, <OutputSlide key="output" />, <DemoSlide key="demo" />, <LatencySlide key="latency" />,
  <CheckSlide key="check" />, <AnswerSlide key="answer" />, <NoticeSlide key="notice" />, <PinSlide key="pin" />, <OptionsSlide key="options" />, <DecideSlide key="decide" />, <TimelineSlide key="timeline" />,
  <TableSlide key="table" />, <BaselineSlide key="baseline" />, <CalibrateSlide key="calibrate" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
