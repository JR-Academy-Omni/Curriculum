import { useState } from "react";

// Day 27 · 政策缺口还是培训缺口. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Sorter, Switch, type Tint } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The front desk: a wall that may or may not carry the sign, and someone new behind the counter. */
const Lobby = ({ signs, mood = "puzzled" }: { signs: 0 | 1 | 2; mood?: "puzzled" | "glad" }) => (
  <svg className="lobby27" viewBox="0 0 640 420" aria-hidden>
    <rect className="wall" width="640" height="420" rx="36" /><path className="floor" d="M0 340h640v44a36 36 0 0 1-36 36H36a36 36 0 0 1-36-36z" />
    <rect className="door" x="452" y="84" width="142" height="256" rx="12" /><circle className="knob" cx="476" cy="216" r="9" />
    {signs === 0 && <rect className="gap" x="60" y="54" width="270" height="92" rx="16" />}
    {signs > 0 && <g className={`sign${signs === 2 ? " small" : ""}`}><rect x={signs === 2 ? 34 : 60} y={signs === 2 ? 60 : 54} width={signs === 2 ? 196 : 270} height={signs === 2 ? 76 : 92} rx="14" /><text x={signs === 2 ? 132 : 195} y={signs === 2 ? 108 : 113} textAnchor="middle">访客必须登记</text></g>}
    {signs === 2 && <g className="sign small two"><rect x="244" y="60" width="196" height="76" rx="14" /><text x="342" y="108" textAnchor="middle">访客必须登记</text></g>}
    <path className="body" d="M166 350c0-62 28-92 70-92s70 30 70 92z" /><circle className="face" cx="236" cy="218" r="44" /><path className="hair" d="M192 214c-2-38 18-56 44-56s46 18 44 56c-18-4-30-14-36-24-10 14-28 22-52 24z" />
    <circle className="ink" cx="221" cy="222" r="5" /><circle className="ink" cx="251" cy="222" r="5" /><path className="mouth" d={mood === "glad" ? "M220 238q16 16 32 0" : "M224 244h24"} />
    <rect className="desk" x="110" y="298" width="268" height="84" rx="14" /><rect className="book" x="150" y="284" width="72" height="16" rx="5" />
  </svg>
);

const CoverArt = () => (
  <div className="cover27" data-noclip>
    <header>部门大群</header>
    <p className="msg27"><b>项目经理</b>上周的复盘会，Claude 总结好了，大家看看</p>
    <p className="file27"><strong>复盘总结</strong><span>里面有每位同事的绩效评语</span></p>
    <i>已经发出去了</i>
  </div>
);

/* ───────────── 1 · 三堆 ───────────── */

const Kinds = () => (
  <Frame slideId="kinds" eyebrow="先归类" title="这件事，算哪一堆？" compact>
    <Sorter className="kinds27" end="分好了。一件事可以挂在两堆里，先挑最贴的。"
      items={[
        { text: "手册禁止外传评语，项目经理发进了大群", box: "vio", why: "手册写着，他没照做：违规。也伤了被点评的同事，所以说一件事可以挂两堆。", hint: "对着条文，能指出是哪一条没照做吗？" },
        { text: "AI 给简历打分，毕业早的人总排在后头", box: "eth", why: "没人违反哪一条，一类人却吃了亏：偏见，归伦理风险。", hint: "这里没有哪条规定被违反，看看谁吃了亏。" },
        { text: "给客户的方案用了 AI，客户还以为全是人写的", box: "eth", why: "该说的没说，是不透明，归伦理风险。", hint: "它问的是对人公不公平、透明不透明。" },
        { text: "竞品数字没核就写进简报，被问住，他说是 AI 写的", box: "dil", why: "交出去的东西没管到底：没尽责。", hint: "错出在交出去之前少了哪一步？" },
        { text: "把客户保密资料原样传给 Claude，规定明令禁止", box: "vio", why: "白纸黑字写着，他没照做：违规。", hint: "规定写了，他没做。想想是哪一堆。" }
      ]}
      boxes={[{ id: "vio", name: "违规", note: "规定写了，没照做", tint: "coral" }, { id: "eth", name: "伦理风险", note: "偏见、不透明", tint: "sunshine" }, { id: "dil", name: "没尽责", note: "交出去，没管到底", tint: "sky" }]} />
  </Frame>
);

/* ───────────── 2 · 代理信息 ───────────── */

