import { useState } from "react";

// Day 19 · 把重复任务做成能交接的工作流. One page per narration section, in the same order.

import { Ask, At, Cover, Sheet, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 交接单（封面、交接页共用） ───────────── */

const ROWS19 = [
  { k: "入口", v: "“学员周通知”这个 Project", stuck: "“我该打开哪个？”" }, { k: "步骤", v: "核对课表 → 写 → 列变更", stuck: "“先写还是先对课表？”" },
  { k: "输入", v: "教务文件夹里的课表，本周特殊安排", stuck: "“课表在哪个文件夹？”" }, { k: "验收", v: "人数对教务表，姓名对名单", stuck: "“我看着都挺好，就发了。”" }, { k: "找谁", v: "课表问老吴，数字问小周", stuck: "“出错了，我问谁啊？”" }
];
const Sheet19 = ({ off = -1 }: { off?: number }) => <div className="page19" data-noclip><b className="h19">交接单</b>{ROWS19.map((r, i) => <p key={r.k} className={off === i ? "off" : ""}><b>{r.k}</b><span>{r.v}</span></p>)}</div>;

/* ───────────── 随手提示哪里不行 ───────────── */

const RULES3 = ["语气友好", "别太长", "不要承诺没定的事"];
const WEEKS = [
  { k: "第 1 周", miss: -1, out: "短短一篇，没定的事写“正在确认”" }, { k: "第 2 周", miss: 1, out: "拖成一大篇，学员读到一半就划走" }, { k: "第 3 周", miss: 2, out: "冒出一句“周五一定开课”，其实还没定" }
];

function Trouble() {
  const step = useStep("trouble");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? (step >= 2 ? 2 : step) : 0);
  const w = WEEKS[at];
  return (
    <Frame slideId="trouble" eyebrow="每周都用，就会出事" title="同一件事，输出忽好忽坏" compact>
      <Switch label="哪一周" value={String(at)} onChange={(v) => setMine(Number(v))} options={WEEKS.map((x, i) => ({ id: String(i), text: x.k }))} />
      <div className="b-cols top trouble19">
        <div className="b-me tint-sky ask19"><b>这周打的提示</b>{RULES3.map((r, i) => <span key={r} className={w.miss === i ? "lost" : ""}>{w.miss === i ? "（忘了写）" : r}</span>)}</div>
        <div key={at} className={`b-card out19 tint-${w.miss < 0 ? "mint" : "coral"}`}><b>输出可能是</b><p>{w.out}</p></div>
      </div>
      <At slide="trouble" at={2} className="lone19">同事的电脑上：<b>找不到这段提示</b></At>
    </Frame>
  );
}

/* ───────────── 值不值得做 ───────────── */

const TASKS = [
  { name: "每周五的学员周通知", t: [1, 1, 1], end: "值得做" }, { name: "一年一次的年会邀请", t: [0, 0, 1], end: "不值得，下次规则又变了" }, { name: "这周感谢信，下周道歉信", t: [1, 0, 1], end: "不值得，没有固定的部分" }
];
const THREE = ["隔一阵就做一次", "每次做法大体相同", "换个人做，也该差不多"];

function Worth() {
  const step = useStep("worth");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 0][Math.min(step, 3)] : 0);
  const k = TASKS[at];
  return (
    <Frame slideId="worth" eyebrow="先问值不值得" title="三条，要同时占" compact>
      <div className="worth19"><Switch label="三件事" value={String(at)} onChange={(v) => setMine(Number(v))} options={TASKS.map((x, i) => ({ id: String(i), text: x.name }))} /></div>
      <div className="b-three tick19" key={at}>{THREE.map((t, i) => <div key={t} className={k.t[i] ? "tint-mint yes" : "tint-coral no"}><i aria-hidden>{k.t[i] ? "✓" : "✗"}</i><strong>{t}</strong></div>)}</div>
      <p className={`b-big end19 ${k.t.every(Boolean) ? "good" : "bad"}`} role="status">{k.end}</p>
    </Frame>
  );
}

/* ───────────── 每次一样，每次不一样 ───────────── */

const LINES = [
  { t: "同学们好，本周的安排如下", same: true }, { t: "语气友好，不超过两百字", same: true }, { t: "没定下来的事，只写“正在确认”", same: true },
  { t: "周三晚课挪到周四", same: false }, { t: "讲师：林老师", same: false }, { t: "本周报名 128 人", same: false }
];
const KINDS: [string, Tint][] = [["规则", "sky"], ["要查的事实", "mint"], ["固定的做法", "bubblegum"], ["要算的数", "sunshine"]];

