import { useState } from "react";

// Day 3 · 大活拆小步. One page per narration section, in the same order.

import { Ask, Cover, Swaps } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const CUTS = [{ name: "定大纲", tint: "coral" }, { name: "写数据", tint: "sky" }, { name: "写建议", tint: "mint" }, { name: "通读", tint: "sunshine" }] as const;

/* ───────────── 1 · 封面：一大块，切成四块 ───────────── */

const Loaf = () => (
  <div className="loaf">{CUTS.map((c, i) => <span key={c.name} className={`tint-${c.tint}`}><b>{i + 1}</b>{c.name}</span>)}</div>
);

/* ───────────── 2 · 一桶漆 ───────────── */

const ROOMS = ["背景", "数据", "分析", "建议", "计划"];

function Once() {
  const step = useStep("once");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const walls = picked ?? (isClassroom && step < 1 ? 1 : 5);
  return (
    <Frame slideId="once" eyebrow="一口气写完" title="一桶漆，刷几面墙？">
      <div className="b-row walls-pick" role="group" aria-label="一次刷几面墙"><span>一次回答要写</span>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-pressed={walls === n} className={`b-pill${walls === n ? " on" : ""}`} onClick={() => setPicked(n)}>{n}</button>)}<span>块</span></div>
      <div className="paint">
        <div className="bucket" aria-hidden><i style={{ height: "62%" }} /><b>一次回答的心思</b></div>
        <div className="walls">{ROOMS.map((r, i) => <div key={r} className="wall"><i style={{ opacity: i < walls ? 1 / walls : 0 }} /><b>{r}</b><span>{i < walls ? (walls === 1 ? "写得很透" : walls < 4 ? "还行" : "点到为止") : "先不写"}</span></div>)}</div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>而且写到一半，你<span className="marker">插不上嘴</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 在哪一站发现 ───────────── */

const STOPS = [
  { name: "大纲", redo: 0, say: "改几行字，五分钟的事" },
  { name: "写完第 1 章", redo: 6, say: "还好，后面的没跟着错" },
  { name: "写完第 3 章", redo: 18, say: "有点疼了" },
  { name: "全部写完", redo: 30, say: "三十页，从头来" }
];

function Stops() {
  const step = useStep("stops");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? (step >= 2 ? 0 : 3) : 0);
  return (
    <Frame slideId="stops" eyebrow="检查点" title="方向错了，你在哪一站发现？" tone="night">
      <div className="road" role="group" aria-label="在哪一站发现方向错了">
        {STOPS.map((s, i) => <button key={s.name} type="button" aria-pressed={at === i} className={at === i ? "on" : i < at ? "passed" : ""} onClick={() => setPicked(i)}><i>{at === i ? "⚑" : ""}</i><strong>{s.name}</strong></button>)}
      </div>
      <div className="redo">
        <div className="pages" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={i < STOPS[at].redo ? "bad" : ""} style={{ transitionDelay: `${i * 14}ms` }} />)}</div>
        <p className="redo-say" role="status"><strong>{STOPS[at].redo}</strong><span>页要重写<em>{STOPS[at].say}</em></span></p>
      </div>
      <p className={`b-moral rule ${show(step, 3)}`}>停在<b>错了最贵</b>、又<b>最早看得出</b>的地方</p>
    </Frame>
  );
}

/* ───────────── 4 · 开口第一句 ───────────── */

const WAYS = [
  { id: "idea", name: "出点子", eg: "活动主题", tint: "bubblegum", say: "先给我五个方向，每个一句话，我来挑。", not: "直接给我一个最好的" },
  { id: "why", name: "做分析", eg: "报名为什么少了", tint: "sky", say: "先列出你看到的规律，和对应的行，再下结论。", not: "先说结论，再解释" },
  { id: "form", name: "照样子写", eg: "每周周报", tint: "mint", say: "照这份上周的周报来写，结构和长短都一样。", not: "写得像我们平时那样" },
  { id: "cite", name: "引材料", eg: "合同摘要", tint: "sunshine", say: "每句话后面，标出它出自材料的哪一段。", not: "请准确引用" }
] as const;

