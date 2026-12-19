import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 16 · 系统先改哪里，从漏掉的事故倒推监控. One slide per narration section, same ids and order.

/* ───────────── shared: a time chart ───────────── */

type Seg = { t: string; s: number; at: number; kind?: string };
/** Steps that run one after another: each starts when the one before it ends. */
const chain = (list: [string, number, string?][]): Seg[] => { let at = 0; return list.map(([t, s, kind]) => { const g = { t, s, at, kind }; at += s; return g; }); };
const BASE = chain([["判断类型", 2.5, "m"], ["改写查询", 2.5, "m"], ["检索", 1], ["生成回答", 2.5, "m"], ["工具", 0.5]]);

function Waterfall({ segs, max, pick, sel }: { segs: Seg[]; max: number; pick?: (i: number) => void; sel?: number | null }) {
  return (
    <div className="fall16">
      {segs.map((g, i) => {
        const inner = <><span>{g.t}</span><i><em className={g.kind ?? ""} style={{ marginLeft: `${(g.at / max) * 100}%`, width: `${(g.s / max) * 100}%` }} /></i><b>{g.s} 秒</b></>;
        return pick ? <button key={g.t} type="button" aria-pressed={sel === i} className={sel === i ? "on" : ""} onClick={() => pick(i)}>{inner}</button> : <div key={g.t}>{inner}</div>;
      })}
    </div>
  );
}

const WelcomeSlide = () => (
  <Cover title={<>又慢又不准，<br />先砍哪一刀？</>} lead="下课的时候，给你一组数据，你能找出最划算的那一刀，也能说出监控缺了哪一类。" chips={["四个旋钮", "五类监控"]}
    orbit={[{ text: "换个模型？" }, { text: "检索" }, { text: "缓存" }, { text: "排队" }, { text: "告警" }, { text: "账单" }]}>
    <div className="meet16"><p>九秒才答，还只对 78%</p><p className="loud">换个更好的模型试试！</p><p className="soft">……有人看过数据吗？</p></div></Cover>
);

/* ───────────── swap ───────────── */

const SWAP = [["答对的比例", "78%", "约 80%"], ["一次请求要", "9 秒", "约 12 秒"], ["账单", "1 倍", "约 2 倍"]];
function SwapSlide() {
  const step = useStep("swap");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const big = mine ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="swap" eyebrow="讲解 · 换个模型试试" title="换成最强的档位，会怎样？">
      <div className="two swap16">
        <div className="tone-sky"><b>现在</b>{SWAP.map(([k, a]) => <p key={k}><small>{k}</small>{a}</p>)}</div>
        <div className={`tone-bubblegum ${big ? "on" : ""}`}><b>换成最强的档位</b>{SWAP.map(([k, , b]) => <p key={k}><small>{k}</small>{big ? b : "？"}</p>)}</div>
      </div>
      <div className={`still16 ${show(step, 1)}`}><p><Icon name="clock" />三次调用，还是一个等一个</p><p><Icon name="search" />没找到资料的错题，还是没找到</p></div>
      <div className="bar"><p aria-live="polite">{big ? "准确率涨一点，慢了，也贵了" : "先别急，点一下，看看换了会怎样"}</p><button type="button" className="run-btn" onClick={() => setMine(!big)}>{big ? "换回来" : "换成最强的档位"}</button></div>
    </Frame>
  );
}

/* ───────────── trace ───────────── */

const DETAIL = [
  { what: "判断问题属于差旅、请假还是报销", need: "员工那句原话" },
  { what: "把口语改成更好检索的话", need: "员工那句原话" }, { what: "去政策索引里，找出相关的几段", need: "改写好的查询" }, { what: "读资料，写出答案", need: "前两步的结论，加上检索回来的资料" }, { what: "调用一次内部工具", need: "回答里要查的东西" }
];
function TraceSlide() {
  const step = useStep("trace");
  const [sel, setSel] = useState<number | null>(null);
  return (
    <Frame slideId="trace" eyebrow="讲解 · 第一份数据" title="一条 trace，把九秒拆开" tone="night">
      <Waterfall segs={BASE} max={9} pick={setSel} sel={sel} />
      <div className="stat16"><div className={`sum16 ${show(step, 1)}`}><b>合计 9 秒</b><span>各段要能加得起来</span></div>
      <div className={`big16 ${show(step, 2)}`}><b>三次模型调用 7.5 秒</b><span>超过八成，一个等一个</span></div></div>
      <div className="detail16" aria-live="polite">{sel === null ? <p>点一段，看它在做什么，要用到谁的结果</p> : <p className="pop" key={sel}><em>{BASE[sel].t}</em>{DETAIL[sel].what}<br /><small>要用到：{DETAIL[sel].need}</small></p>}</div>
    </Frame>
  );
}

/* ───────────── knobs one and two ───────────── */

