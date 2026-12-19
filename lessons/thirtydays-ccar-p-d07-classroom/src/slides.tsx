import { type CSSProperties, useEffect, useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 7 · 选模型档位. One slide per narration section, same ids and order.

const Gem = ({ size, tone }: { size: number; tone: string }) => <span className={`gem tone-${tone}`} style={{ "--s": `${size}px` } as CSSProperties} aria-hidden><i /><i /><i /></span>;
const num = (n: number) => n.toLocaleString("en-US");
const wan = (n: number) => (n >= 10000 ? `${n / 10000} 万` : String(n));

const WelcomeSlide = () => (
  <Cover title={<>一张账单，<br />追到底</>} lead="下课的时候，给你一个场景，你能选好档位，还说得出另外两个为什么不行。" chips={["拆一张账单", "给场景选档位"]}
    orbit={[{ text: "延迟" }, { text: "成本" }, { text: "质量" }, { text: "分流" }, { text: "兜底" }, { text: "批处理" }]}>
    <div className="gem-row"><div><Gem size={64} tone="mint" /><b>轻</b></div><div><Gem size={100} tone="sky" /><b>中</b></div><div><Gem size={140} tone="coral" /><b>强</b></div></div>
  </Cover>
);

/* ───────────── tiers ───────────── */

const TIERS = [
  { name: "轻档", en: "Haiku", tone: "mint", size: 130, bars: [92, 94, 52], text: "实时应用、大批量、subagent" },
  { name: "中档", en: "Sonnet", tone: "sky", size: 190, bars: [66, 64, 76], text: "修 bug、分析数据，快又够用" },
  { name: "强档", en: "Opus", tone: "coral", size: 250, bars: [34, 32, 96], text: "复杂 agent 编程、大规模重构" }
];
const EFFORT = [{ id: 0, text: "低", d: [10, 10, -16] }, { id: 1, text: "中", d: [0, 0, 0] }, { id: 2, text: "高", d: [-10, -10, 14] }];
function TiersSlide() {
  const step = useStep("tiers");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step === 1 ? 0 : 1) : 1);
  const [ef, setEf] = useState(1);
  const t = TIERS[now];
  const d = EFFORT[ef].d;
  return (
    <Frame slideId="tiers" eyebrow="讲解 · 手里有哪几档" title="大一点更聪明，小一点更快更省" tone="night">
      <div className="tier-lab">
        <div className="gem-stage"><Gem size={t.size} tone={t.tone} /></div>
        <div className="tier-side">
          <Pills label="档位" value={now} onPick={pick} options={TIERS.map((x, i) => ({ id: i, text: x.name }))} />
          <p className="tier-name"><b>{t.name}</b>{t.en}</p>
          {["快不快", "省不省", "强不强"].map((l, i) => <div key={l} className="meter7"><span>{l}</span><i><em style={{ width: `${Math.max(8, Math.min(100, t.bars[i] + d[i]))}%` }} className={`m${i}`} /></i></div>)}
          <p className="tier-fit">{t.text}</p>
          <div className={`effort7 ${show(step, 2)}`}><span>effort 旋钮</span><Pills label="effort" value={ef} onPick={setEf} options={EFFORT.map((e) => ({ id: e.id, text: e.text }))} /></div>
          <p className="fable7">最上面还有 Fable：连续跑几个小时的 agent、深度研究</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── latency ───────────── */

function LatencySlide() {
  const step = useStep("latency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const on = mine ?? (isClassroom ? (step >= 2 ? 1 : 0) : 1);
  const first = on ? 1 : 8;
  return (
    <Frame slideId="latency" eyebrow="讲解 · 延迟怎么量" title="快，有两种">
      <div className="lat7">
        <Pills label="流式输出" value={on} onPick={setMine} options={[{ id: 0, text: "流式：关" }, { id: 1, text: "流式：开" }]} />
        <div className="track7" data-clip><i className="wait7" style={{ width: `${(first / 8) * 100}%` }}>{first} 秒</i><i className="talk7">{on ? "边生成，边读" : ""}</i></div>
        <div className="tiles7">
          <p className={`tile7 first7 ${on ? "hot" : ""}`} aria-live="polite"><small>第一个字出现</small><b>{first} 秒</b></p>
          <p className="tile7"><small>整段说完</small><b>8 秒</b></p>
        </div>
        <div className="notes7">
          <p className={show(step, 2)}><Icon name="clock" />输出越长，说完越慢，也越贵</p>
          <p className={show(step, 3)}><Icon name="bolt" />fast mode：速度最多约 2.5 倍，价格更高</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── costq ───────────── */

const CHECKS = [{ icon: "doc", t: "挑 150 条真实问题，分三类" }, { icon: "user", t: "懂政策的同事写好标准答案" }, { icon: "chart", t: "每个档位跑一遍，每类单独数答对几条" }];
function CostQSlide() {
  const step = useStep("costq");
  const [n, setN] = useState(3);
  const out = 2 * n;
  return (
    <Frame slideId="costq" eyebrow="讲解 · 成本和质量" title="成本是算出来的，质量是测出来的">
      <div className="cost-grid7">
        <div className="cost7">
          <p className="cap7">一次强档调用</p>
          <div className="stack7"><em className="in7" style={{ width: `${(4 / 20) * 100}%` }}>输入 4</em><em className="out7" style={{ width: `${(out / 20) * 100}%` }}>输出 {out}</em></div>
          <p className="total7" aria-live="polite">一次 {4 + out} 份</p>
          <Slide label="回答写几段？" min={1} max={8} value={n} onChange={setN} ends={["1 段", "8 段"]} />
        </div>
        <div className="qual7">
          <p className="cap7">质量怎么知道</p>
          {CHECKS.map((c, i) => <p key={c.t} className={show(step, i === 2 ? 3 : 2)}><Icon name={c.icon} />{c.t}</p>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── tightest ───────────── */

const ROPES = [
  { word: "成本", icon: "money", tone: "sunshine", stem: "“每天 300 万次调用，预算有上限。”", not: "强档：量大，钱花得不值" },
  { word: "延迟", icon: "clock", tone: "sky", stem: "“用户在输入框里，等着建议弹出来。”", not: "强档：等不起" },
  { word: "质量", icon: "eye", tone: "coral", stem: "“审并购合同里的责任条款。”", not: "轻档：漏一条，赔得更多" }
];
function TightestSlide() {
  const step = useStep("tightest");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom && step >= 1 ? [0, 1, 2] : [])])];
  return (
    <Frame slideId="tightest" eyebrow="讲解 · 怎么选" title="先找绷得最紧的那根">
      <div className="ropes">{ROPES.map((r, i) => { const on = open.includes(i); return (
        <button key={r.word} type="button" aria-pressed={on} className={`rope tone-${r.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}>
          <b>{r.stem}</b>
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden><path d={on ? "M0 20H300" : "M0 12Q150 56 300 12"} /></svg>
          <span>{on ? <><Icon name={r.icon} />{r.word}最紧</> : "哪条最紧？"}</span>
        </button>); })}</div>
      <div className={`nots ${show(step, 2)}`}>{ROPES.map((r) => <p key={r.word}><Icon name="cross" />{r.not}</p>)}</div>
      <div className={`req7 ${show(step, 3)}`}><p><b>年假怎么请</b>量大又简单，成本最紧</p><p><b>调岗期间的病假年假</b>要对照多份政策，质量最紧</p></div>
    </Frame>
  );
}

/* ───────────── typing ───────────── */

const CODE = "total = sum(item.price for item in cart)";
function TypingSlide() {
  const step = useStep("typing");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const wait = mine ?? (isClassroom ? (step >= 2 ? 18 : 2) : 2);
  const [typed, setTyped] = useState(8);
  useEffect(() => { setTyped(8); const id = setInterval(() => setTyped((n) => Math.min(n + 1, CODE.length)), 70); return () => clearInterval(id); }, [wait, step]);
  const came = typed >= 8 + wait * 1.6 || typed >= CODE.length;
  const late = wait >= 14;
  return (
    <Frame slideId="typing" eyebrow="讲解 · 重要，不等于最紧" title="同一条建议，晚来一会儿" tone="night">
      <div className="editor"><p className="ed-bar"><i /><i /><i />cart.py</p>
        <p className="ed-line"><span>{CODE.slice(0, typed)}</span>{came && !late && typed < CODE.length && <em>{CODE.slice(typed)}</em>}<b /></p>
        <div className={`tip7 ${came ? "in" : ""} ${late ? "late" : ""}`}><Icon name="bolt" /><span>{CODE.slice(0, 22)}…</span><b>{late ? "建议来了，人已经打完了" : "建议来了，按一下就补全"}</b></div></div>
      <div className="two push7"><Slide label="建议多久才来" min={2} max={20} value={wait} onChange={setMine} ends={["马上", "要等一会儿"]} /><p className={`verdict7 ${late ? "bad" : ""}`}>{late ? "再准也白搭" : "刚好接上"}</p></div>
      <p className={`foot-line ${show(step, 3)}`}>三条都重要，最紧的只有一条</p>
    </Frame>
  );
}

/* ───────────── both ───────────── */

const FIXES = [{ k: "cache", t: "缓存政策原文", d: "重复的长前缀不用重算", cut: 2 }, { k: "trim", t: "精简上下文", d: "只带用得上的政策", cut: 1 }, { k: "stream", t: "流式输出", d: "第一个字早点出现", cut: 0 }];
function BothSlide() {
  const step = useStep("both");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<string, boolean>>({});
  const on = (k: string) => mine[k] ?? (isClassroom && step >= 2);
  const done = 6 - (on("cache") ? 2 : 0) - (on("trim") ? 1 : 0);
  const first = on("stream") ? 1 : done;
  return (
    <Frame slideId="both" eyebrow="讲解 · 两条都紧" title="既要准，又要快">
      <div className="both7">
        <div className="ask7">
          <p className="quote">“我刚调岗，还在休病假，年假怎么算？”</p>
          <div className={`chips7 ${show(step, 0)}`}><span>质量紧：答错影响工资</span><span>延迟紧：人在等</span></div>
          <p className={`keep7 ${show(step, 1)}`}><Icon name="shield" />档位不降，用强档</p>
        </div>
        <div>
          <div className={`fix7 ${show(step, 2)}`}>{FIXES.map((f) => <button key={f.k} type="button" aria-pressed={on(f.k)} onClick={() => setMine((m) => ({ ...m, [f.k]: !on(f.k) }))}>{f.t}<small>{f.d}</small></button>)}</div>
          <div className="bars7"><div><span>第一个字</span><i><em style={{ width: `${(first / 6) * 100}%` }} /></i><b>{first} 秒</b></div><div><span>整段说完</span><i><em style={{ width: `${(done / 6) * 100}%` }} /></i><b>{done} 秒</b></div></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const CALLS = [100, 1000, 20000, 100000, 1000000, 3000000];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? (step >= 2 ? 5 : step >= 1 ? 2 : 0) : 0);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 先乘一下" title="每次只差 8 份">
      <div className="multiply"><p><small>每次差</small><b>8 份</b></p><i>×</i><p><small>每天</small><b>{wan(CALLS[k])} 次</b></p><i>=</i><p className={`sum7 k${k}`} key={k}><small>每天差</small><b>{wan(CALLS[k] * 8)} 份</b></p></div>
      <Slide label="把每天的次数往后拖" min={0} max={5} value={k} onChange={setMine} ends={["100 次", "300 万次"]} />
      <div className={`three opts7 ${show(step, 3)}`}><p>全用最强</p><p>全用最便宜</p><p className="yes"><Icon name="check" />按难度分流，加兜底</p></div>
    </Frame>
  );
}

/* ───────────── split ───────────── */

const PARTS = [
  { k: "easy", cls: "a", name: "简单问题", pct: "八成", calls: 16000, cost: 160000, note: "年假、报销，翻一份政策" },
  { k: "hard", cls: "b", name: "跨政策", pct: "两成", calls: 4000, cost: 40000, note: "要对照多份政策" }
];
function SplitSlide() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 1);
  return (
    <Frame slideId="split" eyebrow="讲解 · 拆开账单" title="钱花在哪了">
      <div className="split7">
        <p className="cap7">每天两万次，每次强档 10 份，共 200,000 份</p>
        <div className="bar7">{PARTS.map((p, i) => <button key={p.k} type="button" aria-pressed={open(i)} className={p.cls} onClick={() => setMine((m) => [...m, i])}>{p.name}<small>{p.pct}</small></button>)}</div>
        <div className="detail7">{PARTS.map((p, i) => <div key={p.k} className={open(i) ? "pop" : "idle"}>{open(i) ? <><b>{num(p.calls)} 次 × 10 份</b><span>{num(p.cost)} 份</span><small>{p.note}</small></> : <small>点一下上面的{p.name}</small>}</div>)}</div>
        <p className={`foot-line ${show(step, 2)}`}>八成的钱，花在不需要强脑子的活上</p>
      </div>
    </Frame>
  );
}

/* ───────────── routing ───────────── */

const HARD = [3, 7];
const MODES7 = [
  { text: "全用强档", bill: 200000, note: "都答对了，可是很贵" },
  { text: "只分流", bill: 92000, note: "省下来了，有个难题送错了" },
  { text: "分流 + 兜底", bill: 100000, note: "多花一点，救回了那个难题" }
];
function RoutingSlide() {
  const step = useStep("routing");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step >= 4 ? 2 : step >= 2 ? 1 : 0) : 2);
  const up = (i: number) => now === 0 || i === 3 || (now === 2 && i === 7);
  return (
    <Frame slideId="routing" eyebrow="讲解 · 分流，再兜底" title="十个问题，八个很简单">
      <Pills label="怎么分" value={now} onPick={pick} options={MODES7.map((m, i) => ({ id: i, text: m.text }))} />
      <div className="how7"><p className={show(step, 0)}>规则：不花钱，只认得写进去的情况</p><p className={show(step, 1)}>轻量模型判断：灵活，多一次调用</p></div>
      <div className="flow7">
        <div className="lane7 top"><b>强档</b>{Array.from({ length: 10 }, (_, i) => <i key={i} className={`${up(i) ? "here" : ""} ${HARD.includes(i) ? "hard" : ""} ${now === 2 && i === 7 ? "saved" : ""}`}>{HARD.includes(i) ? "难" : "易"}</i>)}</div>
        <div className="lane7 low"><b>轻档</b>{Array.from({ length: 10 }, (_, i) => <i key={i} className={`${!up(i) ? "here" : ""} ${HARD.includes(i) ? "hard lost" : ""}`}>{HARD.includes(i) ? "难" : "易"}</i>)}</div>
      </div>
      <div className="bill7"><span>账单</span><i><em style={{ width: `${(MODES7[now].bill / 200000) * 100}%` }} /></i><b aria-live="polite">{num(MODES7[now].bill)} 份：{MODES7[now].note}</b></div>
    </Frame>
  );
}

/* ───────────── fallback ───────────── */

const SAMPLES = [{ name: "年假和报销", total: 120, ok: 118 }, { name: "福利和报修", total: 50, ok: 49 }, { name: "跨政策", total: 30, ok: 18 }];
function FallbackSlide() {
  const step = useStep("fallback");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="fallback" eyebrow="讲解 · 抽样检查" title="平均数会骗人">
      <div className="sample7">
        <p className={`sure7 ${show(step, 0)}`}><span>“这个答案我很确定。”</span><small>其实答错了</small></p>
        <p className={`cap7 ${show(step, 1)}`}>每周抽 200 条被判成简单的，按类型数答对几条</p>
        <div className="rows7">{SAMPLES.map((s, i) => <button key={s.name} type="button" aria-pressed={open(i)} className={s.ok / s.total < 0.8 ? "bad" : ""} onClick={() => setMine((m) => [...m, i])}>
          <span>{s.name}</span><i><em style={{ width: open(i) ? `${(s.ok / s.total) * 100}%` : 0 }} /></i><b>{open(i) ? `${s.ok} / ${s.total}` : "点开看看"}</b></button>)}</div>
        <div className={`avg7 ${show(step, 3)}`}><p><small>合起来</small>185 / 200，看着不错</p><p className="bad"><small>拆开看</small>跨政策 18 / 30，只有六成</p></div>
      </div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="有一类问题，老被看错" practiceId="router-fix"
    question={inLang("跨政策的问题，总被送去轻档，答得很差。怎么改？", "Questions that span several policies keep going to the light tier and get weak answers. How do you fix it?")}
    options={[
      { label: inLang("全部换回强档，一了百了", "Move everything back to the strongest tier"), outcome: "wrong:all" },
      { label: inLang("这类问题不回答了", "Stop answering this kind of question"), outcome: "wrong:off" },
      { label: inLang("把这类写进分流规则，没把握就往上送", "Add this type to the routing rules and escalate unsure answers"), outcome: "correct" }
    ]}
    rightNote="哪儿漏，补哪儿" retryNote="只有这一类错了，别的都好好的">
    <div className="policies rise">{["年假", "病假", "调岗"].map((p, i) => <span key={p} style={{ "--i": i } as CSSProperties}><Icon name="doc" />{p}政策</span>)}</div>
    <p className="quote">“我刚调岗，还在休病假，年假怎么算？”</p>
  </CheckPage>
);

/* ───────────── team ───────────── */

function TeamSlide() {
  const step = useStep("team");
  const [n, setN] = useState(30);
  const all = 10 + 10 * n, mix = 10 + 2 * n, top = 10 + 10 * 40;
  return (
    <Frame slideId="team" eyebrow="讲解 · 规划用强，干活用轻" title="一个 agent，两种档位">
      <div className="team7">
        <div className="roles7">
          <div className={`o ${show(step, 1)}`}><b>orchestrator · 强档</b>拆任务、分工、合并。想错一步，后面全白干。</div>
          <div className={`s ${show(step, 2)}`}><b>subagent · 轻档</b>每个读一份写一段，机械，量大。</div>
        </div>
        <Slide label="有多少个 subagent？" min={1} max={40} value={n} onChange={setN} ends={["1 个", "40 个"]} />
        <div className="cmp7">
          <div><span>全用强档</span><i><em style={{ width: `${(all / top) * 100}%` }} /></i><b>{all} 份</b></div>
          <div><span>强档规划 + 轻档摘要</span><i><em className="good" style={{ width: `${(mix / top) * 100}%` }} /></i><b>{mix} 份</b></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── batch ───────────── */

function BatchSlide() {
  const step = useStep("batch");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const b = mine ?? (isClassroom ? (step >= 1 ? 1 : 0) : 1);
  const cost = b ? 20000 : 40000;
  return (
    <Frame slideId="batch" eyebrow="讲解 · 没人在等的活" title="夜里打标签，用批处理">
      <div className="lat7">
        <Pills label="怎么调用" value={b} onPick={setMine} options={[{ id: 0, text: "实时调用" }, { id: 1, text: "批处理" }]} />
        <div className="cmp7 one7"><div><span>两万条轻档提问</span><i><em className={b ? "good" : ""} style={{ width: `${(cost / 40000) * 100}%` }} /></i><b>{num(cost)} 份</b></div></div>
        <div className="tiles7">
          <p className={`tile7 ${b ? "hot" : ""}`} aria-live="polite"><small>价格</small><b className="sm">{b ? "标准价格的一半" : "标准价格"}</b></p>
          <p className="tile7"><small>要等多久</small><b className="sm">{b ? "多数一小时内，最长 24 小时" : "马上"}</b></p>
        </div>
        <div className="notes7">
          <p className={show(step, 2)}><Icon name="box" />每批最多 10 万个请求或 256 MB</p>
          <p className={show(step, 2)}><Icon name="cross" />有人等着的功能，不能用</p>
        </div>
      </div>
    </Frame>
  );
}

const LabelsSlide = () => (
  <CheckPage slideId="labels" title="两百万条评论，怎么选" practiceId="label-tier"
    question={inLang("每天给 200 万条评论打三类情感标签，没人等结果，预算很紧。怎么选？", "Two million reviews a day get one of three sentiment labels. Nobody waits on the results and the budget is tight. What do you choose?")}
    options={[
      { label: inLang("强档，逐条实时调用", "The largest tier, one live call per review"), outcome: "wrong:big" },
      { label: inLang("轻档，走批处理", "A lightweight tier through batch processing"), outcome: "correct" },
      { label: inLang("轻档，逐条实时调用", "A lightweight tier, one live call per review"), outcome: "wrong:live" }
    ]}
    rightNote="没人等，就把折扣用上" retryNote="先看有没有人在等结果">
    <div className="facts7 rise">{[["chart", "每天 200 万条"], ["clock", "没人等结果"], ["money", "预算很紧"]].map(([ic, t], i) => <p key={t} style={{ "--i": i } as CSSProperties}><Icon name={ic} />{t}</p>)}</div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

type Scene = { icon: string; name: string; tight: string; tier: string[]; not: [string, string][] };
const SCENES: Scene[] = [
  { icon: "code", name: "代码补全", tight: "延迟", tier: ["轻"], not: [["为什么不是中档", "更慢一点，建议来时人已打完"], ["为什么不是强档", "更慢更贵，每敲一下都调用"]] },
  { icon: "mail", name: "夜里分 50 万封邮件", tight: "成本", tier: ["轻"], not: [["为什么不是中档", "分类用不上多出来的能力"], ["为什么不是强档", "钱多花了，质量没换回来"]] },
  { icon: "doc", name: "审 80 页合同", tight: "质量", tier: ["强"], not: [["为什么不是轻档", "漏一条，赔得比省的多"], ["为什么不是中档", "也许够，要先用真实合同测"]] },
  { icon: "chat", name: "客服聊天", tight: "三条都要顾", tier: ["轻", "强"], not: [["为什么不全用强档", "大多是查订单，又贵又慢"], ["为什么不全用轻档", "复杂投诉答不好"], ["为什么不全用中档", "查订单大材小用，投诉未必稳"]] },
  { icon: "search", name: "研究 agent", tight: "成本和质量", tier: ["强", "轻", "轻", "轻"], not: [["为什么不全用强档", "摘要又多又机械"], ["为什么不全用轻档", "规划错了，后面全白干"]] }
];
const SIZE: Record<string, [number, string]> = { 轻: [60, "mint"], 强: [120, "coral"] };
function DemoSlide() {
  const step = useStep("demo");
  const [now, pick] = useFocus(step, Math.min(Math.floor(at(step, 0) / 2), 4));
  const s = SCENES[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="选一个，再补半句" compact>
      <div className="scene-tabs">{SCENES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="scene7" key={now}>
        <div className="tight7"><small>最紧的是</small><b>{s.tight}</b></div>
        <div className="tier7">{s.tier.map((t, i) => <span key={i} className="pop"><Gem size={SIZE[t][0]} tone={SIZE[t][1]} /><b>{t}档</b></span>)}</div>
      </div>
      <div className="half7">{s.not.map(([q, a]) => <p key={q}><Icon name="cross" /><small>{q}</small>{a}</p>)}</div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const TIGHT = ["延迟", "成本", "质量", "延迟和质量"];
const CASES: Case[] = [
  { id: "bank", icon: "money", tone: "sky", title: "银行 App 理财问答", facts: ["监管要求回答准确", "用户正在屏幕前等"], why: "准是底线，快也要顾：档位够强，再用缓存和短一点的上下文省时间。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 3, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["轻档，越快越好", "够强的档，加缓存提速", "强档，慢就慢点"], answer: 1, wrong: "tier" }] },
  { id: "log", icon: "chart", tone: "mint", title: "每天 10 万条日志做摘要", facts: ["内部看，错一两条没关系", "第二天早上才有人看"], why: "没人等，活儿简单，量又大。强档做得了，可是不值。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 1, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["轻档，夜里批量跑", "强档，反正没人等", "中档加强档，各跑一遍"], answer: 0, wrong: "tier" }] },
  { id: "code", icon: "code", tone: "coral", title: "代码迁移 agent", facts: ["要改几百个文件", "跑几个小时", "改错会弄坏系统"], why: "规划错一步，后面几百个文件跟着错。机械修改量大，轻一点就够。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 2, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["全用轻档，改得多", "全用强档，一视同仁", "规划用强档，机械修改用轻档"], answer: 2, wrong: "tier" }] },
  { id: "talk", icon: "chat", tone: "bubblegum", title: "客服对话实时翻译", facts: ["两边的人都在等下一句", "每天几万句"], why: "两边干等着，对话就断了。强档译得更细，可慢得没法聊。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 0, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["强档，每句都精雕细琢", "又快又轻的档", "攒一小时再一起翻"], answer: 1, wrong: "tier" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="四个场景，你来选档位" compact><CaseBoard practiceId="pick-tier" cases={CASES} doneText="四个都选好了" /></Frame>;

/* ───────────── start ───────────── */

const STARTS = [
  { name: "效率优先", en: "从 Haiku 起步", tone: "mint", steps: ["先用 Haiku 开发", "把用例仔细测一遍", "对照要求评估", "有具体缺口，才往上升"], fit: ["做原型", "延迟要求紧", "对成本敏感", "量大又简单"] },
  { name: "能力优先", en: "从 Opus 起步", tone: "coral", steps: ["先用 Opus 做出来", "调好提示词", "评估过关", "降 effort，或换更省的模型"], fit: ["复杂推理", "细腻理解", "准确比成本重要", "复杂 agent 编程"] }
];
function StartSlide() {
  const step = useStep("start");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step === 1 ? 0 : 1) : 1);
  const w = STARTS[now];
  return (
    <Frame slideId="start" eyebrow="讲解 · 怎么起步" title="新功能，从哪一档开始">
      <div className="start7">
        <Pills label="起步办法" value={now} onPick={pick} options={STARTS.map((x, i) => ({ id: i, text: `${x.name}：${x.en}` }))} />
        <div className={`way7 tone-${w.tone} pop`} key={now}>
          <ol>{w.steps.map((t) => <li key={t}>{t}</li>)}</ol>
          <div className="fit7"><b>适合</b>{w.fit.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
        <p className={`foot-line ${show(step, 3)}`}>我们的助手走的是能力优先，只做了前半段</p>
      </div>
    </Frame>
  );
}

/* ───────────── rerun ───────────── */

const EVAL = [["年假和报销", 49, 48], ["福利和报修", 49, 47], ["跨政策", 47, 29]] as const;
function RerunSlide() {
  const step = useStep("rerun");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const re = mine ?? (isClassroom ? (step >= 2 ? 1 : 0) : 1);
  return (
    <Frame slideId="rerun" eyebrow="讲解 · 换档位以前" title="只改名字，不算换完">
      <div className="rerun7">
        <Pills label="怎么换" value={re} onPick={setMine} options={[{ id: 0, text: "只改模型名" }, { id: 1, text: "先重跑评估" }]} />
        <div className="grid7"><b /><b>强档</b><b>换成轻档</b>
          {EVAL.map(([n, a, c]) => <div key={n} className={re && c < 40 ? "drop" : ""}><span>{n}</span><span>{a} / 50</span><span>{re ? `${c} / 50` : "？"}</span></div>)}
        </div>
        <p className="say7" aria-live="polite">{re ? "跨政策掉得最多：这一类留在强档，其他类放心换" : "没测过，只能等员工来反馈"}</p>
        <p className={`foot-line ${show(step, 3)}`}>先试 effort，再换档位，每次都重跑评估</p>
      </div>
    </Frame>
  );
}

const MAPLINKS = { matrix: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model", short: "https://www.youtube.com/watch?v=FWtxyIlkIGc" };
const WrapSlide = () => (
  <WrapPage title="哪条最紧，先顾哪条" today="找一个你们在用的 AI 功能，写一句：它最紧的是哪条？"
    cards={[{ tone: "sky", name: "找最紧", text: "它一断，功能就白做", icon: "clock" }, { tone: "mint", name: "分流加兜底", text: "分错的那类，靠抽检发现", icon: "team" }, { tone: "coral", name: "换前重跑评估", text: "只改名字不算换完", icon: "check" }]}
    links={[{ href: MAPLINKS.matrix, title: "Choosing the right model", note: "官方文档 · 看 “Model selection matrix”" }, { href: MAPLINKS.short, title: "When to use what model", note: "视频 · 不到 5 分钟，先定底线再比价" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <TiersSlide key="tiers" />, <LatencySlide key="latency" />, <CostQSlide key="costq" />, <TightestSlide key="tightest" />, <TypingSlide key="typing" />, <BothSlide key="both" />,
  <TrapsSlide key="traps" />, <SplitSlide key="split" />, <RoutingSlide key="routing" />, <FallbackSlide key="fallback" />, <CheckSlide key="check" />, <TeamSlide key="team" />, <BatchSlide key="batch" />, <LabelsSlide key="labels" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <StartSlide key="start" />, <RerunSlide key="rerun" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
