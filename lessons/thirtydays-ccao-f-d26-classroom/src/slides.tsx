import { useState } from "react";

// Day 26 · 敏感数据，先处理再上传. One page per narration section, in the same order.

import { Ask, At, Cover, Series, Sorter, Swaps, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const CoverArt = () => <div className="cover26" data-noclip>{[["姓名", "周", 1], ["手机", "0412", 1], ["部门", "运营", 0], ["工资", "8", 1], ["入职", "2023", 0]].map(([k, v, black]) => <p key={k as string}><b>{k}</b><span className={black ? "black" : ""}>{black ? "" : v}</span></p>)}<i>先别拖！</i></div>;

/* ───────────── 分级 ───────────── */

const LEVELS: { name: string; what: string; eg: string; leak: string; tint: Tint }[] = [
  { name: "公开", what: "谁都能看", eg: "课程介绍、招聘广告", leak: "漏了也没事", tint: "mint" },
  { name: "内部", what: "同事看，不外发", eg: "排班表、会议室安排", leak: "漏了有点尴尬", tint: "sky" },
  { name: "保密", what: "少数人才能看", eg: "报价合同、未公布营收", leak: "漏了，公司或客户吃亏", tint: "sunshine" },
  { name: "受监管", what: "法律专门管着", eg: "身份证号、病历、工资", leak: "漏了，还可能违法", tint: "coral" }
];

function Level() {
  const step = useStep("level");
  return (
    <Frame slideId="level" eyebrow="先分级" title="漏出去，谁会受伤？" compact>
      <div className="stairs26">{LEVELS.map((l, i) => <div key={l.name} className={`tint-${l.tint} ${show(step, i + 1)}`}><strong>{l.name}</strong><b>{l.what}</b><p>{l.eg}</p><em>{l.leak}</em></div>)}</div>
    </Frame>
  );
}

const Sort = () => (
  <Frame slideId="sort" eyebrow="你来放" title="这张，放哪一格？" compact>
    <Sorter className="lv26" end="分好了。再问一句：规定许不许？"
      items={[
        { text: "官网上的课程介绍", box: "pub", why: "谁都看得到，公开。", hint: "网上本来就有的，再想想？" }, { text: "下周的内部排班", box: "in", why: "不外传，也不怕同事看，内部。", hint: "泄露了不至于出大事，可也不给外人看。" },
        { text: "给客户的报价合同", box: "conf", why: "传出去，生意就难做了，保密。", hint: "对手要是看到了呢？" }, { text: "员工的身份证号", box: "law", why: "法律管着的个人信息，最高一级。", hint: "这个，法律专门管着。" },
        { text: "供应商名单", small: "像内部，又像保密", box: "conf", why: "拿不准，就按高一级算。对！", hint: "拿不准的时候，往高处放，还是往低处放？" }
      ]}
      boxes={[{ id: "pub", name: "公开", tint: "mint" }, { id: "in", name: "内部", tint: "sky" }, { id: "conf", name: "保密", tint: "sunshine" }, { id: "law", name: "受监管", note: "法律管着", tint: "coral" }]} />
  </Frame>
);

/* ───────────── 一列一列定级 ───────────── */

type Cell = { top: string; mid: string; foot: string; tint?: string };

/** The resignation sheet, one button per column; a column without a tint is still undecided. */
function Columns({ cells, onPick, label }: { cells: Cell[]; onPick: (i: number) => void; label: string }) {
  return (
    <div className="table26" role="group" aria-label={label}>{cells.map((c, i) => (
      <button key={c.top} type="button" data-noclip aria-pressed={!!c.tint} className={c.tint ? `on ${c.tint}` : ""} onClick={() => onPick(i)}><b>{c.top}</b><span>{c.mid}</span><em>{c.foot}</em></button>
    ))}</div>
  );
}

const COLS = [
  { k: "姓名", v: "周建国", lv: "受监管", at: 1 }, { k: "工号", v: "20319", lv: "保密", at: 3 }, { k: "身份证", v: "1101…", lv: "受监管", at: 1 },
  { k: "手机", v: "0412…", lv: "受监管", at: 1 }, { k: "部门", v: "财务", lv: "内部", at: 3 }, { k: "入职", v: "3月4日", lv: "内部", at: 3 },
  { k: "离职", v: "5月9日", lv: "内部", at: 3 }, { k: "月薪", v: "23,500", lv: "受监管", at: 2 }, { k: "原因", v: "“跟周…”", lv: "受监管", at: 2 }
];
const LV26: Record<string, string> = { 内部: "tint-sky", 保密: "tint-sunshine", 受监管: "tint-coral" };

function Grade() {
  const step = useStep("grade");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= COLS[i].at);
  const all = COLS.every((_, i) => on(i));
  return (
    <Frame slideId="grade" eyebrow="离职表，九列" title="每一列，是哪一级？" compact>
      <Columns label="九列的级别" onPick={(i) => setMine([...new Set([...mine, i])])} cells={COLS.map((c, i) => ({ top: c.k, mid: c.v, foot: on(i) ? c.lv : "?", tint: on(i) ? LV26[c.lv] : undefined }))} />
      <p className="end26" role="status">{all ? <>整张表，跟着最高的那列走：<span className="marker">受监管</span></> : "点一列，看看它是哪一级"}</p>
    </Frame>
  );
}

