import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 19 · 两种配置怎么比，trace 怎么读. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>涨了三个点，<br />先别开香槟</>} lead="下课的时候，你能说清差别是不是真的，还能在 trace 里找到根因。" chips={["一百道题", "三条坏 trace"]}
    orbit={[{ text: "82 → 85" }, { text: "再跑一遍" }, { text: "波动" }, { text: "检索" }, { text: "工具" }, { text: "最早那一步" }]}>
    <div className="hero19"><p><small>旧版</small><b>82</b></p><p className="up"><small>新版</small><b>85</b></p><p className="again"><small>旧版，再跑一遍</small><b>85？</b></p></div></Cover>
);

/** Chance of k right answers in n runs when a case really passes with probability p. */
const binom = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); return c * p ** k * (1 - p) ** (n - k); });

/* ───────────── noise ───────────── */

const TRUTHS = [{ id: "real", text: "新版真有本事", real: 3, luck: 0 }, { id: "luck", text: "新版没变，运气好", real: 0, luck: 3 }, { id: "both", text: "两样各占一点", real: 2, luck: 1 }];
const RUNS = [82, 84, 80, 83, 84, 81, 83];
const px = (v: number) => ((v - 76) / 14) * 100;
function NoiseSlide() {
  const step = useStep("noise");
  const { isClassroom } = useLesson();
  const [extra, setExtra] = useState(0);
  const [truth, setTruth] = useState<string | null>(null);
  const t = TRUTHS.find((x) => x.id === (truth ?? (isClassroom && step >= 3 ? "both" : "real")))!;
  const base = isClassroom ? (step >= 4 ? 5 : 2) : 5;
  const n = Math.min(base + extra, RUNS.length);
  const seen = RUNS.slice(0, n); const lo = Math.min(...seen); const hi = Math.max(...seen);
  return (
    <Frame slideId="noise" eyebrow="讲解 · 波动" title="一个字都没改，分数自己会晃" compact>
      <div className="mix19"><p><small>旧版的底子</small><b>82</b></p><p className="r"><small>配置的差别</small><b key={t.id} className="pop">+{t.real}</b></p><p className="l"><small>这次的运气</small><b key={t.id} className="pop">+{t.luck}</b></p><p className="s"><small>新版跑出来</small><b>85</b></p></div>
      <div className={show(step, 2)}><Pills label="85 是怎么来的" value={t.id} onPick={setTruth} options={TRUTHS.map((x) => ({ id: x.id, text: x.text }))} /></div>
      <div className={`line19 ${show(step, 3)}`}><span className="band19" style={{ left: `${px(lo)}%`, width: `${px(hi) - px(lo)}%` }} />
        {seen.map((v, i) => <i key={i} className="pop" style={{ left: `${px(v)}%`, top: `${14 + seen.slice(0, i).filter((x) => x === v).length * 52}px` }}>{v}</i>)}
        {step >= 5 && <em className="pop" style={{ left: `${px(85)}%` }}>新版 85</em>}<u /></div>
      <div className={`bar ${show(step, 3)}`}><p aria-live="polite">{n < 3 ? "又跑了一遍，不一样" : `跑了 ${n} 遍，从 ${lo} 晃到 ${hi}`}</p><button type="button" className="run-btn" disabled={n >= RUNS.length} onClick={() => setExtra((e) => e + 1)}>什么都不改，再跑一遍</button></div>
      <p className={`foot-line ${show(step, 6)}`}>高出一个点，是本事，还是运气？</p>
    </Frame>
  );
}

/* ───────────── repeats ───────────── */

const CASES19 = [["查年假天数", "1111111111"], ["报销要哪些票据", "1111111111"], ["两张发票能否合并", "1011010110"], ["查值班表", "1111111111"], ["跨部门出差怎么批", "0110100101"], ["查公司假期", "1111111111"]] as const;
function RepeatsSlide() {
  const step = useStep("repeats");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const v = mine ?? (isClassroom ? ["all", "calm", "shaky", "shaky"][Math.min(step, 3)] : "shaky");
  return (
    <Frame slideId="repeats" eyebrow="讲解 · 每道题跑几次" title="哪些题，值得多跑几次？" compact>
      <Pills label="看哪些题" value={v} onPick={setMine} options={[{ id: "all", text: "全部" }, { id: "calm", text: "很稳的" }, { id: "shaky", text: "会晃的" }]} />
      <div className="runs19">{CASES19.map(([name, r]) => { const ok = [...r].filter((x) => x === "1").length; const shaky = ok < 10; const on = v === "all" || (v === "shaky") === shaky; return <div key={name} className={on ? "" : "dim"}><b>{name}</b><span>{[...r].map((x, i) => <i key={i} className={x === "1" ? "ok" : "no"} />)}</span><em>{ok}/10</em></div>; })}</div>
      <p className="foot-line" aria-live="polite">{{ all: "每道跑十次，谁在晃？", calm: "十次都对：跑一两次就够", shaky: "忽对忽错：多跑几次，看通过率" }[v]}</p>
    </Frame>
  );
}