function Ways() {
  const step = useStep("ways");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom && step >= 2 ? 3 : isClassroom && step === 1 ? 1 : 0);
  const way = WAYS[at];
  return (
    <Frame slideId="ways" eyebrow="换问法" title="活儿不同，开口第一句也不同">
      <div className="ways">
        <div className="way-keys" role="group" aria-label="四种活儿">{WAYS.map((w, i) => <button key={w.id} type="button" aria-pressed={i === at} className={`tint-${w.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><strong>{w.name}</strong><span>{w.eg}</span></button>)}</div>
        <div key={way.id} className={`way-say tint-${way.tint}`} role="status"><small>别这么说</small><s>{way.not}</s><small>这么开口</small><p>{way.say}</p></div>
      </div>
      <p className={`b-text way-later ${show(step, 3)}`}>每季度都要做的活，这几步还能固定进一个 Project，后面专门讲。</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="big-report" title="二十页的复盘，你会怎么劝她？"
    scene={<blockquote className="b-quote tint-sky">三个月的数据全在这儿了，写完整的复盘。<footer>项目经理准备一次发出去<br />20 页 · 要交给客户</footer></blockquote>}
    en="What is the better way to produce this client report?" zh="这份给客户的复盘，哪种做法更合适？"
    options={[
      { en: "Send everything at once, then revise the weak paragraphs one by one.", zh: "一次全发过去，写得不好的再逐段改。", outcome: "wrong:late" },
      { en: "Ask for a structure, confirm it, draft by section, then read through for conflicts.", zh: "先要结构，确认后分章写，最后通读找矛盾。", outcome: "correct" },
      { en: "Use the most capable model and have it write the full report in one pass.", zh: "用最强的模型，一次写完整份。", outcome: "wrong:model" },
      { en: "Have Claude score its own report and rewrite anything it rates below eight.", zh: "让 Claude 给自己打分，低于八分就重写。", outcome: "wrong:self" }
    ]} />
);

/* ───────────── 6 · 演示：找漏掉的一块 ───────────── */

const MISSING = ["下季度计划", "公司简介", "封面设计"];
const HALTS = [{ name: "第一停 · 看大纲", do: "有没有漏掉老板最关心的？", tint: "coral" }, { name: "第二停 · 看数字", do: "抽三个，回原表对行号", tint: "sky" }, { name: "第三停 · 通读", do: "列出前后说法不一样的地方", tint: "mint" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [tried, setTried] = useState<string | null>(null);
  const added = tried === MISSING[0] || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="季度汇报，我停了三次" compact>
      <div className="b-cols r fill halts-wrap">
        <div className="b-stack">
          <p className="b-me">读者是老板和三位部门负责人，最关心增长和成本。先不要写正文，只给我一份大纲，每部分一句话。</p>
          <div className={`missing ${show(step, 1)}`}><b>老板看完会问什么？大纲漏了哪一块</b><div className="b-row">{MISSING.map((m) => <button key={m} type="button" className={`b-pill${tried === m ? " on" : ""}`} disabled={added} onClick={() => setTried(m)}>{m}</button>)}</div>
            <p className="b-small" role="status">{added ? "对，他会问：下一步呢？" : tried ? "这个晚点补也来得及，再想想老板的最后一句话" : "点一个试试"}</p></div>
        </div>
        <ol className="outline3d" data-noclip>{["这季度一句话结论", "增长数据", "成本变化", "三件重点事", "遇到的问题"].map((x) => <li key={x}>{x}</li>)}{added && <li className="new">下季度计划</li>}</ol>
      </div>
      <div className="b-three halts">{HALTS.map((h, i) => <div key={h.name} className={`b-card tint-${h.tint} ${show(step, i === 0 ? 1 : i + 2)}`}><strong>{h.name}</strong><p>{h.do}</p></div>)}</div>
    </Frame>
  );
}

/* ───────────── 7 · 你来做：四步拆分表 ───────────── */

const ROWS = [
  { tint: "coral", give: "读者、篇幅、重点材料", look: "大纲里有没有漏掉老板最关心的一块" },
  { tint: "sky", give: "本季度的数据表", look: "抽三个数字，回原表对行号" },
  { tint: "mint", give: "前两步的小结", look: "每条建议后面，有没有对应的数据" },
  { tint: "sunshine", give: "全文", look: "同一个指标，前后数字一样吗" }
] as const;
const VAGUE = /^(看看|看一下|检查一下|对不对|没问题|还行|是否正确|看看对不对|检查)[。！]?$/;

function Practice() {
  const { outcome, revealed, submit } = usePractice("split-plan");
  const [name, setName] = useState("");
  const [cells, setCells] = useState<Record<string, string>>({});
  const [flag, setFlag] = useState<number | null>(null);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const set = (key: string, value: string) => { setChanged(true); setCells({ ...cells, [key]: value }); };
  const finish = () => {
    setChanged(false);
    const looks = ROWS.map((_, i) => (cells[`look${i}`] ?? "").trim());
    if (looks.some((l) => !l) || ROWS.some((_, i) => !(cells[`give${i}`] ?? "").trim())) submit("wrong:short");
    else if (looks.some((l) => VAGUE.test(l) || l.length < 5)) submit("wrong:vague");
    else if (!name.trim() || flag === null) submit("other");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="拆一份你自己的大活" compact>
      <input className="job-name" aria-label="这份大活叫什么" value={name} disabled={done} placeholder="这份大活叫什么，比如：第四季度复盘" onChange={(e) => { setChanged(true); setName(e.target.value); }} />
      <div className="plan">
        <div className="plan-head" aria-hidden><span /><span>我给它什么</span><span>停下来，我看哪里</span><span>错了最贵</span></div>
        {ROWS.map((r, i) => (
          <div key={r.tint} className={`plan-row tint-${r.tint}${flag === i ? " flagged" : ""}`}>
            <b>{i + 1}</b>
            <textarea rows={2} aria-label={`第 ${i + 1} 步给什么`} placeholder={r.give} disabled={done} value={cells[`give${i}`] ?? ""} onChange={(e) => set(`give${i}`, e.target.value)} />
            <textarea rows={2} aria-label={`第 ${i + 1} 步看哪里`} placeholder={r.look} disabled={done} value={cells[`look${i}`] ?? ""} onChange={(e) => set(`look${i}`, e.target.value)} />
            <button type="button" className="flag" disabled={done} aria-pressed={flag === i} aria-label={`第 ${i + 1} 步最贵`} onClick={() => { setChanged(true); setFlag(i); }}>⚑</button>
          </div>
        ))}
      </div>
      <div className="plan-end">{!done && <button type="button" className="run-btn" onClick={finish}>拆好了</button>}{outcome && !changed && <TeacherReply practiceId="split-plan" outcome={outcome} />}</div>
    </Frame>
  );
}

/* ───────────── 8、9 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="这三个想法，划掉它" tone="night">
    <Swaps items={[
      { say: "拆得越细越好，来二十步", title: "四五步就够", fix: "光来回确认，就比自己写还累。错了贵的地方才值得停。", tint: "coral" },
      { say: "扫一眼，还行，继续", title: "先写好看哪里", fix: "发出这一步之前就想好：核哪几个数，对哪份材料。", tint: "sunshine" },
      { say: "把前面的全文再贴一遍", title: "只带小结走", fix: "确认过的写成两三句话，加上这一步要用的材料，就够了。", tint: "sky" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="今天带走三句话"
    keeps={[
      { big: "先拆开", text: "一口气写完，每块都浅，你还插不上嘴", tint: "coral" },
      { big: "停对地方", text: "错了最贵、又最早看得出的那一站", tint: "sunshine" },
      { big: "换问法", text: "创意要几个方向，分析先摆依据，引用标出处", tint: "sky" }
    ]}
    next="四份写坏了的输出，你来当医生，看看各是什么毛病。"
    watch={{ title: "Lesson 6: A closer look at Description", why: "要什么、怎么做、怎么配合，都说清楚。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=DmgujoZ1mmk", length: "4 分 21 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>大活<br />拆小步</>} lead="每一步，都停下来看一眼" orbit={["三十页", "一口气？", "先看大纲", "抽三个数"]} art={<Loaf />} />,
  <Once />, <Stops />, <Ways />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
