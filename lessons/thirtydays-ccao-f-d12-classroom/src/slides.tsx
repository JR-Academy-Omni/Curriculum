import { useEffect, useState } from "react";

// Day 12 · 模型档位和 effort 怎么选. One page per narration section, in the same order.

import { Ask, Cover, Series } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const TIERS = [
  { name: "最能干", who: "资深顾问", tint: "bubblegum", able: 92, fast: 35, save: 30 },
  { name: "均衡", who: "能干的同事", tint: "sky", able: 70, fast: 62, save: 62 },
  { name: "最快最省", who: "手快的助理", tint: "mint", able: 44, fast: 95, save: 95 }
] as const;
const Dial = ({ turn, name }: { turn: number; name: string }) => <div className="knob12"><i aria-hidden style={{ rotate: `${turn}deg` }} /><b>{name}</b></div>;
const Two = () => <div className="two12" data-noclip><Dial turn={-60} name="档位" /><Dial turn={50} name="effort" /></div>;

/* ───────────── 2 · 两个旋钮 ───────────── */

function Knobs() {
  const step = useStep("knobs");
  const { isClassroom } = useLesson();
  const [tier, setTier] = useState<number | null>(null);
  const [high, setHigh] = useState<boolean | null>(null);
  const t = tier ?? 1;
  const h = high ?? (isClassroom && step >= 2);
  const T = TIERS[t];
  const bars = [{ n: "本事", v: T.able, c: "able" }, { n: "细致", v: h ? 90 : 42, c: "deep" }, { n: "速度", v: Math.max(12, T.fast - (h ? 30 : 0)), c: "fast" }, { n: "省额度", v: Math.max(10, T.save - (h ? 30 : 0)), c: "save" }];
  return (
    <Frame slideId="knobs" eyebrow="别拧错" title="一个选人，一个给时间">
      <div className="b-cols mixer">
        <div className="b-stack">
          <div className="ctl12"><Dial turn={[60, 0, -60][t]} name="档位：选人" /><div role="group" aria-label="档位">{TIERS.map((x, i) => <button key={x.name} type="button" aria-pressed={t === i} className={t === i ? "on" : ""} onClick={() => setTier(i)}>{x.who}<small>{x.name}</small></button>)}</div></div>
          <div className="ctl12"><Dial turn={h ? 60 : -60} name="effort：时间" /><div role="group" aria-label="effort">{[false, true].map((x) => <button key={String(x)} type="button" aria-pressed={h === x} className={h === x ? "on" : ""} onClick={() => setHigh(x)}>{x ? "坐下来想透" : "扫一眼"}<small>{x ? "高" : "低"}</small></button>)}</div></div>
        </div>
        <div className="bars12">{bars.map((b) => <div key={b.n}><span>{b.n}</span><div className="tube"><i className={b.c} style={{ width: `${b.v}%` }} /></div></div>)}</div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>{h ? "多花功夫，" : "少花功夫，"}<span className="marker">{h ? "也多花时间和额度" : "本事还是那个人的"}</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 画线 ───────────── */

const LINES12 = [{ t: "五百条留言，贴标签", line: 32, best: 2 }, { t: "日常写作和改稿", line: 58, best: 1 }, { t: "长合同，找前后矛盾", line: 82, best: 0 }];

function Enough() {
  const step = useStep("enough");
  const { isClassroom } = useLesson();
  const [task, setTask] = useState<number | null>(null);
  const [who, setWho] = useState<number | null>(null);
  const at = task ?? (isClassroom && step >= 2 ? 2 : 0);
  const L = LINES12[at];
  const shown = who ?? (isClassroom && (step === 1 || step >= 2) ? L.best : null);
  const say = shown === null ? "挑一个人" : TIERS[shown].able < L.line ? "够不着这条线" : shown === L.best ? "刚好够，就他了" : "够是够，白花钱和时间";
  return (
    <Frame slideId="enough" eyebrow="先画线" title="够用的里面，挑最省的" tone="night">
      <div className="b-row">{LINES12.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => { setTask(i); setWho(null); }}>{x.t}</button>)}</div>
      <div className="towers" role="group" aria-label="三个人">
        <div className="line12" style={{ bottom: `${L.line}%` }} aria-hidden><span>够用线</span></div>
        {[2, 1, 0].map((i) => <button key={TIERS[i].name} type="button" aria-pressed={shown === i} className={`tint-${TIERS[i].tint}${shown === i ? " on" : ""}${TIERS[i].able < L.line ? " low" : ""}`} style={{ height: `${TIERS[i].able}%` }} onClick={() => { setTask(at); setWho(i); }}><b>{TIERS[i].who}</b><small>{TIERS[i].name}</small></button>)}
      </div>
      <p className="b-big towers-say" role="status">{say}</p>
    </Frame>
  );
}

/* ───────────── 4 · 换强的就好？ ───────────── */

const DRAFTS = {
  base: { say: "空", text: "我们将全面提升品牌影响力，拓展市场渠道，优化客户体验，实现高质量增长。" },
  strong: { say: "更流利地空", text: "以品牌势能为牵引，以全域渠道为支点，我们将持续深化客户价值，稳步迈向可持续增长的新阶段。" },
  fill: { say: "活了", text: "老客户复购掉了，我们先给买过两次的顾客打电话，问清为什么没再来；月底前，把配送时间缩到两天。" }
};