/* ───────────── 规定怎么说 ───────────── */

const DOORS: { say: string; go: string; more: string; tint: Tint }[] = [
  { say: "“这一级，不许”", go: "停在这儿", more: "自己觉得处理干净了，不算数", tint: "coral" },
  { say: "“先批准，先去个人信息”", go: "做完再传", more: "删了名字，也替代不了批准", tint: "mint" },
  { say: "规定里没写", go: "去问负责人", more: "等答复时，按更严的一级放着", tint: "sunshine" }
];

function Rule() {
  const step = useStep("rule");
  return (
    <Frame slideId="rule" eyebrow="级别定好了，翻规定" title="这一级，许不许给？" tone="night">
      <div className="b-three doors26">{DOORS.map((d, i) => <div key={d.go} className={`tint-${d.tint} ${show(step, i + 1)}`}><p>{d.say}</p><strong>{d.go}</strong><em>{d.more}</em></div>)}</div>
      <At slide="rule" at={4} className="b-moral">“我觉得没啥”，不是依据</At>
    </Frame>
  );
}

/* ───────────── 只带用得着的 ───────────── */

const NEED = [4, 5, 6, 8];

function Need() {
  const step = useStep("need");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const merged = isClassroom && !mine && step >= 1;
  const kept = mine ?? (isClassroom && step >= 1 ? NEED : []);
  const extra = kept.find((i) => !NEED.includes(i));
  const done = extra === undefined && NEED.every((i) => kept.includes(i));
  const decided = done && (!!mine || !isClassroom || step >= 2);
  return (
    <Frame slideId="need" eyebrow="最小化 · data minimization" title="这次，用得着哪几列？" compact>
      <p className="b-me ask26">各部门的人，多半在入职几个月后离开？为什么？</p>
      <Columns label="点出用得着的列" onPick={(i) => setMine(kept.includes(i) ? kept.filter((x) => x !== i) : [...kept, i])} cells={COLS.map((c, i) => {
        const keep = kept.includes(i);
        return { top: c.k, mid: merged && (i === 5 || i === 6) ? "14 个月" : c.v, foot: keep ? "用" : decided && i !== 1 ? "删" : decided && (!!mine || !isClassroom || step >= 3) ? "换" : "?", tint: keep ? "tint-mint" : decided && i !== 1 ? "tint-coral gone" : decided && (!!mine || !isClassroom || step >= 3) ? "tint-sky" : undefined };
      })} />
      <p className="end26" role="status">{extra !== undefined ? `“${COLS[extra].k}”，算的时候用得上吗？` : merged ? <>两个日期，自己先算成<span className="marker">在职月数</span></> : done ? "就这几列。日期还能先算成在职月数" : "拿上面那句话，去对每一列"}</p>
    </Frame>
  );
}

/* ───────────── 三种处理 ───────────── */

