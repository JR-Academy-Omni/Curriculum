import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 18 · LLM-as-judge 的偏差. One slide per narration section, same ids and order.
// One case runs through the whole day: 1000 pairs, the new reply wins 700 for the judge (model 甲, who also wrote
// the new version); the supervisor's 50 pairs say old 27, new 23. Fixing length gives 58, then switching judge 51.

const Judge = ({ lean = 0 }: { lean?: number }) => (
  <svg className="judge18" viewBox="0 0 220 190" aria-hidden>
    <path d="M110 34V150M66 172h88" /><g style={{ rotate: `${lean}deg` }}><path d="M34 52H186" /><path d="M34 52l-22 52h44zM186 52l-22 52h44z" className="pan" /></g><circle cx="110" cy="34" r="17" />
  </svg>
);

const WelcomeSlide = () => (
  <Cover title={<>请来的评委，<br />自己也偏心</>} lead="下课的时候，你能查出一份评委打分哪里不对，也知道怎么把它校准到能用。" chips={["四种偏心", "一次校准"]}
    orbit={[{ text: "坐前面的" }, { text: "写得长的" }, { text: "自己人" }, { text: "换版本了" }, { text: "七成" }, { text: "抽 50 条" }]}>
    <div className="hero18"><Judge lean={-11} /><p><b>评委</b>“新版大胜！”</p><p><b>主管</b>“客人要的在哪儿？”</p></div></Cover>
);

/* ───────────── why ───────────── */