/* ───────────── chance ───────────── */

function ChanceSlide() {
  const step = useStep("chance");
  const { isClassroom } = useLesson();
  const [mineN, setN] = useState<number | null>(null);
  const [mineP, setP] = useState<string | null>(null);
  const n = mineN ?? (isClassroom ? (step === 0 ? 1 : 5) : 5);
  const kind = mineP ?? (isClassroom && step >= 4 ? "all" : "eight");
  const probs = binom(n, kind === "all" ? 1 : 0.8);
  // narrowest run of counts that holds at least nine tenths of the chance
  let lo = 0; let hi = n; let best = 99;
  for (let a = 0; a <= n; a++) { let s = 0; for (let b = a; b <= n; b++) { s += probs[b]; if (s >= 0.9 - 1e-9) { if (b - a < best) { best = b - a; lo = a; hi = b; } break; } } }
  const top = Math.max(...probs);
  const common = probs.indexOf(top);
  return (
    <Frame slideId="chance" eyebrow="讲解 · 一道题跑几次" title="通过率八成的题，会看到什么？" compact>
      <Pills label="这道题真实的通过率" value={kind} onPick={setP} options={[{ id: "eight", text: "八成的题" }, { id: "all", text: "十成的题" }]} />
      <div className="bars19" aria-hidden>{probs.map((q, k) => <span key={k} className={k >= lo && k <= hi ? "in" : ""}><i style={{ height: `${Math.max((q / top) * 100, q > 0 ? 3 : 0)}%` }} /></span>)}</div>
      <p className="axis19"><span>全错</span><span>跑 {n} 次，对了几次</span><span>全对</span></p>
      <Slide label={`每道题跑 ${n} 次`} min={1} max={30} step={1} value={n} onChange={setN} ends={["1 次", "30 次"]} />
      <p className="readout19" aria-live="polite">九成多的时候，看到的通过率在 <b>{Math.round((lo / n) * 100)}%</b> 到 <b>{Math.round((hi / n) * 100)}%</b>。最常见的是对 {common} 次。</p>
    </Frame>
  );
}

/* ───────────── size ───────────── */

const track = (v: number) => ((v - 66) / 34) * 100;
function SizeSlide() {
  const step = useStep("size");
  const { isClassroom } = useLesson();
  const [mineN, setN] = useState<number | null>(null);
  const [mineG, setG] = useState<number | null>(null);
  const s = Math.min(step, 4);
  const n = mineN ?? (isClassroom ? [100, 50, 100, 100, 100][s] : 100);
  const gap = mineG ?? (isClassroom ? [3, 3, 3, 10, 3][s] : 3);
  const se = 100 * Math.sqrt((0.8 * 0.2) / n);
  const big = gap > se;
  const band = (c: number) => ({ left: `${track(c - se)}%`, width: `${(2 * se * 100) / 34}%` });
  return (
    <Frame slideId="size" eyebrow="讲解 · 题数" title="题少了，运气就盖过差别" compact>
      <div className="two size19">
        <div className="tracks19">
          <p><b>旧版 82</b><span className="trk"><i className="bd old" style={band(82)} /><u style={{ left: `${track(82)}%` }} /></span></p>
          <p><b>新版 {82 + gap}</b><span className="trk"><i className="bd new" style={band(82 + gap)} /><u className="n" style={{ left: `${track(82 + gap)}%` }} /></span></p>
          <p className={`verdict19 ${big ? "yes" : "no"}`} aria-live="polite">运气的范围上下约 <b>{se.toFixed(1)}</b> 个点。涨幅 {gap} 个点，{gap > 2.8 * se ? "远远超出运气范围" : big ? "比运气范围大，题再多一些更稳" : "还没有运气范围大"}。</p>
        </div>
        <div className="knobs19"><Slide label={`测试集 ${n} 道题`} min={20} max={500} step={10} value={n} onChange={setN} ends={["20", "500"]} /><Slide label={`新版比旧版高 ${gap} 个点`} min={1} max={12} step={1} value={gap} onChange={setG} ends={["1 个点", "12 个点"]} /></div>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>报分数，要带上波动，也要带上题数</p>
    </Frame>
  );
}

/* ───────────── add ───────────── */

