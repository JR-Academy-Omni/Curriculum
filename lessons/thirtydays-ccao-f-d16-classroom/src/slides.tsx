import { useEffect, useState } from "react";

// Day 16 · 用 Claude 走完一份调研交付物. One page per narration section, in the same order.

import { Ask, Cover, Judge, Series, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LEGS = [{ name: "需求", tint: "sky" }, { name: "调研", tint: "mint" }, { name: "分析", tint: "sunshine" }, { name: "计划", tint: "coral" }] as const;
const Track = () => <div className="track16" data-noclip>{LEGS.map((l, i) => <span key={l.name} className={`tint-${l.tint}`}><i>{i + 1}</i>{l.name}</span>)}</div>;
const add = (xs: number[], i: number) => [...new Set([...xs, i])];

/* ───────────── 2 · 四棒 ───────────── */

const HAND = ["一张需求清单", "一组有出处的结论", "一张算好的表", "一页能照做的建议"];
const EN = ["needs analysis", "cited research", "data analysis", "actionable plan"];
const FIVE = ["你给什么", "它做什么", "交出什么", "你查什么", "怎样算过关"];

function Chain() {
  const step = useStep("chain");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 3);
  return (
    <Frame slideId="chain" eyebrow="一整条活" title="四段接力，每段交一样东西" compact>
      <div className="chain16" role="group" aria-label="四段">{LEGS.map((l, i) => (
        <button key={l.name} type="button" aria-pressed={on(i)} className={`tint-${l.tint} ${show(step, i < 2 ? 1 : 2)}${on(i) ? " on" : ""}`} onClick={() => setMine(add(mine, i))}>
          <i>{i + 1}</i><strong>{l.name}</strong><em>{EN[i]}</em><span>{on(i) ? `交出：${HAND[i]}` : "点开，看它交出什么"}</span>
        </button>
      ))}</div>
      <div className={`five16 ${show(step, 4)}`}>{FIVE.map((f) => <b key={f}>{f}</b>)}</div>
    </Frame>
  );
}

/* ───────────── 3 · 滚雪球 ───────────── */

const ROLL = ["三成，抄成三倍", "按三倍算：要 20 个班", "先招 20 个老师！"];

