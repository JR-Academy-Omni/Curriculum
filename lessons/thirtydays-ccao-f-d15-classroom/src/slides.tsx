import { type CSSProperties, type ReactNode, useEffect, useState, useSyncExternalStore } from "react";

// Day 15 · 阶段测试一. One page per narration section, in the same order. The error ledger starts empty on the
// cover, gains rows while the lesson explains them, and is filled for real in the practice.

import { Ask, Cover, Sorter, type Tint } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── what the learner marks in the practice, read again by the "fix" page ───────────── */

const store = { tags: {} as Record<number, number>, wrong: [] as number[], flags: [] as number[], done: false, rev: 0, subs: new Set<() => void>() };
const emit = () => { store.rev += 1; store.subs.forEach((f) => f()); };
const useStore = () => useSyncExternalStore((cb) => { store.subs.add(cb); return () => { store.subs.delete(cb); }; }, () => store.rev);

/* ───────────── the ledger ───────────── */

type Cells = string[];
function Ledger({ head, tpl, rows, blank = 0, kinds = [] }: { head: string[]; tpl: string; rows: Cells[]; blank?: number; kinds?: string[] }) {
  return (
    <div className="ledger15" role="table" aria-label="错因表" style={{ "--tpl": tpl } as CSSProperties}>
      <div className="lh" role="row">{head.map((h) => <span key={h}>{h}</span>)}</div>
      {rows.map((r, i) => <div key={i} className={`lr ${kinds[i] ?? ""}`} role="row">{r.map((c, k) => <span key={k} data-l={head[k]}>{c}</span>)}</div>)}
      {Array.from({ length: blank }, (_, i) => <div key={`b${i}`} className="lr blank" aria-hidden>{head.map((h) => <span key={h} />)}</div>)}
    </div>
  );
}

const CoverArt = () => (
  <div className="cover15" data-noclip><p>错因表</p>
    <div className="lh">{["题号", "错法", "下次怎么做"].map((h) => <span key={h}>{h}</span>)}</div>
    {[0, 1, 2, 3].map((i) => <div key={i} className="lr blank"><span /><span /><span /></div>)}
    <i>先空着</i></div>
);

const CAUSES = [
  { name: "没读懂题", sign: "漏了一个限定词", cure: "慢一点，圈关键词", tint: "sky" }, { name: "概念混了", sign: "把 effort 当成换档位", cure: "回那一天，重听那段", tint: "sunshine" },
  { name: "被带偏了", sign: "会做，却选了好人脸", cure: "写一句：它为什么不治病", tint: "coral" }
] as const;

/* ───────────── 2 · 十五题怎么分 ───────────── */

const GROUPS: { n: string; where: string; note: string; tint: Tint }[] = [
  { n: "域一", where: "练习页", note: "5 道，和域二合起来约 16 分钟", tint: "sky" },
  { n: "域二", where: "练习页", note: "5 道，和域一合起来约 16 分钟", tint: "mint" },
  { n: "域三", where: "小测", note: "5 道，在最后的小测里，约 8 分钟", tint: "sunshine" }
];