const ADD_ROWS = ["年假", "报销", "差旅"]; const NEW_ROWS = ["合同", "采购", "入职"];
function AddSlide() {
  const step = useStep("add");
  const { isClassroom } = useLesson();
  const [mineR, setR] = useState<boolean | null>(null);
  const [mineC, setC] = useState<boolean | null>(null);
  const rows = mineR ?? (isClassroom && step >= 1);
  const cols = mineC ?? (isClassroom && step >= 2);
  const names = rows ? [...ADD_ROWS, ...NEW_ROWS] : ADD_ROWS; const width = cols ? 6 : 3;
  return (
    <Frame slideId="add" eyebrow="讲解 · 两种加法" title="加题，还是加遍数？" compact>
      <div className="two add19">
        <div className="gridbox19"><div className="grid19" style={{ gridTemplateColumns: `130px repeat(${width}, 1fr)`, ["--cols" as string]: width }}>{names.flatMap((nm, r) => [<b key={nm}>{nm}</b>, ...Array.from({ length: width }, (_, c) => <i key={`${nm}${c}`} className={`${r >= 3 ? "newrow" : ""} ${c >= 3 ? "newcol" : ""}`} />)])}</div>
          <p className="count19">一共 {names.length * width} 次调用</p></div>
        <div className="side19"><button type="button" className="ghost-btn" aria-pressed={rows} onClick={() => setR(!rows)}>{rows ? "收回新加的题" : "多加几类不同的题"}</button><button type="button" className="ghost-btn" aria-pressed={cols} onClick={() => setC(!cols)}>{cols ? "收回新加的遍数" : "每道题多跑几遍"}</button>
          <p className={`tone-mint card19 ${rows ? "on" : ""}`}><b>加题，管覆盖面</b>只测年假，结论就只对年假成立</p><p className={`tone-sunshine card19 ${cols ? "on" : ""}`}><b>加遍数，管分清运气</b>跑够次数，才知道是真会，还是蒙对</p></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>先每题跑几遍，再把次数集中给会晃的题</p>
    </Frame>
  );
}

/* ───────────── pair ───────────── */

