import { useEffect, useState } from "react";

// Day 12 · 模型档位和 effort 怎么选. One page per narration section, in the same order.

import { Ask, Cover, Series, Swaps, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const TIERS = [
  { name: "最能干", who: "资深顾问", tint: "bubblegum", able: 92, fast: 35, save: 30 },
  { name: "均衡", who: "能干的同事", tint: "sky", able: 70, fast: 62, save: 62 },
  { name: "最快最省", who: "手快的助理", tint: "mint", able: 44, fast: 95, save: 95 }
] as const;
const Dial = ({ turn, name }: { turn: number; name: string }) => <div className="knob12"><i aria-hidden style={{ rotate: `${turn}deg` }} /><b>{name}</b></div>;
const Jobs = () => <div className="jobs12" data-noclip><div><i>周一</i><b>五百条留言</b><span>贴标签</span></div><div><i>周三</i><b>一份合同</b><span>找矛盾</span></div></div>;

/* ───────────── 5 · 两个旋钮 ───────────── */

function Knobs() {
  const step = useStep("knobs");
  const { isClassroom } = useLesson();
  const [tier, setTier] = useState<number | null>(null);
  const [high, setHigh] = useState<boolean | null>(null);
  const t = tier ?? 1;
  const h = high ?? (isClassroom && step >= 2);
  const T = TIERS[t];
  const phase = isClassroom ? Math.min(step, 5) : 0;
  const bars = [{ n: "本事", v: T.able, c: "able" }, { n: "细致", v: h ? 90 : 42, c: "deep" }, { n: "速度", v: Math.max(12, T.fast - (h ? 30 : 0)), c: "fast" }, { n: "省额度", v: Math.max(10, T.save - (h ? 30 : 0)), c: "save" }];
  return (
    <Frame slideId="knobs" eyebrow="别拧错" title="一个选人，一个给时间">
      <div className="b-cols mixer">
        <div className="b-stack">
          <div className="ctl12"><Dial turn={[60, 0, -60][t]} name="档位：选人" /><div role="group" aria-label="档位">{TIERS.map((x, i) => <button key={x.name} type="button" aria-pressed={t === i} className={t === i ? "on" : ""} onClick={() => setTier(i)}>{x.who}<small>{x.name}</small></button>)}</div></div>
          <div className="ctl12"><Dial turn={h ? 60 : -60} name="effort：时间" /><div role="group" aria-label="effort">{[false, true].map((x) => <button key={String(x)} type="button" aria-pressed={h === x} className={h === x ? "on" : ""} onClick={() => setHigh(x)}>{x ? "坐下来想透" : "扫一眼"}<small>{x ? "高" : "低"}</small></button>)}</div></div>
        </div>
        <div className="bars12">{bars.map((b) => <div key={b.n}><span>{b.n}</span><div className="tube"><i className={b.c} style={{ width: `${b.v}%` }} /></div></div>)}</div>
      </div>
      {phase >= 4
        ? <p className={`b-moral ${show(step, 4)}`}>{phase >= 5 ? <>先判断：缺的是<span className="marker">功夫，还是本事</span></> : <>想得太浅，调高 effort。<span className="marker">本事不够，换档位。</span></>}</p>
        : <p className={`b-moral ${show(step, 3)}`}>{h ? "多花功夫，" : "少花功夫，"}<span className="marker">{h ? "也多花时间和额度" : "本事还是那个人的"}</span></p>}
    </Frame>
  );
}

/* ───────────── 2 · 三档 ───────────── */

const KINDS = [
  { i: 2, good: "简单又量大的活", fam: "Haiku：分类、提取", say: "最快最省：线低、量大、赶时间，它刚好够。" },
  { i: 1, good: "写作、总结、改稿", fam: "Sonnet：速度和能力搭配", say: "均衡：日常的活，质量和速度都顾得上。" },
  { i: 0, good: "想得深、步骤多的活", fam: "Opus 往强走，上面还有 Fable", say: "最能干：线很高、后果大的活，才轮到它。" }
];

function Tiers() {
  const step = useStep("tiers");
  const [mine, setMine] = useState<number | null>(null);
  return (
    <Frame slideId="tiers" eyebrow="model tier" title="先认识手上有什么" compact>
      <div className={`b-three tiers12 ${show(step, 1)}`} role="group" aria-label="三档">
        {KINDS.map((k, n) => {
          const t = TIERS[k.i];
          return (
            <button key={t.name} type="button" aria-pressed={mine === n} className={`tint-${t.tint}${mine === n ? " on" : ""}`} onClick={() => setMine(n)}>
              <small>{t.who}</small><strong>{t.name}</strong><span>{k.good}</span><em className={show(step, 2)}>{k.fam}</em>
            </button>
          );
        })}
      </div>
      <p className="b-big tier-say12" role="status">{mine === null ? "点一档，看看它管什么活" : KINDS[mine].say}</p>
      <div className="b-row jobs-on12">
        <span className={`stamp12 ${show(step, 3)}`}>型号会换，不用背</span>
        <span className={`stamp12 mint ${show(step, 4)}`}>五百条贴标签：最快最省</span>
        <span className={`stamp12 bubblegum ${show(step, 4)}`}>合同找矛盾：往强的想</span>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 画线，再挑人 ───────────── */

const LINES12 = [{ t: "五百条留言，贴标签", line: 32, best: 2 }, { t: "日常写作和改稿", line: 58, best: 1 }, { t: "长合同，找前后矛盾", line: 82, best: 0 }];

function Line() {
  const step = useStep("line");
  const { isClassroom } = useLesson();
  const [task, setTask] = useState<number | null>(null);
  const [who, setWho] = useState<number | null>(null);
  const [bad, setBad] = useState<number[]>([]);
  const at = task ?? (isClassroom && step >= 2 ? 2 : 0);
  const L = LINES12[at];
  const shown = who ?? (isClassroom && step >= 1 ? L.best : null);
  const say = shown === null ? "挑一个人" : TIERS[shown].able < L.line ? "够不着这条线" : shown === L.best ? "刚好够，就他了" : "够是够，白花钱和时间";
  return (
    <Frame slideId="line" eyebrow="先画线" title="够用的里面，挑最省的" tone="night" compact>
      <div className="b-row">{LINES12.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => { setTask(i); setWho(null); }}>{x.t}</button>)}</div>
      <div className="towers" role="group" aria-label="三个人">
        <div className="line12" style={{ bottom: `${L.line}%` }} aria-hidden><span>够用线</span></div>
        {[2, 1, 0].map((i) => <button key={TIERS[i].name} type="button" aria-pressed={shown === i} className={`tint-${TIERS[i].tint}${shown === i ? " on" : ""}${TIERS[i].able < L.line ? " low" : ""}`} style={{ height: `${TIERS[i].able}%` }} onClick={() => { setTask(at); setWho(i); }}><b>{TIERS[i].who}</b><small>{TIERS[i].name}</small></button>)}
      </div>
      <p className="b-big towers-say" role="status">{say}</p>
      <div className={`sample12 ${show(step, 3)}`} role="group" aria-label="十条样本">
        <b>样本十条，错的点一下</b>
        {Array.from({ length: 10 }, (_, i) => <button key={i} type="button" aria-pressed={bad.includes(i)} className={bad.includes(i) ? "no" : ""} onClick={() => setBad(bad.includes(i) ? bad.filter((x) => x !== i) : [...bad, i])}>{bad.includes(i) ? "×" : "✓"}</button>)}
        <em role="status">{bad.length <= 1 ? "对得上，就用它" : "对不上，往上加一档"}</em>
      </div>
      <p className={`b-mid ${show(step, 4)}`}>线，写成一句话：<span className="marker">错一两条我能接受</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 顺序反了 ───────────── */

const ORDER12 = {
  cheap: { who: "手快的助理", job: "合同找矛盾", out: "漏了一处", cost: "付款出了问题，才知道漏了", tint: "bubblegum" },
  strong: { who: "资深顾问", job: "五百条贴标签", out: "标签和快的一样", cost: "你等得更久，额度也用得更多", tint: "sunshine" }
} as const;

function Flip() {
  const step = useStep("flip");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"cheap" | "strong" | null>(null);
  const way = mine ?? (isClassroom && step >= 2 ? "strong" : "cheap");
  const o = ORDER12[way];
  return (
    <Frame slideId="flip" eyebrow="顺序反过来" title="先选最省？先选最强？">
      <Switch label="两种错法" value={way} onChange={setMine} options={[{ id: "cheap", text: "先选最省的" }, { id: "strong", text: "先选最强的" }]} />
      <div className={`b-three way12 tint-${o.tint}`} key={way}>
        <div><i>这件活</i><strong>{o.job}</strong></div>
        <div><i>派了</i><strong>{o.who}</strong></div>
        <div><i>结果</i><strong>{o.out}</strong><em>{o.cost}</em></div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>{way === "cheap" ? "错得疼" : "错得隐蔽"}，<span className="marker">你只觉得稳妥</span></p>
      <p className={`b-mid quote12 ${show(step, 4)}`}><s>一律用最强，保险</s>　理由要写：质量够不够、速度、成本</p>
    </Frame>
  );
}

/* ───────────── 6 · 在哪里拧 ───────────── */

const LEVELS12 = [
  { n: "Low", say: "日常、简单的活，更省额度。" }, { n: "Medium", say: "日常的活，同样省额度。" },
  { n: "High", say: "质量和速度兼顾。" }, { n: "Max", say: "留给最需要深想的活。" }
];

function Where() {
  const step = useStep("where");
  const { isClassroom } = useLesson();
  const [lv, setLv] = useState<number | null>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const isOpen = open ?? (!isClassroom || step >= 1);
  return (
    <Frame slideId="where" eyebrow="claude.ai 里" title="点开模型名，选 Effort" compact>
      <div className="b-cols l top where12">
        <div className="b-stack">
          <div className="box12"><span>给每条留言贴标签……</span><button type="button" className={`mdl12${isOpen ? " on" : ""}`} aria-pressed={isOpen} onClick={() => setOpen(!isOpen)}>模型名 ▾</button><i aria-hidden>↑</i></div>
          {isOpen && (
            <div className="menu12" role="group" aria-label="Effort">
              <b>Effort</b>
              {LEVELS12.map((l, i) => <button key={l.n} type="button" aria-pressed={lv === i} className={lv === i ? "on" : ""} onClick={() => setLv(i)}>{l.n}</button>)}
              <em className={show(step, 2)}>标着 Default 的，是推荐的起点</em>
            </div>
          )}
          <p className="b-mid" role="status">{lv === null ? "点一个等级看看" : `${LEVELS12[lv].n}：${LEVELS12[lv].say}往上拧，更慢，额度也用得更快。`}</p>
        </div>
        <div className="b-stack">
          <div className={`b-three sig12 ${show(step, 3)}`}>
            <div className="tint-coral"><strong>结果不够</strong><p>漏了写清楚的要求</p><p>没做完就收尾</p></div>
            <div className="tint-sky"><strong>给多了</strong><p>等得太久</p><p>答得太长</p></div>
          </div>
          <p className={`b-moral ${show(step, 4)}`}>先调 <span className="marker">effort</span>，不够再换模型</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 快和省 ───────────── */

const JOBS12 = [
  { t: "五百条留言贴标签", s: [1, 1, 0] }, { t: "从表里提取邮箱", s: [1, 0, 0] }, { t: "边聊边改标题", s: [0, 0, 1] },
  { t: "合同找矛盾", s: [0, 0, 0] }, { t: "分析三份竞品定价", s: [0, 0, 0] }
];
const SIGNALS12 = ["任务简单", "量很大", "要及时反馈"];

function Faster() {
  const step = useStep("faster");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= 5 ? 3 : 0) : 0);
  const J = JOBS12[at];
  const yes = J.s.some(Boolean);
  return (
    <Frame slideId="faster" eyebrow="考纲点名" title="快和省，什么时候才对？" compact>
      <div className={`b-row ${show(step, 4)}`} role="group" aria-label="五件活">{JOBS12.map((j, i) => <button key={j.t} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{j.t}</button>)}</div>
      <div className={`b-three lamps12 ${show(step, 1)}`}>{SIGNALS12.map((n, i) => <div key={n} className={J.s[i] ? "lit tint-mint" : ""}><i aria-hidden /><strong>{n}</strong></div>)}</div>
      <p className={`b-big verdict12 ${show(step, 2)}`} role="status">{yes ? <>质量过线的前提下，<span className="marker">快和省就够：质量已经够，速度更快，成本更低</span></> : <>三个信号都没有：<span className="marker">先看质量够不够，往强的走</span></>}</p>
      <p className={`b-mid ${show(step, 3)}`}>团队每天几百次：每次多等一会儿，累起来是一大块时间</p>
    </Frame>
  );
}

/* ───────────── 8 · 总账 ───────────── */

function Cost() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"hard" | "easy" | null>(null);
  const kind = mine ?? (isClassroom && step >= 3 ? "easy" : "hard");
  const hard = kind === "hard";
  return (
    <Frame slideId="cost" eyebrow="算总账" title="看做完一件事，花多少">
      <Switch label="两种活" value={kind} onChange={setMine} options={[{ id: "hard", text: "合同找矛盾" }, { id: "easy", text: "五百条贴标签" }]} />
      <div className={`lanes12 ${show(step, 1)}`}>
        <div><b>手快的助理<small>单价低</small></b><p className="rounds12">{(hard ? [0, 1, 2] : [0]).map((i) => <i key={i} className={i ? "redo" : ""}>{i ? "返工" : "一趟"}</i>)}</p></div>
        <div><b>资深顾问<small>单价高</small></b><p className="rounds12"><i className="big">一趟</i></p></div>
      </div>
      <p className="b-big" role="status">{hard ? <>贵的一趟做对，<span className="marker">反而更划算</span></> : <>便宜的一趟做完，<span className="marker">最划算</span></>}</p>
      <div className="b-row">
        <span className={`stamp12 ${show(step, 4)}`}>你等的每一分钟，也算</span>
        <span className={`stamp12 mint ${show(step, 5)}`}>几分钟 × 改几轮 × 一天几次</span>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 换强的就好？ ───────────── */

const DRAFTS = {
  base: { say: "空", text: "我们将全面提升品牌影响力，拓展市场渠道，优化客户体验，实现高质量增长。" },
  strong: { say: "更流利地空", text: "以品牌势能为牵引，以全域渠道为支点，我们将持续深化客户价值，稳步迈向可持续增长的新阶段。" },
  fill: { say: "活了", text: "老客户复购掉了，我们先给买过两次的顾客打电话，问清为什么没再来；月底前，把配送时间缩到两天。" }
};

function WrongFix() {
  const step = useStep("wrongfix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<keyof typeof DRAFTS | null>(null);
  const at = mine ?? (isClassroom ? (step >= 2 ? "fill" : step >= 1 ? "strong" : "base") : "base");
  return (
    <Frame slideId="wrongfix" eyebrow="先别急着换" title="稿子很空，换个更强的？">
      <div className="b-cols l">
        <div className={`draft12 ${at}`} key={at}><small>增长计划</small><p>{DRAFTS[at].text}</p></div>
        <div className="b-stack">
          <button type="button" aria-pressed={at === "strong"} className={`fix12${at === "strong" ? " on" : ""}`} onClick={() => setMine("strong")}>换最强的模型</button>
          <button type="button" aria-pressed={at === "fill"} className={`fix12${at === "fill" ? " on" : ""}`} onClick={() => setMine("fill")}>补上读者和材料</button>
          <p className="b-big fix-say" role="status">{DRAFTS[at].say}</p>
          <p className={`b-mid ${show(step, 3)}`}>资料过期，换谁来也变不出新的</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>请求清楚吗？资料新吗？<span className="marker">真要更深的推理吗？</span></p>
    </Frame>
  );
}

/* ───────────── 10 · 题干线索 ───────────── */

const DIAG12 = [["请求缺信息", "先补读者和材料"], ["资料过期", "先换新资料"], ["要更深的推理", "这才轮到换档、调 effort"]];
const TRAPS12 = [["一律用最强，保险", "说不出质量、速度、成本"], ["换了再试一次", "没说为什么换"], ["让 Claude 自己决定档位", "没有依据"], ["两个旋钮都拧到最高", "怕出错，没有判断"]];

function Clues() {
  const step = useStep("clues");
  const [d, setD] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <Frame slideId="clues" eyebrow="遇到“输出不好”" title="先别想模型" compact>
      <div className="b-cols top">
        <div className="b-stack diag12">
          <b>先找原因</b>
          <div role="group" aria-label="原因">{DIAG12.map(([a], i) => <button key={a} type="button" aria-pressed={d === i} className={d === i ? "on" : ""} onClick={() => setD(i)}>{a}</button>)}</div>
          <p className="b-mid" role="status">{d === null ? "点一个，看看该做什么" : DIAG12[d][1]}</p>
        </div>
        <div className="b-stack traps12" role="group" aria-label="四类选项">
          <b>四类要小心的选项</b>
          {TRAPS12.map(([a, why], i) => {
            const on = seen.includes(i);
            return <button key={a} type="button" aria-pressed={on} className={`${on ? "on " : ""}${show(step, i < 2 ? 1 : 2)}`} onClick={() => setSeen([...new Set([...seen, i])])}><span>{a}</span><em>{on ? why : "点开"}</em></button>;
          })}
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>它们都<span className="marker">没做诊断</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="contract-clauses" title="漏掉的那一处矛盾"
    scene={<div className="b-quote tint-bubblegum deal12"><span>第 8 条：验收后 30 天付款</span><span>第 41 条：发货前付清全款</span><footer>请求清楚，合同是最新的<br />用的是最快最省的档位</footer></div>}
    en="What is the best adjustment?" zh="怎么调整最合适？"
    options={[
      { en: "Run the same request again on the same tier.", zh: "同一档位，把同样的请求再跑一遍。", outcome: "wrong:repeat" },
      { en: "Lower the effort so that it reads faster.", zh: "调低 effort，让它读得更快。", outcome: "wrong:lower" },
      { en: "Use a stronger tier or raise the effort, then verify.", zh: "换强一点的档位或调高 effort，再自己核对。", outcome: "correct" },
      { en: "Accept it, since only one conflict was missed.", zh: "就这样吧，只漏了一处。", outcome: "wrong:trust" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const NOTES12 = [["配送等了五天", "投诉"], ["客服很耐心，谢谢", "好评"], ["希望能夜间配送", "建议"], ["包装破了，要退款", "投诉"], ["第二次买了，还是好", "好评"], ["说明书字再大点", "建议"]] as const;

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [run, setRun] = useState(0);
  const [t, setT] = useState(0);
  const go = run > 0 || (isClassroom && step >= 1);
  useEffect(() => {
    if (!go) return;
    setT(0);
    const id = setInterval(() => setT((x) => { if (x >= 12) clearInterval(id); return x + 1; }), 220);
    return () => clearInterval(id);
  }, [go, run]);
  const fast = Math.min(6, t);
  const slow = Math.min(6, Math.floor(t / 2));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="同一件事，两个人做" compact>
      <div className="race12">
        <div className="notes12"><b>六条留言</b>{NOTES12.map(([n]) => <p key={n}>{n}</p>)}</div>
        {[{ n: fast, who: "手快的助理", c: "mint" }, { n: slow, who: "资深顾问", c: "bubblegum" }].map((r) => <div key={r.who} className={`lane12 tint-${r.c}`}><b>{r.who}</b>{NOTES12.map(([k, v], i) => <p key={k} className={i < r.n ? "in" : ""}>{i < r.n ? v : ""}</p>)}</div>)}
      </div>
      <div className="race-end"><button type="button" className="run-btn" onClick={() => setRun(run + 1)} disabled={go && slow < 6}>{go && slow >= 6 ? "再比一次" : "开始"}</button><p role="status">{!go ? "一模一样的话，发给两档" : slow < 6 ? (fast >= 6 ? "一个交了，一个还在写" : "都在贴……") : <>六条，<span className="marker">一模一样</span></>}</p></div>
    </Frame>
  );
}

/* ───────────── 13 · 合同怎么加 ───────────── */

const RUNGS12 = [["均衡档位", "列出冲突，写明哪两条"], ["调高 effort", "原样再问一遍"], ["最能干的档位", "前两步都不够，才换人"]];

function Contract() {
  const step = useStep("contract");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ at: number; done: boolean } | null>(null);
  const at = mine?.at ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 2) : 0);
  const done = mine?.done ?? (isClassroom && step >= 4);
  return (
    <Frame slideId="contract" eyebrow="换成合同" title="从够用的开始，一级一级加" compact>
      <div className="rungs12">{RUNGS12.map(([a, b], i) => (
        <div key={a} className={`${show(step, i + 1)}${i === at && !done ? " now" : ""}${i < at ? " past" : ""}`}>
          <i>{i + 1}</i><strong>{a}</strong><span>{b}</span>
          {i === at && !done && <p><button type="button" className="b-pill" onClick={() => setMine({ at, done: true })}>找全了</button>{i < 2 && <button type="button" className="b-pill" onClick={() => setMine({ at: at + 1, done: false })}>还漏一处</button>}</p>}
        </div>
      ))}</div>
      <p className={`b-moral verify12 ${done ? "on" : ""} ${show(step, 4)}`} role="status">{done ? <>找全了，也要<span className="marker">自己对着合同核一遍</span></> : "先看它找得全不全"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 五件事 ───────────── */

const Practice = () => (
  <Series practiceId="five-tiers" title="五件事，选人给时间" count={5} unit="第 # 件"
    fields={[{ id: "job", label: "你手上的一件活", hint: "给 300 份报名表分类" }, { id: "why", label: "一句理由", hint: "标签简单，量大，快的就够用" }]}
    picks={[{ id: "effort", ask: "effort", options: [{ name: "低", tint: "sunshine" }, { name: "高", tint: "coral" }] }, { id: "tier", ask: "档位", options: [...TIERS].reverse().map((t) => ({ name: t.name, tint: t.tint })) }]}
    check={(all) => all.every((e) => e.pick.tier === "最能干") ? "wrong:all-best" : all.some((e) => /最强.{0,4}最?好|保险|越强越好/.test(e.text.why)) ? "wrong:why" : all.some((e) => e.text.why.trim().length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="四个念头，一个个看" tone="night" compact>
    <Swaps items={[
      { say: "调高 effort，就是换个更强的", title: "还是同一个人", fix: "只是让他多坐一会儿，多检查一遍。本事没变。", tint: "coral" },
      { say: "选省的，总觉得对不起工作", title: "够用，就是对的", fix: "说得出“质量已经够”，这个选择就站得住。", tint: "mint" },
      { say: "不好？换一个再试", title: "先写半句：为什么换", fix: "写不出来，多半在碰运气。回去看看请求和资料。", tint: "sunshine" },
      { say: "用了最强的，就不用核了", title: "越重要，越要自己看", fix: "选哪一档，和要不要核对，是两码事。", tint: "sky" }
    ]} />
  </Frame>
);

function Close() {
  const step = useStep("wrap");
  const reads = [
    { title: "How to select the right effort setting in Claude", why: "看第 3 节，讲调 effort 还是换模型。", href: "https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat", length: "6 分钟" },
    { title: "Choosing a Claude model for work", why: "看第 2 节，给五件活选档位时当参考。", href: "https://academy.claude.com/tutorials/choosing-a-claude-model-for-work", length: "7 分钟" }
  ];
  const keeps = [
    { big: "够用线", text: "够用的里面，挑快的、省的", tint: "mint" },
    { big: "两个旋钮", text: "档位换人，effort 给时间", tint: "sky" },
    { big: "先诊断", text: "缺材料，换谁来都空", tint: "coral" }
  ];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="先画线，再挑人" tone="night">
      <div className="keep-row">{keeps.map((k, i) => <div key={k.big} className={`keep tint-${k.tint} ${show(step, i === 2 ? 1 : 0)}`}><strong>{k.big}</strong><p>{k.text}</p></div>)}</div>
      <div className={`after-class three12 ${show(step, 2)}`}>
        <div className="tomorrow"><b>明天</b><p>聊着聊着，它把你一开始的要求忘了？我们来治。</p></div>
        {reads.map((r, n) => (
          <a key={r.href} className={n ? "watch watch2" : "watch"} href={r.href} target="_blank" rel="noreferrer"><b>推荐阅读 · {r.length}</b><span>{r.title}</span><small>{r.why}</small><i aria-hidden>↗</i></a>
        ))}
        <a className="watch also third12" href="https://www.youtube.com/watch?v=71-8fJIGi34" target="_blank" rel="noreferrer"><b>还有一份 · 3 分 45 秒</b><span>Which Claude model should you use?</span><i aria-hidden>↗</i></a>
      </div>
    </Frame>
  );
}

export const slides = withQuiz([
  <Cover title={<>最强的<br />就最对吗？</>} lead="同一位运营，两件活，该怎么选" orbit={["用最强的", "太慢了", "够用就好", "再换一个"]} art={<Jobs />} />,
  <Tiers />, <Line />, <Flip />, <Knobs />, <Where />, <Faster />, <Cost />, <WrongFix />, <Clues />, <Check />, <Demo />, <Contract />, <Practice />, <Pitfalls />, <Close />
]);
