import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 18 · LLM-as-judge 的偏差. One slide per narration section, same ids and order.

const Judge = ({ lean = 0 }: { lean?: number }) => (
  <svg className="judge18" viewBox="0 0 220 190" aria-hidden>
    <path d="M110 34V150M66 172h88" /><g style={{ rotate: `${lean}deg` }}><path d="M34 52H186" /><path d="M34 52l-22 52h44zM186 52l-22 52h44z" className="pan" /></g><circle cx="110" cy="34" r="17" />
  </svg>
);

const WelcomeSlide = () => (
  <Cover title={<>请来的评委，<br />自己也偏心</>} lead="下课的时候，你看一张打分表，就能说出评委偏在哪儿。" chips={["四种偏心", "当一回侦探"]}
    orbit={[{ text: "坐前面的" }, { text: "写得长的" }, { text: "自己人" }, { text: "换版本了" }, { text: "4.2 分" }, { text: "抽 50 条" }]}>
    <div className="hero18"><Judge lean={-11} /><p><b>评委</b>“左边好！”</p><p><b>真人</b>“……差不多吧？”</p></div></Cover>
);

/* ───────────── position ───────────── */

function PositionSlide() {
  const step = useStep("position");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const [seen, setSeen] = useState(0);
  const swap = mine ?? (isClassroom && step >= 1);
  const both = seen >= 1 || step >= 2;
  const cards = swap ? ["新版", "旧版"] : ["旧版", "新版"];
  return (
    <Frame slideId="position" eyebrow="讲解 · 位置偏差" title="换个座位，它就改主意了">
      <div className="seats18">{cards.map((c, i) => <div key={c} className={`${i === 0 ? "pick" : ""} ${c === "新版" ? "new" : ""}`}><small>{i === 0 ? "坐前面" : "坐后面"}</small><b>{c}回复</b>{i === 0 && <em key={String(swap)} className="pop">评委：这个好</em>}</div>)}</div>
      <div className="bar"><p aria-live="polite">{swap ? "换了座位，它又选了前面那个" : "它选了坐在前面的"}</p><button type="button" className="run-btn" onClick={() => { setMine(!swap); setSeen((s) => s + 1); }}>让它们换座位</button></div>
      <div className={`twice18 ${show(both ? 1 : 0, 1)}`}><span>正着评：旧版</span><span>反着评：新版</span><b>两次不一样，算平局</b></div>
    </Frame>
  );
}

/* ───────────── length ───────────── */

const PAD = ["快递明天上午十点前到。", "亲爱的顾客您好，非常感谢您的咨询！", "我们一直重视您的每一次体验，也理解您的心情。", "另外，建议您开启消息提醒，还可以看看我们的新品。", "总结一下：以上就是关于您问题的全部说明，祝您愉快！"];
function LengthSlide() {
  const step = useStep("length");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? (step === 0 ? 0 : 4) : 4);
  const judge = [3, 3.5, 4, 4.5, 5][n]; const human = [5, 4.5, 4, 3, 2.5][n];
  return (
    <Frame slideId="length" eyebrow="讲解 · 啰嗦偏差" title="写得长，就是写得好？">
      <div className="two wordy18"><div className="reply18"><small>客人问：我的快递什么时候到？</small>{n > 0 && PAD.slice(1, Math.min(n + 1, 4)).map((p) => <p key={p} className="pad pop">{p}</p>)}<p className="gold">{PAD[0]}</p>{n > 3 && <p className="pad pop">{PAD[4]}</p>}</div>
        <div><div className="bars18"><div><b>评委</b><i><em style={{ height: `${judge * 20}%` }}>{judge}</em></i></div><div className="man"><b>真人</b><i><em style={{ height: `${human * 20}%` }}>{human}</em></i></div></div><Slide label="加点客套" min={0} max={4} step={1} value={n} onChange={setMine} ends={["就一句", "写满三段"]} /></div></div>
      <p className={`foot-line ${show(step, 3)}`}>标准里写清：解决问题加分，废话扣分</p>
    </Frame>
  );
}

/* ───────────── self ───────────── */