function Diff() {
  const step = useStep("diff");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= (LINES[i].same ? 1 : 2));
  return (
    <Frame slideId="diff" eyebrow="拿周通知逐句看" title="哪句每周一样？" compact>
      <div className="b-cols top lines19" role="group" aria-label="周通知的六句话">{LINES.map((l, i) => <button key={l.t} type="button" aria-pressed={on(i)} className={on(i) ? `on ${l.same ? "same" : "diff"}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><span>{l.t}</span><em>{on(i) ? (l.same ? "每周一样" : "每周不同") : "点一下"}</em></button>)}</div>
      <At slide="diff" at={3} className="kinds19">{KINDS.map(([k, t]) => <span key={k} className={`tint-${t}`}>{k}</span>)}</At>
    </Frame>
  );
}

/* ───────────── 规则放进指令 ───────────── */

const INSTR = ["读者是报了班的学员", "语气友好，像老师在班群里说话", "不超过两百字", "没定下来的事，只写正在确认"];
const BREAK = ["写得像发给同行", "写成了公文腔", "拖成一大篇", "冒出一句“周五一定开课”"];

function Rules() {
  const step = useStep("rules");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<"paste" | "set" | null>(null);
  const [dropped, setDropped] = useState<number | null>(null);
  const kind = mode ?? (isClassroom && step >= 2 ? "set" : "paste");
  const gone = kind === "set" ? null : dropped ?? (isClassroom && step === 1 ? 2 : null);
  return (
    <Frame slideId="rules" eyebrow="第一样：每次都要说的规则" title="规则，写进 Project 的指令" compact>
      <Switch label="规则放哪儿" value={kind} onChange={(v) => { setMode(v); setDropped(null); }} options={[{ id: "paste", text: "每周粘贴" }, { id: "set", text: "写进指令" }]} />
      <div className="b-cols top rules19">
        <div className={`b-sheet3d instr19 ${kind}`} role="group" aria-label="四条规则">
          <b>{kind === "set" ? "Project 指令 · 每次对话都带着" : "这周粘贴的提示（点一条，当作漏了）"}</b>
          {INSTR.map((r, i) => <button key={r} type="button" disabled={kind === "set"} aria-pressed={gone === i} className={gone === i ? "lost" : ""} onClick={() => setDropped(gone === i ? null : i)}>{gone === i ? "（这条忘了写）" : r}</button>)}
        </div>
        <div key={`${kind}${gone}`} className={`b-card out19 tint-${gone === null ? "mint" : "coral"}`}><b>通知可能是</b><p role="status">{gone === null ? "短、友好，没定的事写“正在确认”" : BREAK[gone]}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 要查的事实去哪儿 ───────────── */

const ROOMS: Record<number, string> = { 1: "A101", 3: "B203" };
const WAYS3 = [{ id: "inst", text: "贴进指令" }, { id: "upload", text: "上传一份" }, { id: "conn", text: "连接器" }] as const;

function Facts() {
  const step = useStep("facts");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ way: string; wk: number } | null>(null);
  const auto = [{ way: "upload", wk: 3 }, { way: "upload", wk: 1 }, { way: "inst", wk: 3 }, { way: "conn", wk: 3 }][Math.min(step, 3)];
  const { way, wk } = mine ?? (isClassroom ? auto : { way: "upload", wk: 3 });
  const read = way === "conn" ? ROOMS[wk] : ROOMS[1];
  const stale = read !== ROOMS[wk];
  return (
    <Frame slideId="facts" eyebrow="第二样：每次要查的事实" title="周四晚课的教室，在哪儿？" compact>
      <Switch label="资料放哪儿" value={way} onChange={(v) => setMine({ way: v, wk })} options={WAYS3.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="b-row week19" role="group" aria-label="过了几周">{[1, 3].map((n) => <button key={n} type="button" className={`b-pill${wk === n ? " on" : ""}`} aria-pressed={wk === n} onClick={() => setMine({ way, wk: n })}>{n === 1 ? "刚上传那周" : "三周后，教务改了"}</button>)}</div>
      <div className="b-cols room19">
        <div className="b-card tint-sky"><b>教务那张课表（最新）</b><p>周四晚课 · {ROOMS[wk]}</p></div>
        <div className={`b-card tint-${stale ? "coral" : "mint"}`}><b>Claude 读到的</b><p role="status">周四晚课 · {read}{stale ? "（旧的）" : ""}</p></div>
      </div>
      <p className="b-mid" role="status">{way === "conn" ? "读的是源头，读到的就是当下那一份" : way === "inst" ? "贴在指令里，没人记得改" : "上传的是张照片，过几周就旧了"}</p>
    </Frame>
  );
}

/* ───────────── 固定的做法做成 Skill ───────────── */

function SkillPage() {
  const step = useStep("skill");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const open = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="skill" eyebrow="第三样：固定的步骤和格式" title="做法放进抽屉，用到才拿" compact>
      <div className="b-cols top skill19">
        <div className="door19"><i>门口</i><b>Project 指令</b><p>规则，天天看得见</p><p>“语气友好，别超两百字”</p></div>
        <div className={`drawer19${open ? " open" : ""}`}>
          <i>抽屉</i><b>Skill · 学员周通知</b><p>写周通知前，先看这份</p>
          {open ? <ol><li>核对课表有没有变</li><li>写通知</li><li>末尾单列变更点，每条一行</li></ol> : <p className="shut19">步骤和格式，合着没打开</p>}
          <button type="button" className="run-btn" aria-pressed={open} onClick={() => setMine(!open)}>{open ? "合上" : "用到了，翻开"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 要算的数交给代码 ───────────── */

const CLASSES = [["周一班", 45, 40], ["周三班", 38, 36], ["周四班", 45, 41]] as const;

function Calc() {
  const step = useStep("calc");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"guess" | "code" | null>(null);
  const [check, setCheck] = useState(false);
  const way = mine ?? (isClassroom && step >= 2 ? "code" : "guess");
  const checked = check || (isClassroom && step >= 3);
  return (
    <Frame slideId="calc" eyebrow="第四样：要算的数" title="本周报名多少人？" compact>
      <div className="b-cols top calc19">
        <div className="tab19" role="img" aria-label="三个班的报名人数"><p><b>班</b><b>本周</b><b>上周</b></p>{CLASSES.map(([n, a, b], i) => <p key={n} className={checked && way === "code" && i === 1 ? "hit" : ""}><span>{n}</span><span>{a}</span><span>{b}</span></p>)}</div>
        <div className="b-stack">
          <Switch label="两种写法" value={way} onChange={(v) => setMine(v)} options={[{ id: "guess", text: "只写“请统计一下”" }, { id: "code", text: "写明用代码执行" }]} />
          <div key={way} className={`b-card out19 tint-${way === "code" ? "mint" : "coral"}`}>{way === "code" ? <><b>对着那张表算出来</b><p>45 + 38 + 45 = 128，比上周的 117 多 11</p></> : <><b>也可能是心算的</b><p>“大概一百三十人，多了十几个”</p></>}</div>
          {way === "code" && (checked ? <p className="done19" role="status">✓ 抽了周三班：对上原表</p> : <button type="button" className="run-btn" onClick={() => setCheck(true)}>人抽查一个数</button>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 你来分一分 ───────────── */

const HOMES = [
  { name: "Project 指令", note: "每次一样的规则", tint: "sky" }, { name: "知识 / 连接器", note: "要查的资料", tint: "mint" }, { name: "Skill", note: "固定的步骤、格式", tint: "bubblegum" },
  { name: "代码执行", note: "要算准的数", tint: "sunshine" }, { name: "留在对话", note: "这一次的", tint: "coral" }
] as const;
const BITS = [
  { t: "语气友好，别超两百字", to: 0, bad: "每周都一样的话，别处放不稳，漏一次输出就变。" }, { t: "课表在共享盘里", to: 1, bad: "课表一周一变，这么放会过期，得读源头最新的。" },
  { t: "先核对，再写，最后列变更", to: 2, bad: "固定做法放别处，就又成了每周重说的随手提示。" }, { t: "算一下报名人数", to: 3, bad: "这样没人保证它真算了，差几个人你也看不出来。" },
  { t: "这周放假一天", to: 4, bad: "写进固定的地方，下周它就成了一句错话。" }
];

function Sort() {
  const [sel, setSel] = useState<number | null>(null);
  const [placed, setPlaced] = useState<number[]>([]);
  const [say, setSay] = useState("先点一块，再点你想放的位置");
  const drop = (h: number) => {
    if (sel === null) { setSay("先点上面的一块"); return; }
    if (BITS[sel].to !== h) { setSay(`放这儿？${BITS[sel].bad}`); return; }
    setPlaced([...placed, sel]); setSay(`落位了：“${BITS[sel].t}”进${HOMES[h].name}`); setSel(null);
  };
  return (
    <Frame slideId="sort" eyebrow="拆箱" title="一句话里，塞了五样" tone="night">
      <div className="bits19" role="group" aria-label="周通知提示的五块">{BITS.map((b, i) => <button key={b.t} type="button" aria-pressed={sel === i} disabled={placed.includes(i)} className={placed.includes(i) ? "gone" : sel === i ? "pick" : ""} onClick={() => setSel(i)}>{b.t}</button>)}</div>
      <p className="say19" role="status">{say}</p>
      <div className="homes19" role="group" aria-label="五个位置">{HOMES.map((h, i) => { const inside = placed.filter((p) => BITS[p].to === i); return <button key={h.name} type="button" className={`tint-${h.tint}${inside.length ? " on" : ""}`} onClick={() => drop(i)}><strong>{h.name}</strong><span>{h.note}</span>{inside.map((p) => <p key={p}>{BITS[p].t}</p>)}</button>; })}</div>
      
    </Frame>
  );
}

/* ───────────── 一页交接说明 ───────────── */

function Page() {
  const step = useStep("page");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const off = mine ?? (isClassroom && step >= 3 ? 1 : -1);
  return (
    <Frame slideId="page" eyebrow="撕掉一行试试" title="同事会卡在哪儿？">
      <div className="b-cols page-row19">
        <div className="page19" role="group" aria-label="交接单的五行">{ROWS19.map((r, i) => <button key={r.k} type="button" aria-pressed={off === i} className={off === i ? "off" : ""} onClick={() => setMine(off === i ? -1 : i)}><b>{r.k}</b><span>{off === i ? "撕掉了" : r.v}</span></button>)}</div>
        <div className="call19" key={off} role="status"><svg viewBox="0 0 100 100" aria-hidden className={off >= 0 ? "ring" : ""}><path d="M28 12l14 22-9 10c5 11 12 18 23 23l10-9 22 14c1 12-9 20-20 19C38 88 12 62 9 32 8 21 16 11 28 12z" /></svg><p>{off < 0 ? "没人打电话" : ROWS19[off].stuck}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 验收和找谁 ───────────── */

const ACC = [
  { k: "验收", bad: "“发出前检查一下”", good: "人数对教务导出的表；讲师姓名对最新名单；变更点对课表标黄的行", badEnd: "小陈看一遍，觉得没事，就发了", goodEnd: "每一处，都知道对哪张表" },
  { k: "找谁", bad: "“找管理员”", good: "课表对不上，找教务的老吴；数字对不上，找小周", badEnd: "没人知道管理员是谁", goodEnd: "出了事，知道敲谁的门" }
];

function Accept() {
  const step = useStep("accept");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<("bad" | "good")[] | null>(null);
  const auto: ("bad" | "good")[] = isClassroom ? (step >= 1 ? ["good", step >= 2 ? "good" : "bad"] : ["bad", "bad"]) : ["bad", "bad"];
  const now = mine ?? auto;
  return (
    <Frame slideId="accept" eyebrow="五项里最容易写空" title="写坏的，和写好的" compact>
      <div className="acc19">{ACC.map((a, i) => <div key={a.k} className="row19"><b>{a.k}</b>
        <Switch label={`${a.k}怎么写`} value={now[i]} onChange={(v) => setMine(now.map((x, j) => (j === i ? v : x)) as ("bad" | "good")[])} options={[{ id: "bad", text: "写坏" }, { id: "good", text: "写好" }]} />
        <div className={`b-card tint-${now[i] === "bad" ? "coral" : "mint"}`}><p>{now[i] === "bad" ? a.bad : a.good}</p><em>{now[i] === "bad" ? a.badEnd : a.goodEnd}</em></div></div>)}</div>
      <At slide="accept" at={3} className="b-moral who19">验收这一行，是人站的位置</At>
    </Frame>
  );
}

/* ───────────── 什么样算合格 ───────────── */

const CHECKS = ["人名对", "数字对", "变更点没漏", "口气没变"];

function Standard() {
  const step = useStep("standard");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"same" | "near" | null>(null);
  const way = mine ?? (isClassroom && step >= 1 ? "near" : "same");
  return (
    <Frame slideId="standard" eyebrow="一个标准" title="没做过的同事，不问你，也能做" compact>
      <Switch label="怎么要求" value={way} onChange={(v) => setMine(v)} options={[{ id: "same", text: "要求字字一样" }, { id: "near", text: "差不多就行" }]} />
      <div className="b-cols top std19">
        <div className="b-stack"><div className="b-ai"><b>小周做的</b>本周的安排如下，周三晚课挪到周四。</div><div className="b-ai"><b>小陈做的</b>这周有个变动：周三晚课改到周四。</div></div>
        <div key={way} className={`b-card tint-${way === "same" ? "coral" : "mint"}`}>
          {way === "same" ? <><b>措辞不同，判不合格</b><p>只好在指令里一条条加限制，越加越乱</p></> : <ul>{CHECKS.map((c) => <li key={c}><i aria-hidden>✓</i>{c}</li>)}</ul>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 变旧 ───────────── */

const AGE = [{ m: "刚做好", n: "课表、口径，都对得上", ok: 4 }, { m: "三个月后", n: "课表换了版式", ok: 3 }, { m: "再后来", n: "口径改了，没人告诉它", ok: 1 }];

function Update() {
  const step = useStep("update");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [care, setCare] = useState(false);
  const kept = care || (isClassroom && step >= 2 && mine === null);
  const at = mine ?? (isClassroom ? Math.min(step + 1, 2) : 0);
  return (
    <Frame slideId="update" eyebrow="能接手，还要能维护" title="放着不管，会怎样？">
      <div className="b-switch" role="group" aria-label="过了多久">{AGE.map((a, i) => <button key={a.m} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{a.m}</button>)}</div>
      <div className="b-cols fill plant19">
        <svg viewBox="0 0 400 330" className={kept ? "fresh" : `age${at}`} aria-hidden><path className="pot" d="M120 220h160l-22 100H142z" /><path className="stem" d="M200 222V90" />{[[200, 150, -50], [200, 150, 50], [200, 100, -30], [200, 100, 30]].map(([x, y, r], i) => <path key={i} className={kept || i < AGE[at].ok ? "leaf" : "leaf dry"} d={`M${x} ${y}q50-50 100 0q-50 50-100 0z`} transform={`rotate(${r < 0 ? 180 - r : r - 60} ${x} ${y})`} />)}</svg>
        <div className="b-stack"><p className="b-big" role="status">{kept ? "小周，每月第一周对一遍" : AGE[at].n}</p>{kept ? <p className="done19" role="status">✓ 有人浇水了</p> : <button type="button" className="run-btn" onClick={() => { setMine(at); setCare(true); }}>写上谁来管</button>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 试跑三次 ───────────── */

const RUNS = [{ n: "平常的一周", c: "最顺的那种" }, { n: "课表大改的一周", c: "变更点会不会漏" }, { n: "有人退班的一周", c: "人数对不对得上" }];

function Trial() {
  const step = useStep("trial");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<"diff" | "same" | null>(null);
  const [ran, setRan] = useState<number[]>([]);
  const kind = mode ?? (isClassroom && step >= 3 ? "same" : "diff");
  const auto = isClassroom ? (step >= 2 ? 3 : step >= 1 ? 1 : 0) : 0;
  const done = kind === "diff" ? Math.max(ran.length, mode ? 0 : auto) : 1;
  const on = (i: number) => kind === "diff" && (ran.includes(i) || (isClassroom && !mode && i < auto));
  return (
    <Frame slideId="trial" eyebrow="交出去之前" title="先跑三次，用不同的材料" compact>
      <Switch label="怎么试" value={kind} onChange={(v) => { setMode(v); setRan([]); }} options={[{ id: "diff", text: "三份不同的真实材料" }, { id: "same", text: "同一份连跑三遍" }]} />
      <div className="b-three runs19" role="group" aria-label="三次试跑">{RUNS.map((r, i) => <button key={r.n} type="button" aria-pressed={on(i) || kind === "same"} className={on(i) || kind === "same" ? "ran" : ""} onClick={() => kind === "diff" && setRan([...new Set([...ran, i])])}><strong>{kind === "same" ? "平常的一周" : r.n}</strong><span>{kind === "same" ? "同一件事" : on(i) ? `看：${r.c}` : "点一下，跑一遍"}</span></button>)}</div>
      <p className="b-big end19" role="status">{kind === "same" ? "试到的情况：1 种，跑了三遍" : `试到的情况：${done} / 3 种`}</p>
    </Frame>
  );
}

/* ───────────── 课堂提问 ───────────── */

const Check = () => (
  <Ask practiceId="weekly-structure" title="三段周报，每周重讲一遍"
    scene={<div className="b-quote tint-mint three19"><div aria-hidden><i>进展</i><i>风险</i><i>下周计划</i></div><footer>格式固定，步骤固定<br />每周重新交代</footer></div>}
    en="Where should the fixed steps and format live?" zh="固定的步骤和格式，该放哪儿？"
    options={[
      { en: "In a text file that she pastes into each new chat.", zh: "放在文本里，每次粘贴进新对话。", outcome: "wrong:paste" },
      { en: "In the knowledge files, next to last year's reports.", zh: "放进知识文件，和去年的报告一起。", outcome: "wrong:knowledge" },
      { en: "In a Skill that packages the steps and the format.", zh: "做成 Skill，把步骤和格式打包。", outcome: "correct" },
      { en: "In her own memory, so Claude recalls it by itself.", zh: "放进她的个人记忆，让 Claude 自己想起来。", outcome: "wrong:memory" }
    ]} />
);

/* ───────────── 老师演示 ───────────── */

const PLAN: [string, string, Tint][] = [["指令", "读者、语气、字数", "sky"], ["知识 / 连接器", "课表、讲师名单", "mint"], ["Skill", "核课表、写通知、列变更点", "bubblegum"], ["代码执行", "报名人数", "sunshine"]];
const HOLES = [{ q: "课表在哪个文件夹？", a: "教务共享盘 / 本周课表" }, { q: "变更点写到多细？", a: "时间、地点、老师，三样" }, { q: "写好了发给谁？", a: "学员群，抄送班主任" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<"split" | "new" | null>(null);
  const [fix, setFix] = useState<number[]>([]);
  const [mine, setMine] = useState<number[]>([]);
  const kind = view ?? (isClassroom && step >= 4 ? "new" : "split");
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 5);
  const n = HOLES.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="请它拆，再请它装新人" compact>
      <Switch label="两次请求" value={kind} onChange={(v) => setView(v)} options={[{ id: "split", text: "请它拆提示" }, { id: "new", text: "请它装新人" }]} />
      {kind === "split" ? (
        <div className="b-cols top demo19">
          <div className="b-me wide19">这是我每周用的提示：“帮我写学员周通知，语气友好，课表在附件。”我想让同事也能接手。请拆成指令、知识、Skill、代码执行，再起草一页交接说明。</div>
          <div className="b-stack"><div className="plan19">{PLAN.map(([a, b, t]) => <p key={a} className={`tint-${t}`}><b>{a}</b>{b}</p>)}</div>
            <div className="b-row fix19"><button type="button" className={`b-pill${fix.includes(0) ? " on" : ""}`} aria-pressed={fix.includes(0)} onClick={() => setFix([...new Set([...fix, 0])])}>{fix.includes(0) ? "找谁：课表问老吴，数字问小周" : "它写：找管理员"}</button>
              <button type="button" className={`b-pill${fix.includes(1) ? " on" : ""}`} aria-pressed={fix.includes(1)} onClick={() => setFix([...new Set([...fix, 1])])}>{fix.includes(1) ? "补上：发出前核讲师姓名" : "它漏了一条规矩"}</button></div></div>
        </div>
      ) : (
        <>
          <p className="b-me wide19">假如有位同事从没见过这个流程，手里只有 Project 和这页说明，他会卡在哪三步？</p>
          <div className="b-three holes19" role="group" aria-label="三个坑">{HOLES.map((h, i) => <button key={h.q} type="button" data-noclip aria-pressed={open(i)} className={open(i) ? "full" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{h.q}</strong><span>{open(i) ? h.a : "补上"}</span></button>)}</div>
          <p className="end19 b-mid" role="status">{n === 3 ? <>这只是猜测，最后<span className="marker">找真同事试一遍</span></> : `还有 ${3 - n} 个坑`}</p>
        </>
      )}
    </Frame>
  );
}

/* ───────────── 你来做 ───────────── */

const Practice = () => (
  <Sheet practiceId="handoff-page" title="你的一页交接单"
    fields={[
      { id: "in", label: "入口", hint: "“学员周通知”这个 Project", tint: "sky" }, { id: "steps", label: "步骤", hint: "核对课表，写，列变更", tint: "bubblegum" }, { id: "give", label: "输入", hint: "这周的特殊安排", tint: "coral" },
      { id: "look", label: "验收", hint: "老师名字，对最新名单", tint: "mint" }, { id: "who", label: "出问题找谁", hint: "课表问老吴，数字问小周", tint: "sunshine" }
    ]}
    empty="五项写好，它就在这儿"
    check={(v) => /^(检查|看|核对|审核|过)(一下|一遍)?$|仔细|整体/.test(v.look ?? "") || (v.look ?? "").length < 5 ? "wrong:check" : /管理员|相关|负责人$|同事$/.test(v.who ?? "") || !v.who ? "wrong:who" : ["in", "steps", "give"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

/* ───────────── 避坑 ───────────── */

const CLUES = [{ en: "every week", zh: "每次一样：该固定下来" }, { en: "same format", zh: "格式不变：固定的做法" }, { en: "a colleague should be able to run it", zh: "别人也要做得了：要有交接说明" }];

function Pitfalls() {
  const step = useStep("pitfalls");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [small, setSmall] = useState<"one" | "many" | null>(null);
  const clue = mine ?? (isClassroom && step >= 2 ? (step >= 3 ? 2 : 0) : null);
  const split = small ?? (isClassroom && step >= 1 ? "many" : "one");
  const count = split === "one" ? 1 : 8;
  return (
    <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="拆太碎，和英文题的线索" compact>
      <p className={`b-small old19 ${show(step, 0)}`}>老毛病：全塞进指令 · 配好没写说明 · 验收写成“检查一下”</p>
      <div className="b-cols top pit19">
        <div className={`b-card tint-coral ${show(step, 1)}`}><b>拆太碎</b>
          <Switch label="怎么起步" value={split} onChange={(v) => setSmall(v)} options={[{ id: "one", text: "一个 Project 先跑起来" }, { id: "many", text: "五个 Skill，三个 Project" }]} />
          <div className="boxes19" aria-hidden>{Array.from({ length: count }, (_, i) => <i key={i} />)}</div>
          <p>{split === "one" ? "要维护 1 处，真不够用再拆" : "要维护 8 处，比原来的提示还累"}</p></div>
        <div className={`b-card tint-sky ${show(step, 2)}`}><b>英文题干的线索</b>
          <div className="clues19" role="group" aria-label="三条线索">{CLUES.map((c, i) => <button key={c.en} type="button" aria-pressed={clue === i} className={clue === i ? "on" : ""} onClick={() => setMine(i)}>{c.en}</button>)}</div>
          <p role="status">{clue === null ? "点一条，看它在说什么" : CLUES[clue].zh}</p></div>
      </div>
    </Frame>
  );
}

const Close = () => (
  <Wrap also={{ title: "What are skills?", href: "https://www.youtube.com/watch?v=bjdBVZa66oU", length: "2 分 54 秒" }} title="一页纸，接得住"
    keeps={[
      { big: "拆箱", text: "一样的固定，不一样的留口", tint: "coral" },
      { big: "各归各位", text: "指令、知识、Skill、代码执行", tint: "sky" },
      { big: "一页纸", text: "五项写全，验收写具体，三份真材料跑过", tint: "mint" }
    ]}
    next="流程做好之后，怎么讲给不熟悉 AI 的人听"
    read={{ title: "Teach Claude your way of working using skills", why: "官方教程，讲怎么把自己的做事方法交给 Claude。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>小周请假了<br />谁来接？</>} lead="一页纸，接得住" orbit={["“照上周那样”", "改几个词", "在哪个聊天？", "叮铃铃"]} art={<Sheet19 />} />,
  <Trouble />, <Worth />, <Diff />, <Rules />, <Facts />, <SkillPage />, <Calc />, <Sort />, <Page />, <Accept />, <Standard />, <Update />, <Trial />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
