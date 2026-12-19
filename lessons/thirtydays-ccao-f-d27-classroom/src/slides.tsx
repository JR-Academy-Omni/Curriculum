import { useState } from "react";

// Day 27 · 政策缺口还是培训缺口. One page per narration section, in the same order.

import { Ask, Cover, type Tint } from "./blocks";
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

/* ───────────── 2 · 盖章 ───────────── */

const CASES = [
  { t: "规定：先去掉名字", d: "他整份传了", stamp: "违规", line: "白纸黑字写着", tint: "coral" },
  { t: "给简历打分", d: "有一类人，总在后头", stamp: "偏见", line: "没人故意，也不公平", tint: "sunshine" },
  { t: "数字没核就发", d: "“那是 AI 写的呀”", stamp: "没尽责", line: "谁交上去，谁负责", tint: "sky" }
] as const;

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="three" eyebrow="先认一认" title="这是什么事？盖个章">
      <div className="slips27" role="group" aria-label="三张事故单">{CASES.map((c, i) => <button key={c.t} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{c.t}</strong><span>{c.d}</span>{on(i) ? <em className={`tint-${c.tint}`}>{c.stamp}</em> : <i>盖章</i>}<small>{on(i) ? c.line : ""}</small></button>)}</div>
      <p className={`b-moral ${show(step, 4)}`}>还有一种：规定要说用了 AI，你没说，叫<span className="marker">不透明</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 涂掉年纪 ───────────── */

const CV = [{ k: "姓名", v: "梁志强", at: 1 }, { k: "年龄", v: "49", at: 1 }, { k: "毕业", v: "1999 年", at: 2.5 }, { k: "做过", v: "管过 12 人的客服组", at: 99 }];

function Bias() {
  const step = useStep("bias");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<string, boolean>>({});
  const off = (k: string, at: number) => mine[k] ?? (isClassroom && step >= at);
  const flip = (k: string, at: number) => setMine({ ...mine, [k]: !off(k, at) });
  const [name, age, year, work] = CV.map((c) => off(c.k, c.at)); const photo = off("照片", 1);
  const sees = [!name && "是位先生", !photo && "长什么样", !age && "49 岁", age && !year && "快 50 了", !work && "带过团队"].filter(Boolean) as string[];
  const say = work ? "这条要留！不然看什么？" : !age || !name || !photo ? "用不着的，点一下涂掉" : !year ? "年龄涂了，它还是算出来了！" : "剩下的，才是你要看的";
  return (
    <Frame slideId="bias" eyebrow="偏见，最会躲" title="它猜得出他多大吗？" tone="night">
      <div className="b-cols cv27">
        <div className="paper27"><button type="button" className={`photo${photo ? " off" : ""}`} aria-pressed={photo} aria-label="照片" onClick={() => flip("照片", 1)}><svg viewBox="0 0 100 120" aria-hidden><path className="coat" d="M8 120c0-34 18-48 42-48s42 14 42 48z" /><circle className="face" cx="50" cy="46" r="26" /><path className="hair" d="M24 44c0-22 12-30 26-30s26 8 26 30c-16-2-34-4-52 0z" /></svg></button>
          <div className="rows">{CV.map((c, i) => <button key={c.k} type="button" aria-pressed={[name, age, year, work][i]} className={[name, age, year, work][i] ? "off" : ""} onClick={() => flip(c.k, c.at)}><b>{c.k}</b><span>{c.v}</span></button>)}</div></div>
        <div className="b-stack" role="status"><p className="b-mid">它看得出：</p><div className="sees27">{sees.map((s) => <span key={s} className={s === "快 50 了" ? "hot" : s === "带过团队" ? "good" : ""}>{s}</span>)}</div><p className="b-big">{say}</p><p className={`b-mid ${show(step, 4)}`}>它排的只是草稿，<span className="marker">谁进面试，人来定</span></p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 牌子 ───────────── */

function Sign() {
  const step = useStep("sign");
  const { isClassroom } = useLesson();
  const auto = !isClassroom || step < 1 ? { has: true, act: "" } : step < 2 ? { has: true, act: "train" } : step < 3 ? { has: false, act: "rule" } : step < 4 ? { has: true, act: "rule" } : { has: false, act: "rule" };
  const [mine, setMine] = useState<{ has: boolean; act: string } | null>(null);
  const { has, act } = mine ?? auto;
  const right = act && (act === "train") === has;
  const line = !act ? (has ? "牌子在，她没看见" : "墙上空空的，从来没定过") : has ? (right ? "看见了！再把牌子挪到台前" : "又写一块，她还是没看见") : right ? "找管事的定下来，这才有牌子" : "培训什么？墙上什么都没有";
  return (
    <Frame slideId="sign" eyebrow="最容易选反的一步" title="抬头看看，牌子在不在？">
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

/* ───────────── 5 · 提问 ───────────── */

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

/* ───────────── 6 · 翻规定 ───────────── */

const BOOKS = [{ k: "AI 使用规定", v: "不许上传客户保密资料。", w: "没提员工", tint: "sky" }, { k: "员工手册", v: "第 12 条：绩效评语，只给本人和主管看。", w: "找到了！", tint: "coral" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [1, 3][i]);
  const found = open(1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="绩效评语，发到了大群" compact>
      <div className="b-cols r shelf27">
        <div className="b-stack"><p className="b-me">规定贴给你了。这是缺规定，还是他不知道？</p><p className={`b-ai${found ? " struck" : ""}`}>规定只管客户资料，没提员工评价。是政策缺口。</p>
          <div className={`flip27 ${found ? "tint-mint" : "tint-sunshine"}`} role="status" key={String(found)}><b>{found ? "培训缺口" : "政策缺口？"}</b><span>{found ? "人事把第 12 条，搬到 AI 规定第一页" : open(0) ? "公司的规定，就这一份吗？" : "先翻翻规定"}</span></div></div>
        <div className="books27" role="group" aria-label="公司的两份规定">{BOOKS.map((b, i) => <button key={b.k} type="button" aria-pressed={open(i)} className={`tint-${b.tint}${open(i) ? " open" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}><strong>{b.k}</strong>{open(i) ? <span>{b.v}<em>{b.w}</em></span> : <i>翻开</i>}</button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 四件事 ───────────── */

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
  <Wrap title="先抬头，看牌子"
    keeps={[
      { big: "有牌子", text: "教会他，把牌子挪到眼前", tint: "sky" },
      { big: "没牌子", text: "找管事的人，定一条", tint: "mint" },
      { big: "谁交谁负责", text: "已经违规的，按流程说出来", tint: "coral" }
    ]}
    next="坐下来，做一整套题"
    read={{ title: "Why does bias exist in AI models?", why: "偏见从哪儿来，四分钟讲明白。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models", length: "4 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>牌子，<br />挂了吗？</>} lead="出了事，先别急着写规定" orbit={["谁让他进来的", "写规定！", "没听说过呀", "AI 写的嘛"]} art={<div className="cover27"><Lobby signs={1} /><b>你找谁？</b></div>} />,
  <Three />, <Bias />, <Sign />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
