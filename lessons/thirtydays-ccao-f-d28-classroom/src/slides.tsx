import { useState } from "react";

// Day 28 · 整卷模考 A. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet, Sorter, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** A bucket with six holes; `jets` is how far the water falls out of each. */
const Bucket = ({ jets, full }: { jets: number[]; full: boolean }) => (
  <svg className={`bucket28${full ? " full" : ""}`} viewBox="0 0 720 330" aria-hidden>
    <path className="tin" d="M30 30h660l-34 150a24 24 0 0 1-24 20H88a24 24 0 0 1-24-20z" /><path className="water" d="M42 78h636l-24 102a22 22 0 0 1-22 18H88a22 22 0 0 1-22-18z" /><rect className="rim" x="16" y="16" width="688" height="28" rx="14" />
    {jets.map((j, i) => <g key={i}><circle className="hole" cx={120 + i * 96} cy="184" r="13" /><rect className={`jet j${i}`} x={111 + i * 96} y="186" width="18" height={full ? j : 0} rx="9" /></g>)}
  </svg>
);

/* ───────────── 2 · 考场的样子 ───────────── */

const FACTS: { big: string; small: string; tint: Tint }[] = [
  { big: "70 题 · 120 分钟", small: "全是场景题：先给一段工作情境，再问你怎么办", tint: "sky" },
  { big: "60 计分 + 10 不计分", small: "不计分的叫 unscored，考场不告诉你是哪十题", tint: "sunshine" },
  { big: "每题写明选几个", small: "官方没说选对一部分给不给分，别去赌，按数量选满", tint: "mint" },
  { big: "720 / 1000 量表分", small: "scaled score，范围 100 到 1000，不是答对 72%", tint: "coral" },
  { big: "模考分，换算不了", small: "它的用处是找洞，别拿它算正式分数", tint: "bubblegum" }
];