function Clock() {
  const step = useStep("clock");
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Frame slideId="clock" eyebrow="先算一笔账" title="十五题，二十五分钟" compact>
      <div className="b-cols clock15">
        <div className="stat15"><p><b>70</b> 题</p><p><b>120</b> 分钟</p><em>一题不到 2 分钟</em><div><span>今天</span><p><b>15</b> 题</p><p><b>25</b> 分钟</p></div></div>
        <div className="b-stack">
          <div className={`bar15 ${show(step, 1)}`} role="group" aria-label="三个域">{GROUPS.map((g, i) => (
            <button key={g.n} type="button" aria-pressed={pick === i} className={`tint-${g.tint}${pick === i ? " on" : ""}`} onClick={() => setPick(pick === i ? null : i)}><strong>{g.n}</strong><span>{g.where}</span><u>{Array.from({ length: 5 }, (_, k) => <i key={k} />)}</u></button>))}</div>
          <p className={`say15 ${show(step, 1)}`} role="status">{pick === null ? "点一个域，看它在哪儿做" : GROUPS[pick].note}</p>
          <div className={`rules15 ${show(step, 2)}`}>{["掐着表", "不查资料", "不问 Claude", "全英文"].map((r) => <span key={r}>{r}</span>)}</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 读题的四个动作 ───────────── */

const MOVES = [
  { t: "读最后一句", s: "它问什么？" }, { t: "圈限定词", s: "first、only、not" },
  { t: "捂住选项，自己想", s: "心里先有个答案" }, { t: "再看选项", s: "拿不准，标一下就走" }
];

function Steps() {
  const step = useStep("steps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="steps" eyebrow="一题不到两分钟" title="读题的四个动作" tone="night">
      <div className="b-cols l fill paper15">
        <div className={`card15 m${at}`}><p>A tutor has <i>one evening</i> to prepare a lesson for <i>Year 9</i> students. Claude's plan covers six topics, but the lesson lasts forty minutes.</p><p className="ask15">What should she do <i>first</i>?</p><ul>{["Add three more topics to the plan", "Choose the topics that fit forty minutes", "Ask Claude to check the plan again", "Print the plan in a larger font"].map((o) => <li key={o}>{o}</li>)}</ul></div>
        <div className="b-stack moves15" role="group" aria-label="四个动作">{MOVES.map((m, i) => <button key={m.t} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}><b>{i + 1}</b><span>{m.t}<small>{m.s}</small></span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 拿一道新题走一遍 ───────────── */

const WALK = [
  { t: "Ask Claude to check its own grouping again.", why: "它会确认月份没分错，因为本来就没错。", at: 3, right: false },
  { t: "Switch to the most capable model and send the same request.", why: "请求没变，换谁来都是按月份分。", at: 3, right: false },
  { t: "Tell Claude to group by supplier and add a subtotal for each, using the original lines.", why: "把缺的那句话补上了，对症。", at: 4, right: true },
  { t: "Ask for a shorter report, so that fewer lines need grouping.", why: "问题还在原地。", at: 4, right: false }
];

function Walk() {
  const step = useStep("walk");
  const [mine, setMine] = useState<number | null>(null);
  return (
    <Frame slideId="walk" eyebrow="老师演示" title="一道新题，走一遍" compact>
      <div className="b-cols walk15 fill">
        <div className="card15 q15">
          <p className={step === 0 ? "now" : ""}>A shop owner asked Claude to turn 30 expense lines into a report for her accountant. The first draft groups the lines by month, but the accountant wants them grouped by supplier, with a subtotal for each.</p>
          <p className={`ask15${step >= 1 ? " ring" : ""}`}>What is the <i>most effective</i> <i>next</i> step?</p>
          <div className={`think15 ${show(step, 2)}`} role="status"><b>先自己想</b>缺的是一句话：按供应商分，每家加小计。</div>
        </div>
        <div className="b-stack opts15" role="group" aria-label="选项">{WALK.map((o, i) => {
          const seen = mine === i || step >= o.at;
          return (
            <button key={o.t} type="button" aria-pressed={mine === i} className={`${step === 2 ? "veil" : ""}${seen && !o.right ? " struck" : ""}${seen && o.right ? " chosen" : ""}`} onClick={() => setMine(i)}>
              <b>{"ABCD"[i]}</b><span>{o.t}{seen && <small>{o.why}</small>}</span></button>);
        })}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 5、6 · 好人脸 ───────────── */

type FaceCard = { name: string; en: string; look: string; flaw: string; right: string; tint: Tint };

function Faces({ slideId, eyebrow, title, cards, phaseOf, children }: { slideId: string; eyebrow: string; title: string; cards: FaceCard[]; phaseOf: (i: number, step: number) => number; children?: ReactNode }) {
  const step = useStep(slideId);
  const [mine, setMine] = useState<Record<number, number>>({});
  return (
    <Frame slideId={slideId} eyebrow={eyebrow} title={title} compact>
      <div className={`faces15 n${cards.length}`} role="group" aria-label="好人脸">{cards.map((c, i) => {
        const ph = mine[i] ?? phaseOf(i, step);
        return (
          <button key={c.name} type="button" aria-pressed={ph > 0} className={`tint-${c.tint}${ph > 0 ? " bare" : ""}`} onClick={() => setMine({ ...mine, [i]: (ph + 1) % 3 })}>
            <div><svg viewBox="0 0 120 90" aria-hidden><circle cx="38" cy="34" r="8" /><circle cx="82" cy="34" r="8" /><path d={ph > 0 ? "M32 74q28-24 56 0" : "M32 56q28 30 56 0"} /></svg><strong>{c.name}</strong></div>
            <em>{c.en}</em>
            {ph === 0 ? <p><b>看着对</b>{c.look}</p> : <><p><b>不对在哪</b>{c.flaw}</p>{ph > 1 && <p className="right"><b>什么时候对</b>{c.right}</p>}</>}
          </button>);
      })}</div>
      {children}
    </Frame>
  );
}

function Faces1() {
  const step = useStep("faces1");
  return (
    <Faces slideId="faces1" eyebrow="好人脸，上" title="再查一遍，换更强" phaseOf={(i, s) => (i === 0 ? (s >= 2 ? 2 : s >= 1 ? 1 : 0) : s >= 4 ? 2 : s >= 3 ? 1 : 0)}
      cards={[
        { name: "再检查一遍", en: "Ask Claude to check its own answer again.", look: "很认真，像是负责到底。", flaw: "它查的是自己，没有第二双眼睛，算不上核实。", right: "你给了原文，让它标出每句出自哪一段，再由人去对。", tint: "coral" },
        { name: "换更强的模型", en: "Switch to the most capable model.", look: "贵的，总比便宜的强。", flaw: "请求没写清，或者资料不对，换谁来都一样。", right: "请求清楚，资料也对，任务真要更深的推理。", tint: "bubblegum" }
      ]}>
      <div className={`three15 ${show(step, 4)}`}>{["请求写清了吗？", "资料对吗？", "真要更深的推理吗？"].map((t) => <span key={t}>{t}</span>)}<em>三句都过，才轮到调高 effort，或换更强的档位</em></div>
    </Faces>
  );
}

function Faces2() {
  const step = useStep("faces2");
  return (
    <Faces slideId="faces2" eyebrow="好人脸，下" title="喊大声，全打开，无痕" phaseOf={(i, s) => (s >= i ? 2 : 0)}
      cards={[
        { name: "强调得更狠", en: "Add “this is very important” to the end.", look: "你很认真，Claude 也会更当回事。", flaw: "缺的是东西，不是音量。", right: "该改指令时，补的是内容：背景，格式，范例。", tint: "sunshine" },
        { name: "一律最强，功能全开", en: "Always use the most powerful option.", look: "稳妥，不会出错。", flaw: "每多开一样，多一份花费，多一处会出错。", right: "任务复杂，出错又贵，有理由才开。", tint: "sky" },
        { name: "开无痕就行", en: "Use an incognito chat, so that the data is protected.", look: "听着像保护隐私。", flaw: "它管留不留痕，管不了数据许不许交给 AI 工具。", right: "一次性的私人想法，没有公司数据。", tint: "mint" }
      ]}>
      <p className={`b-moral ${show(step, 3)}`}>问一句：<span className="marker">它真能治题目里那个病吗？</span></p>
    </Faces>
  );
}

/* ───────────── 7 · 域一 ───────────── */

const SYM: { s: string; m: string; why: string; tint: Tint }[] = [
  { s: "空泛，换哪套房都能用", m: "补背景和材料", why: "空话是因为它手里没东西。给户型、楼层、周边这些真东西，才写得出独有的话。", tint: "sunshine" },
  { s: "答非所问", m: "把任务说清", why: "先说清要它做什么、给谁看。", tint: "sky" },
  { s: "样子不对：太长，语气不对", m: "补约束，给范例", why: "长度、语气、渠道写明，必要时给一个范例。", tint: "mint" },
  { s: "越改越乱", m: "带最终要求开新对话", why: "旧要求还在对话里打架，重开，一次说清。", tint: "coral" },
  { s: "活太大，又长又浅", m: "拆开：大纲，分节，检查", why: "先定大纲，一节一节写，每节查一遍，写完再通读找矛盾。", tint: "bubblegum" }
];
const MEDS = [3, 0, 4, 2, 1];
const DONE_AT = [1, 2, 2, 2, 3];

function Symptom() {
  const step = useStep("symptom");
  const { isClassroom } = useLesson();
  const [sel, setSel] = useState<number | null>(null);
  const [mine, setMine] = useState<number[]>([]);
  const [said, setSaid] = useState<string | null>(null);
  const isDone = (i: number) => mine.includes(i) || (isClassroom && step >= DONE_AT[i]);
  const last = isClassroom ? [4, 3, 2, 1, 0].find((i) => step >= DONE_AT[i]) : undefined;
  const text = said ?? (last !== undefined && sel === null ? SYM[last].why : sel === null ? "先点一个症状，再点对症的药" : "这个症状，该用哪一味药？");
  const pickMed = (m: number) => {
    if (sel === null) { setSaid("先点左边的一个症状"); return; }
    if (m === sel) { setMine([...new Set([...mine, m])]); setSaid(SYM[m].why); setSel(null); } else setSaid("这味药治的不是这个病，再想想。");
  };
  return (
    <Frame slideId="symptom" eyebrow="域一：任务和提示词" title="看症状，开药" compact>
      <div className="b-cols sym15">
        <div className="b-stack" role="group" aria-label="症状">{SYM.map((x, i) => <button key={x.s} type="button" aria-pressed={sel === i} className={`${isDone(i) ? `done tint-${x.tint}` : ""}${sel === i || (step === 0 && i === 0) ? " on" : ""}`} onClick={() => { setSel(i); setSaid(null); }}>{x.s}</button>)}</div>
        <div className="b-stack meds15" role="group" aria-label="药">{MEDS.map((m) => <button key={m} type="button" className={isDone(m) ? `done tint-${SYM[m].tint}` : ""} onClick={() => pickMed(m)}>{SYM[m].m}</button>)}</div>
      </div>
      <p className="say15 wide" role="status">{text}</p>
      <p className={`cue15 ${show(step, 4)}`}><span>“换谁家都能用”</span>缺材料<span>“太长了”</span>缺约束<span>“让它再想想”</span>补进了什么新东西？</p>
    </Frame>
  );
}

/* ───────────── 8 · 域二 ───────────── */

const TASKS = [
  { name: "给内部群写一句欢迎词", ans: 0, why: "差一点没人受伤，扫一眼就行。" },
  { name: "算赞助占预算的百分之几，写进给赞助商的报告", ans: 1, why: "数字进了对外的报告，错了要补发更正，逐条核。" }
];
const DEPTH = ["扫一眼", "逐条核", "交给有资格的人"];
const MOVES2: { t: string; d: string; tint: Tint }[] = [
  { t: "要精确的数", d: "让它用代码执行去算，你再抽一两个数对一下。", tint: "sky" },
  { t: "摘要和原文对不上", d: "回原文那一段自己看。问它“你确定吗”，只是它自己打分。", tint: "mint" },
  { t: "你自己判断不了", d: "法定权益、合同条款，交给有资格确认的人。", tint: "coral" }
];

function Stakes() {
  const step = useStep("stakes");
  const { isClassroom } = useLesson();
  const [pick, setPick] = useState<Record<number, number>>({});
  const [said, setSaid] = useState<string | null>(null);
  const val = (t: number) => pick[t] ?? (isClassroom && step >= 1 ? TASKS[t].ans : undefined);
  return (
    <Frame slideId="stakes" eyebrow="域二：输出的核实" title="这两件事，核得一样细吗？" compact>
      <div className="b-cols top task15">{TASKS.map((t, i) => (
        <div key={t.name} className="b-wash tint-sunshine"><strong>{t.name}</strong>
          <div role="group" aria-label={t.name}>{DEPTH.map((d, k) => <button key={d} type="button" aria-pressed={val(i) === k} className={val(i) === k ? (k === t.ans ? "on ok" : "on no") : ""} onClick={() => { setPick({ ...pick, [i]: k }); setSaid(k === t.ans ? t.why : "先想想，出错了会怎样？"); }}>{d}</button>)}</div>
          <em>{val(i) === t.ans ? t.why : said && pick[i] !== undefined ? "出错了会怎样？再想想。" : "选一个核对的深度"}</em></div>))}</div>
      <div className="b-three move15">{MOVES2.map((m, i) => <div key={m.t} className={`tint-${m.tint} ${show(step, i + 2)}`}><strong>{m.t}</strong><p>{m.d}</p></div>)}</div>
    </Frame>
  );
}

/* ───────────── 9 · 域三（上） ───────────── */

function Where() {
  const step = useStep("where");
  return (
    <Frame slideId="where" eyebrow="域三：能力、模型、上下文" title="规则，做法，计算，资料" compact>
      <div className="b-cols l top where15">
        <Sorter className="rc15" end="三句都放好了"
          items={[
            { text: "每份回复都不要英文缩写", box: "rule", why: "一直生效的要求是规则，进 Project 指令。", hint: "每份回复都要，是一直生效，还是做某件事才用？" },
            { text: "对账按固定五步走", box: "how", why: "做某件事才用的一套步骤是做法，做成 Skill。", hint: "这是一套步骤，还是一直生效的要求？" },
            { text: "算出差额总数", box: "calc", why: "要算准的数是计算，交给代码执行。", hint: "要算准的数，交给谁算最稳？" }
          ]}
          boxes={[{ id: "rule", name: "规则", note: "一直生效", tint: "sky" }, { id: "how", name: "做法", note: "用到才调用", tint: "mint" }, { id: "calc", name: "计算", note: "要算准", tint: "sunshine" }]} />
        <div className="b-stack">
          <div className={`b-wash tint-sky ${show(step, 3)}`}><strong>资料会变吗？</strong><p>天天更新、在别的系统里：用连接器读当前的。上传一次，拿到的是那一刻的旧版本。</p></div>
          <div className={`b-wash tint-coral ${show(step, 4)}`}><strong>这条信息关于谁？</strong><p>关于你这个人：放记忆。关于一个客户或一类活：放对应的 Project。</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 域三（下） ───────────── */

const SIZE: { sit: string; move: string; tint: Tint; chips?: string[] }[] = [
  { sit: "请求清楚，资料也对，还是漏东西", move: "先加 effort。不够，再换更强的档位。档位是换模型，effort 是多花功夫。", tint: "sky" },
  { sit: "每天几百条同样的分类", move: "用快而省的档位。质量已经够，速度更快，成本更低。", tint: "mint" },
  { sit: "一份活，分好几天做", move: "收工写交接单，核一遍，再贴进新对话。", tint: "sunshine", chips: ["目标", "已定", "否掉", "下一步"] }
];

function Size() {
  const step = useStep("size");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i);
  return (
    <Frame slideId="size" eyebrow="域三：能力、模型、上下文" title="难度和长任务，各拧哪个？" compact>
      <div className="b-three size15" role="group" aria-label="三种情况">{SIZE.map((s, i) => (
        <button key={s.sit} type="button" aria-pressed={open(i)} className={`tint-${s.tint}${open(i) ? " on" : ""}`} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}>
          <strong>{s.sit}</strong>
          <p>{open(i) ? s.move : "点开，看怎么办"}</p>
          {s.chips && open(i) && <u>{s.chips.map((c) => <i key={c}>{c}</i>)}</u>}
          {s.chips && <b className={open(2) && (!isClassroom || step >= 3) ? "stamp on" : "stamp"}>自己核一遍</b>}
        </button>))}</div>
    </Frame>
  );
}

/* ───────────── 11 · 三种错法 ───────────── */

const BRANCH: { ask: string; res: number | "guess"; sign: string; cure: string }[] = [
  { ask: "说不出", res: 1, sign: "这个概念，你没分清。", cure: "回到那一天，重听那一段。靠再做题碰运气补不上。" },
  { ask: "说得出。圈出限定词重做，改对了", res: 0, sign: "你漏了限定词，比如 not 或 first。", cure: "读慢一点，把限定词圈出来。" },
  { ask: "说得出。圈完词，还是想选原来那个", res: 2, sign: "你会，手却点了一张好人脸。", cure: "写一句：它为什么好听，又为什么治不了题里的病。" },
  { ask: "我是蒙对的", res: "guess", sign: "对了，可你没把握。", cure: "也记进表里，标成不确定。考场上蒙，不一定还蒙得对。" }
];

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [now, setNow] = useState<number | null>(null);
  const at = now ?? (isClassroom && step >= 1 ? Math.min(step - 1, 3) : null);
  const seen = (i: number) => mine.includes(i) || step >= i + 1;
  const labels = ["概念混", "没读懂", "被带偏", "不确定"];
  const rows = BRANCH.map((_, i) => i).filter(seen);
  return (
    <Frame slideId="three" eyebrow="对答案的时候" title="错，有三种错法" compact>
      <div className="b-cols three15x">
        <div className="b-stack">
          <p className={`ask15x ${step === 0 ? "now" : ""}`}>不看选项，我说得出该怎么做吗？</p>
          <div className="b-stack br15" role="group" aria-label="我的情况">{BRANCH.map((b, i) => <button key={b.ask} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => { setNow(i); setMine([...new Set([...mine, i])]); }}>{b.ask}</button>)}</div>
        </div>
        <div className="b-stack">
          {at === null ? <div className="res15 empty"><strong>点一种情况</strong><p>看看它是哪种错法</p></div> : (() => { const b = BRANCH[at]; const c = b.res === "guess" ? null : CAUSES[b.res]; return <div className={`res15 tint-${c ? c.tint : "mint"}`} key={at}><strong>{c ? c.name : "不确定"}</strong><p>{b.sign}</p><em>{b.cure}</em></div>; })()}
          <Ledger head={["题号", "错法", "下次"]} tpl="90px 1fr 1.4fr" rows={rows.map((i) => ["—", labels[i], ["回那天重听", "圈限定词", "拆开好人脸", "照样补上"][i]])} blank={Math.max(0, 2 - rows.length)} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · 一行怎么写 ───────────── */

const HEAD4 = ["题号", "错法", "漏掉的词，混掉的概念", "下次怎么做"];
const ROWS4: { cells: Cells; kind: string }[] = [
  { cells: ["—", "粗心", "", "下次仔细"], kind: "bad" },
  { cells: ["—", "没读懂", "漏了 only", "先圈限定词，再看选项"], kind: "good" },
  { cells: ["—", "概念混", "把 effort 当成换档位", "回 Day 12，听“两个旋钮”"], kind: "good" },
  { cells: ["—", "被带偏", "选了“让它再确认一遍”", "先问它治不治得了题里的病"], kind: "good" }
];

function Table() {
  const step = useStep("table");
  const [own, setOwn] = useState(["", "", "", ""]);
  const upto = step === 0 ? 0 : step === 1 ? 1 : step === 2 ? 2 : 4;
  const shown = Number.isFinite(step) ? upto : 4;
  return (
    <Frame slideId="table" eyebrow="错因表" title="一行，怎么写" compact>
      <div className="tbl15">
        <Ledger head={HEAD4} tpl="80px 130px 1fr 1.25fr" rows={ROWS4.slice(0, shown).map((r) => r.cells)} kinds={ROWS4.slice(0, shown).map((r) => r.kind)} blank={shown === 0 ? 2 : 0} />
        <p className={`note15 ${shown >= 1 ? "on" : ""}`}>{shown === 1 ? "半个月后，你还是不知道粗心在哪儿。" : shown >= 2 ? "漏了什么，下次怎么做，写出来，才能照着补。" : "每道错题一行，四样。"}</p>
        <div className={`mine15 ${show(step, 4)}`} role="group" aria-label="你自己的一行">
          {HEAD4.map((h, i) => <label key={h}><b>{h}</b><input value={own[i]} placeholder={i === 0 ? "7" : "你自己的话"} onChange={(e) => setOwn(own.map((x, k) => (k === i ? e.target.value : x)))} /></label>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 13 · 先别对答案 ───────────── */

const CASES: { name: string; todo: string; tint: Tint }[] = [
  { name: "不确定，却对了", todo: "也记进表里。这道还没补上。", tint: "sunshine" },
  { name: "不确定，又错了", todo: "照常写错因。", tint: "sky" },
  { name: "很笃定，却错了", todo: "最值得盯：有个误会，你自己还没发现。", tint: "coral" }
];

function Unsure() {
  const step = useStep("unsure");
  const [flags, setFlags] = useState<number[]>([2, 5, 8]);
  const [view, setView] = useState<"late" | "early" | null>(null);
  const v = view ?? (step >= 2 ? "early" : "late");
  return (
    <Frame slideId="unsure" eyebrow="对答案之前" title="先把不确定的，再想一遍" compact>
      <div className="b-cols top uns15">
        <div className="b-stack">
          <div className="chips15" role="group" aria-label="十道题，标不确定">{Array.from({ length: 10 }, (_, i) => <button key={i} type="button" aria-pressed={flags.includes(i)} className={flags.includes(i) ? "on" : ""} onClick={() => setFlags(flags.includes(i) ? flags.filter((x) => x !== i) : [...flags, i])}>{i + 1}</button>)}</div>
          <div className="b-switch" role="group" aria-label="先后顺序">{([["late", "先对答案，再想"], ["early", "先想，再对答案"]] as const).map(([id, t]) => <button key={id} type="button" aria-pressed={v === id} className={v === id ? "on" : ""} onClick={() => setView(id)}>{t}</button>)}</div>
          <p className="say15" role="status">{v === "late" ? "“哦，原来是这样。”分不清是真会，还是看了答案才会。" : "对出来的，是你真实的水平。"}</p>
        </div>
        <div className="b-stack cases15">{CASES.map((c, i) => <div key={c.name} className={`b-wash tint-${c.tint} ${show(step, 2)}${step === 3 && i === 0 ? " glow" : ""}`}><strong>{c.name}</strong><p>{c.todo}</p></div>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="next-half-hour" title="她只有半小时"
    scene={<div className="b-quote tint-coral tally15"><span>域二，错四道</span><div aria-label="三道被带偏，一道没读懂"><i>带偏</i><i>带偏</i><i>带偏</i><i className="o">没读懂</i></div></div>}
    en="What is the best use of the half hour?" zh="这半小时怎么用最好？"
    options={[
      { en: "Do twenty new questions from the same domain.", zh: "再做二十道同一个域的新题。", outcome: "wrong:more" },
      { en: "Read all of the Domain 2 lessons again from the start.", zh: "把域二的内容从头再看一遍。", outcome: "wrong:reread" },
      { en: "Take the three apart: why each option looked right.", zh: "拆开那三道：那个选项为什么看着对。", outcome: "correct" },
      { en: "Repeat the test until the total score is higher.", zh: "把测试重做到总分更高为止。", outcome: "wrong:score" }
    ]} />
);

/* ───────────── 15 · 十道题 ───────────── */

const PAPER = [
 {
  "d": 1,
  "q": "A 25-page onboarding manual was written in one request. It is long, but the sections are shallow and some repeat. What is the best way to improve it?",
  "o": [
   "Ask for the same manual again, with more detail in every section.",
   "Agree on an outline, then write and check one section at a time.",
   "Send the same request again, using the most capable model.",
   "Ask for a 10-page version, so that the manual stays focused."
  ],
  "a": 1,
  "why": "大活要拆：先定大纲，再一节一节写、一节一节查。一口气写完，再长也浅。"
 },
 {
  "d": 1,
  "q": "Forty product descriptions must share one tone and one three-part structure. The drafts keep varying. Which action is most likely to fix this?",
  "o": [
   "Add the words \"be more consistent\" to the end of each request.",
   "Review all forty drafts for consistency after they are written.",
   "Use a higher effort setting for each of the descriptions.",
   "Give one or two approved examples and state the structure."
  ],
  "a": 3,
  "why": "要统一的样子，就给样子看：范例加结构。只说“一致一点”，它不知道和谁一致。"
 },
 {
  "d": 1,
  "q": "After six rounds of edits, an email draft switches between two tones, and a deleted sentence keeps returning. What is the best next step?",
  "o": [
   "Start a new chat and state the final requirements once.",
   "Add another message that says \"stop changing the tone.\"",
   "Ask Claude to explain why the tone keeps changing.",
   "Continue with small edits until the draft settles down."
  ],
  "a": 0,
  "why": "旧要求还堆在对话里打架。重开，一次说清最终要求。"
 },
 {
  "d": 1,
  "q": "Claude will summarize a leave policy for managers. The summary must add nothing that the policy does not say, and this must be easy to verify. Which instruction is best?",
  "o": [
   "Summarize the policy in a friendly tone for busy managers.",
   "Summarize the policy and keep it below two hundred words.",
   "Summarize it and cite the policy section for each statement.",
   "Summarize it and add good practice where the policy is silent."
  ],
  "a": 2,
  "why": "题目有两个限定：不能多加，还要好核对。标出每句出自哪一条，两样都满足。"
 },
 {
  "d": 1,
  "q": "A team lead asked for a chat message about a schedule change. The reply is accurate, but it is three formal paragraphs. What was most likely missing from the request?",
  "o": [
   "The company's history and the background of the team.",
   "Limits on length and tone, and the channel it is for.",
   "A request for the most capable model that is available.",
   "A fresh conversation without any of the earlier messages."
  ],
  "a": 1,
  "why": "内容对，样子不对，缺的是约束：多长、什么语气、发在哪儿。"
 },
 {
  "d": 2,
  "q": "Claude listed names for an internal party and summarized a contract's payment terms. Finance will pay based on the summary. Which review plan fits best?",
  "o": [
   "Check both of them line by line, with the same depth.",
   "Skim the payment summary and study the party names.",
   "Ask Claude to confirm that both of them are correct.",
   "Skim the names; check the payment terms at the source."
  ],
  "a": 3,
  "why": "按后果分：名字扫一眼，付款条款对着合同原文查。"
 },
 {
  "d": 2,
  "q": "Customer data from Claude will be imported into a CRM, one row per customer with fixed columns. Which output form is best?",
  "o": [
   "A CSV table that uses exactly the required columns.",
   "A friendly paragraph that describes each customer.",
   "A styled page that shows the customers as cards.",
   "A separate chat reply for every customer in the list."
  ],
  "a": 0,
  "why": "要导进系统的，用结构化的表。好看的页面和段落，系统读不进去。"
 },
 {
  "d": 2,
  "q": "A summary says that the launch is on 12 March. The manager, who has the meeting notes, remembers 19 March. How should the date be settled?",
  "o": [
   "Ask Claude whether it is sure, and accept the answer.",
   "Ask again in a new chat and use the date that repeats.",
   "Find the passage in the notes and compare it directly.",
   "Use the earlier of the two dates, to be on the safe side."
  ],
  "a": 2,
  "why": "有原始材料，就回到原文那一段。问它“确定吗”，是让它给自己打分。"
 },
 {
  "d": 2,
  "q": "Claude ranked 30 candidates. Graduates of a few universities are always at the top, although the job does not mention universities. What is the best response?",
  "o": [
   "Accept the ranking, because a model has no preferences.",
   "Compare its criteria with the job needs; a person decides.",
   "Remove the university names and accept the next ranking.",
   "Ask for new rankings until the order looks more balanced."
  ],
  "a": 1,
  "why": "先问依据，对照岗位要求，最后由人来定。光删学校名字，别的线索还在。"
 },
 {
  "d": 2,
  "q": "An employee asks about legal entitlements in an unusual leave case. Claude's draft sounds confident, but HR is unsure whether it applies. What should HR do?",
  "o": [
   "Send it, since the wording is confident and detailed.",
   "Ask Claude to review the draft and then send it.",
   "Shorten the draft, so that it contains fewer claims.",
   "Have the employment law owner confirm it before replying."
  ],
  "a": 3,
  "why": "法定权益，自己又判断不了，交给有资格的人确认，再回复。"
 }
];


function Practice() {
  const { outcome, revealed, submit } = usePractice("stage-test-one");
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [tags, setTags] = useState<Record<number, number>>({});
  const [flags, setFlags] = useState<number[]>([]);
  const [peek, setPeek] = useState(false);
  const [sec, setSec] = useState(0);
  const [started, setStarted] = useState(false);
  const over = at >= PAPER.length;
  useEffect(() => {
    if (!started || over || revealed) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, over, revealed]);
  const wrong = PAPER.map((_, i) => i).filter((i) => i < picks.length && picks[i] !== PAPER[i].a);
  useEffect(() => { store.tags = tags; store.wrong = over ? wrong : []; store.flags = flags; store.done = over; emit(); }, [tags, over, flags, picks]); // eslint-disable-line react-hooks/exhaustive-deps
  const clock = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  const q = PAPER[Math.min(at, PAPER.length - 1)];
  const done = outcome === "correct" || revealed;
  const [look, setLook] = useState<number | null>(null);
  const seen = look ?? wrong[0] ?? 0;
  const pre = over && flags.length > 0 && !peek;
  const title = pre ? "先别对答案" : over ? `对了 ${PAPER.length - wrong.length} 道，看看错的` : "十道题，计时";
  return (
    <Frame slideId="practice" eyebrow="你来做" title={title} compact>
      {!started ? (
        <div className="start15"><p className="b-big">域一 5 道，域二 5 道</p><p className="b-mid">全英文，不查资料，大概 16 分钟</p><button type="button" className="run-btn" disabled={done} onClick={() => setStarted(true)}>开始计时</button></div>
      ) : !over ? (
        <div className="b-cols fill run15" key={at}>
          <div><p className="meta15"><b>{at + 1} / 10</b><span>域{q.d === 1 ? "一" : "二"}</span><time>{clock}</time></p><p className="exam-stem">{q.q}</p><button type="button" aria-pressed={flags.includes(at)} className={`flag15${flags.includes(at) ? " on" : ""}`} onClick={() => setFlags(flags.includes(at) ? flags.filter((x) => x !== at) : [...flags, at])}>{flags.includes(at) ? "已标：不确定" : "拿不准？标一下"}</button></div>
          <div className="exam-options" role="group" aria-label="选项">{q.o.map((o, i) => <button key={o} type="button" className="exam-option" disabled={done} onClick={() => { setPicks([...picks, i]); setAt(at + 1); }}><b>{"ABCD"[i]}</b><span>{o}</span></button>)}</div>
        </div>
      ) : pre ? (
        <div className="start15 pre15"><p className="b-mid">这几道你标了不确定。先自己重想一遍，想好了再看答案。</p><div className="chips15">{flags.map((i) => <b key={i}>{i + 1}</b>)}</div><button type="button" className="run-btn peek15" onClick={() => setPeek(true)}>想好了，对答案</button></div>
      ) : (
        <div className="b-cols r fill back15">
          <div className="grid15" role="group" aria-label="十道题">{PAPER.map((_, i) => <button key={i} type="button" aria-pressed={i === seen} className={`${picks[i] === PAPER[i].a ? "ok" : i in tags ? `tint-${CAUSES[tags[i]].tint} tagged` : "bad"}${i === seen ? " on" : ""}`} onClick={() => setLook(i)}>{i + 1}{flags.includes(i) ? <sup>?</sup> : null}</button>)}<p>用时 {clock}。格子的颜色，是你标的错法</p></div>
          <div className="b-stack why15"><p className="exam-stem">{PAPER[seen].q}</p><p className="right15"><b>{"ABCD"[PAPER[seen].a]}</b>{PAPER[seen].o[PAPER[seen].a]}</p><p className="b-text">{PAPER[seen].why}</p>
            {wrong.includes(seen) && <div className="tag15" role="group" aria-label="哪种错法">{CAUSES.map((c, k) => <button key={c.name} type="button" disabled={done} aria-pressed={tags[seen] === k} className={`tint-${c.tint}${tags[seen] === k ? " on" : ""}`} onClick={() => setTags({ ...tags, [seen]: k })}>{c.name}</button>)}</div>}</div>
        </div>)}
      {over && !pre && !done && <button type="button" className="run-btn end15" onClick={() => submit(wrong.every((i) => i in tags) ? "correct" : "other")}>错因标好了</button>}
      {outcome && <TeacherReply practiceId="stage-test-one" outcome={outcome} />}
    </Frame>
  );
}

/* ───────────── 16 · 半小时怎么补 ───────────── */

const PLAN: { n: number; t: string }[] = [{ n: 10, t: "把表补完整" }, { n: 15, t: "补最多的那一类" }, { n: 5, t: "不确定的，再想一遍" }];

function Fix() {
  const step = useStep("fix");
  useStore();
  const { isClassroom } = useLesson();
  const counts = [0, 1, 2].map((k) => store.wrong.filter((i) => store.tags[i] === k).length);
  const most = counts.some((c) => c > 0) ? counts.indexOf(Math.max(...counts)) : null;
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 1 && step <= 3 ? step - 1 : most ?? 0);
  const total = Math.max(1, ...counts);
  const note = !store.done ? "做完十道，这里会数给你" : store.wrong.length === 0 ? "没有错题。挑两道最没把握的，写下怎么排除另外三个。" : `不确定的标记：${store.flags.length} 个`;
  const cures = ["把错题重读一遍，圈出限定词，再自己想一遍答案。", "回到那一天重听。听完不看解析，把这道题自己重做一遍。", "拆好人脸。每道错题写一句：它为什么好听，为什么治不了病。"];
  return (
    <Frame slideId="fix" eyebrow="对完答案以后" title="哪一类最多，补哪一类" compact>
      <div className="b-cols top fix15">
        <div className="b-ink bars15"><p className="b-small">你的错因表，数一数</p>{CAUSES.map((c, k) => <button key={c.name} type="button" aria-pressed={at === k} className={`tint-${c.tint}${at === k ? " on" : ""}`} onClick={() => setMine(k)}><span>{c.name}</span><u><i style={{ width: `${(counts[k] / total) * 100}%` }} /></u><b>{counts[k]}</b></button>)}<p className="say15 dk">{note}</p></div>
        <div className={`b-wash cure15 tint-${CAUSES[at].tint}`} key={at}><strong>{CAUSES[at].name}最多</strong><p>{cures[at]}</p></div>
      </div>
      <div className={`plan15 ${show(step, 4)}`} role="group" aria-label="半小时">{PLAN.map((p) => <div key={p.t} style={{ flex: p.n }}><b>{p.n} 分钟</b><span>{p.t}</span></div>)}</div>
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个容易卡的地方" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "我对了几道？", title: "先问：错在哪一种", fix: "同样错三道，可能是三种病，药不一样。", tint: "sky" },
      { say: "这题也太绕了", title: "先假设自己漏看", fix: "回去再读一遍，常常能找到那个漏掉的词。", tint: "sunshine" },
      { say: "表填完，合上本子", title: "拿去补，别压抽屉", fix: "哪一类最多，今天或明天就安排去补它。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Course quiz（Claude 101）", href: "https://academy.claude.com/courses/claude-101/certificate-of-completion", length: "8 分钟" }} title="带着这张表走"
    keeps={[
      { big: "先读问句", text: "圈限定词，自己先想，再看选项", tint: "sky" },
      { big: "记错法", text: "没读懂、概念混、被带偏", tint: "coral" },
      { big: "补最多的", text: "补病根，不再刷一堆新题", tint: "sunshine" }
    ]}
    next="一份调研，从老板一句话，走到能交出去。"
    watch={{ title: "Lesson 3B: Capabilities & limitations", why: "域二错得多？换个人讲，也许就通了。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=W5cga7xipRI", length: "7 分 20 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>十五道题<br />一张空表</>} lead="前三个域的阶段测试" orbit={["哪里虚？", "先圈词", "一行一错", "自己想"]} art={<CoverArt />} />,
  <Clock />, <Steps />, <Walk />, <Faces1 />, <Faces2 />, <Symptom />, <Stakes />, <Where />, <Size />, <Three />, <Table />, <Unsure />, <Check />, <Practice />, <Fix />, <Pitfalls />, <Close />
]);