const KINDS = Array.from({ length: 100 }, (_, i) => (i < 76 ? "both" : i < 85 ? "better" : i < 91 ? "worse" : "fail"));
const DOTS = Array.from({ length: 100 }, (_, i) => KINDS[(i * 37) % 100]);
const PAIR_SAY: Record<string, string> = { total: "只看总分：旧版 82，新版 85，差三分", pair: "两版都对 76，都错 9，新版变好 9，新版变坏 6", changed: "变了的只有 15 条：9 条变好，6 条变坏" };
function PairSlide() {
  const step = useStep("pair");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const v = mine ?? (isClassroom ? ["total", "pair", "pair", "changed", "changed"][Math.min(step, 4)] : "pair");
  return (
    <Frame slideId="pair" eyebrow="讲解 · 配对比较" title="同一批题，逐条看谁变了" compact>
      <Pills label="怎么看" value={v} onPick={setMine} options={[{ id: "total", text: "只看总分" }, { id: "pair", text: "逐条配对" }, { id: "changed", text: "只看变了的" }]} />
      <div className="two pair19">
        <div className="dots19" aria-hidden>{DOTS.map((k, i) => <i key={i} className={v === "total" ? "plain" : v === "changed" && (k === "both" || k === "fail") ? "faded" : k} />)}</div>
        <div className="legend19"><p className="sum19" aria-live="polite">{PAIR_SAY[v]}</p>
          <p><i className="both" />两版都对 76</p><p><i className="fail" />两版都错 9</p><p><i className="better" />新版变好 9</p><p><i className="worse" />新版变坏 6</p></div>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>九比六，像抛硬币：先看这十五条是哪些题</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="十二比十一，能上线吗？" practiceId="pair-read"
    question={inLang("100 道题逐条比，新版 12 条变好，11 条变坏。同事说新版赢了。你怎么回应？", "Compared case by case on 100 tests, the new version improved 12 and regressed 11. A colleague says it wins. How do you respond?")}
    options={[
      { label: inLang("多赢一条，赢了，可以上线", "It wins by one case, so ship it"), outcome: "wrong:win" },
      { label: inLang("几乎一样多，先别下结论，多跑几遍量出波动", "Nearly even: do not conclude yet, repeat runs to measure variation"), outcome: "correct" },
      { label: inLang("把变坏的 11 道题从测试集里删掉", "Delete the 11 regressed cases from the test set"), outcome: "wrong:drop" }
    ]}
    rightNote="几乎一半一半，差别还在运气里" retryNote="只差一条，换一次运气会怎样？">
    <div className="duel19"><p className="tone-mint"><small>新版变好</small><b>12</b></p><p className="tone-coral"><small>新版变坏</small><b>11</b></p><p className="rest"><small>其余两版一样</small><b>77</b></p></div>
  </CheckPage>
);

/* ───────────── one ───────────── */

const CONFIGS = [{ id: "base", text: "基线：旧版原样" }, { id: "a", text: "只改 prompt" }, { id: "b", text: "只改检索" }, { id: "ab", text: "两个都改" }];
function OneSlide() {
  const step = useStep("one");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const [mineK, setK] = useState<number | null>(null);
  const s = Math.min(step, 4);
  const on = mine ?? (isClassroom ? [["base"], ["base", "a", "b"], ["base", "a", "b"], ["base", "a", "b"], ["base", "a", "b", "ab"]][s] : ["base", "a", "b"]);
  const k = mineK ?? 6;
  const total = on.length * (80 + 20 * k);
  const over = total > 600;
  const has = (id: string) => on.includes(id);
  const can: string[] = !has("base") ? ["没有基线，什么也比不了"] : [
    ...(on.length === 1 ? ["先看旧版自己会晃多少"] : []), ...(has("a") ? ["prompt 有没有用"] : []), ...(has("b") ? ["检索有没有用"] : []),
    ...(has("a") && has("b") ? ["两个改动，谁的功劳大"] : []), ...(has("ab") ? ["两个配合，有没有额外效果"] : []), ...(has("ab") && !(has("a") && has("b")) ? ["分不清是谁的功劳"] : [])];
  return (
    <Frame slideId="one" eyebrow="讲解 · 一次只改一样" title="两个想改的，怎么排？" compact>
      <div className="two one19">
        <div><div className="cfg19">{CONFIGS.map((c) => <button key={c.id} type="button" aria-pressed={has(c.id)} className={`opt19 ${has(c.id) ? "on" : ""}`} onClick={() => setMine(has(c.id) ? on.filter((x) => x !== c.id) : [...on, c.id])}>{c.text}</button>)}</div>
          <Slide label={`20 道会晃的题，每道跑 ${k} 次`} min={1} max={10} step={1} value={k} onChange={setK} ends={["1 次", "10 次"]} /></div>
        <div className="purse19"><p className={over ? "over" : ""}><b>{total}</b> / 600 次</p><small>{on.length} 组 ×（80 道稳的 × 1 + 20 道会晃的 × {k}）</small><small>{over ? `超了 ${total - 600} 次` : `还剩 ${600 - total} 次`}</small>
          <ul className="can19">{can.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>一组 200 次，三组正好 600</p>
    </Frame>
  );
}

/* ───────────── design ───────────── */

const PLANS = [{ id: "both", text: "两个一起改，跟旧版比", sets: 2 }, { id: "split", text: "分开改，各自跟旧版比", sets: 3 }];
function DesignSlide() {
  const { outcome, revealed, submit } = usePractice("budget-600");
  const [plan, setPlan] = useState<string | null>(null);
  const [calm, setCalm] = useState(4);
  const [shaky, setShaky] = useState(4);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const p = revealed && outcome !== "correct" ? "split" : plan; const a = revealed && outcome !== "correct" ? 2 : calm; const b = revealed && outcome !== "correct" ? 10 : shaky;
  const sets = p ? PLANS.find((x) => x.id === p)!.sets : 3;
  const ca = 40 * a * sets; const cb = 10 * b * sets; const sum = ca + cb; const over = sum > 600;
  const go = () => {
    const bad = (o: Parameters<typeof submit>[0], t: string) => { setNote(t); submit(o); };
    if (!plan) return bad("other", "先选怎么改");
    if (plan === "both") return bad("wrong:both", "涨了，算谁的功劳？");
    if (over) return bad("wrong:over", `超了 ${sum - 600} 次`);
    if (shaky < 8) return bad("wrong:few", "会晃的题，跑得还不够");
    if (calm > 2) return bad("wrong:easy", "稳的题不用跑这么多");
    setNote(""); submit("correct");
  };
  return (
    <Frame slideId="design" eyebrow="你来做 · 1" title="600 次调用，怎么花？" compact>
      <div className="two plan19"><div>{PLANS.map((x) => <button key={x.id} type="button" disabled={done} aria-pressed={p === x.id} className={`opt19 ${p === x.id ? "on" : ""}`} onClick={() => { setNote(""); setPlan(x.id); }}>{x.text}</button>)}
        <Slide label={`40 道稳的题，每道跑 ${a} 次`} min={1} max={6} step={1} value={a} onChange={(v) => { if (!done) { setNote(""); setCalm(v); } }} ends={["1 次", "6 次"]} />
        <Slide label={`10 道会晃的题，每道跑 ${b} 次`} min={1} max={16} step={1} value={b} onChange={(v) => { if (!done) { setNote(""); setShaky(v); } }} ends={["1 次", "16 次"]} /></div>
        <div className="purse19"><p className={over ? "over" : ""}><b>{sum}</b> / 600 次</p><div data-clip><span style={{ width: `${Math.min(ca / 10, 100)}%` }}>稳的</span><span style={{ width: `${Math.min(cb / 10, Math.max(100 - ca / 10, 0))}%` }}>会晃的</span><u /></div><small>{sets} 种配置 ×（40 题 × {a} + 10 题 × {b}）</small>
          {done ? <p className="done-line pop">分开改，次数花在会晃的题上</p> : <>{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={go}>就这么跑</button></>}</div></div>
    </Frame>
  );
}

/* ───────────── easy ───────────── */

function EasySlide() {
  const step = useStep("easy");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const h = mine ?? (isClassroom ? [0, 0, 30][Math.min(step, 2)] : 0);
  const a = 99 * (1 - h / 100) + 50 * (h / 100); const b = 99 * (1 - h / 100) + 70 * (h / 100); const gap = b - a;
  return (
    <Frame slideId="easy" eyebrow="讲解 · 测试集太容易" title="都考满分，就分不出谁强" compact>
      <div className="duo19"><p><b>甲版</b><span><i className="old" style={{ width: `${a}%` }}>{Math.round(a)}</i></span></p><p><b>乙版</b><span><i className="new" style={{ width: `${b}%` }}>{Math.round(b)}</i></span></p>
        <p className={`gap19 ${gap < 2 ? "no" : "yes"}`} aria-live="polite">{gap < 2 ? "两版都挤在满分附近，分不开" : gap < 5 ? "开始有一点差别" : "难题多了，差距拉开了"}</p></div>
      <Slide label={`难题和边界情况占 ${h}%`} min={0} max={40} step={5} value={h} onChange={setMine} ends={["0%", "40%"]} />
      <p className={`foot-line ${show(step, 2)}`}>好的测试集，要有难题，也要有边界情况</p>
    </Frame>
  );
}

/* ───────────── report ───────────── */

const SLICES = [["年假", 15, 18], ["报销", 16, 15], ["差旅", 17, 18], ["合同", 17, 17], ["采购", 17, 17]] as const;
const FOUR = [["差多少", "新版 85，旧版 82，高三个点", "chart"], ["波动多少", "旧版自己重复跑 7 次，上下晃约四个点", "bolt"], ["样本多少", "一百道题，五类，每类二十道", "doc"], ["还不确定什么", "逐条看，九条变好，六条变坏", "eye"]] as const;
function ReportSlide() {
  const step = useStep("report");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const v = mine ?? (isClassroom ? ["pick", "all", "full", "full", "full"][Math.min(step, 4)] : "full");
  const seeNums = mine !== null || step >= 3;
  return (
    <Frame slideId="report" eyebrow="讲解 · 向老板汇报" title="差多少，晃多少，不确定什么" compact>
      <Pills label="汇报的写法" value={v} onPick={setMine} options={[{ id: "pick", text: "只挑赢的" }, { id: "all", text: "五类都摆出来" }, { id: "full", text: "完整汇报" }]} />
      {v !== "full" ? <div className="slices19">{SLICES.map(([n, o, w]) => { const hide = v === "pick" && n !== "年假"; return <div key={n} className={hide ? "gone" : ""}><b>{n}类 20 道</b><span><i className="old" style={{ width: `${(o / 20) * 100}%` }}>旧 {o}</i><i className="new" style={{ width: `${(w / 20) * 100}%` }}>新 {w}</i></span><em>{w > o ? `多对 ${w - o}` : w < o ? `少对 ${o - w}` : "没变"}</em></div>; })}</div>
        : <div className="four19">{FOUR.map(([t, d, ic], i) => <p key={t} className={`tone-${["sky", "sunshine", "mint", "coral"][i]} ${show(step, 2)}`}><Icon name={ic} /><b>{t}</b><span className={seeNums ? "" : "veil"}>{d}</span></p>)}</div>}
      {v === "full" && <p className={`foot-line ${show(step, 4)}`}>比一个漂亮的 85 靠得住</p>}
    </Frame>
  );
}

/* ───────────── order ───────────── */

const DOORS = [["检索", "资料里，有没有正确答案？", "search", "sky"], ["工具、subagent", "报错了吗？返回空的吗？", "tool", "mint"], ["prompt", "要求写清楚了吗？", "doc", "sunshine"], ["幻觉", "有没有凭空编的？", "chat", "bubblegum"], ["模型不合适", "前面都没事，还是反复错？", "bolt", "coral"]] as const;
function OrderSlide() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const upto = mine ?? (isClassroom ? [0, 2, 4, 5, 5][Math.min(step, 4)] : 5);
  return (
    <Frame slideId="order" eyebrow="讲解 · 五扇门" title="坏结果，一扇一扇敲过去">
      <div className="doors19">{DOORS.map(([t, d, icon, tone], i) => <button type="button" key={t} aria-expanded={i < upto} className={`tone-${tone} ${i < upto ? "open" : ""}`} style={{ marginTop: i * 26 }} onClick={() => setMine(i < upto && upto === i + 1 ? i : i + 1)}><i>{i + 1}</i><Icon name={icon} /><b>{t}</b>{i < upto && <span className="pop">{d}</span>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>找最早出错的那一环，怪模型放最后</p>
    </Frame>
  );
}

const SwapSlide = () => (
  <CheckPage slideId="swap" title="两个数字，说反了" practiceId="swap"
    question={inLang("按顺序，下一步查哪儿？", "Following the order, what do you check next?")}
    options={[
      { label: inLang("重新查检索，看资料对不对", "Go back and check retrieval"), outcome: "wrong:search" },
      { label: inLang("换一个更大的模型", "Switch to a larger model"), outcome: "wrong:big" },
      { label: inLang("看 prompt 有没有写清楚", "Check whether the prompt is clear"), outcome: "correct" }
    ]}
    rightNote="对，前两扇门都敲过了，轮到 prompt" retryNote="数一数，哪几扇门已经敲过了？">
    <div className="swap19"><p><Icon name="search" />检索 <b>对的</b></p><p><Icon name="tool" />工具 <b>上月 120，本月 95</b></p><p className="bad"><Icon name="chat" />回答 <b>“上月 95，本月 120”</b></p></div>
  </CheckPage>
);

/* ───────────── t1 ───────────── */

function T1Slide() {
  const step = useStep("t1");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const fixed = mine ?? (isClassroom ? step >= 3 : true);
  const docs = fixed ? ["病假怎么请", "调休怎么算", "年假不能留到明年"] : ["病假怎么请", "调休怎么算", "年假申请流程"];
  return (
    <Frame slideId="t1" eyebrow="演示 · 第一条" title="它编了个“五天”，怪谁？">
      <div className="chain19"><div><small>第 1 步 · 员工问</small><p>年假能留到明年吗？</p></div><div className={`${show(step, 1)} ${fixed ? "good" : "bad"}`}><small>第 2 步 · 检索找回来</small>{docs.map((d, i) => <p key={d} className={fixed && i === 2 ? "hit pop" : ""}>{d}</p>)}</div><div className={fixed ? "good" : "bad"}><small>第 3 步 · 小帮回答</small><p key={String(fixed)} className="pop">{fixed ? "按规定，不能留到明年" : "可以，最多五天"}</p></div></div>
      <div className="bar"><p aria-live="polite">{fixed ? "资料对了，它就不编了" : step >= 1 ? "没有一段讲“留到明年”" : "听着挺像那么回事"}</p><button type="button" className="run-btn" onClick={() => setMine(!fixed)}>{fixed ? "换回原来的资料" : "要是资料找对了呢？"}</button></div>
      <p className={`foot-line ${show(step, 4)}`}>先修检索，再补一句：没有就说没找到</p>
    </Frame>
  );
}

/* ───────────── t2, t3 ───────────── */

type WalkStep = { who: string; text: string; at: number; note: string };
function TraceWalk({ id, eyebrow, title, steps, hot, hotAt, verdict, fix }: { id: string; eyebrow: string; title: string; steps: WalkStep[]; hot: number; hotAt: number; verdict: string; fix: string }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [sel, setSel] = useState<number | null>(null);
  const shown = sel ?? (isClassroom && step >= hotAt ? hot : null);
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} compact>
      <div className="two walk19"><div className="stepsw19">{steps.map((s, i) => <button type="button" key={s.who + i} disabled={step < s.at} className={`${show(step, s.at)} ${shown === i ? "on" : ""} ${step >= hotAt && i === hot ? "bad" : ""}`} onClick={() => setSel(i)}><i>{i + 1}</i><span><small>{s.who}</small>{s.text}</span></button>)}</div>
        <div className="note19b" aria-live="polite">{shown === null ? <><b>点一步，看它有没有毛病</b><p>最早出错的那一步，才是根因。</p></> : <><b>第 {shown + 1} 步</b><p>{steps[shown].note}</p></>}
          <p className={`done-line ${show(step, 3)}`}>{verdict}</p><p className={`tip19 ${show(step, 4)}`}>{fix}</p></div></div>
    </Frame>
  );
}
const T2_STEPS: WalkStep[] = [
  { who: "员工", text: "我提交过的报销单有几张？", at: 0, note: "正常的提问，没有毛病。" },
  { who: "小帮", text: "调用“查报销单”工具", at: 1, note: "该调这个工具，也调对了，这一步没有毛病。" },
  { who: "工具返回", text: "一个空列表", at: 1, note: "这只是症状。模型拿到空列表，只会说没有，从它手里的材料看，回答没错。要往下看日志。" },
  { who: "工具日志", text: "接口返回权限错误，被换成空列表", at: 2, note: "找到了。接口报的是权限错误，工具却把错误换成空列表交出去，错误被藏起来了。" },
  { who: "小帮回答", text: "“您没有任何报销单”", at: 0, note: "这是结果。回答是被前面带歪的，改这一句没有用。" }
];
const T3_STEPS: WalkStep[] = [
  { who: "system prompt", text: "“简要总结差异”", at: 2, note: "找到了。要求里没提例外和限制条件，小帮就没列。这是最早出错的一步。" },
  { who: "检索", text: "新旧两版条款都找回来，包括海外补贴的例外", at: 1, note: "资料是齐的，连例外都在，这一步没有毛病。" },
  { who: "工具", text: "调用全部正常", at: 1, note: "没有报错，没有空结果，这一步没有毛病。" },
  { who: "小帮回答", text: "列了三条差异，漏掉海外出差的例外", at: 0, note: "这是结果。漏掉例外，是因为要求里没写，改这一句没有用。" }
];

/* ───────────── practice ───────────── */

const TRACES = [
  { name: "退货天数", steps: ["客人问：耳机能退吗？", "检索：找到《退货规定》去年的旧版，写着 7 天", "工具：查到订单，买了 10 天", "回答：超过 7 天，不能退"], bad: 1, hint: "今年的规定是 15 天", fixes: ["换更大的模型", "把旧版文件清掉，检索按日期筛"], right: 1, why: "检索拿了旧文件，后面全跟着错" },
  { name: "代码检查", steps: ["任务：检查三个模块", "subagent 甲：没发现问题", "subagent 乙：超时，什么也没返回", "汇总：三个模块都没问题"], bad: 2, hint: "乙根本没查完", fixes: ["失败要明说，汇总时标出没查的", "把汇总写得更长"], right: 0, why: "没查完，被当成了没问题" },
  { name: "多币种报销", steps: ["prompt：每一步怎么折算、怎么套限额，都写清了", "检索：汇率表和限额表都找对了", "工具：折算工具返回的数值全部正确", "轻量档模型：十几笔一起套三档限额，反复算错"], bad: 3, hint: "前三步都没毛病，同样的输入换大一档就对", fixes: ["多检索几段资料回来", "换大一档，再用同一批题跑一遍"], right: 1, why: "前面都排除了，才轮到模型档位" }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-traces");
  const [at, setAt] = useState(0);
  const [found, setFound] = useState<boolean[]>([false, false, false]);
  const [ok, setOk] = useState<boolean[]>([false, false, false]);
  const [note, setNote] = useState("");
  const all = outcome === "correct" || revealed;
  const t = TRACES[at]; const isFound = all || found[at]; const isOk = all || ok[at];
  const pick = (i: number) => { if (isFound) return; if (i !== t.bad) { setNote(i === t.steps.length - 1 ? "这是结果，再往前找" : "这一步没毛病，再看看"); return submit("wrong:step"); } setNote(""); setFound((f) => f.map((x, k) => (k === at ? true : x))); };
  const fix = (i: number) => { if (i !== t.right) { setNote("这样修，下次还会错"); return submit("wrong:fix"); } setNote(""); const next = ok.map((x, k) => (k === at ? true : x)); setOk(next); if (next.every(Boolean)) submit("correct"); };
  return (
    <Frame slideId="practice" eyebrow="你来做 · 2" title="最早错的，是哪一步？" compact>
      <Pills label="三段 trace" value={String(at)} onPick={(v) => { setAt(Number(v)); setNote(""); }} options={TRACES.map((x, i) => ({ id: String(i), text: `${all || ok[i] ? "✓ " : ""}${x.name}` }))} />
      <div className="trace19"><div key={at}>{t.steps.map((s, i) => <button type="button" key={s} className={isFound && i === t.bad ? "bad" : ""} onClick={() => pick(i)}><i>{i + 1}</i>{s}</button>)}</div>
        <div className="note19">{isOk ? <><p className="done-line pop">{t.why}</p><p>{t.fixes[t.right]}</p>{!all && <button type="button" className="run-btn" onClick={() => { setAt(ok.indexOf(false)); setNote(""); }}>看下一段</button>}</> : isFound ? <><b>找到了：{t.hint}</b><p>该怎么修？</p>{t.fixes.map((f, i) => <button type="button" key={f} className="opt19" onClick={() => fix(i)}>{f}</button>)}</> : <><b>点出最早出错的那一步</b><p>线索：{t.hint}</p></>}{note && <p className="retry-line">{note}</p>}</div></div>
    </Frame>
  );
}

/* ───────────── fix ───────────── */

const NEWCASES = ["病假能结转吗", "调休假会过期吗", "年假离职怎么结算"];
function FixSlide() {
  const step = useStep("fix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const stage = mine ?? (isClassroom ? [0, 1, 2, 2][Math.min(step, 3)] : 2);
  return (
    <Frame slideId="fix" eyebrow="讲解 · 修完怎么确认" title="修好一条，要证明修好一类" compact>
      <div className="two fix19">
        <div className="cases19"><p className="old19"><b>原来的 100 道题</b><span>{stage === 2 ? "答对 85 道，没有变坏" : "答对 85 道"}</span></p>
          {NEWCASES.map((c) => <p key={c} className={`nc19 ${stage === 0 ? "off" : stage === 1 ? "red" : "green"}`}><b>{c}</b><span>{stage === 0 ? "还没放进来" : stage === 1 ? "修之前：挂" : "修好后：过"}</span></p>)}</div>
        <div className="side19"><p className="say19" aria-live="polite">{["一条答对了，只说明这一条好了", "同类的题放进来，修之前应该是挂的", "同类变绿，老题没有变红"][stage]}</p>
          <button type="button" className="run-btn" onClick={() => setMine(stage >= 2 ? 0 : stage + 1)}>{["把同类的题放进测试集", "修好检索，重跑一遍", "重新来一遍"][stage]}</button></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>坏 trace，变成测试集的一部分</p>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const READ = {
  design: { way: ["先测波动", "按波动定重复次数", "一次只改一个变量", "同一批用例", "差别要大过波动"], flags: ["一次跑完就上线", "两个改动一起上", "两个改动各测各的题", "分数涨了，却没提波动"] },
  root: { way: ["检索回来的对不对", "工具和 subagent 有没有错", "prompt 写清楚没有", "有没有编造", "最后才是模型档位"], flags: ["看到编造就选幻觉", "直接说换更大的模型", "只改最后那句回答"] }
};
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mineK, setK] = useState<string | null>(null);
  const [circled, setCircled] = useState<string[]>([]);
  const kind = (mineK ?? (isClassroom ? (step >= 3 ? "root" : "design") : "design")) as keyof typeof READ;
  const r = READ[kind];
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场读法" title="这两类题，怎么读" compact>
      <Pills label="哪一类题" value={kind} onPick={setK} options={[{ id: "design", text: "实验设计题" }, { id: "root", text: "根因题" }]} />
      <div className="two read19"><ol className="way19">{r.way.map((w, i) => <li key={w}><i>{i + 1}</i>{w}</li>)}</ol>
        <div className="flags19"><small>点一下，把先打问号的圈出来</small>{r.flags.map((f) => <button type="button" key={f} aria-pressed={circled.includes(f)} className={circled.includes(f) ? "on" : ""} onClick={() => setCircled((c) => (c.includes(f) ? c.filter((x) => x !== f) : [...c, f]))}>{f}{circled.includes(f) ? "？" : ""}</button>)}</div></div>
      <p className={`foot-line ${show(step, 4)}`}>找最早出错的那一环，模型放最后</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先问波动，再找源头" today="拿一组你常用的题，什么都不改，跑三遍"
    cards={[{ tone: "sky", name: "比配置", text: "先量波动，一次只改一样，逐条配对看", icon: "chart" }, { tone: "sunshine", name: "花次数", text: "会晃的题多跑，稳的少跑，要有难题", icon: "bolt" }, { tone: "coral", name: "找根因", text: "最早出错的那一步，修完再重跑", icon: "search" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb", title: "Trace Claude API requests with OpenTelemetry", note: "官方 Notebook · 20 分钟，看怎么读一段 trace" }, { href: "https://www.youtube.com/watch?v=rjI-Xieb9v8", title: "Hill climbing with Claude Code", note: "官方视频 · 6 分钟，五个会让分数骗人的坑" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <NoiseSlide key="noise" />, <RepeatsSlide key="repeats" />, <ChanceSlide key="chance" />, <SizeSlide key="size" />, <AddSlide key="add" />, <PairSlide key="pair" />, <CheckSlide key="check" />,
  <OneSlide key="one" />, <DesignSlide key="design" />, <EasySlide key="easy" />, <ReportSlide key="report" />, <OrderSlide key="order" />, <SwapSlide key="swap" />,
  <T1Slide key="t1" />,
  <TraceWalk key="t2" id="t2" eyebrow="演示 · 第二条" title="“您没有任何报销单”" steps={T2_STEPS} hot={3} hotAt={2} verdict="根因在工具：错误被吞成了空列表" fix="让工具明确返回错误和原因，别塞空列表" />,
  <TraceWalk key="t3" id="t3" eyebrow="演示 · 第三条" title="新旧差旅制度，漏了个例外" steps={T3_STEPS} hot={0} hotAt={2} verdict="根因在 prompt：没写要列出例外" fix="写明：例外和限制条件必须单独列出" />,
  <PracticeSlide key="practice" />, <FixSlide key="fix" />, <ExamSlide key="exam" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