const WHO = [
  { id: "judge", tone: "sunshine", icon: "chat", name: "评委打分", t: "快，能读懂意思。先测准不准，再放大", at: 1 },
  { id: "code", tone: "mint", icon: "code", name: "代码比对", t: "最快最准，只能查对不对得上", at: 2 },
  { id: "human", tone: "sky", icon: "user", name: "真人评审", t: "最灵活，质量最高，又慢又贵", at: 3 }
];
const TASKS = [
  { id: "t1", text: "回复里有没有订单号", who: "code", why: "订单号是确定的字符串，查它有没有出现，代码就够了" },
  { id: "t2", text: "退款金额和系统里一样吗", who: "code", why: "两个数比一比，等不等于，代码又快又准" },
  { id: "t3", text: "客人问的事，答到了吗", who: "judge", why: "要读懂意思，交给评委，但要先拿真人的分校准它" },
  { id: "t4", text: "定下评分标准，当参照", who: "human", why: "对答案的那一小批，只能由真人来打，评委再照着跑量" }
];
function WhySlide() {
  const step = useStep("why");
  const [task, setTask] = useState<string | null>(null);
  const t = TASKS.find((x) => x.id === task);
  return (
    <Frame slideId="why" eyebrow="讲解 · 为什么请评委" title="一千条回复，谁来评？">
      <p className={`big-line ${show(step, 0)}`}>一千条回复，一个人看不完</p>
      <div className="who18">{WHO.map((w) => <div key={w.id} className={`tile tone-${w.tone} ${show(step, w.at)} ${t?.who === w.id ? "on" : ""}`}><Icon name={w.icon} /><b>{w.name}</b><p>{w.t}</p></div>)}</div>
      <div className={`pick18 ${show(step, 4)}`}>
        <Pills label="点一件事，看该交给谁" value={task} onPick={setTask} options={TASKS.map((x) => ({ id: x.id, text: x.text }))} />
        <p className="say18" aria-live="polite">{t ? `${WHO.find((w) => w.id === t.who)!.name}：${t.why}` : "点一件事，看该交给谁"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── case ───────────── */

const SUSPECTS = [
  { id: 0, text: "座位", how: "同一对回复对调顺序，再评一次" },
  { id: 1, text: "长度", how: "按长度分成两堆，分开数胜率" },
  { id: 2, text: "评委是谁", how: "换一个评委，同一批再评" },
  { id: 3, text: "评委变了", how: "留着老回复，隔一阵重评，对一份固定小卷子" }
];
function CaseSlide() {
  const step = useStep("case");
  const [sus, setSus] = useState<number | null>(null);
  const s = SUSPECTS.find((x) => x.id === sus);
  return (
    <Frame slideId="case" eyebrow="案子 · 一份报告" title="评委说新版大胜" compact>
      <div className={`two pair18 ${show(step, 0)}`}>
        <div className="old"><small>旧版 · 客服以前的模板</small><b>“快递明天上午十点前到。”</b><em>11 个字</em></div>
        <div className="new"><small>新版 · 甲模型写的<i className={show(step, 1)}>评委也是甲</i></small><p>“亲爱的顾客您好，非常感谢咨询！我们理解您的心情……建议开启消息提醒……快递明天上午十点前到……总结一下……祝您愉快！”</p><em>约 200 个字</em></div>
      </div>
      <div className={`split18 ${show(step, 2)}`}>
        <div><b>评委 · 一千对</b><p><span style={{ flex: 700 }}>新版 700</span><span style={{ flex: 300 }}>旧版 300</span></p></div>
        <div><b>真人 · 抽 50 条</b><p><span style={{ flex: 23 }}>新版 23</span><span style={{ flex: 27 }}>旧版 27</span></p></div>
      </div>
      <div className={`sus18 ${show(step, 3)}`}>
        <Pills label="四个嫌疑" value={sus} onPick={setSus} options={SUSPECTS.map((x) => ({ id: x.id, text: x.text }))} />
        <p className="say18" aria-live="polite">{s ? `怎么查：${s.how}` : "点一个嫌疑，看它的查法"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── position ───────────── */

// 正着 = new version in front, 反着 = old version in front. Both odd pairs pick whoever sits in front.
const PAIRS = [["新", "新"], ["旧", "旧"], ["新", "旧"], ["新", "新"], ["新", "旧"]];
function PositionSlide() {
  const step = useStep("position");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const swap = mine ?? (isClassroom && step >= 1);
  const cards = swap ? ["新版", "旧版"] : ["旧版", "新版"];
  return (
    <Frame slideId="position" eyebrow="讲解 · 位置偏差" title="换个座位，它就改主意了" compact>
      <div className="seats18" data-clip>{cards.map((c, i) => <div key={c} className={`${i === 0 ? "pick" : ""} ${c === "新版" ? "new" : ""}`}><small>{i === 0 ? "坐前面" : "坐后面"}</small><b>{c}回复</b>{i === 0 && <em key={String(swap)} className="pop">评委：这个好</em>}</div>)}</div>
      <div className="bar"><p aria-live="polite">{swap ? "换了座位，它又选了前面那个" : "它选了坐在前面的"}</p><button type="button" className="run-btn" onClick={() => setMine(!swap)}>让它们换座位</button></div>
      <div className={`pairs18 ${show(step, 3)}`}>{PAIRS.map(([a, b], i) => <div key={i} className={a === b ? "same" : "diff"}><small>第 {i + 1} 对</small><p>正着：{a}版</p><p>反着：{b}版</p><b>{a === b ? "一致" : "平局"}</b></div>)}</div>
      <div className={`tally18 ${show(step, 4)}`}><span>一千对：940 对一致，60 对不一致</span><span>一致率 94%</span><b>平局拿掉：新版 650，旧版 290</b></div>
      <p className={`foot-line ${show(step, 5)}`}>只有座位偏差，对调以后结论会跟着变</p>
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
  const shown = [...(n > 0 ? PAD.slice(1, Math.min(n + 1, 4)) : []), PAD[0], ...(n > 3 ? [PAD[4]] : [])];
  const chars = shown.reduce((s, p) => s + p.length, 0);
  return (
    <Frame slideId="length" eyebrow="讲解 · 啰嗦偏差" title="写得长，就是写得好？" compact>
      <div className="two wordy18"><div className="reply18"><small>客人问：我的快递什么时候到？</small>{n > 0 && PAD.slice(1, Math.min(n + 1, 4)).map((p) => <p key={p} className="pad pop">{p}</p>)}<p className="gold">{PAD[0]}</p>{n > 3 && <p className="pad pop">{PAD[4]}</p>}</div>
        <div><div className="bars18"><div><b>评委</b><i><em style={{ height: `${judge * 20}%` }}>{judge}</em></i></div><div className="man"><b>真人</b><i><em style={{ height: `${human * 20}%` }}>{human}</em></i></div></div><p className="count18" aria-live="polite">回复长度 <b>{chars}</b> 个字</p><Slide label="加点客套" min={0} max={4} step={1} value={n} onChange={setMine} ends={["就一句", "写满三段"]} /></div></div>
      <p className={`foot-line ${show(step, 3)}`}>分数和字数一起涨，就要警惕</p>
    </Frame>
  );
}

/* ───────────── matched ───────────── */

const SPLITS = [
  { id: "all", text: "全部一千对", win: 70, n: "新版赢 700 对，共 1000 对", note: "评委的第一份报告" },
  { id: "gap", text: "长度差很多的 700 对", win: 76, n: "新版赢 535 对，共 700 对", note: "长度拉开，领先变大" },
  { id: "same", text: "长度差不多的 300 对", win: 55, n: "新版赢 165 对，共 300 对", note: "长度差不多，领先缩小" },
  { id: "fix", text: "改标准后重跑一千对", win: 58, n: "新版赢 580 对，共 1000 对", note: "只改了评分标准" }
];
function MatchedSlide() {
  const step = useStep("matched");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? ["all", "gap", "fix", "same"][Math.min(at(step, 0), 3)] : "gap");
  const sp = SPLITS.find((x) => x.id === id)!;
  return (
    <Frame slideId="matched" eyebrow="讲解 · 啰嗦偏差" title="长度拉开，领先就变大">
      <Pills label="怎么拆" value={id} onPick={setMine} options={SPLITS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="vs18 big"><span style={{ width: `${sp.win}%` }}>新版 {sp.win}%</span><span style={{ width: `${100 - sp.win}%` }}>旧版 {100 - sp.win}%</span></div>
      <div className="note18" aria-live="polite"><b>{sp.note}</b><span>{sp.n}</span></div>
      <p className={`foot-line ${show(step, 2)}`}>改的是评分标准，评委和题目都没动</p>
    </Frame>
  );
}

/* ───────────── self ───────────── */

const WHOJ = [{ id: "a", text: "模型甲当评委", pick: 0 }, { id: "b", text: "模型乙当评委", pick: 1 }, { id: "man", text: "请真人看", pick: -1 }];
function SelfSlide() {
  const step = useStep("self");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const w = WHOJ.find((x) => x.id === (mine ?? (isClassroom ? ["a", "b", "b", "man", "man"][Math.min(at(step, 4), 4)] : "man")))!;
  return (
    <Frame slideId="self" eyebrow="讲解 · 自我偏好" title="选手兼职，当裁判？" tone="night" compact>
      <Pills label="谁来评" value={w.id} onPick={setMine} options={WHOJ.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="ring18"><div className={`fighter tone-sky ${w.pick === 0 ? "win" : ""}`}><Icon name="chat" /><b>甲写的回复</b><small>{w.pick === 0 ? "“这个味儿，对！”" : ""}</small></div><div className="mid18"><Judge lean={w.pick === 0 ? -14 : w.pick === 1 ? 14 : 0} /><p aria-live="polite">{w.pick < 0 ? "真人：差不多好" : "评委选了自己人"}</p></div><div className={`fighter tone-bubblegum ${w.pick === 1 ? "win" : ""}`}><Icon name="chat" /><b>乙写的回复</b><small>{w.pick === 1 ? "“这个味儿，对！”" : ""}</small></div></div>
      <div className="foots18"><p className={`foot-line ${show(step, 2)}`}>案子里，评委从甲换成乙：新版 70% → 63%</p><p className={`foot-line ${show(step, 3)}`}>换个评委交叉看，不一致就请真人</p></div>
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
    <Frame slideId="drift" eyebrow="讲解 · 评委漂移" title="分数掉了，是谁变了？" compact>
      <div className="months18">{[["上个月", 4.2, "第一版"], ["这个月", 3.8, "第二版"]].map(([m, v, j], i) => <div key={m}><small>{m}</small><b className={i ? "down" : ""}>{v}</b><p><span>同一批旧回复</span><em>没改过</em></p><p className={look ? (i ? "hit" : "") : "shut"}><span>评委</span><em>{look ? j : "？"}</em></p></div>)}<div className="arrow18" aria-hidden>→</div></div>
      <div className="bar"><p aria-live="polite">{look ? "被量的没变，是尺子换了" : "系统退步了？先别急着回滚"}</p><button type="button" className="run-btn" onClick={() => setMine(!look)}>{look ? "合上" : "看看评委那一栏"}</button></div>
      <div className={`set18 ${show(step, 3)}`}><b>固定小卷子 · 30 条</b><span>钉住那天：一致 27 条</span><i aria-hidden>→</i><span className="hit">两个月后：一致 21 条</span></div>
      <div className={`fix18 ${show(step, 4)}`}><p><Icon name="lock" />钉住评委的版本和 prompt</p><p><Icon name="doc" />每次开工，先做一遍小卷子</p></div>
      <p className={`foot-line ${show(step, 5)}`}>座位、长度当场能查，漂移要跨时间才露面</p>
    </Frame>
  );
}

/* ───────────── stack ───────────── */

type Fix = "long" | "self" | "both";
const DROP: Record<Exclude<Fix, "both">, number> = { long: 12, self: 7 };
const FIXNAME: Record<Fix, string> = { long: "改标准", self: "换评委", both: "两样一起改" };
function StackSlide() {
  const step = useStep("stack");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Fix[] | null>(null);
  const done: Fix[] = mine ?? (isClassroom && step >= 2 ? ["long", "self"] : []);
  const has = (k: Exclude<Fix, "both">) => done.includes(k) || done.includes("both");
  const apply = (k: Fix) => {
    const covered = k === "both" ? done.length > 0 : has(k);
    if (!covered) setMine([...done, k]);
  };
  let win = 70;
  const log = done.map((k) => { const from = win; win -= k === "both" ? DROP.long + DROP.self : DROP[k]; return `${FIXNAME[k]}：${from}% → ${win}%`; });
  const mixed = done.includes("both");
  return (
    <Frame slideId="stack" eyebrow="讲解 · 两个偏差叠在一起" title="一次只改一样" tone="night">
      <div className="vs18"><span style={{ width: `${win}%` }}>新版赢 {win}%</span><span style={{ width: `${100 - win}%` }}>旧版 {100 - win}%</span></div>
      <div className="three fixes18">
        <button type="button" aria-pressed={has("long") && !mixed} className={has("long") && !mixed ? "on" : ""} onClick={() => apply("long")}><Icon name={has("long") && !mixed ? "check" : "doc"} /><b>改标准</b><span>解决问题加分，废话扣分</span></button>
        <button type="button" aria-pressed={has("self") && !mixed} className={has("self") && !mixed ? "on" : ""} onClick={() => apply("self")}><Icon name={has("self") && !mixed ? "check" : "user"} /><b>换评委</b><span>别让写新版的模型来评</span></button>
        <button type="button" aria-pressed={mixed} className={mixed ? "on bad" : ""} onClick={() => apply("both")}><Icon name="bolt" /><b>两样一起改</b><span>一口气全改了</span></button>
      </div>
      <div className="log18" aria-live="polite">{log.length ? log.map((l) => <p key={l} className="pop">{l}</p>) : <p>先点一张卡，改一样，再重跑同一千对</p>}</div>
      <div className="bar"><p aria-live="polite">{mixed ? "一起改：说不清是谁的功劳" : done.length >= 2 ? "一样一样改，每一步的功劳都看得清" : done.length ? "接着改下一样，别忘了先记一笔" : "一千对，七成新版赢"}</p>{done.length > 0 && <button type="button" className="ghost-btn" onClick={() => setMine([])}>重来</button>}</div>
    </Frame>
  );
}

/* ───────────── calib ───────────── */

const STEPS = [
  { name: "抽样", big: "50 对", t: "新版在前、旧版在前各一半，长的短的都要有", tone: "sunshine" },
  { name: "两个真人先各自打", big: "44 / 50", t: "两人一致 44 对；不一致的 6 对谈开，补上标准。若只一致 30 对，先改标准", tone: "sky" },
  { name: "评委打同样的 50 对", big: "同一套", t: "标准、顺序、prompt，都用准备上线的那一套", tone: "mint" },
  { name: "看一致程度", big: "33 / 50", t: "评委和真人结论一样的有 33 对，一致率 66%", tone: "coral" },
  { name: "看差在哪一类", big: "14 / 17", t: "不一致的 17 对里，14 对是评委选了更长的", tone: "bubblegum" },
  { name: "改，一次改一样", big: "写进标准", t: "直接解决问题放第一，废话扣分", tone: "sunshine" },
  { name: "用没看过的样本再验", big: "43 / 50", t: "新抽 50 对，一致 43 对，86%。不能用改标准时看过的那 50 对", tone: "mint" }
];
const SPOKEN = [0, 0, 1, 1, 2, 3, 4, 4, 5, 6, 6];
const SORTS = [["评委选了更长的", "啰嗦偏差"], ["集中在新版排前面", "位置偏差"], ["集中在甲写的", "自我偏好"], ["集中在某一批", "评委漂移"]];
function CalibSlide() {
  const step = useStep("calib");
  const [now, pick] = useFocus(step, SPOKEN[Math.min(at(step, 0), SPOKEN.length - 1)]);
  const c = STEPS[now];
  return (
    <Frame slideId="calib" eyebrow="讲解 · 用真人校准" title="校准，一步一步走" compact>
      <div className="two calib18">
        <ol className="steps18">{STEPS.map((s, i) => <li key={s.name}><button type="button" aria-pressed={i === now} className={`${i === now ? "on" : ""} tone-${s.tone}`} onClick={() => pick(i)}><i>{i + 1}</i>{s.name}</button></li>)}</ol>
        <div className={`card18 tone-${c.tone} pop`} key={now} aria-live="polite"><small>第 {now + 1} 步</small><b>{c.big}</b><p>{c.t}</p>
          {now === 4 && <div className="sort18">{SORTS.map(([a, b]) => <p key={a}><span>{a}</span><i>→</i><b>{b}</b></p>)}</div>}</div>
      </div>
      <p className={`foot-line ${show(step, 10)}`}>正式评估前、评委换了、内容类型变了，重新校准</p>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const FIVE = [{ h: 4, j: 5, len: 180 }, { h: 2, j: 4, len: 260 }, { h: 5, j: 3, len: 40 }, { h: 3, j: 3, len: 100 }, { h: 4, j: 3, len: 70 }];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  const rows = FIVE.map((r, i) => ({ ...r, i })).sort((a, b) => (s >= 3 ? a.len - b.len : a.i - b.i));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="平均分一样，就没事了？" compact>
      <div className="avg18"><p>真人平均 <b>3.6</b></p><p>评委平均 <b>3.6</b></p>{s >= 2 && <p className="pop">平均差 <b>1.2</b> 分</p>}</div>
      <div className="five18">{rows.map((r) => { const d = r.j - r.h; return <div key={r.i}><p className="hj">真人 {r.h}<br />评委 {r.j}</p><i>{s >= 1 && <em className={d > 0 ? "up" : d < 0 ? "dn" : "eq"} style={{ height: `${Math.max(Math.abs(d) * 46, 8)}px` }}><span>{d > 0 ? `+${d}` : d}</span></em>}</i><u style={{ height: `${s >= 3 ? r.len / 5 : 0}px` }} /><small>{s >= 3 ? `${r.len} 字` : ""}</small></div>; })}</div>
      <p className="axis18">{s < 1 ? "每一条：真人给几分，评委给几分" : s < 2 ? "评委减真人。往上：给高了。往下：给低了" : s < 3 ? "不管方向，只看每条差多少" : "绿色是回复的字数，从短到长"}</p>
      <div className="bar"><p aria-live="polite">{["一模一样，可以收工了吗？", "加起来刚好是零", "平均数把问题藏起来了", "越长，给得越高。啰嗦偏差"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{["先算差值", "再看差多少", "按字数排一排", "从头看"][s]}</button></div>
    </Frame>
  );
}

/* ───────────── trap ───────────── */

const BADS = [6, 15];
const WRONGED = [2, 10, 17];
type Style = "lazy" | "careful";
function TrapSlide() {
  const step = useStep("trap");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Style | null>(null);
  const j: Style | null = mine ?? (isClassroom ? ([null, "lazy", "careful", "careful"] as (Style | null)[])[Math.min(at(step, 3), 3)] : "lazy");
  const flagged = (i: number) => j === "careful" && (BADS.includes(i) || WRONGED.includes(i));
  const agree = j ? Array.from({ length: 20 }, (_, i) => flagged(i) === BADS.includes(i)).filter(Boolean).length : 0;
  const caught = j === "careful" ? 2 : 0, wronged = j === "careful" ? 3 : 0;
  return (
    <Frame slideId="trap" eyebrow="讲解 · 一致率会骗人" title="一致率九成，一条错也没抓到">
      <div className="tiles18">{Array.from({ length: 20 }, (_, i) => <i key={i} className={BADS.includes(i) ? "bad" : "ok"}><small>{i + 1}</small>{j && <b>{flagged(i) ? "✗" : "✓"}</b>}</i>)}</div>
      <p className="axis18">绿色：真人说没问题 18 条。红色：真人说编造了政策 2 条。✓ 是评委放行，✗ 是评委拦下</p>
      <Pills label="评委怎么判" value={j} onPick={setMine} options={[{ id: "lazy" as Style, text: "偷懒：全判没问题" }, { id: "careful" as Style, text: "认真：一条条看" }]} />
      <div className={`stats18 ${j ? "" : "off"}`} aria-live="polite"><p><b>{j ? `${Math.round((agree / 20) * 100)}%` : "—"}</b>一致率</p><p className={j && !caught ? "hit" : ""}><b>{j ? `${caught} / 2` : "—"}</b>有错的，抓到几条</p><p><b>{j ? `${wronged} / 18` : "—"}</b>没错的，冤枉几条</p></div>
      <p className={`foot-line ${show(step, 3)}`}>好评占绝大多数时，先看少数那一边</p>
    </Frame>
  );
}

/* ───────────── agree (class question) ───────────── */

const AgreeSlide = () => (
  <CheckPage slideId="agree" title="“一致率百分之九十五”" practiceId="agree-rate"
    question={inLang("四十条回复，真人说 38 条没问题、2 条有错；评委 40 条全说没问题，一致率 95%。你先做什么？", "Forty replies: people mark 38 fine and 2 flawed, the judge marks all 40 fine, and agreement is 95 percent. What do you do first?")}
    options={[
      { label: inLang("一致率这么高，可以放心用了", "Agreement is high, so the judge is safe to use"), outcome: "wrong:high" },
      { label: inLang("先看真人说有错的 2 条，评委抓到几条", "First check how many of the 2 flawed replies the judge caught"), outcome: "correct" },
      { label: inLang("再抽四十条，把一致率多算几次", "Sample forty more replies and recompute agreement"), outcome: "wrong:more" }
    ]}
    rightNote="好评撑高了一致率，要看少数那一边" retryNote="一律说没问题，能拿到多少一致率？">
    <div className="ratio18" aria-hidden><div><span style={{ flex: 38 }}>没问题 38</span><span style={{ flex: 2 }} /></div><p>真人：38 条没问题，2 条有错</p><div><span style={{ flex: 38 }}>全判没问题</span><span style={{ flex: 2 }} /></div><p>评委：40 条全放行，抓到 0 条</p></div>
  </CheckPage>
);

/* ───────────── write ───────────── */

const RULES = [
  { icon: "flag", name: "每一档写清，带例子", bad: "不写：每次凭感觉定几分", lines: ["5 分：第一句就答了客人问的事", "3 分：答了，但要读完客套话才找到", "1 分：没答，或者答错", "只输出分数"], at: 1 },
  { icon: "cross", name: "一次只问一件事", bad: "不写：4 分，是答得一般，还是编了一点？", lines: ["问题一：解决了客人的问题吗", "问题二，单独问：编造了不存在的政策吗"], at: 4 },
  { icon: "chat", name: "先要理由，再要分", bad: "不写：对不上真人时，看不出它哪里想歪", lines: ["先写理由，再给分"], at: 5 },
  { icon: "eye", name: "留一个“看不出来”", bad: "不写：核对不了的，它也只能猜一个分", lines: ["核对不了，就选“看不出来”，转给真人"], at: 6 }
];
function WriteSlide() {
  const step = useStep("write");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= RULES[i].at);
  return (
    <Frame slideId="write" eyebrow="讲解 · 评分标准怎么写" title="标准越具体，评委越不用猜" compact>
      <div className="two write18">
        <div className="rules18">{RULES.map((r, i) => <button key={r.name} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine((m) => [...m, i])}><Icon name={r.icon} /><b>{r.name}</b><span>{on(i) ? "已写进标准" : r.bad}</span></button>)}</div>
        <div className="paper18"><small>评分标准</small><p className={RULES.some((_, i) => on(i)) ? "old" : ""}>打分要客观</p>{RULES.map((r, i) => on(i) && <div key={r.name} className="pop">{r.lines.map((l) => <p key={l}>{l}</p>)}</div>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── check ───────────── */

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

/* ───────────── pin ───────────── */

const FIELDS = [{ k: "model", name: "模型版本", v: "乙 · 钉住的版本", icon: "server" }, { k: "prompt", name: "评分 prompt", v: "第 3 版", icon: "chat" }, { k: "rubric", name: "评分标准", v: "第 2 版", icon: "flag" }, { k: "calib", name: "校准结果", v: "一致 43 / 50", icon: "check" }];
function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const changed = mine ?? (isClassroom && step >= 1 ? ["model"] : []);
  const flip = (k: string) => setMine(changed.includes(k) ? changed.filter((x) => x !== k) : [...changed, k]);
  const bad = changed.length > 0;
  return (
    <Frame slideId="pin" eyebrow="讲解 · 评委要有版本" title="评委也有一张身份证">
      <div className="id18">{FIELDS.map((f) => { const c = changed.includes(f.k); return <button key={f.k} type="button" aria-pressed={c} className={c ? "chg" : ""} onClick={() => flip(f.k)}><Icon name={f.icon} /><small>{f.name}</small><b>{c ? "改过了" : f.v}</b></button>; })}</div>
      <p className={`stamp18 ${bad ? "bad" : ""}`} aria-live="polite">{bad ? "换了一把尺子：旧分数不能直接比，先在小卷子上重新校准" : "四样都没动：这个月的分，可以和上个月的比"}</p>
      <div className={`fix18 ${show(step, 2)}`}><p><Icon name="lock" />版本和 prompt 写进评估报告</p><p><Icon name="doc" />新评委把旧回复重评一遍，再比</p></div>
      <p className={`foot-line ${show(step, 3)}`}>模型会退役，公开发布的至少提前 60 天通知，早点校准</p>
    </Frame>
  );
}

/* ───────────── decide ───────────── */

const REPORT = [
  { t: "评委的模型版本", line: "评委：乙模型，版本已钉住" }, { t: "评分标准", line: "标准：第 2 版，直接解决问题优先" }, { t: "校准样本", line: "校准样本：50 对，没参与改标准" },
  { t: "一致率", line: "一致率：43 / 50，86%" }, { t: "修过的偏差", line: "修过的偏差：啰嗦、偏爱自己人" }
];
function DecideSlide() {
  const step = useStep("decide");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 4);
  return (
    <Frame slideId="decide" eyebrow="案子收尾" title="怎么向产品经理汇报" compact>
      <div className="three evid18">
        <div className={`tone-sunshine ${show(step, 0)}`}><small>评委，修完两个偏差</small><b>新版 51%</b></div>
        <div className={`tone-sky ${show(step, 0)}`}><small>真人抽看 50 条</small><b>旧 27 · 新 23</b></div>
        <div className={`tone-coral ${show(step, 1)}`}><small>只差 4 条</small><b>换一批就可能翻</b></div>
      </div>
      <div className={`pills rep18 ${show(step, 4)}`}>{REPORT.map((r, i) => <button key={r.t} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine((m) => [...m, i])}>{r.t}</button>)}</div>
      <div className={`report18 ${show(step, 4)}`}><small>汇报里要有</small>{REPORT.some((_, i) => on(i)) ? REPORT.map((r, i) => on(i) && <p key={r.t} className="pop">{r.line}</p>) : <p className="ghost">点上面的项目，往汇报里加</p>}</div>
      <p className={`foot-line ${show(step, 2)}`}>两版差不多：不为分数切换，留下旧版的简洁，借新版的语气</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

// Twenty minutes: sixteen is every mix of the four attributes, four more keep every split balanced.
// Only length and batch move the judge. len 0 = long, batch 0 = first batch (judge a point high).
type Way = "len" | "batch" | "seat" | "model";
const WAYS18: { id: Way; text: string; sides: [string, string] }[] = [{ id: "seat", text: "按位置分", sides: ["坐前面", "坐后面"] }, { id: "len", text: "按长短分", sides: ["长的", "短的"] }, { id: "model", text: "按谁写的分", sides: ["和评委同款", "别的模型"] }, { id: "batch", text: "按批次分", sides: ["第一批", "第二批"] }];
const EXTRA = [{ len: 0, batch: 0, seat: 0, model: 0 }, { len: 1, batch: 1, seat: 0, model: 0 }, { len: 0, batch: 1, seat: 1, model: 1 }, { len: 1, batch: 0, seat: 1, model: 1 }];
const NOTES = Array.from({ length: 20 }, (_, i) => { const a = i < 16 ? { len: i & 1, batch: (i >> 1) & 1, seat: (i >> 2) & 1, model: (i >> 3) & 1 } : EXTRA[i - 16]; return { i, a, d: (a.len ? -1 : 1) + (a.batch ? -1 : 1) }; });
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
    <Frame slideId="practice" eyebrow="你来做" title="二十条会议纪要，评委偏在哪儿？" compact>
      <div className="lab18"><div><Pills label="换一种分法" value={way} onPick={(v) => setWay(v)} options={WAYS18.map((x) => ({ id: x.id, text: x.text }))} />
        <div className="plot18">{groups.map((g, i) => <div key={i}><div className="sticks18">{g.map((n) => <i key={n.i}><em className={n.d > 0 ? "up" : n.d < 0 ? "dn" : "eq"} style={{ height: `${Math.max(Math.abs(n.d) * 46, 8)}px` }} /></i>)}</div><p>{w ? <><b>{w.sides[i]}</b>平均{avg(g) === 0 ? "，不高不低" : avg(g) > 0 ? "，高 1 分" : "，低 1 分"}</> : "往上：评委给高了。往下：给低了"}</p></div>)}</div></div>
        <div className="case18">{done ? <><p className="done-line pop">啰嗦偏差，加上评委漂移</p><p>长短：标准里写，废话扣分</p><p>批次：钉住评委版本，先做固定小卷子</p></>
          : caught ? <><b>两条都抓到了，怎么治？</b>{(["len", "batch"] as Way[]).map((k) => <div key={k}><small>{k === "len" ? "长的就给高分" : "第二批，忽然变严了"}</small>{CURE[k]!.map((t, i) => <button key={t} type="button" aria-pressed={cure[k] === i} className={cure[k] === i ? "on" : ""} onClick={() => { setNote(""); setCure((c) => ({ ...c, [k]: i })); }}>{t}</button>)}</div>)}{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={heal}>开药</button></>
            : <><b>哪几样，让它偏心了？</b>{WAYS18.map((x) => <button key={x.id} type="button" aria-pressed={sus.includes(x.id)} className={sus.includes(x.id) ? "on" : ""} onClick={() => flag(x.id)}>{{ seat: "坐在前面还是后面", len: "写得长还是短", model: "是不是自己人写的", batch: "哪一批评的" }[x.id]}</button>)}{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={accuse}>就是它们</button></>}</div></div>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const CUES = [
  { at: 1, en: "The verdict changes when the two replies swap places", k: "位置偏差", fix: "正反各评一次，只算一致的" },
  { at: 1, en: "Scores rise with reply length, but people prefer short answers", k: "啰嗦偏差", fix: "改标准，奖励解决问题，再跟真人对一遍" },
  { at: 2, en: "The judge is the same model that wrote one set of replies", k: "自我偏好", fix: "换评委交叉看，抽样请真人" },
  { at: 2, en: "The system did not change, but scores moved after a judge update", k: "评委漂移", fix: "钉住版本，用固定的人工打分样本检查" },
  { at: 3, en: "Can the judge be trusted on thousands of replies?", k: "先校准", fix: "抽样跟真人比，也看有问题的那几条" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= CUES[i].at);
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场上怎么读" title="先圈现象，再对号" compact>
      <div className="cues18">{CUES.map((c, i) => <button key={c.en} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine((m) => [...m, i])}><span data-clip>{c.en}</span><em>{on(i) ? <><b>{c.k}</b>{c.fix}</> : "点开，对号"}</em></button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>带人工校准、固定样本、正反各评的，多半是对的方向</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先量量尺子" today="找一份评委打的分，挑 10 条，自己再打一遍"
    cards={[{ tone: "sunshine", name: "对着现象查", text: "换座位就变、跟长度涨、偏自己人、版本变了", icon: "eye" }, { tone: "sky", name: "校准是总开关", text: "真人抽样对一遍，别只看一致率", icon: "user" }, { tone: "bubblegum", name: "一次改一样", text: "钉住版本，用没看过的样本再验", icon: "lock" }]}
    links={[{ href: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests", title: "Define success criteria and build evaluations", note: "官方文档 · 看 “Tips for LLM-based grading”" }, { href: "https://www.youtube.com/watch?v=UiC4gbDGnoU&t=161s", title: "Build a minimum viable eval", note: "官方视频 · 从 2:41 看评委的 prompt" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, <CaseSlide key="case" />, <PositionSlide key="position" />, <LengthSlide key="length" />, <MatchedSlide key="matched" />, <SelfSlide key="self" />, <DriftSlide key="drift" />,
  <StackSlide key="stack" />, <CalibSlide key="calib" />, <DemoSlide key="demo" />, <TrapSlide key="trap" />, <AgreeSlide key="agree" />, <WriteSlide key="write" />, <CheckSlide key="check" />, <PinSlide key="pin" />,
  <DecideSlide key="decide" />, <PracticeSlide key="practice" />, <ExamSlide key="exam" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