function Facts() {
  const step = useStep("facts");
  const [tap, setTap] = useState<number | null>(null);
  return (
    <Frame slideId="facts" eyebrow="考场的样子" title="这张卷子长什么样" compact>
      <div className="b-cols l facts28">
        <div className="b-stack">
          <div className="grid28" role="group" aria-label="七十道题">
            {Array.from({ length: 70 }, (_, i) => <button key={i} type="button" aria-pressed={tap === i} className={tap === i ? "on" : ""} onClick={() => setTap(i)}>{i + 1}</button>)}
          </div>
          <p className="b-mid say28" role="status">{tap === null ? "点任意一题，问问它算不算分" : `第 ${tap + 1} 题算不算分？没人告诉你，当真做。`}</p>
        </div>
        <div className="cards28">{FACTS.map((f, i) => <div key={f.big} className={`b-card tint-${f.tint} ${show(step, i)}`}><strong>{f.big}</strong><span>{f.small}</span></div>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 各域占几题 ───────────── */

const DOM: { n: string; w: number; c: number; t: string; tint: Tint }[] = [
  { n: "域一", w: 15, c: 11, t: "10–11", tint: "sky" }, { n: "域二", w: 20, c: 14, t: "14", tint: "coral" }, { n: "域三", w: 15, c: 10, t: "10–11", tint: "mint" },
  { n: "域四", w: 18, c: 13, t: "13", tint: "sunshine" }, { n: "域五", w: 15, c: 10, t: "10–11", tint: "bubblegum" }, { n: "域六", w: 17, c: 12, t: "12", tint: "sky2" }
];
const OWNER = DOM.flatMap((d, i) => Array.from({ length: d.c }, () => i));

function Weights() {
  const step = useStep("weights");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const on = mine ?? (isClassroom && step >= 3 ? 1 : null);
  return (
    <Frame slideId="weights" eyebrow="权重折成题数" title="七十题，怎么分给六个域" compact>
      <div className="b-cols weights28">
        <div className="rows28" role="group" aria-label="六个域">
          {DOM.map((d, i) => (
            <button key={d.n} type="button" aria-pressed={on === i} className={`tint-${d.tint}${on === i ? " on" : ""}`} onClick={() => setMine(i)}>
              <b>{d.n}</b><span>{d.w}%</span><em className={show(step, 1)}>约 {d.t} 题</em>
            </button>
          ))}
        </div>
        <div className="b-stack">
          <div className="dots28b" aria-hidden>{OWNER.map((o, i) => <i key={i} className={`tint-${DOM[o].tint}${on !== null && on !== o ? " dim" : ""}`} />)}</div>
          <p className={`b-mid say28 ${show(step, 2)}`} role="status">{on === null ? "按比例粗算，正式卷里每个域几题，未必一模一样" : `${DOM[on].n}：70 × ${DOM[on].w}% ≈ ${(70 * DOM[on].w / 100).toFixed(1)} 题`}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 一百二十分钟 ───────────── */

const PACES = [{ t: "一分二十几秒", n: 70 }, { t: "一分四十几秒", n: 58 }, { t: "两分半", n: 40 }, { t: "三分多", n: 32 }];

function Clock() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step < 1 ? 1 : step < 2 ? 2 : 0) : 2);
  const p = PACES[at];
  return (
    <Frame slideId="clock" eyebrow="第一遍，一百分钟" title="一道题，磨多久？" tone="night">
      <div className="b-cols l clock28">
        <div className="dots28" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={i < p.n ? "on" : ""} />)}</div>
        <div className="b-stack" role="status"><p className="b-num">{p.n}<small> / 70 题</small></p><p className="b-big">{at === 0 ? "还剩二十分钟，回头看" : `后面 ${70 - p.n} 道，只剩二十分钟`}</p></div>
      </div>
      <div className="pace28" role="group" aria-label="一道题磨多久">{PACES.map((x, i) => <button key={x.t} type="button" aria-pressed={at === i} className={`b-pill${at === i ? " on" : ""}`} onClick={() => setMine(i)}>{x.t}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 5 · 检查线 ───────────── */

const LINES = [{ id: "30", q: 21 }, { id: "60", q: 42 }, { id: "90", q: 63 }];

function Marks() {
  const step = useStep("marks");
  const { isClassroom } = useLesson();
  const [min, setMin] = useState("30");
  const [q, setQ] = useState<number | null>(null);
  const line = LINES.find((l) => l.id === min)!.q;
  const qq = q ?? (isClassroom && step >= 2 ? 15 : line);
  const total = Math.round((Number(min) * 70) / qq);
  const tone = total <= 100 ? "mint" : total <= 120 ? "sunshine" : "coral";
  const say = total <= 100 ? "跟得上，第一遍压得进一百分钟" : total <= 120 ? "偏慢，回头看的时间所剩无几" : "来不及，后面得提速";
  return (
    <Frame slideId="marks" eyebrow="三条检查线" title="看一眼表，你该在哪一题？" compact>
      <div className="b-cols marks28">
        <div className="b-stack">
          <div className={show(step, 0)}><Switch label="检查线" value={min} onChange={(v) => { setMin(v); setQ(null); }} options={LINES.map((l) => ({ id: l.id, text: `${l.id} 分钟` }))} /></div>
          <p className={`b-big ${show(step, 1)}`}>{min} 分钟，该到第 <span className="marker">{line}</span> 题</p>
          <label className={`slide28 ${show(step, 1)}`}><b>你做到第 {qq} 题</b><input type="range" min={1} max={70} value={qq} aria-label="你做到第几题" onChange={(e) => setQ(Number(e.target.value))} /></label>
        </div>
        <div className="b-stack">
          <div className={`b-card tint-${tone} verdict28 ${show(step, 1)}`} role="status"><strong>照这个速度，七十题要 {total} 分钟</strong><span>{say}</span></div>
          <div className={`b-ink three28 ${show(step, 3)}`}><strong>单题超过三分钟</strong><span>选当下最像的，做个记号，往下走</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 先数选几个 ───────────── */

const WORDS: Record<string, string> = { "1": "ONE", "2": "TWO", "3": "THREE" };

function Count() {
  const step = useStep("count");
  const [need, setNeed] = useState("2");
  const [sel, setSel] = useState<string[]>([]);
  const n = Number(need);
  const flip = (c: string) => setSel(sel.includes(c) ? sel.filter((x) => x !== c) : [...sel, c]);
  const ok = sel.length === n;
  return (
    <Frame slideId="count" eyebrow="多选题" title="读场景之前，先找这个数" compact>
      <div className="b-stack count28">
        <Switch label="题尾写的数" value={need} onChange={(v) => { setNeed(v); setSel([]); }} options={[{ id: "1", text: "选一个" }, { id: "2", text: "选两个" }, { id: "3", text: "选三个" }]} />
        <p className="stem28b">…… Which <span className="marker">{WORDS[need]}</span> {need === "1" ? "choice fits" : "choices fit"} best?</p>
        <div className={`chips28 ${show(step, 1)}`} role="group" aria-label="选项">{["A", "B", "C", "D", "E"].map((c) => <button key={c} type="button" aria-pressed={sel.includes(c)} className={sel.includes(c) ? "on" : ""} onClick={() => flip(c)}>{c}</button>)}</div>
        <p className={`b-mid say28 ${ok ? "ok" : ""} ${show(step, 2)}`} role="status">{ok ? "数量对了，可以交了" : sel.length < n ? `要选 ${n} 个，还差 ${n - sel.length} 个` : `要选 ${n} 个，多选了 ${sel.length - n} 个`}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 一道题怎么读 ───────────── */

const OPTS = [
  ["A", "Connect the spreadsheet so Claude reads its current contents each week."],
  ["B", "Paste last week's requests into a chat and ask Claude to estimate the counts."],
  ["C", "Use code execution analysis to count the people on each shift."],
  ["D", "Run a research task to find typical volunteer numbers at other pools."],
  ["E", "Save each volunteer's name and phone number in memory."]
];

function Read() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const focus = mine ?? (isClassroom ? (step >= 3 ? "clues" : step >= 2 ? "last" : "none") : "clues");
  const lim = focus === "limits" || focus === "clues" ? " lim" : "";
  return (
    <Frame slideId="read" eyebrow="同一个读法" title="四个动作，走一遍这道题" compact>
      <Switch label="读哪里" value={focus} onChange={setMine} options={[{ id: "last", text: "最后一句" }, { id: "limits", text: "约束" }, { id: "clues", text: "线索" }, { id: "none", text: "整题" }]} />
      <div className="b-cols read28">
        <div className="stem28c">
          <p>The office manager of a community swimming pool schedules 40 volunteers every week.</p>
          <p>Shift requests are collected in a shared spreadsheet that <span className={`hl${lim}`}>volunteers can edit until Sunday night</span>.</p>
          <p>Each week the headcount for every shift <span className={`hl${lim}`}>must be exact</span>.</p>
          <p><span className={`hl${focus === "last" ? " last" : ""}`}>Which TWO choices fit best?</span></p>
          {focus === "clues" && <div className="tags28"><em>资料天天在变：连接器 connector</em><em>要算准：代码执行分析 code execution analysis</em></div>}
        </div>
        <ul className="opts28">{OPTS.map(([k, t]) => <li key={k}><b>{k}</b><span>{t}</span></li>)}</ul>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · 五个选项，一个个划 ───────────── */

const VERDICT = [
  { keep: true, why: "表格到周日晚上还在改，接上读到的是当下的版本。", hint: "再读场景：表格到周日还在变，要读哪一版？" },
  { keep: false, why: "上周的内容已过时，人数要算准，估数正好反着来。", hint: "人数必须算准，估个数行吗？" },
  { keep: true, why: "数数交给代码跑，比在回答里心算可靠。", hint: "要算准，谁来数最稳？" },
  { keep: false, why: "那是别家泳池的数字，跟她的表格无关。", hint: "这件事靠的是她自己的表格。" },
  { keep: false, why: "记忆记的是你这个人的偏好，不是一张名单。", hint: "一张志愿者名单，该放在记忆里吗？" }
];
const AT = [0, 1, 2, 3, 3];

function Pick() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, boolean>>({});
  const [miss, setMiss] = useState<number | null>(null);
  const done = (i: number) => mine[i] !== undefined || (isClassroom && step >= AT[i]);
  const all = VERDICT.every((_, i) => done(i));
  const answer = (i: number, keep: boolean) => { if (keep === VERDICT[i].keep) { setMiss(null); setMine({ ...mine, [i]: keep }); } else setMiss(i); };
  return (
    <Frame slideId="pick" eyebrow="逐项排除" title="留下，还是划掉？" compact>
      <div className="picks28">
        {OPTS.map(([k, t], i) => (
          <div key={k} className={`row28${done(i) ? (VERDICT[i].keep ? " keep" : " cut") : ""}`}>
            <b>{k}</b><span className="en">{t}</span>
            {done(i) ? <p role="status">{VERDICT[i].keep ? "留下。" : "划掉。"}{VERDICT[i].why}</p>
              : <div className="two28"><button type="button" onClick={() => answer(i, true)}>留下</button><button type="button" onClick={() => answer(i, false)}>划掉</button>{miss === i && <p role="status">{VERDICT[i].hint}</p>}</div>}
          </div>
        ))}
      </div>
      <p className={`b-mid say28 ${all ? "ok" : ""}`} role="status">{all ? "留下 A 和 C，正好两个，数量对得上" : "一个一个来，点留下或划掉"}</p>
    </Frame>
  );
}

/* ───────────── 9 · 坐下来以后的规矩 ───────────── */

const RULES: { t: string; why: string; tint: Tint; sign: string }[] = [
  { t: "不查资料", why: "一查，就看不出自己真实的水平。", tint: "coral", sign: "✕" },
  { t: "不问 Claude", why: "考场里它不会陪你进去。", tint: "sky", sign: "✕" },
  { t: "不暂停，不较劲", why: "时间本来就是考试的一部分。", tint: "sunshine", sign: "✕" },
  { t: "没把握，当场标", why: "哪怕已经选了，复盘时它是最值钱的线索。", tint: "mint", sign: "✓" }
];

function Rules() {
  const step = useStep("rules");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, boolean>>({});
  const open = (i: number) => mine[i] ?? (isClassroom ? step >= i : true);
  return (
    <Frame slideId="rules" eyebrow="坐下来以后" title="四条规矩，点开看理由">
      <div className="b-four rules28" role="group" aria-label="四条规矩">
        {RULES.map((r, i) => (
          <button key={r.t} type="button" aria-pressed={open(i)} className={`tint-${r.tint}${open(i) ? " on" : ""}`} onClick={() => setMine({ ...mine, [i]: !open(i) })}>
            <i>{r.sign}</i><strong>{r.t}</strong>{open(i) && <span>{r.why}</span>}
          </button>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 先别看总分 ───────────── */

const SIX = [{ n: "域一", w: 15, q: 10.5, r: 75 }, { n: "域二", w: 20, q: 14, r: 50 }, { n: "域三", w: 15, q: 10.5, r: 75 }, { n: "域四", w: 18, q: 12.6, r: 65 }, { n: "域五", w: 15, q: 10.5, r: 70 }, { n: "域六", w: 17, q: 11.9, r: 45 }];
const lost = (d: (typeof SIX)[0]) => (d.q * (100 - d.r)) / 100;

function Leak() {
  const step = useStep("leak");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<string | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const v = view ?? (isClassroom && step >= 2 ? "lost" : "rate");
  const s = sel ?? (isClassroom && step === 1 ? 1 : null);
  const idx = SIX.map((_, i) => i).sort((a, b) => (v === "rate" ? SIX[a].r - SIX[b].r : lost(SIX[b]) - lost(SIX[a])));
  const top = v === "lost" && (!isClassroom || step >= 3 || view !== null);
  return (
    <Frame slideId="leak" eyebrow="六个域，六个洞" title="哪个漏得最多？换个排法看" compact>
      <Switch label="排序" value={v} onChange={setView} options={[{ id: "rate", text: "按对了多少" }, { id: "lost", text: "按丢了几道" }]} />
      <div className="six28" role="group" aria-label="六个域">
        {idx.map((i, k) => {
          const d = SIX[i];
          return (
            <button key={d.n} type="button" aria-pressed={s === i} className={`${s === i ? "on" : ""}${top && k < 2 ? " most" : ""}`} onClick={() => setSel(i)}>
              <b>{d.n}</b><span className="bar"><i style={{ width: `${d.r}%` }} /></span><em>对 {d.r}%</em><strong>丢 {lost(d).toFixed(1)}</strong>
            </button>
          );
        })}
      </div>
      <p className="b-mid say28" role="status">{s === null ? (top ? "丢得最多的两个：域二、域六，先补它们" : "点一个域，看它怎么算") : `${SIX[s].n}：约 ${SIX[s].q.toFixed(1)} 题 × 错 ${100 - SIX[s].r}% ≈ 丢 ${lost(SIX[s]).toFixed(1)} 道`}</p>
    </Frame>
  );
}

/* ───────────── 11 · 四种错因 ───────────── */

const Why = () => (
  <Frame slideId="why" eyebrow="四种错因，四种补法" title="这道，是怎么错的？" compact>
    <Sorter className="why28" end="找着原因，才知道怎么补"
      items={[
        { text: "“连接器”是什么？这个词我从没见过。", box: "know", why: "没学过，是不知道。回去看那一课。", hint: "他连词都没见过，是判断出了岔子吗？" },
        { text: "题尾写着选两个，我只选了一个。", box: "read", why: "漏看了数字，算读题失误。先读最后一句。", hint: "他会做，可有个数字没看见。" },
        { text: "四个我都懂，挑了听着最积极的“换更强的模型”。", box: "judge", why: "都懂，没对症。写下漏了哪条线索。", hint: "他说了，四个都懂。" },
        { text: "最后八道，读都没读，闭着眼选的。", box: "time", why: "前面磨太久了，下次早点走。", hint: "他连题都没来得及看。" },
        { text: "题问“最大的风险”，我答成了“最好的做法”。", box: "read", why: "答的不是问的，读题失误。先读最后一句。", hint: "不是不会，是没看清问的是什么。" }
      ]}
      boxes={[{ id: "know", name: "不知道", note: "概念混，回去看课", tint: "sky" }, { id: "judge", name: "判断错", note: "被带偏，写下线索", tint: "coral" }, { id: "read", name: "读题失误", note: "没读懂，先读最后一句", tint: "sunshine" }, { id: "time", name: "时间不够", note: "卡住就走", tint: "mint" }]} />
  </Frame>
);

/* ───────────── 12 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="lucky-b" title="心一横，选了 B，对了"
    scene={<div className="b-quote tint-mint coin28"><svg viewBox="0 0 240 240" aria-hidden><circle className="rim" cx="120" cy="120" r="112" /><circle className="gold" cx="120" cy="120" r="92" /><text x="120" y="156" textAnchor="middle">B</text></svg><footer>两个之间定不下来，心一横</footer></div>}
    en="How should you treat this question in review?" zh="复盘时，这道题怎么算？"
    options={[
      { en: "Count it as mastered, because the answer was right.", zh: "算掌握了，答案是对的。", outcome: "wrong:master" },
      { en: "Leave it out, and look only at the wrong answers.", zh: "不用管，只看错题。", outcome: "wrong:skip" },
      { en: "Restudy the whole domain that it belongs to.", zh: "把它那个域整个重学。", outcome: "wrong:domain" },
      { en: "Treat it as a miss, and find the deciding clue.", zh: "当错题看，找出能定答案的线索。", outcome: "correct" }
    ]} />
);

/* ───────────── 13 · 错因表怎么填 ───────────── */

const CELLS: { k: string; how: string; more?: string }[] = [
  { k: "题号", how: "写题号，回头找得到那一道。" },
  { k: "所属的域", how: "写它属于哪个域，复盘时才能对着权重数丢分。" },
  { k: "你选了什么", how: "当时选的，原样写下来。" },
  { k: "正确的是什么", how: "和上一格并排，差在哪里一眼就看见。" },
  { k: "错因", how: "四选一：不知道，判断错，读题失误，时间不够。蒙对的写“没把握”。", more: "粗心" },
  { k: "漏掉的线索", how: "写题干里具体的词，比如 cannot be recalled，下次才知道往哪儿看。" },
  { k: "回看哪一课", how: "写给明天的自己：是练方法，还是回去看课。" }
];

function Table() {
  const step = useStep("table");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const on = mine ?? (isClassroom ? [0, 5, 6, 4, 4][Math.min(step, 4)] : 4);
  const c = CELLS[on];
  return (
    <Frame slideId="table" eyebrow="一行七格" title="错因表，每一格写什么" compact>
      <div className="b-cols r table28">
        <div className="heads28" role="group" aria-label="七个格子">{CELLS.map((x, i) => <button key={x.k} type="button" aria-pressed={on === i} className={on === i ? "on" : ""} onClick={() => setMine(i)}>{x.k}</button>)}</div>
        <div className="b-sheet3d cell28" key={on} role="status">
          <i>{c.k}</i><strong>{c.how}</strong>
          {c.more && <p><s>{c.more}</s><span>这一格不许写。写了它，你下次照样错。</span></p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · 填两行 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(1);
  const at = Math.max(mine, isClassroom ? Math.min(step + 1, 5) : 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="填两行，原因不同" compact>
      <div className="b-cols fill miss28">
        <div className="b-sheet3d"><i>第 23 题 · 域四</i><p>我选了</p><strong>让 Claude 写好，直接发</strong><p>应该选</p><strong>它起草，主管核对，再发</strong><p>错因</p>
          {at < 1 ? <span className="blank" /> : at < 2 ? <button type="button" onClick={() => setMine(2)}>粗心<em>划掉它</em></button>
            : <span className="gone"><s>粗心</s>{at > 2 ? <mark>知道但判断错</mark> : <button type="button" onClick={() => setMine(3)}>再读一遍题</button>}</span>}
          {at > 2 && <small>线索：cannot be recalled。补法：写下它为什么该改变选择</small>}</div>
        {at > 3 ? <div className="b-sheet3d two"><i>第 41 题 · 域六</i><p>我选了</p><strong>评分很高，直接装上</strong><p>应该选</p><strong>先看它读什么、能动什么</strong><p>错因</p><span className="gone"><mark>不知道</mark></span><small>补法：回去看 Day 25</small></div>
          : <div className="stem28"><p>The notice will go out from the main office account in the morning and <b className={at > 2 ? "hit" : ""}>cannot be recalled</b>. How should the team use Claude's draft?</p>{at === 3 && <button type="button" className="b-pill act28" onClick={() => setMine(4)}>再看第 41 题</button>}</div>}
      </div>
      {at > 3 && <div className="after28">{at < 5 ? <button type="button" className="b-pill act28" onClick={() => setMine(5)}>两行放一起</button> : <p className="b-mid say28 ok" role="status">一行是判断错，补法是写线索；一行是不知道，补法是回去看课</p>}</div>}
    </Frame>
  );
}

/* ───────────── 15 · 补洞 ───────────── */

const ERRS = [3, 7, 3, 4, 3, 7];

function Fix() {
  const step = useStep("fix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const blocks = mine ?? (isClassroom && step >= 1 ? [1, 1, 1, 1, 1, 1] : [0, 0, 0, 0, 0, 0]);
  const used = blocks.reduce((a, b) => a + b, 0);
  const left = 6 - used;
  const bump = (i: number, d: number) => { const b = [...blocks]; b[i] += d; setMine(b); };
  const good = left === 0 && blocks[1] >= 2 && blocks[5] >= 2;
  const spread = left === 0 && blocks.every((x) => x >= 1);
  const say = left > 0 ? `还有 ${left} 块整段时间没放` : good ? "两个最大的洞，各得整块时间。对。" : spread ? "六个域各补一点，最大的两个洞还开着。" : "看看错题最多的是哪两个域。";
  return (
    <Frame slideId="fix" eyebrow="补洞" title="六块整段时间，放在哪？" compact>
      <div className="b-cols r fix28">
        <div className="b-stack">
          <div className="alloc28" role="group" aria-label="分配时间">
            {SIX.map((d, i) => (
              <div key={d.n} className="a28"><b>{d.n}</b><em>错 {ERRS[i]} 道</em>
                <button type="button" aria-label={`${d.n}减一块`} disabled={blocks[i] === 0} onClick={() => bump(i, -1)}>−</button><strong>{blocks[i]}</strong><button type="button" aria-label={`${d.n}加一块`} disabled={left === 0} onClick={() => bump(i, 1)}>+</button></div>
            ))}
          </div>
          <p className={`b-mid say28 ${good ? "ok" : ""}`} role="status">{say}</p>
        </div>
        <div className="b-stack">
          <div className={`b-card tint-sky ${show(step, 2)}`}><strong>别隔天重做同一套</strong><span>你还记得题目，分数会跳，跳的是记忆。要验证，换一套没做过的。</span></div>
          <div className={`b-card tint-sunshine ${show(step, 3)}`}><strong>时间不够，也是数据</strong><span>末尾没读完，就记一笔，下次把第一遍压在一百分钟里。</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 16 · 约一场 ───────────── */

const Practice = () => (
  <Sheet practiceId="mock-plan" title="跟自己约一场"
    fields={[
      { id: "when", label: "哪天，几点", hint: "周六上午 9 点", tint: "coral" }, { id: "where", label: "在哪儿，手机放哪", hint: "书房，手机放客厅", tint: "sky" }, { id: "pace", label: "第一遍，几分钟停", hint: "100 分钟，留 20 分钟回头", tint: "sunshine" },
      { id: "stuck", label: "卡住了，怎么办", hint: "选一个，做记号，往下走", tint: "bubblegum" }, { id: "review", label: "什么时候复盘", hint: "下午 2 点，先数六个域", tint: "mint" }
    ]}
    empty="写好了，抄进日历"
    check={(v) => {
      const num = /[0-9一二两三四五六七八九十]/;
      if (!v.when || /有空|再说|改天|尽快/.test(v.when) || !num.test(v.when)) return "wrong:when";
      if (!v.pace || !/[0-9]{2,3}|[一二两三四五六七八九]?[十百]/.test(v.pace)) return "wrong:pace";
      if (!v.stuck || !/选|标|记号|跳|往下|下一/.test(v.stuck)) return "wrong:stuck";
      if (!v.review || /有空|再说|改天/.test(v.review) || !(num.test(v.review) || /当天|下午|晚上|做完|马上/.test(v.review))) return "wrong:review";
      return (v.where ?? "").length < 2 ? "other" : "correct";
    }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="做完以后，这么干？" tone="night">
    <Judge yes="行" no="别" items={[
      { say: "先看总分，心里有个数", truth: false, why: "它换不成考试分数。先数六个域，洞在哪儿一眼就看见。" },
      { say: "六个域都补一点，公平", truth: false, why: "漏得最多的两个，先各给一整段时间。" },
      { say: "这套题，隔天别再做", truth: true, why: "题都记得，分就虚了。要验，换一套没做过的。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="漏，是好事"
    keeps={[
      { big: "一口气", text: "120 分钟，不查，不问，不停", tint: "sky" },
      { big: "两个洞", text: "对了多少，占了多少，一起看", tint: "coral" },
      { big: "一条线索", text: "每道错题写原因，别写粗心", tint: "sunshine" }
    ]}
    next="把洞补上，再倒一桶水"
    read={{ title: "Quiz on Claude Cowork", why: "做完想换换脑子，再玩这份官方课程小测。它不是认证考题，不做也行。", href: "https://academy.claude.com/courses/introduction-to-claude-cowork/quiz-on-claude-cowork", length: "8 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>倒一桶水，<br />看哪儿漏</>} lead="第一场整卷模考，就干这个" orbit={["好紧张呀", "我肯定不行", "漏了！", "先看总分？"]} art={<div className="cover28"><Bucket full jets={[46, 118, 40, 78, 52, 104]} /></div>} />,
  <Facts />, <Weights />, <Clock />, <Marks />, <Count />, <Read />, <Pick />, <Rules />, <Leak />, <Why />, <Check />, <Table />, <Demo />, <Fix />, <Practice />, <Pitfalls />, <Close />
]);