function Relay() {
  const step = useStep("relay");
  const { isClassroom } = useLesson();
  const [gate, setGate] = useState<boolean | null>(null);
  const [run, setRun] = useState(0);
  const [at, setAt] = useState(0);
  const open = gate ?? (isClassroom && step >= 3);
  const go = run > 0 || (isClassroom && step >= 1);
  useEffect(() => {
    if (!go) return;
    setAt(1);
    if (open) return;
    const a = setTimeout(() => setAt(2), 700);
    const b = setTimeout(() => setAt(3), 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [go, run, open]);
  const stop = open && at >= 1;
  return (
    <Frame slideId="relay" eyebrow="四段接力" title="一个小错，能滚多大？" tone="night">
      <div className="legs16">{LEGS.map((l, i) => <div key={l.name} className={`tint-${l.tint}${at > 0 && i >= 1 && i <= at && !stop ? " hurt" : ""}`}><strong>{l.name}</strong><p>{["问清要什么", "带链接的结论", "算增长、算班数", "写一页建议"][i]}</p>
        {at > 0 && i >= 1 && i <= at && (!stop || i === 1) && <em key={`${run}-${i}`} className={stop ? "caught" : `s${i}`}>{stop ? "拦下：三成，不是三倍" : ROLL[i - 1]}</em>}
        {i === 1 && <b className={`gate16${open ? " on" : ""}`} aria-hidden />}</div>)}</div>
      <div className="b-row relay-row"><button type="button" className="run-btn" onClick={() => { setGate(open); setAt(0); setRun(run + 1); }}>{at ? "再跑一遍" : "跑一遍"}</button><button type="button" className={`b-pill${open ? " on" : ""}`} aria-pressed={open} onClick={() => { setGate(!open); setAt(0); setRun(0); }}>{open ? "第二道闸门开着" : "打开第二道闸门"}</button><p className="b-mid" role="status">{stop ? "停五分钟，省一个大坑" : at >= 3 ? "是哪一步歪的？找不着了" : ""}</p></div>
      <p className={`b-moral ${show(step, 4)}`}>拦得越早，<span className="marker">要改的越少</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 需求 ───────────── */

const ASKS = [["给谁开", "公司客户的团队"], ["看什么指标", "利润为主，不能亏"], ["预算", "第一期有上限"], ["哪天要", "下月初交计划"]];

function Need() {
  const step = useStep("need");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 4);
  const all = ASKS.every((_, i) => on(i));
  return (
    <Frame slideId="need" eyebrow="第一段 · 需求分析" title="先让它问你" compact>
      <div className="b-cols l need16">
        <div className="b-stack">
          <p className="b-me">老板：下季度要不要加开一门线上团队课？</p>
          <p className={`b-ai ${show(step, 1)}`}>先不给结论。给谁开？看什么指标？预算和日期呢？</p>
        </div>
        <div className={`b-sheet3d ${show(step, 2)}`}>
          <b className="tag16">需求清单</b>
          {ASKS.map(([k, v], i) => <button key={k} type="button" aria-pressed={on(i)} className={`row16${on(i) ? " on" : ""}`} onClick={() => setMine(add(mine, i))}><i>{on(i) ? "✓" : ""}</i><b>{k}</b><span>{v}</span></button>)}
          <p className="end16" role="status">{all ? <>老板都点过头，<span className="marker">清单过关</span></> : "拿给老板，一条一条点头"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 调研 ───────────── */

function Cited() {
  const step = useStep("cited");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [fix, setFix] = useState(false);
  const opened = open || (isClassroom && step >= 2);
  const seen = (k: string) => found.includes(k) || (isClassroom && step >= 3);
  const both = seen("dt") && seen("nm");
  const fixed = fix || (isClassroom && step >= 3);
  return (
    <Frame slideId="cited" eyebrow="第二段 · 带引用的调研" title="链接是真的，话呢？" compact>
      <div className="b-cols cited16">
        <div className="b-wash tint-mint">
          <b className="tag16">它交回来的结论</b>
          <p className="claim16">{fixed ? <>每人约一百八<mark data-noclip>（来自三年前的页面）</mark></> : "线上团队课常见定价，每人两百左右。"}</p>
          <button type="button" className="src16" onClick={() => setOpen(true)}>来源 ↗</button>
          <p className={`miss16 ${show(step, 4)}`}>查不到的地方：写“查不到”，不补</p>
        </div>
        <div className={`page16${opened ? " on" : ""}`}>{opened ? <>
          <b className="tag16">原页面</b>
          <button type="button" className={`dt16${seen("dt") ? " hit" : ""}`} onClick={() => setFound(add2(found, "dt"))}>价目表 · 2023 年</button>
          <button type="button" className={`nm16${seen("nm") ? " hit" : ""}`} onClick={() => setFound(add2(found, "nm"))}>团队课：约 180 元 / 人</button>
          <button type="button" className="fix16 run-btn" disabled={!both || fixed} onClick={() => setFix(true)}>{fixed ? "改好了" : "让它照原文改"}</button>
          <p className="end16" role="status">{both ? "日期和数字都对不上" : "点日期和数字，对一对"}</p>
        </> : <p className="b-mid">点“来源”，打开原页面</p>}</div>
      </div>
    </Frame>
  );
}
const add2 = (xs: string[], k: string) => [...new Set([...xs, k])];

/* ───────────── 6 · 分析 ───────────── */

function Data() {
  const step = useStep("data");
  const [mine, setMine] = useState<"person" | "order" | null>(null);
  const [rows, setRows] = useState(false);
  const mode = mine ?? "person";
  const n = mode === "person" ? 80 : 100;
  return (
    <Frame slideId="data" eyebrow="第三段 · 数据分析" title="同一张表，两个数" compact>
      <div className="b-cols l data16">
        <div>
          <Switch label="怎么数" value={mode} onChange={setMine} options={[{ id: "person", text: "按人算" }, { id: "order", text: "按单算" }]} />
          <div className="dots16" role="img" aria-label={`${n} 个点，其中 20 个续报`}>{Array.from({ length: n }, (_, i) => <s key={i} className={i < 20 ? "hot" : ""} />)}</div>
        </div>
        <div className="b-stack">
          <p className="num16" role="status"><b>{mode === "person" ? "25%" : "20%"}</b><span>{mode === "person" ? "20 ÷ 80 人" : "20 ÷ 100 单"}</span></p>
          <p className={`chip16 ${show(step, 1)}`}>设置 › Capabilities › 代码执行和文件创建</p>
          <button type="button" className={`run-btn hand16 ${show(step, 3)}`} disabled={rows} onClick={() => setRows(true)}>{rows ? "三行对上了" : "抽三行手算"}</button>
          <p className={`end16 ${show(step, 4)}`}>表对，口径看过，<span className="marker">三行手算一致</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 计划 ───────────── */

const PLAN: [string, string, string][] = [["开不开", "开一期试点", "企业团队续报率 25%"], ["何时", "下季度第一个月", "老板要的是下季度"], ["谁负责", "运营小林", "老板指定"], ["预算", "一位老师加场地", "调研里的价目表"], ["还没确认", "试讲场地还没订", "单列，不藏"]];

function Plan() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<"report" | "plan" | null>(null);
  const [mine, setMine] = useState<number[]>([]);
  const v = view ?? (isClassroom && step >= 1 ? "plan" : "report");
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="plan" eyebrow="第四段 · 综合成计划" title="读完，知道谁做什么" compact>
      <Switch label="两种文件" value={v} onChange={setView} options={[{ id: "report", text: "报告" }, { id: "plan", text: "计划" }]} />
      <div className="plan16">
        {v === "report" ? <div className="b-sheet3d rep16"><p>线上团队课的需求在增长。</p><p>同行常见的做法有几种。</p><p>定价从低到高都有。</p><p className="ask16">那明天，谁该做什么？</p></div>
          : <div className="b-sheet3d">{PLAN.map(([k, a, why], i) => <button key={k} type="button" aria-pressed={on(i)} className={`row16p${i === 4 ? " todo" : ""}${on(i) ? " on" : ""}`} onClick={() => setMine(add(mine, i))}><b>{k}</b><span>{a}</span><em>{on(i) ? `依据：${why}` : "点开看依据"}</em></button>)}</div>}
      </div>
      <p className={`b-moral ${show(step, 4)}`}>你和老板，<span className="marker">都敢签字</span></p>
    </Frame>
  );
}

/* ───────────── 8 · 闸门 ───────────── */

const GATES = [
  { look: "清单发给老板，逐条确认", pass: "老板回了“就这些”" }, { look: "抽五条关键结论，点开原文", pass: "五条原文都支持" },
  { look: "用的哪张表？续报按人还是按单？", pass: "抽三行手算，一样" }, { look: "预算、人手、时间，和现实对", pass: "你和老板都敢签字" }
];

function Gate() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step < 2 ? -1 : 1);
  const L = LEGS[Math.max(0, at)];
  return (
    <Frame slideId="gate" eyebrow="验收标准 · acceptance criteria" title="闸门上，写两行字">
      <div className="b-row" role="group" aria-label="四段">{LEGS.map((l, i) => <button key={l.name} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{l.name}</button>)}</div>
      <div className={`arch16 tint-${L.tint}${at < 0 ? " blank" : ""}`} key={at}>{at < 0 ? <p className="b-big">“检查一下”</p> : <><div><b>我查什么</b><p>{GATES[at].look}</p></div><div><b>怎样算过关</b><p>{GATES[at].pass}</p></div></>}</div>
      <p className={`b-moral ${show(step, 3)}`}>换个同事来，<span className="marker">照着能查吗？</span></p>
    </Frame>
  );
}

/* ───────────── 9 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="gate-wording" title="这道闸门，写了等于没写"
    scene={<div className="b-quote tint-sunshine"><span>“看一下<br />分析对不对。”</span><footer>分析这一段<br />小林写的检查点</footer></div>}
    en="Which version is the best checkpoint?" zh="哪一句是最好的检查点？"
    options={[
      { en: "Review the whole analysis very carefully and take enough time.", zh: "非常仔细地看一遍整份分析，时间给够。", outcome: "wrong:careful" },
      { en: "Ask Claude whether its analysis contains any mistakes.", zh: "问 Claude，它的分析里有没有错。", outcome: "wrong:ask" },
      { en: "Read the analysis again after the plan has been approved.", zh: "计划批下来之后，再读一遍分析。", outcome: "wrong:end" },
      { en: "Confirm the file and the definition; recompute three rows.", zh: "确认用的哪张表、什么口径，手算三行。", outcome: "correct" }
    ]} />
);

/* ───────────── 10 · 只有你知道 ───────────── */

const SHEET: [string, string, string | null][] = [["企业客户价", "按团队收费，列得很全", null], ["个人学员价", "按人收费，也很全", "这季不做，这半页可以划掉"], ["场地费", "去年的页面", "上月续了约，已经涨了"]];

function Yours() {
  const step = useStep("yours");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const told = (i: number) => mine.includes(i) || (isClassroom && step >= i + 0);
  const both = told(1) && told(2);
  return (
    <Frame slideId="yours" eyebrow="它查不到的" title="这张表全对，少了什么？" compact>
      <div className="b-cols l yours16">
        <div className="b-sheet3d">{SHEET.map(([k, v, note], i) => <div key={k} className={`line16${note && told(i) ? " fixed" : ""} ${i ? show(step, i) : ""}`}><b>{k}</b><span>{v}</span>{note && (told(i) ? <em>{note}</em> : <button type="button" className="tell16 run-btn" onClick={() => setMine(add(mine, i))}>补上我知道的</button>)}</div>)}</div>
        <div className={`b-stack ${show(step, 3)}`}><p className="b-me">老板这季只看企业客户，场地费已经涨价。</p><p className="b-small">{both ? "一句话，补在交棒之前" : "两条都补上，才是完整的"}</p></div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>补在<span className="marker">交棒之前</span></p>
    </Frame>
  );
}

/* ───────────── 11 · 三行交棒 ───────────── */

type Hand = "note" | "claim" | "none";
const BATON: Record<Hand, { lines: [string, string, string]; tag: string }> = {
  note: { lines: ["查了五家机构的官网", "它们的价格页", "丙家的页面很久没更新"], tag: "没把握的那行，先查" },
  claim: { lines: ["查了五家机构的官网", "它们的价格页", "都核实了"], tag: "它说核实了，也要点开链接、手算三行" },
  none: { lines: ["", "", ""], tag: "什么都没写，检查点照设" }
};

function Handoff() {
  const step = useStep("handoff");
  const [mine, setMine] = useState<Hand | null>(null);
  const mode: Hand = mine ?? (step >= 4 ? "none" : step >= 3 ? "claim" : "note");
  const B = BATON[mode];
  return (
    <Frame slideId="handoff" eyebrow="每段结束，三行交棒" title="读三行，比读全文快" compact>
      <Switch label="它写了什么" value={mode} onChange={setMine} options={[{ id: "note", text: "写了没把握" }, { id: "claim", text: "写“都核实了”" }, { id: "none", text: "什么都没写" }]} />
      <div className="baton16 hand16b">{["做了", "依据", "没把握"].map((k, i) => <p key={k} className={i === 2 && mode === "note" && step >= 2 ? "hot" : i === 2 && mode === "claim" ? "warn" : ""}><b>{k}</b>{B.lines[i] || "—"}</p>)}</div>
      <p className="b-moral" role="status">{B.tag}</p>
    </Frame>
  );
}

/* ───────────── 12 · 倒着找 ───────────── */

const LOC: [string, string, boolean][] = [["需求", "清单老板点过头", true], ["调研", "原文写的是三成，总结抄成了三倍", false], ["分析", "表和口径都对，只是接了错的基准", true], ["计划", "每条都有依据，依据指到分析的班数", true]];
const LOC_AT = [2, 2, 1, 1];
const WRONG3: [string, string][] = [["直接进下一段", "跳过了检查点"], ["让 Claude 再检查", "自己给自己打分"], ["最后统一核对", "四种错混在一起"]];

function Locate() {
  const step = useStep("locate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= LOC_AT[i]);
  const src = on(1);
  return (
    <Frame slideId="locate" eyebrow="流程坏了" title="从后往前，一段一段问" compact>
      <p className="b-me out16">交上去的计划：先招二十个老师</p>
      <div className="loc16" role="group" aria-label="四段">{LOC.map(([k, v, ok], i) => <button key={k} type="button" aria-pressed={on(i)} className={`st16 tint-${LEGS[i].tint}${on(i) ? (ok ? " ok" : " bad") : ""}`} onClick={() => setMine(add(mine, i))}><strong>{k}</strong><span>{on(i) ? v : "点开：验收标准过了吗？"}</span>{on(i) && <em>{ok ? "过了" : "第一个过不了"}</em>}</button>)}</div>
      <p className="end16" role="status">{src ? "源头在调研，检查点也加在那儿" : "第一个过不了的地方，就是源头"}</p>
      <div className={`wrong16 ${show(step, 3)}`}>{WRONG3.map(([a, b]) => <p key={a}><b>{a}</b>{b}</p>)}</div>
    </Frame>
  );
}

/* ───────────── 13 · 老师演示 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [boss, setBoss] = useState(false);
  const [src, setSrc] = useState(false);
  const [word, setWord] = useState(false);
  const asked = boss || (isClassroom && step >= 2);
  const opened = src || (isClassroom && step >= 4);
  const fixed = word || (isClassroom && step >= 5);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="两句话，两次停顿" compact>
      <div className="b-cols fill legs2">
        <div className="b-wash tint-sky"><b className="tag16">第一段 · 需求</b><p className={`b-me ${show(step, 0)}`}>先不要给结论，问我不超过八个问题，整理成清单。</p><p className={`b-ai ${show(step, 1)}`}>“要不要开”，看利润，还是看品牌？</p><button type="button" className={`b-pill ${show(step, 1)}`} disabled={asked} onClick={() => setBoss(true)}>去问老板</button>{asked && <p className="b-me" role="status">利润为主，但不能亏。</p>}</div>
        <div className="b-wash tint-mint"><b className="tag16">第二段 · 调研</b><p className={`b-me ${show(step, 3)}`}>用 research 查，每条附来源，查不到直说。</p><p className={`b-ai ${show(step, 4)}`}>{fixed ? <mark data-noclip>有一家机构</mark> : "多数机构"}按人收费。<button type="button" className="src16" aria-label="点开来源" onClick={() => setSrc(true)}>来源 ↗</button></p>{opened && <><p className="orig16" role="status">原文：“<u>我们这家</u>按人收费。”</p><button type="button" className="b-pill" disabled={fixed} onClick={() => setWord(true)}>{fixed ? "改好了" : "改掉“多数”"}</button></>}</div>
      </div>
      <p className="end16" role="status">{asked && fixed ? <>改了一行，换了一个词，<span className="marker">后面两段都稳了</span></> : "两段，各停一下"}</p>
    </Frame>
  );
}

/* ───────────── 14 · 会不会太慢 ───────────── */

const CHECK3 = ["关键结论", "数字", "会进计划的"];

function Slow() {
  const step = useStep("slow");
  const [mine, setMine] = useState<"four" | "late" | null>(null);
  const mode = mine ?? (step === 1 ? "late" : "four");
  const short = step >= 2;
  return (
    <Frame slideId="slow" eyebrow="四次停顿，贵吗" title="停四次，还是答不上来？" compact>
      <Switch label="两种情形" value={mode} onChange={setMine} options={[{ id: "four", text: "每段停一下" }, { id: "late", text: "老板问：这数哪来的？" }]} />
      <div className={`slow16 ${mode}${short ? " short" : ""}`}>{mode === "four" ? LEGS.map((l) => <span key={l.name} className={`tint-${l.tint}`}>{l.name}<i>停一下</i></span>) : <span className="big16 tint-coral">翻所有来源，重新补查<i>当场答不上来</i></span>}</div>
      <div className={`chips16 ${show(step, 3)}`}><b>查这些就够</b>{CHECK3.map((c) => <span key={c}>{c}</span>)}</div>
    </Frame>
  );
}

/* ───────────── 15 · 你来做 ───────────── */

const Practice = () => (
  <Series practiceId="four-gates" title="你的四段接力" count={4} unit="第 # 段（需求、调研、分析、计划）"
    fields={[{ id: "ai", label: "Claude 做什么", hint: "联网查，结论带来源" }, { id: "me", label: "我查什么", hint: "抽五条，点开原文" }, { id: "ok", label: "怎样算过关", hint: "五条原文都支持" }, { id: "know", label: "只有我知道的", hint: "老板这季只看企业客户", rows: 1 }]}
    check={(all) => all.some((e) => /^(检查|看|查|核对|审核)?(一下|一遍|整体|全部|仔细)/.test(e.text.me.trim()) || /^(检查|审核|核对|复核)$/.test(e.text.me.trim())) ? "wrong:vague" : new Set(all.map((e) => e.text.me.trim())).size < 4 ? "wrong:copy" : all.some((e) => ["ai", "me", "ok"].some((k) => e.text[k].trim().length < 4)) ? "other" : "correct"} />
);

/* ───────────── 16 · 避坑 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "有引用了，可以信了", truth: false, why: "引用是线索。点开，看原文是不是这个意思。" },
      { say: "最后通读一遍，顺就交", truth: false, why: "四段的错混在一起，看不出是哪一步带进来的。" },
      { say: "代码算的数，我抽三行手算", truth: true, why: "还要看它用的哪张表。表错了，算得再准也白算。" }
    ]} />
  </Frame>
);

/* ───────────── 17 · 小结 ───────────── */

const Close = () => (
  <Wrap also={{ title: "Get better results faster", href: "https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale", length: "2 分钟" }} title="四段，段段有人看"
    keeps={[
      { big: "四段", text: "需求、调研、分析、计划", tint: "sky" },
      { big: "停一下", text: "每次交棒前查，不堆到最后", tint: "sunshine" },
      { big: "两行字", text: "我查什么，怎样算过关", tint: "mint" }
    ]}
    next="每一小步，到底该谁来做？四盏灯，量一量。"
    read={{ title: "Using Research", why: "调研这一段怎么开、怎么问，跟着短片做一遍。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/using-research", length: "3 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>老板一句话<br />怎么变计划？</>} lead="四段接力，每段停一下" orbit={["下季度开不开", "这数哪来的？", "三成还是三倍", "谁签字"]} art={<Track />} />,
  <Chain />, <Relay />, <Need />, <Cited />, <Data />, <Plan />, <Gate />, <Check />, <Yours />, <Handoff />, <Locate />, <Demo />, <Slow />, <Practice />, <Pitfalls />, <Close />
]);
