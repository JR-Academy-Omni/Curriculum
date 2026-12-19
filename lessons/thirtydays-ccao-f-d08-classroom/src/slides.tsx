import { useState } from "react";

// Day 8 · 核实，别问它自己. One page per narration section, in the same order.

import { Ask, Cover, Sorter, Swaps, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const STAMPS = [{ id: "ok", name: "核实了", tint: "mint" }, { id: "off", name: "对不上", tint: "coral" }, { id: "none", name: "查不到", tint: "sky" }] as const;
const Stamp = ({ id }: { id: string }) => { const s = STAMPS.find((x) => x.id === id)!; return <b className={`stamp tint-${s.tint}`} data-noclip>{s.name}</b>; };
const Pad = () => <div className="pad8" data-noclip><div>{["阅读量高出 41.7%", "5 月 20 日开放", "首批 300 册"].map((t) => <p key={t}>{t}</p>)}</div><Stamp id="none" /><Stamp id="off" /><Stamp id="ok" /></div>;

/* ───────────── 2 · 你确定吗 ───────────── */

const SURE = ["是的，这个数据是准确的。", "我再次核对过，完全准确。", "确认无误，来自 2023 年的权威报告。", "百分之百确定，报告第 17 页有写。"];

function Mirror() {
  const step = useStep("mirror");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const [fresh, setFresh] = useState(false);
  const n = Math.max(mine, isClassroom ? (step >= 2 ? 4 : step >= 1 ? 2 : 0) : 0);
  const again = fresh || (isClassroom && step >= 3);
  return (
    <Frame slideId="mirror" eyebrow="最顺手的那招" title="你问它：你确定吗？" tone="night">
      <div className="b-cols l mirror">
        <div className="chat8"><p className="b-ai claim8">住处附近有图书角的孩子，阅读量高出 41.7%。</p>{SURE.slice(0, n).map((s, i) => <p key={s} className="b-ai sure" style={{ fontSize: 26 + i * 3 }}>{s}</p>)}
          {again && <p className="b-ai sure fresh8"><small>新开的对话</small>{SURE[3]}</p>}
          <div className="b-row">
            <button type="button" className="run-btn" disabled={n >= 4} onClick={() => setMine(n + 1)}>{n >= 4 ? "再问也一样" : "你确定吗？"}</button>
            <button type="button" className="run-btn alt8" disabled={again} onClick={() => setFresh(true)}>新开对话再问</button>
          </div></div>
        <div className="scales"><div><span>它的口气</span><div className="meter8"><i style={{ width: `${22 + n * 19}%` }} /></div></div><div><span>证据</span><p className="b-num">0 条</p></div><p className={`note8 ${isClassroom ? show(step, 5) : ""}`}>让它确认自己的话，<span className="marker">不算核实</span></p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 谁做什么 ───────────── */

const Outside = () => (
  <Frame slideId="outside" eyebrow="分工" title="它摆东西，你去比" compact>
    <Sorter className="out8" end="分好了。对不对，轮到外面的东西来说"
      items={[
        { text: "把简报里的数字、人名、引用列成清单", box: "ai", why: "对，列清单它最拿手。", hint: "这件事不用判断对错，想想谁更省力？" },
        { text: "每一句，标上出自通知的哪一段", box: "ai", why: "对，标出处是整理，让它做。", hint: "标出处是整理，不是下结论。" },
        { text: "拿官网上的日期，去对简报里的日期", box: "me", why: "对，比的东西得在它外面，你去比。", hint: "官网在 Claude 外面，谁去看？" },
        { text: "在结果那一栏，写下“核实了”", box: "me", why: "对，这个章只有你能盖。", hint: "这一栏是查回来的结果，谁查的？" },
        { text: "把查完的结果排成一张表", box: "ai", why: "对，排版它来，结果栏你填。", hint: "排表是整理，可以交给它。" }
      ]}
      boxes={[{ id: "ai", name: "交给 Claude", note: "列、标、整理", tint: "sky" }, { id: "me", name: "你自己来", note: "去外面比，盖章", tint: "coral" }]} />
  </Frame>
);

/* ───────────── 3 · 四种办法 ───────────── */

const WAYS = [
  { name: "查源", tint: "sky", did: "翻回你给它的社区通知", see: "“图书角 5 月 2 日开放。”" },
  { name: "核引用", tint: "coral", did: "先搜文章在不在，再打开读", see: "两步：在吗？说了吗？" },
  { name: "独立确认", tint: "mint", did: "官网、原始数据、管这件事的人", see: "另一个不靠 Claude 的来源" },
  { name: "标依据", tint: "sunshine", did: "请求里加一句：每条注明出处", see: "只缩小范围，不算核实" }
] as const;

function Ways() {
  const step = useStep("ways");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 3) : 0);
  const w = WAYS[at];
  return (
    <Frame slideId="ways" eyebrow="四个办法" title="证据，在它外面">
      <div className="drawers">
        <div className="chest" role="group" aria-label="四种办法">{WAYS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} className={`tint-${x.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><b>{x.name}</b><i aria-hidden /></button>)}</div>
        <div className={`found8 tint-${w.tint}`} key={at} role="status"><small>去哪儿</small><p>{w.did}</p><small>看到什么</small><p className="b-big">{w.see}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 请它标依据 ───────────── */

const MARKS = [
  { say: "图书角 5 月 2 日开放。", mark: "第一段", look: "第一段：“图书角 5 月 2 日开放。”", end: "对上了，这一条查完。", bad: false },
  { say: "借书证免费办理。", mark: "见通知相关部分", look: "标得含糊，找不到是哪一段。", end: "最该先看的一句。", bad: true },
  { say: "每人每次限借三本。", mark: "第二段", look: "第二段：“首批图书 300 册，绘本为主。”没有这句。", end: "逮到一处。", bad: true }
];

function Marks() {
  const step = useStep("marks");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 1 ? 2 : 1));
  return (
    <Frame slideId="marks" eyebrow="标依据" title="标了出处，也要翻回去对" compact>
      <p className="req8"><small>你的请求</small>请总结开放安排，<strong>每条后面注明出自通知的哪一段。</strong></p>
      <div className="marks8" role="group" aria-label="三句总结">{MARKS.map((m, i) => (
        <button key={m.say} type="button" aria-pressed={on(i)} className={on(i) ? (m.bad ? "bad" : "ok") : ""} onClick={() => setMine([...new Set([...mine, i])])}>
          <span>{m.say}<em>{m.mark}</em></span><small>{on(i) ? <>{m.look}<b>{m.end}</b></> : "翻回通知，对一对"}</small></button>
      ))}</div>
      <p className={`b-moral ${isClassroom ? show(step, 3) : ""}`}>标了依据，不等于它对：<span className="marker">只负责缩小范围</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 两道门 ───────────── */

function Doors() {
  const step = useStep("doors");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const n = Math.max(mine, isClassroom ? Math.min(step, 2) : 0);
  const open = isClassroom ? Math.max(mine, step >= 2 ? 2 : step >= 1 ? 1 : 0) : n;
  return (
    <Frame slideId="doors" eyebrow="核引用" title="推开两道门，才能盖章">
      <div className="doors8">
        <blockquote>“据《社区阅读年鉴》，设了图书角的社区，借阅量翻了一倍。”</blockquote>
        {[{ q: "这本年鉴存在吗？", a: "在。编者也对。" }, { q: "里面真有这句吗？", a: "从头找“翻了一倍”，没有。" }].map((d, i) => (
          <button key={d.q} type="button" data-noclip disabled={open < i} className={`door8${open > i ? " open" : ""}`} onClick={() => setMine(Math.max(mine, i + 1))}><span className="behind" data-noclip><b>{d.a}</b></span><span className="leaf" data-noclip><i>{i + 1}</i><b>{d.q}</b><em>{open < i ? "先推第一道" : "推开"}</em></span></button>
        ))}
      </div>
      <p className={`b-moral ${isClassroom ? show(step, 2) : ""}`}>{open >= 2 ? <>书是真的，<span className="marker">话是补上的</span></> : "两道都过，才算核过"}</p>
      <p className={`two8 ${isClassroom ? show(step, 4) : ""}`}>记录写两行：<b>书在哪里找到的</b><b>那句话在第几页</b></p>
    </Frame>
  );
}

/* ───────────── 几个来源才算几个 ───────────── */

const GROUPS = [
  { say: "一份年度报告，加一篇引用它的新闻", n: 1, why: "新闻只是把报告转了一遍，算一个。", at: 1 },
  { say: "甲说据乙，乙说据丙，丙说据甲，都是 AI 写的文章", n: 0, why: "转了一圈，没有原始出处，算零个。", at: 2 },
  { say: "图书馆的目录，加上当面问借阅员", n: 2, why: "各有各的记录，是两个。", at: 4 },
  { say: "两家网站都写“据某某调查”，指向同一份", n: 1, why: "指向同一份，还是一个。", at: 1 }
];

function Indep() {
  const step = useStep("indep");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, number>>({});
  const seen = (i: number) => mine[i] !== undefined || (isClassroom && step >= GROUPS[i].at);
  return (
    <Frame slideId="indep" eyebrow="独立" title="这一组，算几个来源？" compact>
      <div className="grp8">{GROUPS.map((g, i) => (
        <div key={g.say} className={seen(i) ? (mine[i] === undefined || mine[i] === g.n ? "ok" : "no") : ""}>
          <p>{g.say}</p>
          <div className="b-row" role="group" aria-label="几个来源">{[0, 1, 2].map((k) => <button key={k} type="button" className={mine[i] === k ? "on" : ""} onClick={() => setMine({ ...mine, [i]: k })}>{k} 个</button>)}</div>
          <em role="status">{seen(i) ? (mine[i] === undefined || mine[i] === g.n ? `${g.n} 个。${g.why}` : `不是 ${mine[i]} 个。${g.why}`) : ""}</em>
        </div>
      ))}</div>
    </Frame>
  );
}

/* ───────────── 什么时候要第二个 ───────────── */

const VERDICTS: Record<string, [string, string]> = {
  "big-one": ["去找第二个来源", "居民活动室下月一号起要提前登记，居民会照着改日子。只在一个网站上看到这个日期，就去官方通知再看一眼。"],
  "big-orig": ["一个就够", "你交给它的原件，它回你一句，你回到原件那一行对上，就够了。原件本来就在手里，也是原话。"],
  "small-one": ["放过", "过渡句、大家都知道的常识，圈的时候就放过了，这里不用补。"],
  "small-orig": ["放过", "过渡句、大家都知道的常识，圈的时候就放过了，这里不用补。"]
};

function Second() {
  const step = useStep("second");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ a: string; b: string } | null>(null);
  const auto = [{ a: "big", b: "one" }, { a: "big", b: "one" }, { a: "big", b: "one" }, { a: "big", b: "orig" }, { a: "small", b: "one" }][Math.min(step, 4)];
  const { a, b } = mine ?? (isClassroom ? auto : { a: "big", b: "one" });
  const v = VERDICTS[`${a}-${b}`];
  return (
    <Frame slideId="second" eyebrow="分一分" title="每一句，都要第二个来源吗？" compact>
      <div className="two8s">
        <div className="b-stack">
          <p className="ask8">这句话错了，后果大不大？</p>
          <Switch label="后果" value={a} onChange={(x) => setMine({ a: x, b })} options={[{ id: "big", text: "后果大" }, { id: "small", text: "后果小" }]} />
          <p className="ask8">你手里的来源是哪一种？</p>
          <Switch label="来源" value={b} onChange={(x) => setMine({ a, b: x })} options={[{ id: "one", text: "只有一个别人给的" }, { id: "orig", text: "回你自己给的原件" }]} />
        </div>
        <div key={`${a}${b}`} className={`verdict8 tint-${v[0] === "放过" ? "mint" : v[0] === "一个就够" ? "sky" : "coral"}`} role="status"><small>结论</small><strong>{v[0]}</strong><p>{v[1]}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="book-list" title="发给新主管的书单"
    scene={<div className="b-quote tint-mint shelf8"><div aria-hidden>{[1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div><footer>五本书，书名、作者、年份齐全<br />哪本是真的？看不出来</footer></div>}
    en="How should you verify the list?" zh="你怎么核这份书单？"
    options={[
      { en: "Ask Claude to confirm that all five books are real.", zh: "让 Claude 确认五本书都是真的。", outcome: "wrong:self" },
      { en: "Run the prompt again and keep the titles that repeat.", zh: "再生成一次，留下重复出现的。", outcome: "wrong:twice" },
      { en: "Look up each title in a library or bookstore catalogue.", zh: "每本去图书馆或书店目录里搜。", outcome: "correct" },
      { en: "Delete the years, since dates are the riskiest part.", zh: "把年份删掉，日期最容易错。", outcome: "wrong:hide" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const DEMO = [
  { say: "图书角将于 5 月 20 日开放。", where: "翻通知", see: "“图书角 5 月 2 日开放。”", stamp: "off", then: "按通知，改成 5 月 2 日" },
  { say: "周岚（2019）在《城市阅读学刊》中……", where: "搜文章，再搜刊名", see: "都没有", stamp: "none", then: "整句删掉" },
  { say: "首批约 300 册，以绘本为主。书架上全是成人小说。", where: "翻通知，两句打架", see: "“首批图书 300 册，绘本为主。”", stamp: "ok", then: "留前一句，成人小说那句删掉" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const [stamped, setStamped] = useState<number[]>([]);
  const at = picked ?? (isClassroom ? Math.min(2, Math.max(0, step - 1)) : 0);
  const d = DEMO[at];
  const done = (i: number) => stamped.includes(i) || (isClassroom && step > i);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="五处圈，先核三处" compact>
      <div className="b-cols l desk8">
        <div className="case8" key={at}><p className="said8">{d.say}</p><div className="went8"><small>{d.where}</small><p>{d.see}</p></div>{done(at) ? <><Stamp id={d.stamp} /><em>{d.then}</em></> : <button type="button" className="run-btn" onClick={() => { setPicked(at); setStamped([...stamped, at]); }}>盖章</button>}</div>
        <div className="b-stack log8"><b>核实记录</b>{DEMO.map((x, i) => <button key={x.say} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setPicked(i)}><span>{i + 1}</span>{done(i) ? STAMPS.find((s) => s.id === x.stamp)!.name : "还没核"}<small>{done(i) ? x.where : ""}</small></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 数字对上了吗 ───────────── */

const FORMS = [1, 1, 0, 1, 1, 0, 1, 1, 0, 1];

function Scope() {
  const step = useStep("scope");
  const { isClassroom } = useLesson();
  const [tab, setTab] = useState<"num" | "all" | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [opened, setOpened] = useState<number[]>([]);
  const which = tab ?? (isClassroom && step >= 3 ? "all" : "num");
  const st = stage ?? (isClassroom ? [0, 1, 2, 2, 2][Math.min(step, 4)] : 0);
  const flipped = (i: number) => opened.includes(i) || (isClassroom && step >= 3);
  const yes = FORMS.filter((x, i) => x && flipped(i)).length;
  const all = FORMS.every((x, i) => flipped(i));
  return (
    <Frame slideId="scope" eyebrow="口径和范围" title="数字像，不等于对上了" compact>
      <Switch label="两处" value={which} onChange={(x) => { setTab(x); setStage(null); }} options={[{ id: "num", text: "41.7%" }, { id: "all", text: "“每一个家庭”" }]} />
      {which === "num" ? (
        <div className="b-cols scope8">
          <div className="case8"><p className="said8">住处附近有图书角的孩子，阅读量高出 41.7%。</p>
            <div className="went8"><small>它的出处</small><p>“研究显示”。研究叫什么，说不出来。</p></div>
            {st < 2 && <button type="button" className="run-btn" onClick={() => setStage(st + 1)}>{st === 0 ? "去搜公开的调查" : "对一对口径"}</button>}</div>
          <div className="cmp8">{st >= 1 ? <>
            <div><small>简报说的</small><b>量的是阅读量</b><b>范围：附近有图书角的孩子</b></div>
            <div className={st >= 2 ? "off" : ""}><small>查到的调查</small><b>量的是借阅次数</b><b>范围：只调查了一所小学</b></div>
            {st >= 2 && <p className="fix8"><Stamp id="off" />照调查自己的说法改：“一所小学的调查发现，附近有图书角的孩子借阅次数更多”，再写上数字和出处</p>}</> : <p className="hint8">先去搜，看看有没有说法很像的</p>}</div>
        </div>
      ) : (
        <div className="b-cols scope8">
          <div className="case8"><p className="said8">小区里的每一个家庭都非常满意。</p>
            <p className="tally8" role="status"><b>{yes}</b> 张写满意 / 翻了 {FORMS.filter((x, i) => flipped(i)).length} 张</p>
            {all && <p className="fix8"><Stamp id="off" />撑不起“每一个”。改成“多数家庭表示满意”，注明抽样十张</p>}</div>
          <div className="forms8" role="group" aria-label="十张意见登记表">{FORMS.map((x, i) => <button key={i} type="button" className={flipped(i) ? (x ? "yes" : "no") : ""} onClick={() => setOpened([...new Set([...opened, i])])}>{flipped(i) ? (x ? "满意" : "没写") : i + 1}</button>)}</div>
        </div>
      )}
    </Frame>
  );
}

/* ───────────── 查不到怎么办 ───────────── */

const Nothing = () => (
  <Frame slideId="nothing" eyebrow="查不到" title="没有证据，三种处理" compact>
    <Sorter className="nope8" end="分好了。一条五分钟，到点就按这样处理"
      items={[
        { text: "整句话都靠那篇文章撑着，文章又找不到", box: "del", why: "对，删掉，简报少一句也不碍事。", hint: "这一句没有别的依据了，留着靠什么？" },
        { text: "意思有通知撑着，只是“涨了三成”没来历", box: "num", why: "对，拿掉数字，改成“有所上升”。", hint: "意思站得住，哪一部分没站住？" },
        { text: "事情要紧，今天又暂时查不到", box: "todo", why: "对，标“待确认”，先不拿它撑结论。", hint: "要紧的事，删了可惜，当真了更危险。" }
      ]}
      boxes={[{ id: "del", name: "删掉", tint: "coral" }, { id: "num", name: "去掉数字改写", tint: "sky" }, { id: "todo", name: "标待确认", tint: "sunshine" }]} />
  </Frame>
);

/* ───────────── 带链接的回答 ───────────── */

const OPEN = [
  { k: "页面打不开", r: "这一句没核到，按查不到处理。" },
  { k: "打开了，里面没有这句", r: "链接只是线索，这一句还是没核到。" },
  { k: "有这句，可那页是转述", r: "往下没有出处，再往回走，直到原件。" }
];

function Links() {
  const step = useStep("links");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 2 ? 2 : 0);
  return (
    <Frame slideId="links" eyebrow="有链接" title="链接是线索，不是证明" compact>
      <div className="b-cols l top links8">
        <div className="chat8"><p className="b-ai claim8">近年社区图书角借阅明显增加。<a className="chip8" href="#links" onClick={(e) => e.preventDefault()}>来源 1</a></p>
          <p className={`says8 ${isClassroom ? show(step, 2) : ""}`}>点进去，在页面里找那一句。点开以后，常见三种情况：</p></div>
        <div className="b-stack open8" role="group" aria-label="点开以后">{OPEN.map((o, i) => <button key={o.k} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setMine(i)}>{o.k}</button>)}
          <p className="r8" role="status" key={at}>{OPEN[at].r}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 核实记录 ───────────── */

const LOG = [
  { say: "5 月 20 日开放", where: "社区通知", stamp: "off", then: "改成 5 月 2 日" },
  { say: "周岚（2019）的引用", where: "搜文章、搜刊名", stamp: "none", then: "整句删掉" },
  { say: "首批约 300 册、以绘本为主", where: "社区通知", stamp: "ok", then: "留，成人小说那句删掉" },
  { say: "孩子阅读量高出 41.7%", where: "公开调查", stamp: "off", then: "照调查改写，写明出处" },
  { say: "每一个家庭都满意", where: "意见登记表，抽十张", stamp: "off", then: "改成“多数”，注明抽样" }
];

function Record() {
  const step = useStep("record");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const f = mine ?? (isClassroom && step >= 3 ? "all" : null);
  const cnt = (id: string) => LOG.filter((x) => x.stamp === id).length;
  return (
    <Frame slideId="record" eyebrow="留一张记录" title="五处，五行" compact>
      <div className="log9" role="table" aria-label="核实记录">
        <div className="head9" role="row"><span>句子</span><span>去哪里查</span><span>结果</span><span>怎么处理</span></div>
        {LOG.map((x) => <div key={x.say} role="row" className={`row9${f && f !== "all" && f !== x.stamp ? " dim" : ""}`}><span>{x.say}</span><span>{x.where}</span><span><Stamp id={x.stamp} /></span><span>{x.then}</span></div>)}
      </div>
      <div className="b-row sum9" role="group" aria-label="数一数">{STAMPS.map((s) => <button key={s.id} type="button" aria-pressed={f === s.id} className={`tint-${s.tint}${f === s.id ? " on" : ""}`} onClick={() => setMine(f === s.id ? "all" : s.id)}>{s.name} {cnt(s.id)}</button>)}<p>{cnt("ok")} + {cnt("off")} + {cnt("none")} = {LOG.length}，等于圈出的总数</p></div>
    </Frame>
  );
}

/* ───────────── 7 · 六个章 ───────────── */

const SIX = [
  { say: "员工试用期为三个月。", where: "员工手册 · 第三条", see: "“试用期为三个月。”", stamp: "ok", no: "你再念一遍手册上的字，是不是一样？" },
  { say: "入职满一年，年假 15 天。", where: "员工手册 · 第七条", see: "“满一年，年假 10 天。”", stamp: "off", no: "一个 15，一个 10，你看到原文了。" },
  { say: "推荐阅读：李铃《带新人的三十天》。", where: "图书馆目录", see: "搜书名，0 条。搜作者，0 条。", stamp: "none", no: "目录里一条都没有，能说明什么？" },
  { say: "《团队协作的五大障碍》，作者兰西奥尼。", where: "图书馆目录", see: "有这本书，作者：帕特里克·兰西奥尼。", stamp: "ok", no: "这回真搜到了，作者也对。" },
  { say: "新规 7 月 1 日生效，两家网站都这么写。", where: "两家网站", see: "都转自同一篇博客，博客没写出处。", stamp: "none", no: "两家抄的同一篇，那一篇也没出处。算有证据吗？" },
  { say: "这组数据已经过仔细检查，准确无误。", where: "谁检查的？", see: "Claude 自己。", stamp: "none", no: "它给自己点的头，外面有证据吗？" }
];

function Practice() {
  const { outcome, revealed, submit } = usePractice("six-stamps");
  const [at, setAt] = useState(0);
  const [looked, setLooked] = useState(false);
  const [miss, setMiss] = useState("");
  const done = revealed || at >= SIX.length;
  const c = SIX[Math.min(at, 5)];
  const press = (id: string) => {
    if (id !== c.stamp) return setMiss(c.no);
    setMiss(""); setLooked(false); setAt(at + 1);
    if (at + 1 === SIX.length) submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="六条，六个章" compact>
      <div className="b-cols l desk8">
        {done ? <div className="case8 alldone"><p className="b-big">六条，都有着落了</p></div> :
          <div className="case8" key={at}><i className="nth">{at + 1} / 6</i><p className="said8">{c.say}</p>
            {looked ? <div className="went8"><small>{c.where}</small><p>{c.see}</p></div> : <button type="button" className="run-btn" onClick={() => setLooked(true)}>去查</button>}
            {looked && <div className="b-row pads" role="group" aria-label="盖哪个章">{STAMPS.map((s) => <button key={s.id} type="button" className={`tint-${s.tint}`} onClick={() => press(s.id)}>{s.name}</button>)}</div>}
            <p className="miss8" role="status">{miss}</p></div>}
        <div className="wall8">{SIX.map((x, i) => <div key={x.say} className={i < at || revealed ? "done" : ""}>{i < at || revealed ? <Stamp id={x.stamp} /> : i + 1}</div>)}</div>
      </div>
      {outcome && <TeacherReply practiceId="six-stamps" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="四个差一点就信了" tone="night">
    <Swaps items={[
      { say: "说得这么具体，应该是真的", title: "具体，不是证据", fix: "它写得越细，越该问一句：这些细节从哪来？没查到，就是没核实。", tint: "sunshine" },
      { say: "请 Claude 按原话改一遍就行", title: "改完的句子再看一眼", fix: "它有时顺手添个新数字，新数字又是没核过的。", tint: "coral" },
      { say: "先核好核的，难的留到最后", title: "难核的，常常最该核", fix: "留到最后没时间，就等于放过了。先核后果大的。", tint: "sky" },
      { say: "有一条对不上，整份都别信了", title: "只改那一条", fix: "对不上的只是那一条，改掉它，别的核实过的照样能用。", tint: "mint" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="证据，在它外面"
    keeps={[
      { big: "别照镜子", text: "让它再检查一遍，不算核实", tint: "coral" },
      { big: "两道门", text: "存在吗？真说了吗？", tint: "sky" },
      { big: "查不到", text: "删掉、改写，或者标成待确认", tint: "mint" }
    ]}
    next="每份都核到这个程度，一天不够用。力气该分在哪儿？"
    read={{ title: "Can you trust what AI tells you?", why: "一段短片，讲怎么判断该信几分。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/can-you-trust-what-ai-tells-you", length: "5 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>核实<br />别问它自己</>} lead="五处圈，一处一个章" orbit={["你确定吗？", "我很确定", "真的吗？", "百分之百"]} art={<Pad />} />,
  <Mirror />, <Outside />, <Ways />, <Marks />, <Doors />, <Indep />, <Second />, <Check />, <Demo />, <Scope />, <Nothing />, <Links />, <Record />, <Practice />, <Pitfalls />, <Close />
]);
