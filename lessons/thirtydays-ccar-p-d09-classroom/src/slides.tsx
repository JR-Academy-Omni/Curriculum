import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 9 · 上下文怎么排. One slide per narration section, same ids and order.

type Car = { id: string; name: string; w: number };
/** A request drawn as a train: cars up to the first change are green, everything after is not. */
function Train({ cars, changed, mark, small }: { cars: Car[]; changed: string[]; mark?: number[]; small?: boolean }) {
  const first = cars.findIndex((c) => changed.includes(c.id));
  return <div className={`train ${small ? "small" : ""}`}>{cars.map((c, i) => <div key={c.id} className={`car ${first < 0 || i < first ? "hit" : "miss"} ${changed.includes(c.id) ? "new" : ""}`} style={{ "--w9": c.w } as CSSProperties}><b>{c.name}</b>{mark?.includes(i) && <i className="book" data-clip />}</div>)}</div>;
}

const WelcomeSlide = () => (
  <Cover title={<>只挪一行，<br />账单瘦了</>} lead="下课的时候，你能把一份乱七八糟的请求重新排好，让缓存真的命中。" chips={["挪一节车厢", "重排 IT 助手"]}
    orbit={[{ text: "前缀" }, { text: "断点" }, { text: "工具" }, { text: "时间戳" }, { text: "Skill" }, { text: "命中率" }]}>
    <div className="cover-train"><div className="t0"><i /><i /><i /><i /></div><p>时间放车头</p><div className="t1"><i /><i /><i /><i /></div><p>时间挪到车尾</p></div>
  </Cover>
);

/* ───────────── blocks ───────────── */

const BLOCKS = [
  { name: "工具定义", size: 3, change: "几周才改一次", still: true }, { name: "system prompt", size: 2, change: "偶尔改", still: true }, { name: "参考资料", size: 7, change: "一个月更新一次", still: true },
  { name: "对话历史", size: 4, change: "每一轮都变长", still: false }, { name: "工具返回", size: 2, change: "每次都不同", still: false }, { name: "新问题", size: 1, change: "每次都不同", still: false }
];
function BlocksSlide() {
  const step = useStep("blocks");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom && step >= 2 ? [0, 1, 2, 3, 4, 5] : [])])];
  return (
    <Frame slideId="blocks" eyebrow="讲解 · 先拆开" title="多大？多久变一次？">
      <div className="blocks9">{BLOCKS.map((b, i) => { const on = open.includes(i); return <button key={b.name} type="button" aria-pressed={on} className={on ? (b.still ? "still" : "moves") : ""} onClick={() => setMine((m) => [...m, i])}><span style={{ "--h9": b.size } as CSSProperties} aria-hidden /><b>{b.name}</b><small>{on ? b.change : "点一下"}</small></button>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>绿色的又大又稳，缓存就瞄准它们</p>
    </Frame>
  );
}

/* ───────────── prefix ───────────── */

const T: Car = { id: "time", name: "14:03:27", w: 1 };
const REST: Car[] = [{ id: "tools", name: "工具", w: 2 }, { id: "sys", name: "system prompt", w: 2 }, { id: "doc", name: "产品手册，三万 token", w: 5 }];
function PrefixSlide() {
  const step = useStep("prefix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const back = mine ?? (isClassroom && step >= 3);
  const cars = back ? [...REST, { ...T, name: "14:03:27" }] : [T, ...REST];
  const next = cars.map((c) => (c.id === "time" ? { ...c, name: "14:05:11" } : c));
  return (
    <Frame slideId="prefix" eyebrow="讲解 · 缓存怎么比" title="从车头开始，一节一节比" tone="night">
      <p className="row9">上一次请求</p><Train cars={cars} changed={[]} />
      <p className="row9">这一次请求</p><Train key={String(back)} cars={next} changed={["time"]} />
      <div className="bar bar9"><p aria-live="polite">{back ? "前面全对上了，只有车尾是新的" : "车头变了，后面一节都不算"}</p><button type="button" className="run-btn" onClick={() => setMine(!back)}>{back ? "挪回车头" : "把时间挪到车尾"}</button></div>
    </Frame>
  );
}

/* ───────────── layers ───────────── */

const EVENTS = [{ id: 0, text: "什么都没变" }, { id: 1, text: "手册更新了" }, { id: 2, text: "工具改了" }, { id: 3, text: "聊到下一轮" }];
function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 0, 1, 3][Math.min(step, 3)] : 0);
  const hit = [[1, 1, 1], [1, 0, 0], [0, 0, 0], [1, 1, 1]][now];
  return (
    <Frame slideId="layers" eyebrow="讲解 · 断点" title="像书签，夹在稳定内容的末尾">
      <div className="books9">{["工具 + system prompt", "产品手册", "之前的对话"].map((n, i) => <div key={n} className={`book9 ${hit[i] ? "hit" : "miss"}`}><i className="tag9" data-clip>断点</i><b>{n}</b><small>{["几个月不变", "每周更新", "只往后长"][i]}</small><em>{hit[i] ? "命中" : "重新存"}</em></div>)}<div className="book9 tail"><b>新问题</b><small>每次都不同</small><em>不存</em></div></div>
      <Pills label="发生了什么" value={now} onPick={pick} options={EVENTS} />
      <p className={`foot-line ${show(step, 2)}`} aria-live="polite">{["三层都命中", "前面那层照样命中，后面的重新存", "最前面变了，后面全要重新存", "说过的话不会变，前面都能接着用"][now]}</p>
    </Frame>
  );
}