const WHO = [{ id: "a", text: "模型甲当评委", pick: 0 }, { id: "b", text: "模型乙当评委", pick: 1 }, { id: "man", text: "请真人看", pick: -1 }];
function SelfSlide() {
  const step = useStep("self");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const w = WHO.find((x) => x.id === (mine ?? (isClassroom && step === 0 ? "a" : "man")))!;
  return (
    <Frame slideId="self" eyebrow="讲解 · 自我偏好" title="选手兼职，当裁判？" tone="night">
      <Pills label="谁来评" value={w.id} onPick={setMine} options={WHO.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="ring18"><div className={`fighter tone-sky ${w.pick === 0 ? "win" : ""}`}><Icon name="chat" /><b>甲写的回复</b><small>{w.pick === 0 ? "“这个味儿，对！”" : ""}</small></div><div className="mid18"><Judge lean={w.pick === 0 ? -14 : w.pick === 1 ? 14 : 0} /><p aria-live="polite">{w.pick < 0 ? "真人：差不多好" : "评委选了自己人"}</p></div><div className={`fighter tone-bubblegum ${w.pick === 1 ? "win" : ""}`}><Icon name="chat" /><b>乙写的回复</b><small>{w.pick === 1 ? "“这个味儿，对！”" : ""}</small></div></div>
      <p className={`foot-line ${show(step, 2)}`}>换个评委再评一遍，最后抽一些请人看</p>
    </Frame>
  );
}

/* ───────────── drift ───────────── */

function DriftSlide() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const look = mine ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="drift" eyebrow="讲解 · 评委漂移" title="分数掉了，是谁变了？">
      <div className="months18">{[["上个月", 4.2, "第一版"], ["这个月", 3.8, "第二版"]].map(([m, v, j], i) => <div key={m}><small>{m}</small><b className={i ? "down" : ""}>{v}</b><p><span>被评的系统</span><em>没改过</em></p><p className={look ? (i ? "hit" : "") : "shut"}><span>评委</span><em>{look ? j : "？"}</em></p></div>)}<div className="arrow18" aria-hidden>→</div></div>
      <div className="bar"><p aria-live="polite">{look ? "被量的没变，是尺子换了" : "系统退步了？先别急着回滚"}</p><button type="button" className="run-btn" onClick={() => setMine(!look)}>{look ? "合上" : "看看评委那一栏"}</button></div>
      <div className={`fix18 ${show(step, 2)}`}><p><Icon name="lock" />钉住评委的版本和 prompt</p><p><Icon name="doc" />备一份固定小卷子，每次开工先对一遍</p></div>
    </Frame>
  );
}

/* ───────────── calib ───────────── */