const TIERS = [{ id: "light", name: "轻档位", t: "快，便宜", fit: "判断类型、改写查询这类小活" }, { id: "mid", name: "中档位", t: "快慢和价格居中", fit: "多数步骤的起点" }, { id: "strong", name: "强档位", t: "想得更稳，更慢更贵", fit: "留给最难的一步" }];
const depthSays = (n: number) => (n <= 2 ? "太浅：相关的资料常常漏掉" : n >= 12 ? "太深：更慢，还会带进不相关的内容" : "中间这一段，要用答错的题实测来定");
function KnobsSlide() {
  const step = useStep("knobs");
  const [depth, setDepth] = useState(5);
  const [tier, setTier] = useState("mid");
  const t = TIERS.find((x) => x.id === tier)!;
  return (
    <Frame slideId="knobs" eyebrow="讲解 · 旋钮一和二" title="检索深度，模型档位" compact>
      <div className="two knobs16">
        <div className="tone-sky">
          <h2>检索深度</h2><small>找几条，找几轮，要不要重排</small>
          <Slide label="找几条？" min={1} max={20} step={1} value={depth} onChange={setDepth} ends={["1 条", "20 条"]} />
          <p className="says" aria-live="polite">{depthSays(depth)}</p>
          <div className="rows16"><p><em>影响</em>准确率，尤其没找到资料时</p><p><em>不影响</em>模型本身的能力</p><p><em>代价</em>越深越慢，不相关的会干扰</p></div>
        </div>
        <div className={`tone-bubblegum ${show(step, 1)}`}>
          <h2>模型档位</h2><small>轻、中、强</small>
          <Pills label="选一个档位" value={tier} onPick={setTier} options={TIERS.map((x) => ({ id: x.id, text: x.name }))} />
          <p className="says" aria-live="polite">{t.t}：{t.fit}</p>
          <div className="rows16"><p><em>影响</em>想得稳不稳，速度，价格</p><p><em>不影响</em>没送到的资料，它照样看不见</p><p><em>代价</em>越强越慢，也越贵</p></div>
        </div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>不用整套换：简单的活放轻档位，最难的一步才升档</p>
    </Frame>
  );
}

/* ───────────── knob three: cache ───────────── */

function CacheSlide() {
  const step = useStep("cache");
  const [edited, setEdited] = useState(false);
  return (
    <Frame slideId="cache" eyebrow="讲解 · 旋钮三" title="缓存：只省重复读的功夫">
      <div className="two cache16">
        <div className="prefix16"><small>每次都一样的前缀</small><p>你是公司政策助手，<mark className={edited ? "chg" : ""}>{edited ? "仅依据" : "只依据"}</mark>政策原文回答。</p><p>政策摘要：差旅、请假、报销……</p><small className="then">再接上员工的问题，每次都不同</small></div>
        <div className={`hit16 ${edited ? "miss" : "hit"}`} aria-live="polite"><b>{edited ? "没命中" : "命中"}</b><p><em>首字</em>{edited ? "照常" : "更快"}</p><p><em>输入价格</em>{edited ? "正常价" : "便宜得多"}</p><p><em>答案质量</em>不变</p></div>
      </div>
      <div className="bar"><p>{edited ? "前缀改了一个词，整段都得重新读" : "一字不差，才算命中"}</p><button type="button" className="run-btn" onClick={() => setEdited(!edited)}>{edited ? "改回来" : "改掉前缀里的一个词"}</button></div>
      <div className="three facts16"><p className={show(step, 1)}>第一次写入，多付一点</p><p className={show(step, 1)}>默认保留五分钟，用一次续一次</p><p className={show(step, 2)}>稳定的放前面，会变的放后面</p></div>
    </Frame>
  );
}

/* ───────────── knob four: how to call ───────────── */

const WAYS = [
  { id: "serial", name: "一个等一个", gain: "没缩短什么，这是现在的排法", stay: "九秒，一步等一步", cost: "写起来最简单，也最慢" },
  { id: "parallel", name: "同时开跑", gain: "总时间：只等最长的那一条", stay: "钱：每次调用都照付", cost: "只能用在互不依赖的步骤，同时发太多会撞限流" },
  { id: "merge", name: "合成一次", gain: "总时间，也少付一次调用", stay: "单次调用要花的时间", cost: "一个提示词做两件事，要重新测准不准" },
  { id: "stream", name: "边写边显示", gain: "第一个字出现的时间", stay: "总时间，一秒都没少", cost: "页面要改成边写边显示" },
  { id: "batch", name: "攒一批再要", gain: "价格，能省一半", stay: "不会更快", cost: "结果要等：多数一小时内，最长二十四小时，在线问用不了" }
];
function ModeSlide() {
  const step = useStep("mode");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const w = WAYS.find((x) => x.id === (mine ?? (isClassroom ? WAYS[Math.min(step, 4)].id : "serial")))!;
  return (
    <Frame slideId="mode" eyebrow="讲解 · 旋钮四" title="调用方式：常常是延迟里最大的一块" tone="night">
      <Pills label="选一种排法" value={w.id} onPick={setMine} options={WAYS.map((x) => ({ id: x.id, text: x.name }))} />
      <div className="way16 pop" key={w.id} aria-live="polite"><p><em>缩短了什么</em>{w.gain}</p><p><em>没缩短什么</em>{w.stay}</p><p><em>代价</em>{w.cost}</p></div>
    </Frame>
  );
}