/* ───────────── skills ───────────── */

const PACKS = [{ name: "报销制度", icon: "money", tone: "coral" }, { name: "IT 申请", icon: "tool", tone: "sky" }, { name: "合同规则", icon: "doc", tone: "mint" }];
function SkillsSlide() {
  const step = useStep("skills");
  const { isClassroom } = useLesson();
  const [lazy, setLazy] = useState<boolean | null>(null);
  const on = lazy ?? (isClassroom && step >= 2);
  const [ask, setAsk] = useState(0);
  return (
    <Frame slideId="skills" eyebrow="讲解 · 按需加载" title="买瓶水，用不着背帐篷">
      <div className="bag9">
        <div className="shelf9">{PACKS.map((p, i) => { const inBag = !on || i === ask; return <div key={p.name} className={`pack9 tone-${p.tone} ${inBag ? "in" : ""}`}><Icon name={p.icon} /><b>{p.name}</b><small>{inBag ? "几万 token，带上了" : "只带一行目录"}</small></div>; })}</div>
        <div className="carry9"><p>这次请求背了多少</p><i><em style={{ width: on ? "36%" : "100%" }} /></i><b aria-live="polite">{on ? "只背用得上的那本" : "三本全背着，用上的就一本"}</b></div>
      </div>
      <div className="bar"><Pills label="用户问了" value={ask} onPick={setAsk} options={[{ id: 0, text: "“打车费能报吗？”" }, { id: 1, text: "“想换台电脑”" }, { id: 2, text: "“这条能签吗？”" }]} /><button type="button" className="run-btn push-right" onClick={() => setLazy(!on)}>{on ? "改回全背着" : "用到再拿"}</button></div>
    </Frame>
  );
}

/* ───────────── hunt ───────────── */