const MASKS: { name: string; from: string; to: string; when: string; tint: Tint }[] = [
  { name: "去掉", from: "1101 0519 …", to: "", when: "这次用不着", tint: "coral" },
  { name: "换代号", from: "工号 20319", to: "E001", when: "还要对回原表", tint: "sky" },
  { name: "改粗", from: "月薪 23,500", to: "2–3 万", when: "看个大概就够", tint: "sunshine" }
];

function Mask() {
  const step = useStep("mask");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="mask" eyebrow="留下来的，怎么改" title="三种处理" compact>
      <div className="b-three masks26" role="group" aria-label="三种处理">{MASKS.map((m, i) => {
        const on = mine.includes(i) || (isClassroom && step >= i + 1);
        return <button key={m.name} type="button" aria-pressed={on} className={on ? `on tint-${m.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{m.name}</strong><span className={on && !m.to ? "black" : ""}>{on ? m.to : m.from}</span><em>{m.when}</em></button>;
      })}</div>
      <At slide="mask" at={4} className="words26"><p><b>redact</b>能认人的内容，去掉</p><p><b>anonymize</b>剩下的合起来，也认不出人</p></At>
    </Frame>
  );
}

/* ───────────── 五十个人 ───────────── */

// Who still fits after each clue, exact and coarse. Dot 17 is 老周.
const LEFT = [[...Array(50).keys()], [3, 11, 17, 24, 38, 45], [17, 38], [17]];
const WIDE = [LEFT[0], LEFT[1], [3, 17, 24, 38, 45], [3, 17, 38, 45]];
const CLUES = [["财务部", "财务部"], ["2019 年 3 月 4 日入职", "2019 年前后入职"], ["月薪 23,500", "两万到三万"]];

function Who() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ n: number; soft: boolean } | null>(null);
  const { n, soft } = mine ?? { n: isClassroom ? [0, 2, 3, 3][Math.min(step, 3)] : 0, soft: isClassroom && step >= 3 };
  const left = (soft ? WIDE : LEFT)[n];
  return (
    <Frame slideId="who" eyebrow="表里没有名字" title="他是谁？" tone="night">
      <div className="b-cols l crowd-row26">
        <div className="crowd26" role="img" aria-label={`还剩 ${left.length} 个人`}>{LEFT[0].map((i) => <i key={i} className={left.includes(i) ? (left.length === 1 ? "him" : "") : "out"} />)}</div>
        <div className="b-stack clues26">
          {CLUES.map((c, i) => <button key={i} type="button" disabled={i > n} aria-pressed={i < n} className={i < n ? "on" : ""} onClick={() => setMine({ n: i < n ? i : i + 1, soft })}>{c[soft ? 1 : 0]}</button>)}
          <p className="left26" role="status"><b>{left.length}</b>{left.length === 1 ? "这不是老周吗！" : n === 0 ? "个人，点一条线索" : "个人"}</p>
          <button type="button" className="run-btn" disabled={n < 3} onClick={() => setMine({ n, soft: !soft })}>{soft ? "换回准确的" : "改粗一点"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 一条线 ───────────── */

const WAYS = [{ k: "先传，再让它去掉名字", end: "名字，已经过去了" }, { k: "不传文件，截个图贴上", end: "图里有什么，都过去了" }, { k: "放进只有我能开的 Project", end: "同事看不到，可还是过去了" }, { k: "自己先处理，再传新的那份", end: "过去的，没有名字" }];

function Order() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 4) - 1 : -1);
  const ok = at === 3;
  return (
    <Frame slideId="order" eyebrow="过去了，就算给出去了" title="过了这条线，回不来">
      <div className={`line26${at >= 0 ? " go" : ""}${ok ? " ok" : ""}`}><span>你的电脑</span><span>它那边</span><i className="fence" aria-hidden /><div key={at} className="file26" aria-hidden><b>{ok ? "E001" : "周建国"}</b><b>{ok ? "—" : "0412 339 …"}</b><u /><u /></div></div>
      <p className="b-big line-end26" role="status">{at >= 0 ? WAYS[at].end : "挑一种，看看过去了什么"}</p>
      <div className="b-four ways26" role="group" aria-label="四种做法">{WAYS.map((w, i) => <button key={w.k} type="button" aria-pressed={i === at} className={i === at ? (i === 3 ? "ok" : "on") : ""} onClick={() => setMine(i)}>{w.k}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 代码在哪儿跑 ───────────── */

const ROUTES = { file: ["整张表", "它写代码，在它那边跑", "数字和图"], cols: ["只有列名", "它写一条公式", "你在自己表里算"] };

function Code() {
  const step = useStep("code");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"file" | "cols" | null>(null);
  const way = mine ?? (isClassroom && step >= 3 ? "cols" : "file");
  const at = mine || !isClassroom || way === "cols" ? 2 : step;
  return (
    <Frame slideId="code" eyebrow="代码执行分析" title="“我只让它算个数”" compact>
      <Switch label="两种做法" value={way} onChange={setMine} options={[{ id: "file", text: "让它算整张表" }, { id: "cols", text: "让它写公式" }]} />
      <div className={`route26 ${way}`}>{ROUTES[way].map((t, i) => <div key={way + i} className={show(at, i === 2 ? 0 : i)}><i>{i === 1 ? "Claude 那边" : "你这边"}</i><strong>{t}</strong></div>)}</div>
      <p className="b-moral" role="status">{way === "cols" ? "数据，一行都没出去" : at >= 1 ? "不管是算还是看，文件都先过去了" : "它算得准，可表得先交给它"}</p>
    </Frame>
  );
}

/* ───────────── 留不留，许不许 ───────────── */

function Traces() {
  const step = useStep("traces");
  return (
    <Frame slideId="traces" eyebrow="两个问题，别混" title="留不留？许不许？" tone="night">
      <div className="b-three traces26">
        <div className={`tint-sky ${show(step, 0)}`}><em>留不留</em><strong>无痕聊天</strong><p>不进记录，不进记忆</p><p className={show(step, 1)}>可东西照样发过去了，默认还留 30 天</p></div>
        <div className={`tint-mint ${show(step, 2)}`}><em>留不留</em><strong>记忆</strong><p>聊过的客户、金额，可能记住</p><p className={show(step, 3)}>去设置里一条条删，只删聊天不够</p></div>
        <div className={`tint-sunshine ${show(step, 4)}`}><em>许不许</em><strong>公司规定</strong><p>能不能传，只看它</p></div>
      </div>
      <At slide="traces" at={5} className="b-moral">已经传错了？马上说：<span className="say26">传了什么、什么时候、传到哪儿</span></At>
    </Frame>
  );
}

/* ───────────── 提问，和那一列备注 ───────────── */

const Check = () => (
  <Ask practiceId="city-count" title="数一数，哪个城市人最多"
    scene={<div className="b-quote tint-sky cols26"><div>{["姓名", "手机", "邮箱", "城市", "备注"].map((x) => <i key={x}>{x}</i>)}</div><footer>只想知道一件事：<br />哪个城市来的人最多？</footer></div>}
    en="Which columns should he keep?" zh="他该留哪几列？"
    options={[
      { en: "All five, because Claude can ignore what it does not need.", zh: "五列都留，用不着的 Claude 会自己忽略。", outcome: "wrong:all" },
      { en: "City and notes, since notes may explain the numbers.", zh: "城市和备注，备注可能说明原因。", outcome: "wrong:notes" },
      { en: "Name and city, so that duplicates are easy to spot.", zh: "姓名和城市，方便看出重复的。", outcome: "wrong:names" },
      { en: "Only the city column, with nothing else.", zh: "只留城市这一列。", outcome: "correct" }
    ]} />
);

const NOTES = [
  { say: "膝盖刚做完手术，想坐靠门", in: "健康", bad: true }, { say: "别告诉我公司我来了", in: "别人的隐私", bad: true }, { say: "小陈也来，他手机 0412 339…", in: "名字和手机", bad: true },
  { say: "停车方便吗？", in: "归到“交通”", bad: false }, { say: "报销要开发票", in: "归到“费用”", bad: false }
];

function Notes() {
  const step = useStep("notes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= (i < 3 ? 1 : 3));
  const n = NOTES.filter((x, i) => x.bad && on(i)).length;
  return (
    <Frame slideId="notes" eyebrow="自由填写的列 · free text" title="打开备注，看看" compact>
      <div className="notes26" role="group" aria-label="五条备注">{NOTES.map((x, i) => <button key={x.say} type="button" aria-pressed={on(i)} className={on(i) ? (x.bad ? "bad" : "ok") : ""} onClick={() => setMine([...new Set([...mine, i])])}><span>{x.say}</span><em>{on(i) ? x.in : "点开"}</em></button>)}</div>
      <p className="end26" role="status">{n === 3 ? <>用不着就整列删，要用就<span className="marker">自己读、归成类</span></> : "表头只写着“备注”，里面呢？"}</p>
    </Frame>
  );
}

/* ───────────── 怎么问它 ───────────── */

const PLAN: [string, string, Tint][] = [["删", "姓名、身份证号、手机号", "coral"], ["换编号", "工号；月薪要留就换档位", "sky"], ["保留", "部门、日期、离职原因", "mint"]];

function Demo() {
  const step = useStep("demo");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="只给列名，问它怎么处理" compact>
      <div className="b-cols top">
        <div className="b-stack">
          <div className={`b-me say-long26 ${show(step, 1)}`}>我有一张离职记录表，列有：姓名、工号、身份证号、手机号、部门、入职日期、离职日期、月薪、离职原因。我想分析各部门的人多在入职几个月后离开，为什么。请按“删除、换编号、保留”，给每一列建议，各写一句理由。<span className={show(step, 2)}>只根据我给的列名，别假设里面有什么数据。</span></div>
        </div>
        <div className="b-stack">
          <div className={`plan26 ${show(step, 3)}`}>{PLAN.map(([a, b, t]) => <p key={a} className={`tint-${t}`}><b>{a}</b>{b}</p>)}</div>
          <At slide="demo" at={4} className="b-wash tint-sunshine"><p className="b-mid">列名里要是写着客户名，先改掉再问</p></At>
        </div>
      </div>
    </Frame>
  );
}

const ACTS = [
  { act: "删", now: "" }, { act: "换", now: "E001" }, { act: "删", now: "" }, { act: "删", now: "" }, { act: "留", now: "财务" },
  { act: "算", now: "14 个月" }, { act: "算", now: "并过去" }, { act: "删", now: "" }, { act: "读", now: "通勤" }
];
const ACT26: Record<string, string> = { 删: "tint-coral gone", 换: "tint-sky", 留: "tint-mint", 算: "tint-mint", 读: "tint-sunshine" };
// The step at which the teacher deals with each column.
const ACT_AT = [1, 1, 1, 1, 0, 0, 0, 1, 2];

function JudgePlan() {
  const step = useStep("judge");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= ACT_AT[i]);
  const all = COLS.every((_, i) => on(i));
  return (
    <Frame slideId="judge" eyebrow="它提建议，你来定" title="在自己电脑上，一列一列改" compact>
      <Columns label="九列怎么处理" onPick={(i) => setMine([...new Set([...mine, i])])} cells={COLS.map((c, i) => ({ top: c.k, mid: on(i) ? ACTS[i].now : c.v, foot: on(i) ? ACTS[i].act : "?", tint: on(i) ? ACT26[ACTS[i].act] : undefined }))} />
      <p className="end26" role="status">{!all ? "点一列，看看改成什么样" : isClassroom && step < 4 ? "另存一份新的，隐藏列不算删" : <>再问两句：<span className="marker">认得出人吗？规定许可吗？</span></>}</p>
    </Frame>
  );
}

/* ───────────── 一道英文题 ───────────── */

const PICKS = [
  { en: "Upload the export and tell Claude to use only two of the columns.", zh: "整张传上去，叫 Claude 只用其中两列。", why: "整张表已经过去了", ok: false, at: 3 },
  { en: "Replace full names with initials, then upload the rest as it is.", zh: "姓名改成缩写，其余原样上传。", why: "电话还在，照样找得到人", ok: false, at: 4 },
  { en: "Delete names and phone numbers on her computer, then upload the needed columns.", zh: "在自己电脑上删掉姓名和电话，再传用得着的列。", why: "合规定，也在上传之前", ok: true, at: 5 },
  { en: "Put the export in a Project that only she can open.", zh: "放进只有她能打开的 Project。", why: "管的是谁能看，表还是传了", ok: false, at: 3 }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const clue = !isClassroom || step >= 1 ? "clue on" : "clue";
  return (
    <Frame slideId="exam" eyebrow="一道英文题，慢慢做" title="先找规定，再看先后" compact>
      <div className="exam26">
        <div className="stem26">
          <p>A clinic administrator wants Claude to calculate no-show rates by department. The export lists patient name, phone, department, appointment time and attendance. Clinic policy allows appointment data in Claude <span className={clue}>only after patient identifiers are removed</span>. What should she do <span className={clue}>first</span>?</p>
          <small>诊所行政想让 Claude 算各科室的爽约率。导出的表里有患者姓名、电话、科室、预约时间和是否到诊。诊所规定：去掉能认出患者的信息之后，预约数据才可以给 Claude。她第一步该做什么？</small>
        </div>
        <div className="picks26" role="group" aria-label="四个选项">{PICKS.map((o, i) => {
          const on = mine.includes(i) || (isClassroom && step >= o.at);
          return <button key={o.en} type="button" aria-pressed={on} className={on ? (o.ok ? "ok" : "no") : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{"ABCD"[i]}</b><span>{o.en}<small>{o.zh}</small></span>{on && <em>{o.why}</em>}</button>;
        })}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 你的表 ───────────── */

const Practice = () => (
  <Series practiceId="four-columns" title="你手边那张表，挑四列" count={4} unit="第 # 列"
    fields={[{ id: "col", label: "列名", hint: "手机号" }, { id: "why", label: "这次用不用得着", hint: "只看哪个城市人多，用不着" }]}
    picks={[
      { id: "lv", ask: "哪一级", options: [{ name: "公开", tint: "mint" }, { name: "内部", tint: "sky" }, { name: "保密", tint: "sunshine" }, { name: "受监管", tint: "coral" }] },
      { id: "act", ask: "怎么处理", options: [{ name: "删", tint: "coral" }, { name: "换掉", tint: "sky" }, { name: "留", tint: "mint" }] }
    ]}
    check={(all) => all.some((e) => /姓名|名字|手机|电话|身份证|邮箱|地址|生日|病/.test(e.text.col) && /公开|内部/.test(e.pick.lv)) ? "wrong:low" : all.some((e) => e.pick.lv === "受监管" && e.pick.act === "留") ? "wrong:keepid" : all.some((e) => /感觉|不太好|不舒服|随便|看着/.test(e.text.why)) ? "wrong:feel" : all.some((e) => e.text.why.trim().length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="手还是想往上拖？" tone="night">
    <Swaps items={[
      { say: "大家都这么传，也没出事", title: "问能拍板的人", fix: "同事点头不算，他那份表，也未必跟你的是同一级。去问数据负责人。", tint: "sky" },
      { say: "那几列，我隐藏了", title: "隐藏的也会过去", fix: "第二张工作表、代号对照表也一样。另存一份只有需要的列，再打开看一遍。", tint: "sunshine" },
      { say: "传都传了，再传一次吧", title: "停手，上报", fix: "第一次是传错，知道了还传，就不是传错了。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Is my data used for model training?", href: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training", length: "5 分钟" }} title="手，停一下"
    keeps={[
      { big: "往高放", text: "拿不准是哪一级，按高的算", tint: "sunshine" },
      { big: "先处理", text: "用不着的删，认得出人的换", tint: "sky" },
      { big: "再过线", text: "过去了，就算给出去了", tint: "coral" }
    ]}
    next="没规定，还是没人知道有规定？"
    read={{ title: "Claude for Nonprofits: Data handling and your AI use policy", why: "只看“What data goes into Claude?”那一段。", href: "https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy", length: "25 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>两秒钟<br />之前</>} lead="表格拖进去之前，先把这几步做完" orbit={["三点要！", "就算个数", "没啥吧", "开无痕？"]} art={<CoverArt />} />,
  <Level />, <Sort />, <Grade />, <Rule />, <Need />, <Mask />, <Who />, <Order />, <Code />, <Traces />,
  <Check />, <Notes />, <Demo />, <JudgePlan />, <Exam />, <Practice />, <Pitfalls />, <Close />
]);