/* ───────────── parallel ───────────── */

const DEPS = [{ t: "判断类型", need: "员工那句原话", free: true }, { t: "改写查询", need: "员工那句原话", free: true }, { t: "生成回答", need: "前两步的结论，加上检索回来的资料", free: false }];
const RUNS: { id: string; text: string; segs: Seg[]; total: string; say: string; bad?: boolean }[] = [
  { id: "queue", text: "排队", segs: BASE, total: "9", say: "每一步都有结果可用，只是慢" },
  { id: "all", text: "三个一起跑", total: "4", bad: true, say: "回答拿不到前两步的结论：要么报错，要么凭空猜",
    segs: [{ t: "判断类型", s: 2.5, at: 0, kind: "m" }, { t: "改写查询", s: 2.5, at: 0, kind: "m" }, { t: "生成回答", s: 2.5, at: 0, kind: "m" }, { t: "检索", s: 1, at: 2.5 }, { t: "工具", s: 0.5, at: 3.5 }] },
  { id: "two", text: "前两个一起跑", total: "6.5", say: "两次调用都在，费用不变，回答照常等",
    segs: [{ t: "判断类型", s: 2.5, at: 0, kind: "m" }, { t: "改写查询", s: 2.5, at: 0, kind: "m" }, { t: "检索", s: 1, at: 2.5 }, { t: "生成回答", s: 2.5, at: 3.5, kind: "m" }, { t: "工具", s: 0.5, at: 6 }] },
  { id: "merge", text: "合成一次", total: "6.5", say: "少付一次调用，要重新测判断和改写准不准",
    segs: chain([["判断加改写", 2.5, "m"], ["检索", 1], ["生成回答", 2.5, "m"], ["工具", 0.5]]) }
];
function ParallelSlide() {
  const step = useStep("parallel");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const r = RUNS.find((x) => x.id === (mine ?? (isClassroom ? ["queue", "queue", "all", "two"][Math.min(step, 3)] : "queue")))!;
  return (
    <Frame slideId="parallel" eyebrow="讲解 · 串行和并行" title="要不要用别人的结果？" compact>
      <div className="two par16">
        <div className="deps16">{DEPS.map((d, i) => <div key={d.t} className={`${d.free ? "free" : "wait"} ${show(step, d.free ? 0 : 1)}`}><b>{d.t}</b><span>要用到：{d.need}</span><em>{d.free ? "不用等别人" : "必须等前面"}</em><i aria-hidden>{i + 1}</i></div>)}</div>
        <div className="runs16"><Pills label="怎么跑" value={r.id} onPick={setMine} options={RUNS.map((x) => ({ id: x.id, text: x.text }))} />
          <div className={`clock16 dark ${r.bad ? "bad" : ""}`}><b>{r.total}</b><span>秒</span></div><Waterfall segs={r.segs} max={9} /><p className={`say16 ${r.bad ? "bad" : ""}`} aria-live="polite">{r.say}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── miss ───────────── */

/** 22 wrong answers: the 10 with a document in hand; the other 12 retrieved nothing useful. */
const HAVE = new Set([1, 4, 5, 9, 11, 14, 16, 18, 20, 21]);
function MissSlide() {
  const step = useStep("miss");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [all, setAll] = useState(false);
  const open = (i: number) => all || mine.includes(i) || (isClassroom && step >= 1);
  const seen = Array.from({ length: 22 }, (_, i) => i).filter(open);
  const none = seen.filter((i) => !HAVE.has(i)).length, have = seen.length - none;
  return (
    <Frame slideId="miss" eyebrow="讲解 · 第二份数据" title="22 道答错的，一条一条翻" compact>
      <div className="wrongs16">{Array.from({ length: 22 }, (_, i) => { const on = open(i); const h = HAVE.has(i); return <button key={i} type="button" aria-pressed={on} className={on ? (h ? "have" : "none") : ""} onClick={() => setMine((m) => (m.includes(i) ? m : [...m, i]))}>{on ? <><Icon name={h ? "doc" : "search"} /><span>{h ? "有资料" : "没资料"}</span></> : <><b>✗</b><span>{i + 1}</span></>}</button>; })}</div>
      <div className="bar"><p aria-live="polite">没找到资料 <b>{none}</b>　资料在手里 <b>{have}</b>　共翻开 {seen.length} / 22</p><button type="button" className="run-btn" onClick={() => setAll(true)}>全部翻开</button></div>
      <p className={`foot-line ${show(step, 2)}`}>没给资料，它常常按常识补一个答案：听着合理，所以最有迷惑性</p>
    </Frame>
  );
}

/* ───────────── fix ───────────── */

const KINDS = [
  { id: "none", text: "没找到资料", q: "实习生出差，能订商务舱吗？", got: "报销流程里的一段，讲怎么交发票", said: "没有这条规定，只能凭常识答", know: "检索回来的内容里，没有答案", fix: "给每块补来历 · 语义加关键词 · 调检索深度 · 查改写", big: "没用：读不到没送来的规定，只会答得更像真的" },
  { id: "gap", text: "找到了，漏条件", q: "试用期，没休的年假能折成钱吗？", got: "没休的年假，离职时可以折算（试用期不适用）", said: "可以，离职时折算", know: "检索回来的内容里，有答案", fix: "改说明书：先列适用对象、例外、期限，再下结论", big: "最后才轮到：先试便宜的，不够再只给回答这步升档" }
];
const FIX_AT = [[0, 1, 2, 0], [0, 4, 4, 3]];
function FixSlide() {
  const step = useStep("fix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const k = KINDS.find((x) => x.id === (mine ?? (isClassroom && step >= 3 ? "gap" : "none")))!;
  const ix = KINDS.indexOf(k);
  const seen = (row: number) => mine !== null || !isClassroom || step >= FIX_AT[ix][row];
  return (
    <Frame slideId="fix" eyebrow="讲解 · 两种错，两种修" title="先分清，再动手">
      <Pills label="哪一类错" value={k.id} onPick={setMine} options={KINDS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="case16 pop" key={k.id}><p><em>员工问</em>{k.q}</p><p><em>检索回来</em>{k.got}</p><p><em>回答</em>{k.said}</p></div>
      <div className="three how16">
        <div className={`tone-sunshine ${seen(3) ? "reveal on" : "reveal"}`}><small>怎么认出来</small><b>{k.know}</b></div>
        <div className={`tone-mint ${seen(2) ? "reveal on" : "reveal"}`}><small>怎么修</small><b>{k.fix}</b></div>
        <div className={`tone-coral ${seen(1) ? "reveal on" : "reveal"}`}><small>换更大的模型</small><b>{k.big}</b></div>
      </div>
    </Frame>
  );
}

const GapSlide = () => (
  <CheckPage slideId="gap" title="检索对了，回答漏了半句" practiceId="gap-fix"
    question={inLang("检索回来的那一条是对的，回答却漏了“试用期不适用”。先改什么？", "The retrieved clause is right, but the answer drops its exception. What do you change first?")}
    options={[
      { label: inLang("把检索深度加倍", "Double the retrieval depth"), outcome: "wrong:deeper" },
      { label: inLang("整套换成最强的档位", "Move everything to the strongest tier"), outcome: "wrong:tier" },
      { label: inLang("让它先列适用对象和例外，再回答", "Make it list who it applies to and exceptions before answering"), outcome: "correct" }
    ]}
    rightNote="资料在手里，先改说明书" retryNote="那一条本来就对，问题出在哪一步？">
    <div className="clause16"><p><em>检索回来</em>没休的年假，离职时可以折算。<mark>试用期不适用。</mark></p><p className="miss"><em>回答</em>可以，离职时折算。</p></div>
  </CheckPage>
);

/* ───────────── rank ───────────── */

type Stage = { segs: Seg[]; total: string; acc: number; note: string };
const STAGES: Stage[] = [
  { segs: BASE, total: "9", acc: 78, note: "三次调用，一个等一个" },
  { segs: chain([["判断加改写", 2.5, "m"], ["检索", 1], ["生成回答", 2.5, "m"], ["工具", 0.5]]), total: "6.5", acc: 78, note: "两件小活，合成一次" },
  { segs: chain([["判断加改写", 2, "m"], ["检索", 1], ["生成回答", 2, "m"], ["工具", 0.5]]), total: "5.5", acc: 78, note: "固定的前缀，不用重读" },
  { segs: chain([["判断加改写", 2, "m"], ["检索", 1], ["生成回答", 2, "m"], ["工具", 0.5]]), total: "5.5", acc: 85, note: "检索补了来历，更多题找到了资料" },
  { segs: chain([["判断加改写", 2, "m"], ["检索", 1], ["生成回答", 2, "m"], ["工具", 0.5]]), total: "5.5", acc: 89, note: "说明书让它先列条件" },
  { segs: chain([["判断加改写", 0.5, "m"], ["检索", 1], ["生成回答", 2, "m"], ["工具", 0.5]]), total: "4", acc: 89, note: "小活放轻档位" }
];
const CUTS = [
  { name: "调用方式", gain: "9 秒 → 6.5 秒", when: "今天就能上线" }, { name: "缓存", gain: "6.5 秒 → 5.5 秒", when: "今天，排在合并后面" },
  { name: "检索", gain: "答对 78% → 85%", when: "要几周，同时开工" }, { name: "改说明书", gain: "答对 85% → 89%", when: "几天，等检索稳了再测" },
  { name: "档位", gain: "5.5 秒 → 4 秒", when: "先测，再放；升档留到最后" }
];
function RankSlide() {
  const step = useStep("rank");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step, 5) : 5);
  const st = STAGES[n];
  return (
    <Frame slideId="rank" eyebrow="老师演示" title="政策问答：先砍哪一刀" compact>
      <div className="plan16">
        <div><div className="clock16 dark"><b>{st.total}</b><span>秒</span><p>{st.note}（估算）</p></div><Waterfall segs={st.segs} max={9} />
          <div className="acc16" aria-label={`答对 ${st.acc}%，目标 90%`}><span>答对 {st.acc}%</span><i><em style={{ width: `${st.acc}%` }} /><u style={{ left: "90%" }} /></i><small>目标 90%</small></div></div>
        <ol>{CUTS.map((c, i) => <li key={c.name} className={i < n ? "on" : ""}><span>{i + 1}</span><b>{i < n ? c.name : "？"}</b>{i < n && <small className="pop">{c.gain} · {c.when}</small>}</li>)}</ol>
      </div>
      <div className="bar"><p>{n >= 5 ? "每上线一刀，量一次，出入大了就重排" : n >= 3 ? "快的先上，慢的同时开工" : "先砍又快又便宜的"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 5 ? 0 : n + 1)}>{n >= 5 ? "从头排" : "砍下一刀"}</button></div>
    </Frame>
  );
}

/* ───────────── order ───────────── */

const TABLE = [
  { name: "调用方式", size: "延迟，一大块", speed: "今天", cost: "改一处代码，不花钱", dep: "没有" },
  { name: "缓存", size: "延迟，再省一截", speed: "今天", cost: "改一个设置", dep: "等合并做完" },
  { name: "检索", size: "准确率，12 道", speed: "几周", cost: "重建索引，重跑评估", dep: "没有" },
  { name: "改说明书", size: "准确率，10 道", speed: "几天", cost: "改完要再测", dep: "等检索稳定" }
];
const ASKS = [
  { id: "big", text: "问：准确率里最大的问题", hi: [2], say: "检索。12 道，比 10 道多" },
  { id: "first", text: "问：最划算的第一步", hi: [0], say: "调用方式。今天能上，几乎不花钱，延迟直接少一截" },
  { id: "both", text: "问：两个目标都要", hi: [0, 2], say: "快的先上，检索同时开工，不让延迟挂着等它" }
];
function OrderSlide() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const a = ASKS.find((x) => x.id === (mine ?? (isClassroom ? (step === 0 ? "" : step === 1 ? "both" : "big") : "both")));
  return (
    <Frame slideId="order" eyebrow="讲解 · 排优先级" title="不只看问题多大">
      <div className="table16"><div className="head16"><span /><b>问题多大</b><b>多久见效</b><b>多贵</b><b>要先等谁</b></div>
        {TABLE.map((r, i) => <div key={r.name} className={a?.hi.includes(i) ? "hi" : ""}><strong>{r.name}</strong><span><small>问题多大</small>{r.size}</span><span><small>多久见效</small>{r.speed}</span><span><small>多贵</small>{r.cost}</span><span><small>要先等谁</small>{r.dep}</span></div>)}</div>
      <div className={`ask16 ${show(step, 2)}`}><Pills label="换个问法" value={a?.id ?? null} onPick={setMine} options={ASKS.map((x) => ({ id: x.id, text: x.text }))} /><p className="answer16" aria-live="polite">{a ? a.say : "选一个问法"}</p></div>
    </Frame>
  );
}