const DUMP = [
  { t: "现在是 2026-03-04 14:03:27", bad: "时间精确到秒，每次都变" }, { t: "你是公司内部的知识助手……" }, { t: "工具：search, create_ticket, get_user", bad: "从字典里取的，下次顺序就换了" },
  { t: "知识库摘要（生成于 14:03:25）", bad: "内容没变，生成时间变了" }, { t: "报销：发票要在 30 天内提交……" }, { t: "用户：差旅标准是多少？" }
];
function HuntSlide() {
  const step = useStep("hunt");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const told = isClassroom ? [0, 2, 3].slice(0, Math.max(0, Math.min(step, 3))) : [];
  const open = [...new Set([...mine, ...told])];
  const found = [0, 2, 3].filter((i) => open.includes(i)).length;
  return (
    <Frame slideId="hunt" eyebrow="讲解 · 查命中率" title="哪几行，每次都在变？" tone="night">
      <div className="two hunt9">
        <div className="dump9">{DUMP.map((d, i) => { const on = open.includes(i); return <button key={d.t} type="button" aria-pressed={on} className={on ? (d.bad ? "bad" : "fine") : ""} onClick={() => setMine((m) => [...m, i])}><code>{d.t}</code>{on && <small>{d.bad ?? "这行不用动"}</small>}</button>; })}</div>
        <div className="rate9"><svg viewBox="0 0 200 120" aria-hidden><path d="M20 105A80 80 0 0 1 180 105" className="arc0" /><path d="M20 105A80 80 0 0 1 180 105" className="arc1" pathLength="100" strokeDasharray={`${[4, 34, 62, 92][found]} 100`} /></svg><b>命中率{["很低", "上来一点", "又上来一截", "稳稳的"][found]}</b><p>找到 {found} / 3 处</p><p className={`note9 ${show(step, 4)}`}>都是一个毛病：前缀里有东西在动</p></div>
      </div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="聊到第十轮了" practiceId="history-cache"
    question={inLang("前九轮说过的话，能用缓存吗？", "Can the first nine turns come from the cache?")}
    options={[
      { label: inLang("不能，对话一直在变", "No, a conversation keeps changing"), outcome: "wrong:no" },
      { label: inLang("只有 system prompt 能", "Only the system prompt can"), outcome: "wrong:sys" },
      { label: inLang("能，在历史末尾放个断点", "Yes, with a breakpoint at the end of the history"), outcome: "correct" }
    ]}
    rightNote="对，历史只往后长，前面不动" retryNote="变的是尾巴，前面九轮呢？">
    <div className="turns9">{Array.from({ length: 10 }, (_, i) => <span key={i} className={i === 9 ? "now" : ""}>{i + 1}</span>)}</div><p className="quote">第 10 轮：“那保修呢？”</p>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const C: Record<string, Car> = { user: { id: "user", name: "用户名", w: 1 }, sys: { id: "sys", name: "system prompt", w: 2 }, q: { id: "q", name: "新问题", w: 1 }, tools: { id: "tools", name: "20 个工具", w: 2 }, kb: { id: "kb", name: "商品知识库", w: 4 }, hist: { id: "hist", name: "对话历史", w: 2 }, promo: { id: "promo", name: "今日促销", w: 1 } };
const ORDERS = [
  { ids: ["user", "sys", "q", "tools", "kb", "hist"], marks: [], say: "换个用户，第一节就变，后面全白存", rate: 2 },
  { ids: ["tools", "sys", "kb", "user", "q", "hist"], marks: [2], say: "三块大的排到前面，放第一个断点", rate: 66 },
  { ids: ["tools", "sys", "kb", "user", "hist", "q"], marks: [2, 4], say: "历史末尾再放一个，下一轮接着用", rate: 78 },
  { ids: ["tools", "sys", "kb", "promo", "user", "hist", "q"], marks: [2, 5], say: "促销天天换，从说明书里拆出来", rate: 78 }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? Math.min(step, 3) : 0);
  const o = ORDERS[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="重排一份客服请求" compact>
      <p className="row9 dark">换一个用户来问，哪几节还能命中？</p>
      <Train key={now} cars={o.ids.map((i) => C[i])} changed={["user", "q", "promo", "hist"]} mark={o.marks} />
      <div className="meter9"><span>能命中的</span><i><em style={{ width: `${o.rate}%` }} /></i></div>
      <div className="bar"><p aria-live="polite">{o.say}</p><button type="button" className="run-btn" onClick={() => pick((now + 1) % 4)}>{now === 3 ? "从头看" : "再挪一步"}</button></div>
      <div className={`two price9 ${show(step, 4)}`}><p><b>第一次存</b>比原价贵一点</p><p><b>以后每次读</b>大多只要原价的十分之一</p></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const PARTS = [
  { id: "date", name: "今天的日期和值班人员", k: 1, rank: 2 }, { id: "sys", name: "system prompt", k: 2, rank: 0 }, { id: "q", name: "这一轮的问题", k: 1, rank: 3 },
  { id: "doc", name: "IT 政策文档", k: 30, rank: 1 }, { id: "tools", name: "工具定义", k: 4, rank: 0 }, { id: "hist", name: "对话历史", k: 6, rank: 2 }
];
const nameOf = (id: string) => PARTS.find((p) => p.id === id)!;
const BEST = ["tools", "sys", "doc", "hist", "date", "q"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("reorder-request");
  const [order, setOrder] = useState<string[]>([]);
  const [mark, setMark] = useState<number | null>(null);
  const [buy, setBuy] = useState<number | null>(null);
  const [miss, setMiss] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  const list = revealed && outcome !== "correct" ? BEST : order;
  const at9 = revealed && outcome !== "correct" ? 2 : mark;
  const stable = ["tools", "sys", "doc"];
  const firstBad = list.findIndex((id) => !stable.includes(id));
  const ok = at9 !== null && (firstBad < 0 || at9 < firstBad);
  const saved = ok ? list.slice(0, at9 + 1).reduce((s, id) => s + nameOf(id).k, 0) : 0;
  const change = () => setMiss(null);
  const check = () => {
    if (order.length < 6 || mark === null || buy === null) return submit("other");
    const sorted = stable.every((id) => order.indexOf(id) < 3) && order.indexOf("doc") === 2 && order[5] === "q";
    const w = !sorted ? "order" : mark !== 2 ? "break" : buy !== 1 ? "skill" : null;
    setMiss(w); submit(w ? `wrong:${w}` : "correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把这份请求重新排好" compact>
      <div className="re9">
        <div className="pile9"><p className="step9"><i>1</i>按从稳到变，一块一块点进去</p>
          <div>{PARTS.map((p) => <button key={p.id} type="button" disabled={list.includes(p.id) || done} onClick={() => { change(); setOrder((o) => [...o, p.id]); }}>{p.name}<small>{p.k} 千 token</small></button>)}</div>
          <p className="step9"><i>3</i>采购规则，2 万 token，十次用不到一次</p>
          <Pills label="采购规则" value={done ? 1 : buy} disabled={done} onPick={(v) => { change(); setBuy(v); }} options={[{ id: 0, text: "每次都带上" }, { id: 1, text: "问到采购才加载" }, { id: 2, text: "删掉" }]} /></div>
        <div className="line9"><p className="step9"><i>2</i>点一条缝，放断点</p>
          <ol>{Array.from({ length: 6 }, (_, i) => { const id = list[i]; return <li key={i} className={id ? (ok && at9 !== null && i <= at9 ? "hit" : "put") : ""}>{id ? <><button type="button" className="block9" disabled={done} title="拿出来" onClick={() => { change(); setMark(null); setOrder((o) => o.filter((x) => x !== id)); }}>{nameOf(id).name}</button>{i < 5 && <button type="button" className={`slit9 ${at9 === i ? "on" : ""}`} disabled={done} aria-label={`在“${nameOf(id).name}”后面放断点`} onClick={() => { change(); setMark(i); }}>{at9 === i ? "断点" : "＋"}</button>}</> : <span>第 {i + 1} 块</span>}</li>; })}</ol></div>
        <div className="foot9"><div className="meter9"><span>每次能命中</span><i><em style={{ width: `${(saved / 44) * 100}%` }} /></i><b>{saved} 千</b></div>
          {done ? <p className="done-line pop">三万六千 token，以后每次都便宜</p> : <>{miss && <p className="retry-line">{miss === "order" ? "会变的排得太靠前了" : miss === "break" ? "断点的位置再挪挪" : "采购规则再想想"}</p>}<button type="button" className="run-btn" onClick={check}>就这么发</button></>}</div>
      </div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="稳的在前，变的在后" today="打印一次你们系统的完整请求，找找第一行有没有会变的东西"
    cards={[{ tone: "mint", name: "从头比", text: "前面一变，后面全不算", icon: "search" }, { tone: "sunshine", name: "夹书签", text: "断点放在稳定内容末尾", icon: "flag" }, { tone: "sky", name: "用到再拿", text: "用得少的，别每次都背", icon: "box" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb", title: "Prompt caching with the Claude API", note: "官方笔记 · 看 “Example 3: Explicit cache breakpoints”" }, { href: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", title: "Prompt caching", note: "官方文档 · 看 “Structuring your prompt”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <BlocksSlide key="blocks" />, <PrefixSlide key="prefix" />, <LayersSlide key="layers" />, <SkillsSlide key="skills" />, <HuntSlide key="hunt" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