const CV = [{ k: "姓名", v: "梁志强", at: 1 }, { k: "年龄", v: "49", at: 1 }, { k: "毕业", v: "1999 年", at: 99 }, { k: "做过", v: "管过 12 人的客服组", at: 99 }];

function Proxy() {
  const step = useStep("proxy");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<string, boolean>>({});
  const off = (k: string, at: number) => mine[k] ?? (isClassroom && step >= at);
  const flip = (k: string, at: number) => setMine({ ...mine, [k]: !off(k, at) });
  const [name, age, year, work] = CV.map((c) => off(c.k, c.at)); const photo = off("照片", 1);
  const sees = [!name && "是位先生", !photo && "长什么样", !age && "49 岁", age && !year && "快 50 了", !work && "带过团队"].filter(Boolean) as string[];
  const say = work ? "这条要留！不然看什么？" : !age || !name || !photo ? "用不着的，点一下涂掉" : !year ? "年龄涂了，它还是算出来了！" : "剩下的，才是你要看的";
  return (
    <Frame slideId="proxy" eyebrow="偏见，最会躲" title="它猜得出他多大吗？" tone="night">
      <div className="b-cols cv27">
        <div className="paper27"><button type="button" className={`photo${photo ? " off" : ""}`} aria-pressed={photo} aria-label="照片" onClick={() => flip("照片", 1)}><svg viewBox="0 0 100 120" aria-hidden><path className="coat" d="M8 120c0-34 18-48 42-48s42 14 42 48z" /><circle className="face" cx="50" cy="46" r="26" /><path className="hair" d="M24 44c0-22 12-30 26-30s26 8 26 30c-16-2-34-4-52 0z" /></svg></button>
          <div className="rows">{CV.map((c, i) => <button key={c.k} type="button" aria-pressed={[name, age, year, work][i]} className={[name, age, year, work][i] ? "off" : ""} onClick={() => flip(c.k, c.at)}><b>{c.k}</b><span>{c.v}</span></button>)}</div></div>
        <div className="b-stack" role="status"><p className="b-mid">它看得出：</p><div className="sees27">{sees.map((s) => <span key={s} className={s === "快 50 了" ? "hot" : s === "带过团队" ? "good" : ""}>{s}</span>)}</div><p className="b-big">{say}</p><p className={`b-mid ${show(step, 4)}`}>打分的人没使坏，<span className="marker">吃亏的却是真人</span></p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 拿掉哪些 ───────────── */

const PIECES = [
  { k: "姓名", drop: true, why: "跟岗位要的本事无关" }, { k: "照片", drop: true, why: "跟岗位要的本事无关" }, { k: "年龄", drop: true, why: "跟岗位要的本事无关" },
  { k: "毕业年份", drop: true, why: "一减就是岁数，在替年龄传话" }, { k: "头衔“资深”", drop: true, why: "它在暗暗说年纪，要看具体做过什么" },
  { k: "活动执行经验几年", drop: false, why: "岗位要求五年以上，这条得留" }, { k: "做过的活动和结果", drop: false, why: "这才是要看的东西" }
];

function Fixes() {
  const step = useStep("fixes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const gone = mine ?? (isClassroom ? [0, 1, 2, 3, 4] : []);
  const toggle = (i: number) => setMine(gone.includes(i) ? gone.filter((x) => x !== i) : [...gone, i]);
  const wrong = gone.find((i) => !PIECES[i].drop);
  const clean = wrong === undefined && PIECES.every((p, i) => !p.drop || gone.includes(i));
  return (
    <Frame slideId="fixes" eyebrow="两百份简历，怎么筛" title="哪些信息该拿掉？" compact>
      <div className="b-cols top fix27">
        <div className="pieces27" role="group" aria-label="简历里的信息">{PIECES.map((p, i) => <button key={p.k} type="button" aria-pressed={gone.includes(i)} className={gone.includes(i) ? (p.drop ? "gone" : "bad") : ""} onClick={() => toggle(i)}>{p.k}</button>)}</div>
        <div className="b-stack">
          <p className="b-mid" role="status">{wrong !== undefined ? `“${PIECES[wrong].k}”别拿掉：${PIECES[wrong].why}` : clean ? "无关的都拿掉了，留下的都跟岗位有关" : "点一下，把跟岗位无关的拿掉"}</p>
          <div className={`ruler27 ${show(step, 2)}`}><strong>同一把尺子</strong><p>活动执行经验：五年以上</p><p>做过哪些活动，负责什么，结果如何</p><small>每份简历都按这两条打分，再抽查排前面和后面的各几份</small></div>
          <p className={`b-mid ${show(step, 3)}`}>名单只是草稿，<span className="marker">谁进面试，招聘负责人定</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 说不说 ───────────── */

const Tell = () => (
  <Frame slideId="tell" eyebrow="透明 · transparency" title="这样做，对不对？" compact>
    <div className="tell27"><Judge yes="对" no="不对" items={[
      { say: "宣传图改了两天，审批单上“用了 AI”那一栏可以空着", truth: false, why: "规定问的是有没有用 AI，没问改了多少。用了就写。" },
      { say: "规定没提要不要说明，那就自己定一条，照着办", truth: false, why: "别自己编一条，也别装没这回事。去问负责人，等答复时多说一句更稳妥。" },
      { say: "规定要求对外方案注明用了 AI，就写在规定指定的地方", truth: true, why: "规定怎么写，就怎么做。" }
    ]} /></div>
  </Frame>
);

/* ───────────── 5 · 谁交谁负责 ───────────── */

const CHECKS = ["找到出处", "看清是哪一季", "分清用户数还是收入"];
const FOURD: [string, string, Tint][] = [["Delegation", "决定交什么活", "sky"], ["Description", "把活交代清楚", "mint"], ["Discernment", "判断交回来的靠不靠谱", "sunshine"], ["Diligence", "对结果负责到底", "coral"]];

function Owner() {
  const step = useStep("owner");
  const { isClassroom } = useLesson();
  const [ticks, setTicks] = useState<number[]>([]);
  const [sent, setSent] = useState<boolean | null>(null);
  const tick = (i: number) => ticks.includes(i) || (isClassroom && step >= 2);
  const all = CHECKS.every((_, i) => tick(i));
  const out = sent ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="owner" eyebrow="Diligence · 尽责" title="交出去之前，少了哪一步？" compact>
      <div className="b-cols top own27">
        <div className="b-stack">
          <div className="draft27"><i>竞品简报，Claude 起草</i><p>某竞品上季度用户增长三成</p></div>
          <div className="ticks27" role="group" aria-label="交出去之前核对">{CHECKS.map((c, i) => <button key={c} type="button" aria-pressed={tick(i)} className={tick(i) ? "on" : ""} onClick={() => setTicks(tick(i) ? ticks.filter((x) => x !== i) : [...ticks, i])}>{tick(i) ? "✓ " : ""}{c}</button>)}</div>
          <button type="button" className="run-btn" onClick={() => setSent(!out)}>{out ? "收回来" : "交给老板"}</button>
          <p className={`end27 ${out ? (all ? "ok" : "cold") : ""}`} role="status">{out ? (all ? "核实过了，被问到也答得上" : "对面一句“这个数哪来的”，会议室安静了") : "先核对，还是先交？"}</p>
        </div>
        <div className="b-stack">
          <div className="d4-27" role="group" aria-label="四个词">{FOURD.map(([en, zh, t], i) => <p key={en} className={`tint-${t} ${show(step, 4)}${i === 3 ? " last" : ""}`}><b>{en}</b>{zh}</p>)}</div>
          <p className={`b-mid ${show(step, 5)}`}>前三个做得再漂亮，<span className="marker">最后一个没做，错还在你手上</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 已经发生了 ───────────── */

const AFTER: { t: string; d: string; tint: Tint; at: number }[] = [
  { t: "止住", d: "把消息撤回，请看到的人先别转发、别截图", tint: "mint", at: 1 },
  { t: "上报", d: "按流程写清：什么事、什么时候、哪个群、大概多少人看到", tint: "sky", at: 2 },
  { t: "补救", d: "要不要跟被点评的同事打招呼，交给负责的人定", tint: "sunshine", at: 2 },
  { t: "悄悄删掉", d: "群里的人已经读过了，没人知道出过事，也就没人去补", tint: "coral", at: 3 }
];

function Happened() {
  const step = useStep("happened");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= AFTER[i].at);
  return (
    <Frame slideId="happened" eyebrow="已经发出去了" title="现在能做的三件事" compact>
      <div className="b-four after27" role="group" aria-label="发出去以后">{AFTER.map((a, i) => (
        <button key={a.t} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${a.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{a.t}</strong>{on(i) ? <span>{a.d}</span> : <i>点开</i>}{i === 3 && on(i) && <em>最糟的一种</em>}</button>
      ))}</div>
      <At slide="happened" at={4} className="b-moral">你不用当调查员：是故意还是疏忽，该不该处分，<span className="marker">公司的人来定</span></At>
    </Frame>
  );
}

/* ───────────── 7 · 岔路口 ───────────── */

function Fork() {
  const step = useStep("fork");
  const { isClassroom } = useLesson();
  const auto = !isClassroom || step < 2 ? { has: true, act: "" } : step < 3 ? { has: true, act: "train" } : step < 4 ? { has: false, act: "rule" } : { has: true, act: "rule" };
  const [mine, setMine] = useState<{ has: boolean; act: string } | null>(null);
  const { has, act } = mine ?? auto;
  const right = act && (act === "train") === has;
  const line = !act ? (has ? "牌子在，她没看见" : "墙上空空的，从来没定过") : has ? (right ? "看见了！再把牌子挪到台前" : "又写一块，她还是没看见") : right ? "找管事的定下来，这才有牌子" : "培训什么？墙上什么都没有";
  return (
    <Frame slideId="fork" eyebrow="最容易选反的一步" title="抬头看看，牌子在不在？">
      <div className="b-cols l sign27">
        <Lobby signs={has ? (act === "rule" ? 2 : 1) : act === "rule" ? 1 : 0} mood={right ? "glad" : "puzzled"} />
        <div className="b-stack">
          <div className="b-switch" role="group" aria-label="门口">{[true, false].map((h) => <button key={String(h)} type="button" aria-pressed={has === h} className={has === h ? "on" : ""} onClick={() => setMine({ has: h, act: "" })}>{h ? "有牌子" : "没牌子"}</button>)}</div>
          <div className="do27" role="group" aria-label="怎么改">{[{ id: "train", t: "去培训" }, { id: "rule", t: "去定规矩" }].map((a) => <button key={a.id} type="button" aria-pressed={act === a.id} className={act === a.id ? (right ? "good" : "bad") : ""} onClick={() => setMine({ has, act: a.id })}>{a.t}</button>)}</div>
          <p className="b-big" role="status">{line}</p>
          <p className="b-mid name27">{right ? <span className="marker">{has ? "培训缺口" : "政策缺口"}</span> : ""}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · 写了，写不清 ───────────── */

const DOCS = [{ k: "AI 使用规定", v: "涉及客户的内容，要谨慎使用。", tint: "sky" }, { k: "员工手册", v: "客户资料，一律不得外传。", tint: "sunshine" }];
const WAYS = [
  { k: "自己挑个解释", say: "挑错了，就是你的责任，两份文件还是在打架。", ok: false },
  { k: "问问 Claude", say: "它没有公司的规定原文，也不是定规矩的人。", ok: false },
  { k: "找规定的负责人", say: "对。请他说清楚，澄清之前，按更严的那份办。", ok: true }
];

function Vague() {
  const step = useStep("vague");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 2 ? 2 : null);
  return (
    <Frame slideId="vague" eyebrow="规定有，却写不清" title="两份文件，打架了" compact>
      <div className="docs27">{DOCS.map((d, i) => <div key={d.k} className={`tint-${d.tint} ${show(step, 1)}`}><i>{d.k}</i><p>{d.v}</p></div>)}</div>
      <p className={`b-mid ask27 ${show(step, 1)}`}>把客户的名字贴进 Claude，到底算不算？你怎么办？</p>
      <div className="b-three ways27" role="group" aria-label="怎么办">{WAYS.map((w, i) => <button key={w.k} type="button" aria-pressed={at === i} className={at === i ? (w.ok ? "ok" : "no") : ""} onClick={() => setMine(i)}>{w.k}</button>)}</div>
      <p className="end27" role="status">{at !== null ? WAYS[at].say : "点一个，看看会怎样"}</p>
      <At slide="vague" at={3} className="b-mid">澄清以后，多半要把那一条改写，<span className="marker">回到政策那一头</span></At>
    </Frame>
  );
}

/* ───────────── 9 · 没有规定 ───────────── */

const GAPWAY = [
  { id: "stop", t: "先停下来", say: "离职面谈记录先不整理，等负责人定了规矩再动手。", ok: true },
  { id: "care", t: "按最谨慎的做", say: "先把名字和细节拿掉，再整理。只做最小的那一步。", ok: true },
  { id: "ask", t: "问 Claude 能不能用", say: "它只看得到你贴的那几句，回答再有把握，也替代不了公司的决定。", ok: false }
] as const;

function NoRule() {
  const step = useStep("norule");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<(typeof GAPWAY)[number]["id"] | null>(null);
  const now = mine ?? (isClassroom ? (["stop", "stop", "care", "ask"] as const)[Math.min(step, 3)] : "stop");
  const way = GAPWAY.find((g) => g.id === now)!;
  return (
    <Frame slideId="norule" eyebrow="规定还没有的这段时间" title="实习生想整理离职面谈记录" compact>
      <p className="b-me ask26x">规定没提这件事。你怎么做？</p>
      <Switch label="三种做法" value={now} onChange={setMine} options={GAPWAY.map((g) => ({ id: g.id, text: g.t }))} />
      <div className={`gapcard27 ${way.ok ? "tint-mint" : "tint-coral"}`} key={now} role="status"><b>{way.ok ? "稳妥" : "不行"}</b><p>{way.say}</p></div>
      <div className={`note27 ${show(step, 2)}`}><i>写给负责人的一份</i><p>想怎么用　·　为什么先停　·　为什么这样谨慎</p></div>
    </Frame>
  );
}

/* ───────────── 10 · 演示 ───────────── */

const BOOKS = [{ k: "AI 使用规定", v: "不得上传客户保密资料。", w: "没提员工", tint: "sky" }, { k: "员工手册", v: "第 12 条：绩效评语，只给本人和主管看。", w: "找到了！", tint: "coral" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [0, 3][i]);
  const found = open(1);
  const verdict = found && (!isClassroom || mine.includes(1) || step >= 4);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="我只贴了一份规定" compact>
      <div className="b-cols r shelf27">
        <div className="b-stack"><p className={`b-me ${show(step, 1)}`}>大群这件事，算哪一类？政策缺口还是培训缺口？纠正动作每条要有负责人。</p><p className={`b-ai ${show(step, 2)}${verdict ? " struck" : ""}`}>规定只管客户资料，没提员工的绩效信息，是政策缺口。建议补进规定。</p>
          <div className={`flip27 ${verdict ? "tint-mint" : "tint-sunshine"}`} role="status" key={String(verdict)}><b>{verdict ? "培训缺口" : "政策缺口？"}</b><span>{verdict ? "不缺规定，是项目经理不知道。第 12 条放到 AI 规定的入口，再提醒大家" : found ? "规定是有的，只是在另一本里" : open(0) ? "只贴了这一份，公司的规定就这一份吗？" : "先翻翻规定"}</span></div>
          <At slide="demo" at={5} className="b-mid">Claude 只看得到你贴的，<span className="marker">有没有规定，你自己回原文找</span></At></div>
        <div className="books27" role="group" aria-label="公司的两份规定">{BOOKS.map((b, i) => <button key={b.k} type="button" aria-pressed={open(i)} className={`tint-${b.tint}${open(i) ? " open" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}><strong>{b.k}</strong>{open(i) ? <span>{b.v}<em>{b.w}</em></span> : <i>翻开</i>}</button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · 把空话改成动作 ───────────── */

const SQUAD = [{ w: "人事经理", d: "本周五前，把手册第 12 条抄进 AI 使用规定的第一页", at: 2 }, { w: "项目经理", d: "今天撤回消息，把发送范围写给人事", at: 2 }, { w: "部门主管", d: "下周一的例会上，把第 12 条读一遍", at: 3 }];

function Action() {
  const step = useStep("action");
  const [v, setV] = useState({ who: "", what: "", where: "" });
  const t = (k: keyof typeof v) => v[k].trim();
  const full = t("who").length >= 2 && t("what").length >= 3 && t("where").length >= 2;
  const hollow = /^(加强|提高|注意|重视|小心|强化|做好|落实)/.test(t("what"));
  const line = full ? (hollow ? "“加强、提高、重视”还是空话，换成一个能看见的动作" : "有人、有动作、有地方，别人拿着就能照做") : "三格都填上，看看它还是不是空话";
  const field = (k: keyof typeof v, label: string, hint: string) => <label className="line27"><b>{label}</b><input value={v[k]} placeholder={hint} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>;
  return (
    <Frame slideId="action" eyebrow="纠正动作" title="谁、做什么、放在哪" compact>
      <div className="b-cols top act27">
        <div className="b-stack">
          <p className={`hollow27 ${show(step, 1)}`}><i>空话</i>提高大家对 AI 规定的重视</p>
          <div className={`b-stack ${show(step, 4)}`}>{field("who", "谁", "比如：人事经理")}{field("what", "做什么", "一个能看见的动作")}{field("where", "放在哪里、什么时候", "比如：入职材料第一页")}
            <p className={`end27 ${full && !hollow ? "ok" : ""}`} role="status">{line}</p></div>
        </div>
        <div className="rows27" aria-label="大群这件事的纠正动作">{SQUAD.map((r) => <p key={r.w} className={show(step, r.at)}><b>{r.w}</b>{r.d}</p>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="page-48" title="写在第 48 页"
    scene={<div className="b-quote tint-sky book27"><div><em>第 48 页</em>AI 翻译的通知，发之前请懂的人看一遍。</div><footer>三个新同事：<br />“有这条？没听说过呀。”</footer></div>}
    en="What should the agency do next?" zh="旅行社下一步该做什么？"
    options={[
      { en: "Write a new policy on AI translation and announce it.", zh: "写一份 AI 翻译的新规定，发公告。", outcome: "wrong:new" },
      { en: "Explain the rule, and put it where notices are sent.", zh: "讲清这条规定，放到发通知的地方。", outcome: "correct" },
      { en: "Stop using AI for translation across the whole company.", zh: "全公司别再用 AI 翻译了。", outcome: "wrong:ban" },
      { en: "Tell the three of them to be more careful from now on.", zh: "叫三个人以后小心一点。", outcome: "wrong:care" }
    ]} />
);

/* ───────────── 13 · 逐项看 ───────────── */

const OPTS = [
  { en: "Write a new policy on AI translation and announce it.", zh: "写一份 AI 翻译的新规定，发公告。", why: "补错了缺口：规定已经有了", ok: false, at: 1 },
  { en: "Explain the rule, and put it where notices are sent.", zh: "讲清这条规定，放到发通知的地方。", why: "规定在第 48 页，人不知道，补的是培训", ok: true, at: 0 },
  { en: "Stop using AI for translation across the whole company.", zh: "全公司别再用 AI 翻译了。", why: "没对上问题：出错的是没人看一遍", ok: false, at: 2 },
  { en: "Tell the three of them to be more careful from now on.", zh: "叫三个人以后小心一点。", why: "没有动作：谁来做，做什么", ok: false, at: 3 }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="exam" eyebrow="刚才那道题" title="四个选项，逐个看" compact>
      <div className="pickrow27" role="group" aria-label="四个选项">{OPTS.map((o, i) => {
        const on = mine.includes(i) || (isClassroom && step >= o.at);
        return <button key={o.en} type="button" aria-pressed={on} className={on ? (o.ok ? "ok" : "no") : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{"ABCD"[i]}</b><span>{o.en}<small>{o.zh}</small></span>{on && <em>{o.why}</em>}</button>;
      })}</div>
      <At slide="exam" at={4} className="tags27">{["补错了缺口", "没对上问题", "没有动作"].map((x) => <span key={x}>{x}</span>)}<p>逐项问一遍，比凭感觉挑稳</p></At>
    </Frame>
  );
}

/* ───────────── 14 · 英文题干 ───────────── */

const EOPT = [
  { en: "Remind staff through training and post the policy where they will see it.", zh: "通过培训提醒员工，把规定放在他们看得到的地方。", no: "推荐信没写进规定，培训只能讲课程和研究数据那部分", yes: "规定有，讲师不知道：补的是培训" },
  { en: "Ask the department head to write a rule for recommendation letters, and hold off until then.", zh: "请系主任为推荐信定一条规定，在此之前先不这样用。", no: "规定没有，该由系主任补上，补好之前先别这样用", yes: "规定已经有了，再写一条就重复了" },
  { en: "Tell the lecturer to be more careful next time.", zh: "叫讲师下次小心一点。", no: "没有动作：谁来做，做什么", yes: "没有动作：谁来做，做什么" },
  { en: "Ask Claude to decide whether the policy applies.", zh: "让 Claude 判断这条规定适不适用。", no: "它没有系里的规定原文，替代不了决定", yes: "它没有系里的规定原文，替代不了决定" }
];
const RIGHT = { no: 1, yes: 0 } as const;

function English() {
  const step = useStep("english");
  const { isClassroom } = useLesson();
  const [variant, setVariant] = useState<"no" | "yes" | null>(null);
  const [marks, setMarks] = useState<string[]>([]);
  const [shown, setShown] = useState<string[]>([]);
  const v = variant ?? (isClassroom && step >= 4 ? "yes" : "no");
  const lit = (k: string) => marks.includes(k) || (isClassroom && step >= 1);
  const auto = (i: number) => isClassroom && (v === "no" ? (i === 1 && step >= 2) || (i === 0 && step >= 3) : (i === 0 || i === 1) && step >= 4);
  const open = (i: number) => shown.includes(`${v}${i}`) || auto(i);
  const mark = (k: string) => setMarks(marks.includes(k) ? marks.filter((x) => x !== k) : [...marks, k]);
  const clue = (k: string, text: string) => <button type="button" aria-pressed={lit(k)} className={`clue27${lit(k) ? " on" : ""}`} onClick={() => mark(k)}>{text}</button>;
  return (
    <Frame slideId="english" eyebrow="英文题干，圈线索" title="先圈词，再选" compact>
      <div className="eng27">
        <div className="stem27">
          <p>A university department’s AI policy covers coursework and research data. {clue("s", v === "no" ? "It does not mention recommendation letters." : "It requires grades to be removed before AI use.")} A lecturer drafts recommendation letters with Claude and pastes in each student’s grades. What is the {clue("q", "best action")}?</p>
          <small>一所大学的系里，AI 规定覆盖课程和研究数据。{v === "no" ? "规定没提推荐信。" : "规定要求先去掉成绩再用 AI。"}一位讲师用 Claude 写推荐信，把每个学生的成绩贴了进去。最好的做法是什么？</small>
          <Switch label="换一句话" value={v} onChange={setVariant} options={[{ id: "no", text: "规定没提推荐信" }, { id: "yes", text: "规定要求去掉成绩" }]} />
          <p className="read27" role="status">{lit("s") ? (v === "no" ? "does not mention：规定没有，想政策缺口" : "requires：规定有，想培训缺口") : "点一下题干里的线索句"}</p>
          <At slide="english" at={5} className="words27"><p><b>states · requires</b>规定有</p><p><b>does not mention · is silent</b>规定没有</p><p><b>unclear · conflicts</b>去问负责人</p></At>
        </div>
        <div className="picks27" role="group" aria-label="四个选项">{EOPT.map((o, i) => {
          const on = open(i); const ok = i === RIGHT[v];
          return <button key={o.en} type="button" aria-pressed={on} className={on ? (ok ? "ok" : "no") : ""} onClick={() => setShown([...new Set([...shown, `${v}${i}`])])}><b>{"ABCD"[i]}</b><span>{o.en}<small>{o.zh}</small></span>{on && <em>{ok ? "对。" : ""}{o[v]}</em>}</button>;
        })}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 四件事 ───────────── */

const KINDS: { name: string; tint: Tint }[] = [{ name: "违规", tint: "coral" }, { name: "偏见", tint: "sunshine" }, { name: "不透明", tint: "bubblegum" }, { name: "没尽责", tint: "sky" }];
const GAPS: { name: string; tint: Tint }[] = [{ name: "去培训", tint: "sky" }, { name: "去定规矩", tint: "mint" }];
const FOUR = [
  { s: "客户名单", t: "小陈把客户名单，原样传给了 Claude。", r: "有规定：先去掉名字和电话", ok: ["违规"], has: true, hint: "IT，把这条贴到上传页" },
  { s: "实习生简历", t: "Claude 给简历打完分，没人看，直接发了拒信。", r: "没规定：从没提过招聘", ok: ["偏见", "没尽责"], has: false, hint: "谁，做什么" },
  { s: "给客户的报告", t: "数字没核就发了。客户问起，她说是 AI 写的。", r: "有规定：对外数字，先对原始来源", ok: ["没尽责", "违规"], has: true, hint: "谁，做什么" },
  { s: "员工评价", t: "主管让 Claude 写评价，没告诉员工。", r: "没规定：翻遍了，没这一条", ok: ["不透明"], has: false, hint: "谁，做什么" }
];

function Practice() {
  const { outcome, revealed, submit } = usePractice("four-cases");
  const [rows, setRows] = useState(FOUR.map(() => ({ kind: "", gap: "", act: "" })));
  const [at, setAt] = useState(0);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const full = (i: number) => Boolean(rows[i].kind && rows[i].gap && rows[i].act.trim());
  const set = (x: Partial<(typeof rows)[0]>) => { setChanged(true); setRows(rows.map((r, i) => (i === at ? { ...r, ...x } : r))); };
  const left = rows.findIndex((_, i) => i !== at && !full(i));
  const all = rows.every((_, i) => full(i));
  const check = () => {
    setChanged(false);
    const acts = rows.map((r) => r.act.trim());
    submit(rows.some((r, i) => !FOUR[i].ok.includes(r.kind)) ? "wrong:kind" : rows.some((r, i) => FOUR[i].has && r.gap !== "去培训") ? "wrong:new" : rows.some((r, i) => !FOUR[i].has && r.gap !== "去定规矩") ? "wrong:train"
      : acts.some((a) => /^(大家|员工|公司|以后|要|请|需要)*(加强|提高|注意|小心|重视|谨慎)/.test(a)) ? "wrong:vague" : acts.some((a) => a.length < 6) ? "other" : "correct");
  };
  const f = FOUR[at]; const r = rows[at];
  const chips = (ask: string, key: "kind" | "gap", list: typeof KINDS) => <div className="b-choice" role="group" aria-label={ask}><b>{ask}</b><div>{list.map((o) => <button key={o.name} type="button" disabled={done} aria-pressed={r[key] === o.name} className={`tint-${o.tint}${r[key] === o.name ? " on" : ""}`} onClick={() => set({ [key]: o.name })}>{o.name}</button>)}</div></div>;
  return (
    <Frame slideId="practice" eyebrow="你来做" title="四件事，各往哪边走" compact>
      <div className="b-series four27">
        <div className="b-entry" key={at}>
          <p className="story27"><strong>{f.t}</strong><span className={f.has ? "has" : "none"}>{f.r}</span></p>
          {chips("出了什么问题", "kind", KINDS)}{chips("怎么改", "gap", GAPS)}
          <label className="b-line"><b>谁，做什么</b><textarea rows={1} value={r.act} disabled={done} placeholder={f.hint} onChange={(e) => set({ act: e.target.value })} /></label>
        </div>
        <div className="b-pile" role="group" aria-label="四件事">{FOUR.map((x, i) => <button key={x.s} type="button" aria-pressed={i === at} aria-label={x.s} className={`${full(i) ? `full tint-${rows[i].gap === "去培训" ? "sky" : "mint"}` : ""}${i === at ? " on" : ""}`} onClick={() => setAt(i)}><b>{full(i) ? "✓" : i + 1}</b><span>{x.s}</span>{full(i) && <em>{rows[i].gap}</em>}</button>)}</div>
      </div>
      <div className="b-series-end">
        {!done && (all || left < 0 ? <button type="button" className="run-btn" disabled={!all} onClick={check}>都分好了</button> : <button type="button" className="run-btn" disabled={!full(at)} onClick={() => setAt(left)}>下一件</button>)}
        {outcome && !changed && <TeacherReply practiceId="four-cases" outcome={outcome} />}
      </div>
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="听着都挺有道理" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "赶紧写份新规定！", title: "先看牌子在不在", fix: "在，就教会他，再挪到显眼的地方。", tint: "sky" as Tint },
      { say: "改掉就行，别说了", title: "按流程说出来", fix: "公司知道了，才补得上那个洞。", tint: "coral" as Tint },
      { say: "我又没故意歧视", title: "多半都不是故意", fix: "是多给的信息在捣乱。拿走它，再让人来看。", tint: "sunshine" as Tint }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Data handling and your AI use policy", href: "https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy", length: "25 分钟" }} title="先抬头，看牌子"
    keeps={[
      { big: "先认类型", text: "违规、偏见、不透明、没尽责，一件事可以占两类", tint: "coral" },
      { big: "牌子在不在", text: "有，去培训；没有，去定规矩；含糊，问负责人", tint: "sky" },
      { big: "谁做什么", text: "写清谁、做什么、放在哪；谁交上去，谁负责", tint: "mint" }
    ]}
    next="坐下来，做一整套题"
    read={{ title: "Why does bias exist in AI models?", why: "偏见从哪儿来，四分钟讲明白。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models", length: "4 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>大群里的<br />那条消息</>} lead="出了事，先认类型，再看牌子在不在" orbit={["撤不回来了", "写规定！", "没听说过呀", "AI 写的嘛"]} art={<CoverArt />} />,
  <Kinds />, <Proxy />, <Fixes />, <Tell />, <Owner />, <Happened />, <Fork />, <Vague />, <NoRule />, <Demo />, <Action />,
  <Check />, <Exam />, <English />, <Practice />, <Pitfalls />, <Close />
]);