/* ───────────── five kinds of monitoring ───────────── */

const SIGNALS = [
  { tone: "sky", icon: "server", name: "系统", sig: "错误率、延迟、限流", yes: "服务挂了，变慢了", no: "好好地答了一句错话；夜里悄悄停掉的后台任务" },
  { tone: "sunshine", icon: "money", name: "业务结果", sig: "说“不需要审批”的占比，转人工的比例，反复追问", yes: "行为突然偏了", no: "为什么偏" },
  { tone: "bubblegum", icon: "check", name: "质量信号", sig: "点踩，抽样评分，检索相关度，新政策查不查得到", yes: "答案变差，资料过时", no: "账单暴涨：没人为账单点踩" },
  { tone: "mint", icon: "chart", name: "成本用量", sig: "token，调用次数，每个请求几步", yes: "陷进循环，缓存失效", no: "答案对不对" },
  { tone: "coral", icon: "bolt", name: "工具调用", sig: "每个工具的频率和失败率", yes: "循环，乱用工具", no: "纯对话里的错话" }
];
function SignalsSlide() {
  const step = useStep("signals");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="signals" eyebrow="讲解 · 五类监控" title="每一类，抓得到什么，抓不到什么">
      <div className="five16">{SIGNALS.map((s, i) => { const on = open(i); return <button key={s.name} type="button" aria-pressed={on} className={`tone-${s.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={s.icon} /><b>{s.name}</b>{on ? <div className="pop"><p><em>盯</em>{s.sig}</p><p><em>抓得到</em>{s.yes}</p><p><em>抓不到</em>{s.no}</p></div> : <span className="hint16">点开看看</span>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── monitor: work back from the incident ───────────── */

const KIND5 = ["系统", "业务结果", "质量信号", "成本用量", "工具调用"];
const EVENTS = [
  { id: "rule", text: "三天说错审批规则", on: [1, 2], say: "接口全是平的，变的是业务数字和抽检", extra: "" },
  { id: "index", text: "索引五天没更新", on: [2], say: "请求都成功，夜里的任务挂了：盯更新时间和新政策命中", extra: "后台任务：索引最后更新的时间" },
  { id: "loop", text: "agent 陷进循环", on: [3, 4], say: "没报错，账单和工具调用在涨", extra: "" },
  { id: "slow", text: "接口大面积超时", on: [0], say: "这一类，大家都装了", extra: "" },
  { id: "worse", text: "满意度慢慢往下掉", on: [2, 1], say: "资料旧了，没人抽检", extra: "" }
];
function MonitorSlide() {
  const step = useStep("monitor");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const e = EVENTS.find((x) => x.id === (mine ?? (isClassroom && step >= 2 ? "index" : "rule")))!;
  return (
    <Frame slideId="monitor" eyebrow="讲解 · 从事故倒推监控" title="当天就发现的话，哪一类会变？" tone="night">
      <Pills label="选一个事故" value={e.id} onPick={setMine} options={EVENTS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="kinds16">{KIND5.map((n, i) => <div key={n} className={e.on.includes(i) ? "lit" : "flat"}><b>{n}</b><small>{e.on.includes(i) ? "会变" : "一切如常"}</small></div>)}</div>
      <div className={`extra16 ${e.extra ? "on" : ""}`} aria-live="polite">{e.extra ? <><Icon name="clock" />{e.extra}</> : <span />}</div>
      <p className="foot-line" aria-live="polite">{e.say}</p>
    </Frame>
  );
}

/* ───────────── drift ───────────── */

const REASONS = ["问的问题类型变了", "政策更新了，资料还是旧的", "小改动让回答变啰嗦，漏了条件"];
const sat = (w: number) => Math.max(40, 92 - Math.max(0, w - 6) * 5);
const spot = (w: number) => Math.max(40, 92 - Math.max(0, w - 3) * 4);
function DriftSlide() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [week, setWeek] = useState(5);
  const [spots, setSpots] = useState(true);
  const w = isClassroom && step < 3 ? 2 : week;
  const flat = [["错误率", 14], ["延迟", 32], ["成本", 44]] as const;
  const says = `第 ${w} 周：满意度${sat(w) < 92 ? "也掉了" : "还没变"}，每周抽检${spot(w) < 92 ? (sat(w) < 92 ? "已经掉了" : "已经在掉") : "还正常"}`;
  return (
    <Frame slideId="drift" eyebrow="讲解 · 指标正常，满意度在掉" title="系统很健康，回答在变差" compact>
      <div className="two drift16">
        <div className="lines16">{flat.map(([n, v]) => <div className="row16" key={n}><span>{n}</span><i><em style={{ width: `${v}%` }} /></i><small>平稳</small></div>)}
          <div className="row16"><span>满意度</span><i><em className="down" style={{ width: `${sat(w)}%` }} /></i><small>{sat(w) < 92 ? "在掉" : "平稳"}</small></div>
          {spots && <div className="row16 pop"><span>每周抽检</span><i><em className="spot" style={{ width: `${spot(w)}%` }} /></i><small>{spot(w) < 92 ? "在掉" : "平稳"}</small></div>}
          <Slide label="第几周？" min={1} max={12} step={1} value={w} onChange={setWeek} ends={["第 1 周", "第 12 周"]} />
          <Pills label="抽检" value={spots ? "on" : "off"} onPick={(id) => setSpots(id === "on")} options={[{ id: "off", text: "没有抽检" }, { id: "on", text: "每周抽检" }]} />
          <p className="foot-line" aria-live="polite">{says}</p></div>
        <div className="why16"><div className={`tone-sunshine ${show(step, 1)}`}><small>为什么掉</small>{REASONS.map((r) => <p key={r}>{r}</p>)}</div>
          <div className={`tone-mint ${show(step, 2)}`}><small>怎么抓</small><p>每周抽一批真实问答，对照原文打分</p><p>按问题类型拆开看</p><p>追问率、转人工率往往动得更早</p></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── alarm ───────────── */

const alarmSays = (h: number) => (h <= 24 ? "太敏感：索引一天一更，天天都会响，大家习惯了，真出事那次也被当成噪音" : h <= 48 ? "合适：错过一次更新就响，还留了余量" : h < 120 ? "偏松：要拖好几天才响" : "太松：响的时候已是五天以后，事故早发生了");
function AlarmSlide() {
  const step = useStep("alarm");
  const { isClassroom } = useLesson();
  const [h, setH] = useState(30);
  const v = isClassroom && step < 1 ? 30 : h;
  const tone = v <= 24 ? "bad" : v <= 48 ? "good" : "mid";
  return (
    <Frame slideId="alarm" eyebrow="讲解 · 告警要有人接" title="阈值，发给谁，第一步">
      <div className="three three16">
        <div className="tone-sky"><small>阈值</small><b>索引超过 {v} 小时没更新</b><p>索引每晚更新一次</p></div>
        <div className={`tone-sunshine ${show(step, 2)}`}><small>发给谁</small><b>索引负责人，或当天值班的人</b><p>不是一个几百人的群</p></div>
        <div className={`tone-mint ${show(step, 3)}`}><small>第一步</small><b>看日志，手动重跑，用一条新政策验证</b><p>写进交接文档</p></div>
      </div>
      <div className={`dial16 ${tone}`}><Slide label="阈值设成几小时？" min={6} max={120} step={6} value={v} onChange={setH} ends={["6 小时", "120 小时"]} /><p aria-live="polite">{alarmSays(v)}</p></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="告警响了三天，没人动" practiceId="alarm"
    question={inLang("告警响在 400 人的群里，没人理。先补什么？", "Alerts go to a 400-person chat and nobody acts. What do you fix first?")}
    options={[
      { label: inLang("再多加几条告警", "Add more alerts"), outcome: "wrong:more" },
      { label: inLang("换一个更好的监控工具", "Buy a better monitoring tool"), outcome: "wrong:tool" },
      { label: inLang("写清阈值、发给谁、第一步做什么", "Set a threshold, an owner and a first action"), outcome: "correct" }
    ]}
    rightNote="告警有了，还得有人起身" retryNote="缺的是声音，还是一个负责的人？">
    <div className="group16"><b>技术大群（400）</b><p><em>告警</em>索引更新失败</p><p><em>告警</em>索引更新失败</p><p className="chat">中午吃啥？</p><p><em>告警</em>索引更新失败</p></div>
  </CheckPage>
);

/* ───────────── recap ───────────── */

const DAYS = [
  { tone: "coral", d: "Day 11", n: "工具最小权限", t: "agent 手里的钥匙，别给多" }, { tone: "sky", d: "Day 12", n: "凭证暴露和越权", t: "密钥别泄露，权限别被借走" },
  { tone: "mint", d: "Day 13", n: "选检索架构", t: "整份放进去，建索引，还是现找" }, { tone: "sunshine", d: "Day 14", n: "连接方式", t: "MCP，直接调接口，还是交给别的 agent" },
  { tone: "bubblegum", d: "Day 15", n: "可靠性", t: "调用失败了，重试又不重复执行" }, { tone: "coral", d: "Day 16", n: "先动哪里，缺哪类监控", t: "又慢又不准先砍哪一刀，没人发现的事故缺什么" }
];
function RecapSlide() {
  const step = useStep("recap");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= Math.floor(i / 2));
  return (
    <Frame slideId="recap" eyebrow="Integration 收口" title="六天，各解决一个问题">
      <div className="six16">{DAYS.map((x, i) => { const on = open(i); return <button key={x.d} type="button" aria-pressed={on} className={`tone-${x.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>{x.d}</small><b>{x.n}</b>{on ? <p className="pop">{x.t}</p> : <p className="hint16">它解决什么？</p>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Out = `wrong:${string}`;
const CARDS16: { t: string; c: string; ok: boolean; no: Out }[] = [
  { t: "换成最大的模型", c: "又贵又慢", ok: false, no: "wrong:model" }, { t: "三个查询一起跑", c: "改几行代码", ok: true, no: "wrong:ok" }, { t: "给检索加关键词和来历", c: "要重建索引", ok: true, no: "wrong:ok" }, { t: "每次多检索一倍", c: "塞进更多不相关的", ok: false, no: "wrong:deeper" },
  { t: "给每次调用加重试", c: "没有失败的毛病", ok: false, no: "wrong:retry" }, { t: "缓存固定的规则", c: "改个设置", ok: true, no: "wrong:ok" }, { t: "把回答写长一点", c: "用户读得更久", ok: false, no: "wrong:longer" }
];
const LIGHTS: { t: string; no: Out }[] = [{ t: "接口错误率", no: "wrong:errors" }, { t: "索引上次更新的时间", no: "wrong:ok" }, { t: "服务器内存", no: "wrong:memory" }];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-cuts");
  const [pick, setPick] = useState<number[]>([]);
  const [cut, setCut] = useState(false);
  const [bad, setBad] = useState(false);
  const [light, setLight] = useState<number | null>(null);
  const done = outcome === "correct" || revealed;
  const shown = done ? [1, 2, 5] : pick;
  const tap = (i: number) => { setBad(false); setPick((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < 3 ? [...p, i] : p)); };
  const go = () => {
    if (pick.length < 3) return submit("other");
    const first = pick.find((i) => !CARDS16[i].ok);
    if (first === undefined) return setCut(true);
    setBad(true); submit(CARDS16[first].no);
  };
  const lamp = (i: number) => { setLight(i); submit(i === 1 ? "correct" : LIGHTS[i].no); };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={cut && !done ? "再装一条监控" : "客服 agent，只能砍三刀"} compact>
      <div className="cuts16"><div className="data16"><p>一次请求，10 秒</p><div className="mini16"><i style={{ flex: 1 }}>检索 1</i><i className="m" style={{ flex: 6 }}>三个查询排队 6</i><i style={{ flex: 2.5 }} className="w">回答 2.5</i><i style={{ flex: .5 }} /></div><p>答错的 10 个里</p><div className="tens16" aria-label="7 个没找到资料，3 个资料在手里">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 7 ? "no" : ""} />)}</div><small><em className="no" />没找到资料 7 <em />资料在手里 3</small><p className="soft16">固定的规则，每次都从头读</p></div>
        {cut && !done ? <div className="light16"><p>索引更新失败了五天，新商品都查不到，没人发现。盯哪个数，第一天就会响？</p>{LIGHTS.map((l, i) => <button key={l.t} type="button" aria-pressed={light === i} className={light === i ? "no" : ""} onClick={() => lamp(i)}><Icon name="clock" />{l.t}</button>)}{light !== null && light !== 1 && <p className="retry-line">那五天，它一直是平的</p>}</div>
          : <div className="hand16"><div>{CARDS16.map((c, i) => <button key={c.t} type="button" disabled={done} aria-pressed={shown.includes(i)} className={shown.includes(i) ? (bad && !c.ok ? "bad" : "in") : ""} onClick={() => tap(i)}><b>{c.t}</b><small>{c.c}</small></button>)}</div>{done ? <p className="done-line pop">三刀砍准了，监控盯在索引更新时间上</p> : <div className="go16"><button type="button" className="run-btn" onClick={go}>砍下去（{pick.length}/3）</button>{bad && <span className="retry-line">红色的砍偏了，换一张</span>}</div>}</div>}</div>
    </Frame>
  );
}

/* ───────────── stage test ───────────── */

const PARTS = [{ t: "检索 1 秒", v: 1 }, { t: "三个互不依赖的调用，各 2.5 秒，排着队", v: 7.5 }, { t: "工具 0.5 秒", v: 0.5 }];
const CUES = [["写着检索结果里没有相关文档", "划掉换模型、加 thinking"], ["时间花在互不依赖的串行调用上", "多半是改调用方式"], ["系统指标正常的事故", "多半在业务或质量监控里"]];
const PILES = [
  { tone: "sky", name: "不会的", fix: "回到那一天", sub: "权限 11、12 · 检索 13 · 连接 14 · 可靠性 15 · 优先级和监控 16", at: 3 },
  { tone: "sunshine", name: "读漏的", fix: "先圈数字和条件", sub: "不能降低质量 · 不能重复执行", at: 4 },
  { tone: "bubblegum", name: "被带跑的", fix: "说出它违反哪个条件", sub: "换大模型 · 加重试 · 加 thinking", at: 4 }
];
function StageSlide() {
  const step = useStep("stage");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const p = mine ?? (isClassroom && step >= 1 ? 1 : null);
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 3 阶段测" title="数字多的题，先找最大的那块" compact>
      <div className="stem16"><p>一次请求 9 秒：{PARTS.map((x, i) => <button key={x.t} type="button" aria-pressed={p === i} className={p === i ? (x.v > 5 ? "big" : "small") : ""} onClick={() => setMine(i)}>{x.t}</button>)}。</p>
        <span aria-live="polite">{p === null ? "点一下数字，看它占多大" : PARTS[p].v > 5 ? "最大的一块，7.5 秒：冲着它去的选项，才是答案" : `这一块只有 ${PARTS[p].v} 秒，再看看别的`}</span></div>
      <div className={`three cues16 ${show(step, 2)}`}>{CUES.map(([a, b]) => <div key={a}><small>{a}</small><b>{b}</b></div>)}</div>
      <div className="three heaps16">{PILES.map((h) => <div key={h.name} className={`tone-${h.tone} ${show(step, h.at)}`}><b>{h.name}</b><span>{h.fix}</span><small>{h.sub}</small></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先看数据，再动刀" today="挑一个慢请求，把每一步花的时间写下来，再挑一批错题分堆"
    cards={[{ tone: "mint", name: "慢", text: "找排队的调用，让互不依赖的一起跑", icon: "clock" }, { tone: "sky", name: "不准", text: "先看检索回来的资料里有没有答案", icon: "search" }, { tone: "coral", name: "没发现", text: "倒着问哪一类会变，再写清谁来接", icon: "eye" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/latency_optimization/latency_optimization.ipynb", title: "Latency Optimization on the Claude API", note: "官方笔记 · 看最后的 “Takeaways”" }, { href: "https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s", title: "Evals in production: CI, batch, and drift", note: "官方视频 · 从 1:57 看一分钟" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SwapSlide key="swap" />, <TraceSlide key="trace" />, <KnobsSlide key="knobs" />, <CacheSlide key="cache" />, <ModeSlide key="mode" />, <ParallelSlide key="parallel" />,
  <MissSlide key="miss" />, <FixSlide key="fix" />, <GapSlide key="gap" />, <RankSlide key="rank" />, <OrderSlide key="order" />, <SignalsSlide key="signals" />, <MonitorSlide key="monitor" />,
  <DriftSlide key="drift" />, <AlarmSlide key="alarm" />, <CheckSlide key="check" />, <RecapSlide key="recap" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