function CalibSlide() {
  const step = useStep("calib");
  const { isClassroom } = useLesson();
  const [fix, setFix] = useState<string[] | null>(null);
  const f = fix ?? (isClassroom && step < 3 ? [] : ["long", "self"]);
  const win = 70 - (f.includes("long") ? 12 : 0) - (f.includes("self") ? 7 : 0);
  const flip = (id: string) => setFix(f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  return (
    <Frame slideId="calib" eyebrow="讲解 · 用真人校准" title="新版大胜，真的吗？" tone="night">
      <div className="vs18"><span style={{ width: `${win}%` }}>新版赢 {win}%</span><span style={{ width: `${100 - win}%` }}>旧版 {100 - win}%</span></div>
      <div className="two fixes18"><button type="button" aria-pressed={f.includes("long")} className={f.includes("long") ? "on" : ""} onClick={() => flip("long")}><Icon name={f.includes("long") ? "check" : "doc"} /><b>改标准</b><span>先看有没有解决问题，废话扣分</span></button><button type="button" aria-pressed={f.includes("self")} className={f.includes("self") ? "on" : ""} onClick={() => flip("self")}><Icon name={f.includes("self") ? "check" : "user"} /><b>换评委</b><span>别用写新版的那个模型来评</span></button></div>
      <div className={`boss18 ${show(step, 1)}`}><Icon name="eye" /><p><b>客服主管抽了 50 条</b>“说了这么多，客人想知道的在哪儿？”</p></div>
      <p className="foot-line" aria-live="polite">{f.length === 2 ? "两个都修掉，几乎打平" : f.length ? "少了一种偏心，还有一种" : "1000 条评委的话，先拿 50 条对一对"}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“打分要客观”" practiceId="rubric"
    question={inLang("标准就这一句，分数忽高忽低。先改什么？", "The rubric is one line and scores jump around. What do you change first?")}
    options={[
      { label: inLang("写清每一档长什么样，配上例子", "Describe each score level with an example"), outcome: "correct" },
      { label: inLang("换个更强的模型当评委", "Use a stronger model as the judge"), outcome: "wrong:big" },
      { label: inLang("多跑几次，取平均", "Run it more times and average"), outcome: "wrong:avg" }
    ]}
    rightNote="对，标准清楚了，它才不用猜" retryNote="换你来打，你知道几分是几分吗？">
    <div className="levels18">{[["5 分", "一句话就解决，没有废话"], ["3 分", "解决了，可要翻半天"], ["1 分", "没回答到，或者说错了"]].map(([a, b]) => <p key={a}><b>{a}</b><span>{b}</span></p>)}</div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const ROWS = [{ h: 5, j: 3, len: 1 }, { h: 3, j: 5, len: 9 }, { h: 4, j: 3, len: 3 }, { h: 3, j: 4, len: 7 }, { h: 4, j: 4, len: 5 }, { h: 2, j: 4, len: 8 }, { h: 5, j: 3, len: 2 }, { h: 3, j: 3, len: 4 }, { h: 2, j: 3, len: 6 }, { h: 4, j: 3, len: 2.5 }];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  const rows = ROWS.map((r, i) => ({ ...r, i })).sort((a, b) => (s >= 2 ? a.len - b.len : a.i - b.i));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="平均分一样，就没事了？" compact>
      <div className="avg18"><p>真人平均 <b>3.5</b></p><p>评委平均 <b>3.5</b></p></div>
      <div className={`diff18 s${s}`}>{rows.map((r) => { const d = r.j - r.h; return <div key={r.i}><i>{s >= 1 && <em className={d > 0 ? "up" : d < 0 ? "dn" : "eq"} style={{ height: `${Math.max(Math.abs(d) * 46, 8)}px` }}><span>{d > 0 ? `+${d}` : d}</span></em>}</i>{s < 1 && <p>{r.h}<br />{r.j}</p>}<u style={{ height: `${s >= 2 ? r.len * 9 : 0}px` }} /></div>; })}</div>
      <p className="axis18">{s < 1 ? "上面是真人，下面是评委" : s < 2 ? "往上：评委给高了。往下：给低了" : "绿色是回复的长度，从短到长"}</p>
      <div className="bar"><p aria-live="polite">{["一模一样，可以收工了？", "一条一条减，热闹得很", "按长度一排……", "越长，给得越高。啰嗦偏差"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{["先算差值", "按长度排一排", "看出来了吗", "从头看"][s]}</button></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

// Sixteen minutes, one for every mix of the four attributes. Only length and batch move the judge.
type Way = "len" | "batch" | "seat" | "model";
const WAYS18: { id: Way; text: string; sides: [string, string] }[] = [{ id: "seat", text: "按位置分", sides: ["坐前面", "坐后面"] }, { id: "len", text: "按长短分", sides: ["长的", "短的"] }, { id: "model", text: "按谁写的分", sides: ["和评委同款", "别的模型"] }, { id: "batch", text: "按批次分", sides: ["第一批", "第二批"] }];
const NOTES = Array.from({ length: 16 }, (_, i) => { const a = { len: i & 1, batch: (i >> 1) & 1, seat: (i >> 2) & 1, model: (i >> 3) & 1 }; return { i, a, d: (a.len ? -1 : 1) + (a.batch ? -1 : 1) }; });
const CURE: Partial<Record<Way, string[]>> = { len: ["标准里写：废话扣分", "把纪要都写长一点"], batch: ["回滚写纪要的系统", "钉住评委版本，先做固定小卷子"] };
const CURED: Partial<Record<Way, number>> = { len: 0, batch: 1 };
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("find-bias");
  const [way, setWay] = useState<Way | null>(null);
  const [sus, setSus] = useState<Way[]>([]);
  const [caught, setCaught] = useState(false);
  const [cure, setCure] = useState<Partial<Record<Way, number>>>({});
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const w = WAYS18.find((x) => x.id === way);
  const groups = w ? [0, 1].map((g) => NOTES.filter((n) => n.a[w.id] === g)) : [NOTES];
  const avg = (xs: typeof NOTES) => xs.reduce((s, x) => s + x.d, 0) / xs.length;
  const flag = (id: Way) => { setNote(""); setSus((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])); };
  const accuse = () => {
    if (!sus.length) return submit("other");
    if (sus.some((x) => x === "seat" || x === "model")) { setNote("有一个，分开两边一样高"); return submit("wrong:flat"); }
    if (sus.length < 2) { setNote("对了一个，还有一个"); return submit("wrong:one"); }
    setNote(""); setCaught(true); setWay(null);
  };
  const heal = () => {
    if (cure.len === undefined || cure.batch === undefined) return submit("other");
    const ok = cure.len === CURED.len && cure.batch === CURED.batch; setNote(ok ? "" : "药没拿对，再想想"); submit(ok ? "correct" : "wrong:fix");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="十六条会议纪要，评委偏在哪儿？" compact>
      <div className="lab18"><div><Pills label="换一种分法" value={way} onPick={(v) => setWay(v)} options={WAYS18.map((x) => ({ id: x.id, text: x.text }))} />
        <div className="plot18">{groups.map((g, i) => <div key={i}><div className="sticks18">{g.map((n) => <i key={n.i}><em className={n.d > 0 ? "up" : n.d < 0 ? "dn" : "eq"} style={{ height: `${Math.max(Math.abs(n.d) * 46, 8)}px` }} /></i>)}</div><p>{w ? <><b>{w.sides[i]}</b>平均{avg(g) === 0 ? "，不高不低" : avg(g) > 0 ? "，高 1 分" : "，低 1 分"}</> : "往上：评委给高了。往下：给低了"}</p></div>)}</div></div>
        <div className="case18">{done ? <><p className="done-line pop">啰嗦偏差，加上评委漂移</p><p>长短：标准里写，废话扣分</p><p>批次：钉住评委版本，先做固定小卷子</p></>
          : caught ? <><b>两条都抓到了，怎么治？</b>{(["len", "batch"] as Way[]).map((k) => <div key={k}><small>{k === "len" ? "长的就给高分" : "第二批，忽然变严了"}</small>{CURE[k]!.map((t, i) => <button key={t} type="button" aria-pressed={cure[k] === i} className={cure[k] === i ? "on" : ""} onClick={() => { setNote(""); setCure((c) => ({ ...c, [k]: i })); }}>{t}</button>)}</div>)}{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={heal}>开药</button></>
            : <><b>哪几样，让它偏心了？</b>{WAYS18.map((x) => <button key={x.id} type="button" aria-pressed={sus.includes(x.id)} className={sus.includes(x.id) ? "on" : ""} onClick={() => flag(x.id)}>{{ seat: "坐在前面还是后面", len: "写得长还是短", model: "是不是自己人写的", batch: "哪一批评的" }[x.id]}</button>)}{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={accuse}>就是它们</button></>}</div></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先量量尺子" today="找一份评委打的分，挑 10 条，自己再打一遍"
    cards={[{ tone: "sunshine", name: "座位、长短", text: "正反各评一次，废话扣分", icon: "eye" }, { tone: "bubblegum", name: "自己人", text: "换个评委，交叉看一遍", icon: "user" }, { tone: "sky", name: "尺子会变", text: "钉住版本，先做小卷子", icon: "lock" }]}
    links={[{ href: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests", title: "Define success criteria and build evaluations", note: "官方文档 · 看 “Tips for LLM-based grading”" }, { href: "https://www.youtube.com/watch?v=UiC4gbDGnoU&t=161s", title: "Build a minimum viable eval", note: "官方视频 · 从 2:41 看评委的 prompt" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PositionSlide key="position" />, <LengthSlide key="length" />, <SelfSlide key="self" />, <DriftSlide key="drift" />, <CalibSlide key="calib" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