function WrongFix() {
  const step = useStep("wrongfix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<keyof typeof DRAFTS | null>(null);
  const at = mine ?? (isClassroom ? (step >= 2 ? "fill" : step >= 1 ? "strong" : "base") : "base");
  return (
    <Frame slideId="wrongfix" eyebrow="最爱考的坑" title="稿子很空，换个更强的？">
      <div className="b-cols l">
        <div className={`draft12 ${at}`} key={at}><small>增长计划</small><p>{DRAFTS[at].text}</p></div>
        <div className="b-stack">
          <button type="button" aria-pressed={at === "strong"} className={`fix12${at === "strong" ? " on" : ""}`} onClick={() => setMine("strong")}>换最强的模型</button>
          <button type="button" aria-pressed={at === "fill"} className={`fix12${at === "fill" ? " on" : ""}`} onClick={() => setMine("fill")}>补上读者和材料</button>
          <p className="b-big fix-say" role="status">{DRAFTS[at].say}</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>请求清楚吗？资料新吗？<span className="marker">真要更深的推理吗？</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="contract-clauses" title="漏掉的那一处矛盾"
    scene={<div className="b-quote tint-bubblegum deal12"><span>第 8 条：验收后 30 天付款</span><span>第 41 条：发货前付清全款</span><footer>请求清楚，合同是最新的<br />用的是最快最省的档位</footer></div>}
    en="What is the best adjustment?" zh="怎么调整最合适？"
    options={[
      { en: "Run the same request again on the same tier.", zh: "同一档位，把同样的请求再跑一遍。", outcome: "wrong:repeat" },
      { en: "Lower the effort so that it reads faster.", zh: "调低 effort，让它读得更快。", outcome: "wrong:lower" },
      { en: "Use a stronger tier or raise the effort, then verify.", zh: "换强一点的档位或调高 effort，再自己核对。", outcome: "correct" },
      { en: "Accept it, since only one conflict was missed.", zh: "就这样吧，只漏了一处。", outcome: "wrong:trust" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const NOTES12 = [["配送等了五天", "投诉"], ["客服很耐心，谢谢", "好评"], ["希望能夜间配送", "建议"], ["包装破了，要退款", "投诉"], ["第二次买了，还是好", "好评"], ["说明书字再大点", "建议"]] as const;

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [run, setRun] = useState(0);
  const [t, setT] = useState(0);
  const go = run > 0 || (isClassroom && step >= 1);
  useEffect(() => {
    if (!go) return;
    setT(0);
    const id = setInterval(() => setT((x) => { if (x >= 12) clearInterval(id); return x + 1; }), 220);
    return () => clearInterval(id);
  }, [go, run]);
  const fast = Math.min(6, t);
  const slow = Math.min(6, Math.floor(t / 2));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="同一件事，两个人做" compact>
      <div className="race12">
        <div className="notes12"><b>六条留言</b>{NOTES12.map(([n]) => <p key={n}>{n}</p>)}</div>
        {[{ n: fast, who: "手快的助理", c: "mint" }, { n: slow, who: "资深顾问", c: "bubblegum" }].map((r) => <div key={r.who} className={`lane12 tint-${r.c}`}><b>{r.who}</b>{NOTES12.map(([k, v], i) => <p key={k} className={i < r.n ? "in" : ""}>{i < r.n ? v : ""}</p>)}</div>)}
      </div>
      <div className="race-end"><button type="button" className="run-btn" onClick={() => setRun(run + 1)} disabled={go && slow < 6}>{go && slow >= 6 ? "再比一次" : "开始"}</button><p role="status">{!go ? "一模一样的话，发给两档" : slow < 6 ? (fast >= 6 ? "一个交了，一个还在写" : "都在贴……") : <>六条，<span className="marker">一模一样</span></>}</p></div>
    </Frame>
  );
}

/* ───────────── 7 · 五件事 ───────────── */

const Practice = () => (
  <Series practiceId="five-tiers" title="五件事，选人给时间" count={5} unit="第 # 件"
    fields={[{ id: "job", label: "你手上的一件活", hint: "给 300 份报名表分类" }, { id: "why", label: "一句理由", hint: "标签简单，量大，快的就够用" }]}
    picks={[{ id: "effort", ask: "effort", options: [{ name: "低", tint: "sunshine" }, { name: "高", tint: "coral" }] }, { id: "tier", ask: "档位", options: [...TIERS].reverse().map((t) => ({ name: t.name, tint: t.tint })) }]}
    check={(all) => all.every((e) => e.pick.tier === "最能干") ? "wrong:all-best" : all.some((e) => /最强.{0,4}最?好|保险|越强越好/.test(e.text.why)) ? "wrong:why" : all.some((e) => e.text.why.trim().length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三张卡，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "调高 effort，就是换个更强的", title: "还是同一个人", fix: "只是让他多坐一会儿，多检查一遍。本事没变。", tint: "coral" },
      { say: "选省的，总觉得对不起工作", title: "够用，就是对的", fix: "说得出“质量已经够”，这个选择就站得住。", tint: "mint" },
      { say: "不好？换一个再试", title: "先写半句：为什么换", fix: "写不出来，多半在碰运气。回去看看请求和资料。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="先画线，再挑人"
    keeps={[
      { big: "够用线", text: "够用的里面，挑快的、省的", tint: "mint" },
      { big: "两个旋钮", text: "档位换人，effort 给时间", tint: "sky" },
      { big: "先诊断", text: "缺材料，换谁来都空", tint: "coral" }
    ]}
    next="聊着聊着，它把你一开始的要求忘了？我们来治。"
    watch={{ title: "Which Claude model should you use?", why: "做完一件事，到底花多少？不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=71-8fJIGi34", length: "3 分 45 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>最强的<br />就最对吗？</>} lead="两个旋钮：选人，给时间" orbit={["用最强的", "太慢了", "够用就好", "再换一个"]} art={<Two />} />,
  <Knobs />, <Enough />, <WrongFix />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
