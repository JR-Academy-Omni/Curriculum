import { useState } from "react";

// Day 20 · 跟不熟悉 AI 的人讲清楚. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Sheet, Sorter, Swaps, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The boss. `mood` 0 = frown … 3 = relaxed: the brows level out and the mouth turns up. */
const Boss = ({ mood }: { mood: number }) => {
  const m = Math.min(mood, 3) / 3;
  return (
    <svg className="boss20" viewBox="0 0 300 320" aria-hidden>
      <path className="suit" d="M20 320c0-66 52-96 130-96s130 30 130 96z" /><path className="tie" d="M136 232h28l10 88h-48z" />
      <circle className="face" cx="150" cy="130" r="104" /><path className="hair" d="M46 130C40 46 96 14 150 14s110 32 104 116c-14-38-40-54-104-54s-90 16-104 54z" />
      <circle className="dot" cx="110" cy="138" r="11" /><circle className="dot" cx="190" cy="138" r="11" />
      <path className="line" d={`M82 ${100 + 8 * m}L130 ${122 - 16 * m}M218 ${100 + 8 * m}L170 ${122 - 16 * m}`} /><path className="line" d={`M108 192Q150 ${164 + 62 * m} 192 192`} />
    </svg>
  );
};

/* ───────────── 2 · 两头 ───────────── */

const SIDES = [
  { v: "都不信", t: "“AI 写的？全部重做！”", s: "省下的时间，又没了", tint: "sky" }, { v: "有点慌", t: "“我先从头看一遍……”", s: "他不知道该看哪儿", tint: "sky" },
  { v: "心里有数", t: "“数字查过了？那我看预算。”", s: "知道哪儿能信，哪儿要看", tint: "mint" },
  { v: "有点飘", t: "“别的报告也给它吧。”", s: "先问一句，哪些不该交", tint: "coral" }, { v: "都能做", t: "“赔偿方案，也让它定吧！”", s: "这个，不能交", tint: "coral" }
];

function Stakes() {
  const step = useStep("stakes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [2, 4, 0, 2, 2, 2][Math.min(step, 5)] : 4);
  const S = SIDES[at];
  return (
    <Frame slideId="stakes" eyebrow="两头的误会" title="他站在哪一头？" tone="night" compact>
      <div className={`says20 tint-${S.tint}`} key={at} role="status"><strong>{S.t}</strong><span>{S.s}</span></div>
      <div className="seesaw20" aria-hidden><i style={{ transform: `rotate(${(at - 2) * 4.5}deg)` }}><b style={{ left: `${8 + at * 21}%` }} className={at === 2 ? "ok" : ""} /></i><u /></div>
      <input className="range20" type="range" min={0} max={4} value={at} aria-label="他站在哪一头" aria-valuetext={S.v} onChange={(e) => setMine(Number(e.target.value))} />
      <div className="ends20"><span>AI 都不能信</span><span>AI 什么都能做</span></div>
      <At slide="stakes" at={4} className="cost20"><p><b>往高偏</b>出了事才看得见</p><p><b>往低偏</b>每周都在付</p></At>
    </Frame>
  );
}

/* ───────────── 3 · 做了哪一步 ───────────── */

function Step() {
  const step = useStep("step");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"vague" | "exact" | null>(null);
  const view = mine ?? (isClassroom && step >= 1 ? "exact" : "vague");
  const exact = view === "exact";
  return (
    <Frame slideId="step" eyebrow="第一件事" title="它做了哪一步？" compact>
      <Switch label="两种写法" value={view} onChange={setMine} options={[{ id: "vague", text: "用 AI 辅助完成" }, { id: "exact", text: "整理、起草" }]} />
      <p className={`sent20 ${exact ? "tint-mint" : "tint-coral"}`} key={view} role="status">{exact ? "Claude 把二十份面谈记录整理成一张分类表，起草了一页总结。" : "本次工作使用 AI 辅助完成。"}</p>
      <div className="b-cols checks20">
        <p className={exact ? "yes" : "no"}><b>数量</b>{exact ? "二十份" : "没有，对不出"}</p>
        <p className={exact ? "yes" : "no"}><b>动作</b>{exact ? "整理、起草" : "没有，对不出"}</p>
      </div>
      <At slide="step" at={3} className="verbs20"><p className="mine"><b>它真做过</b>整理 · 归类 · 起草</p><p className="ask"><b>先想想是谁做的</b>分析 · 判断 · 决定</p></At>
    </Frame>
  );
}

/* ───────────── 4 · 什么没交给它 ───────────── */

const Gap = () => (
  <Frame slideId="gap" eyebrow="第二件事" title="交给它，还是留给我？" compact>
    <Sorter className="gp20" end="分完了。边界说得越具体，老板越放心"
      items={[
        { text: "把二十份记录整理成分类表", box: "it", why: "这是它做的那一步，写进说明。", hint: "这一步它能直接做，再想想？" },
        { text: "起草一页总结初稿", box: "it", why: "它起草，你来改。", hint: "起草是它做的，改和定才是你的。" },
        { text: "决定哪些建议要采纳", small: "牵涉到每个人的处境", box: "me", why: "它不了解每个人的处境，这一步归你。", hint: "它不知道每个人的处境，谁来定？" },
        { text: "判断上季度内部的决定有没有影响结论", box: "me", why: "那些决定不在记录里，它没法知道。", hint: "这些内部的决定，它看得到吗？" }
      ]}
      boxes={[{ id: "it", name: "交给它", note: "写明做了哪一步", tint: "sky" }, { id: "me", name: "留给我", note: "写明为什么", tint: "coral" }]} />
  </Frame>
);

/* ───────────── 5 · 谁在哪把关 ───────────── */

const WHO = ["我", "人事主管", "相关同事", "有人"];
const WHAT = ["数字对原始记录，抽查十份", "涉及个人的内容，逐条看", "审核", "看一遍"];

function Guard() {
  const step = useStep("guard");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState<string | null>(null);
  const [what, setWhat] = useState<string | null>(null);
  const auto: [string, string] | null = !isClassroom || step < 1 ? null : step === 1 ? ["有人", "审核"] : step === 2 ? ["我", WHAT[0]] : ["人事主管", WHAT[1]];
  const w = who ?? auto?.[0] ?? null, t = what ?? auto?.[1] ?? null;
  const verdict = !w || !t ? "选一个人，再选看什么" : !WHO.slice(0, 2).includes(w) ? "老板有疑问，不知道去敲谁的门" : !WHAT.slice(0, 2).includes(t) ? "看什么？看到什么程度？没说" : "岗位和内容都在，能写进说明";
  const good = !!w && !!t && WHO.slice(0, 2).includes(w) && WHAT.slice(0, 2).includes(t);
  return (
    <Frame slideId="guard" eyebrow="第三件事" title="谁，看什么？" compact>
      <div className="b-cols top pick20">
        <div className="grp20" role="group" aria-label="谁"><b>谁</b>{WHO.map((x) => <button key={x} type="button" aria-pressed={w === x} className={w === x ? "on" : ""} onClick={() => setWho(x)}>{x}</button>)}</div>
        <div className="grp20" role="group" aria-label="看什么"><b>看什么</b>{WHAT.map((x) => <button key={x} type="button" aria-pressed={t === x} className={t === x ? "on" : ""} onClick={() => setWhat(x)}>{x}</button>)}</div>
      </div>
      <p className={`say20 ${good ? "good" : ""}`} role="status"><b>{w ?? "？"}</b>{t ?? "？"}</p>
      <p className="verdict20" role="status">{verdict}</p>
    </Frame>
  );
}

/* ───────────── 6 · AI 说的 ───────────── */

function Said() {
  const step = useStep("said");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const fixed = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="said" eyebrow="谁在负责" title="这句话，谁说的？" tone="night" compact>
      <div className={`stage20${fixed ? " fixed" : ""}`}>
        <div className="line20" key={String(fixed)}>{fixed ? <><p><b>Claude</b>整理了三个市场的数据</p><p><b>我</b>核对了关键数字</p><p><b>我</b>的判断是，先试一个</p></> : <p className="lone">“Claude 分析了，我们该进这个市场。”</p>}</div>
        <button type="button" className="run-btn" aria-pressed={fixed} onClick={() => setMine(!fixed)}>{fixed ? "看原来那句" : "换个说法"}</button>
      </div>
      <At slide="said" at={3} className="trans20"><b>transparency 透明</b><span>哪部分来自 Claude，哪部分经过谁的手</span></At>
      <p className={`b-moral ${show(step, 4)}`}>谁提交，<span className="marker">谁负责</span></p>
    </Frame>
  );
}

/* ───────────── 7 · 短一点 ───────────── */

const PIECES = [
  { t: "Claude 把二十份面谈记录整理成分类表，并起草总结初稿。", need: "它做了哪一步" },
  { t: "这份总结是大语言模型读完材料之后生成的。", fluff: true },
  { t: "它不了解公司内部的决定和每个人的处境，建议由我来写。", need: "什么没交给它" },
  { t: "我前后调了五遍提示词才满意。", fluff: true },
  { t: "表里数字我对过原始记录，抽查十份。", need: "数字谁查过、查了多少" },
  { t: "涉及个人的内容没有写进总结，终稿由人事主管再看一遍。", need: "谁在把关" }
];

function Short() {
  const step = useStep("short");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState<number[]>([]);
  const gone = (i: number) => cut.includes(i) || (isClassroom && step >= 2 && !!PIECES[i].fluff);
  const kept = PIECES.filter((_, i) => !gone(i));
  const chars = kept.reduce((n, p) => n + p.t.length, 0);
  const lost = PIECES.find((p, i) => gone(i) && p.need);
  const stray = PIECES.some((p, i) => p.fluff && !gone(i));
  const msg = lost ? `删掉这句，老板会少知道：${lost.need}` : stray ? "再看看，哪一句删掉，老板也不会少知道什么？" : "刚好，该有的都有，老板读得完";
  return (
    <Frame slideId="short" eyebrow="说清楚，不等于说得多" title="删掉哪一句，他也不少知道？" compact>
      <div className="pieces20" role="group" aria-label="说明的句子">
        {PIECES.map((p, i) => <button key={p.t} type="button" aria-pressed={gone(i)} className={gone(i) ? "cut" : ""} onClick={() => setCut(gone(i) ? cut.filter((x) => x !== i) : [...cut, i])}>{p.t}</button>)}
      </div>
      <div className="meter20"><span className={chars <= 150 ? "ok" : ""}>{chars} / 150 字</span><p className={lost ? "warn" : stray ? "" : "ok"} role="status">{msg}</p></div>
    </Frame>
  );
}

/* ───────────── 8 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="feedback-report" title="向主管汇报，怎么开口？"
    scene={<div className="b-quote tint-sunshine heap20"><div aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><footer>三百条客户反馈<br />一份改进建议</footer></div>}
    en="Which opening fits best?" zh="哪一句开场最合适？"
    options={[
      { en: "“Claude analyzed the feedback, and its suggestions are reliable.”", zh: "“Claude 分析了反馈，建议很可靠。”", outcome: "wrong:reliable" },
      { en: "“I wrote this report. Claude only fixed a few words for me.”", zh: "“报告是我写的，Claude 就改了几个词。”", outcome: "wrong:small" },
      { en: "“AI did most of it, so please check anything that looks odd.”", zh: "“大部分是 AI 做的，哪儿怪你就看看。”", outcome: "wrong:push" },
      { en: "“Claude sorted it, I sampled 40, I wrote the advice; budget is yours.”", zh: "“Claude 归类，我抽查 40 条，建议我写，预算你定。”", outcome: "correct" }
    ]} />
);

/* ───────────── 9 · 逐句看 ───────────── */

const OPENERS = [
  { t: "“Claude 分析了反馈，建议很可靠。”", m: [false, false, false], lack: "缺依据：谁判断的可靠？查过多少？" },
  { t: "“报告是我写的，Claude 就改了几个词。”", m: [false, false, true], lack: "缺实话：三百条是它整理的。" },
  { t: "“大部分是 AI 做的，哪儿怪你就看看。”", m: [true, false, false], lack: "缺你的位置：他不知道该看哪里，责任也递了出去。" },
  { t: "“Claude 归类，我抽查 40 条，建议我写，预算你定。”", m: [true, true, true], lack: "什么都不缺。" }
];
const MARKS = ["做了哪一步", "谁查了什么", "谁来定"];

function Options() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const order = [3, 0, 1, 2];
  const at = mine ?? (isClassroom ? order[Math.min(step, 3)] : 3);
  const seen = (i: number) => i === at || (isClassroom && order.indexOf(i) < step) || (!isClassroom && mine === null);
  return (
    <Frame slideId="options" eyebrow="四句话" title="每一句，缺什么？" compact>
      <div className="grid20" role="group" aria-label="四种开场白">
        <div className="head20" aria-hidden><span /><b>{MARKS[0]}</b><b>{MARKS[1]}</b><b>{MARKS[2]}</b></div>
        {OPENERS.map((o, i) => (
          <button key={o.t} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>
            <span>{o.t}</span>{o.m.map((ok, j) => <em key={MARKS[j]} className={seen(i) ? (ok ? "yes" : "no") : ""}>{seen(i) ? (ok ? "有" : "缺") : "?"}</em>)}
          </button>
        ))}
      </div>
      <p className="lack20" role="status" key={at}>{OPENERS[at].lack}</p>
    </Frame>
  );
}

/* ───────────── 10 · 三种讲法 ───────────── */

const AUD = [
  { id: "boss", name: "老板", care: "结果、风险、谁兜底", say: "面谈整理好了。Claude 做了归类和初稿，数字我核过，个人内容没写进去，结论归我负责。" },
  { id: "mate", name: "接手的同事", care: "入口在哪，要检查什么", say: "从这张表进。Claude 整理和起草，接手后要把数字对原始记录，再抽几份看。" },
  { id: "client", name: "客户", care: "靠不靠谱，出了问题找谁", say: "初稿由 Claude 起草，数字由我方分析师核对，结论由我们负责。" }
] as const;

function Audience() {
  const step = useStep("audience");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<(typeof AUD)[number]["id"] | null>(null);
  const id = mine ?? (isClassroom ? (["boss", "boss", "mate", "client", "client"] as const)[Math.min(step, 4)] : "boss");
  const a = AUD.find((x) => x.id === id)!;
  return (
    <Frame slideId="audience" eyebrow="听的人不同" title="同一件事，换谁听？" compact>
      <Switch label="听的人" value={id} onChange={setMine} options={AUD.map((x) => ({ id: x.id, text: x.name }))} />
      <div className="aud20" key={id}><p className="care"><b>他关心</b>{a.care}</p><p className="said" role="status">{a.say}</p></div>
      <At slide="audience" at={4} className="same20"><p><b>Claude 做了</b>归类、起草</p><p><b>人做了</b>核对、判断</p><span>事实不变，变的是详略和重点</span></At>
    </Frame>
  );
}

/* ───────────── 11 · 会出错吗 ───────────── */

const REPLY = [
  { q: "“基本不会。”", r: "“你拿什么保证？”", mood: 1 }, { q: "“经常错。”", r: "“那这份东西还能用吗？”", mood: 0 },
  { q: "“会，所以每个数字对原始记录，抽了十份。”", r: "“行，我抽一份看看。”", mood: 3 }
];

function Err() {
  const step = useStep("error");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [null, 0, 2, 2, 2][Math.min(step, 4)] : null);
  return (
    <Frame slideId="error" eyebrow="被追问" title="“它会不会出错？”" compact>
      <div className="b-cols err20">
        <div className="boss-box20"><Boss mood={at === null ? 1 : REPLY[at].mood} /><p role="status">{at === null ? "它会不会出错？" : REPLY[at].r}</p></div>
        <div className="reply20" role="group" aria-label="你怎么答">{REPLY.map((x, i) => <button key={x.q} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setMine(i)}>{x.q}</button>)}</div>
      </div>
      <At slide="error" at={4} className="b-mid">现在有人问，你说得出查了多少吗？</At>
    </Frame>
  );
}

/* ───────────── 12 · 推介给团队 ───────────── */

const Pitch = () => {
  const step = useStep("pitch");
  return (
    <Frame slideId="pitch" eyebrow="推介给团队" title="哪些活，先交给它试？" compact>
      <Judge yes="适合" no="先别交" items={[
        { say: "每周整理一批记录，按类别归好", truth: true, why: "材料现成，步骤固定，做错了你能发现。" },
        { say: "决定谁的绩效要降一级", truth: false, why: "牵涉到具体的人，要有内部背景才能定。先别交，起码要有人守在前面。" },
        { say: "给没人复核的财务数字写结论", truth: false, why: "出了错没人发现得了。" }
      ]} />
      <p className={`first20 ${show(step, 3)}`}><b>从这件小事试</b>会议纪要初稿，试一周，看核对花了多久</p>
    </Frame>
  );
};

/* ───────────── 13 · 演示：起草 ───────────── */

const TAGS = ["材料给全", "三件事点名", "一百五十字", "读的是老板"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState(false);
  const gone = cut || (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="请 Claude 起草这段说明" compact>
      <p className="b-me ask20">我把二十份离职面谈整理成了分类表，起草了总结，数字我核对过，上传前去掉了姓名和工号，涉及个人的内容没有写进总结。请写一段一百五十字以内的说明，给不熟悉 AI 的老板看，讲清三件事，不要夸大，也不要贬低。</p>
      <div className={`tags20 ${show(step, 2)}`}>{TAGS.map((t) => <span key={t}>{t}</span>)}</div>
      <button type="button" className={`cut20${gone ? " gone" : ""}`} aria-pressed={gone} onClick={() => setCut(true)}><s>“Claude 保证了分类的准确性。”</s><b>{gone ? "“我抽查了十份，分类与原文一致。”" : "它保证不了，点一下划掉"}</b></button>
    </Frame>
  );
}

/* ───────────── 14 · 多疑的老板 ───────────── */

const JABS = [{ q: "资料上传，合规吗？", a: "上传前已去掉姓名和工号，用的是公司允许的账号" }, { q: "抽查够不够？", a: "抽了十份，每份对原文" }, { q: "错了，谁签字？", a: "我签" }];

function Skeptic() {
  const step = useStep("boss");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const n = JABS.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="boss" eyebrow="老师演示" title="请它演一个多疑的老板" compact>
      <p className="b-me ask20">请你扮演一位对 AI 很怀疑的老板，读我这段说明，提出三个你最担心的问题。</p>
      <div className="b-cols jab-row20">
        <Boss mood={n} />
        <div className="jabs20" role="group" aria-label="老板的三个问题">{JABS.map((j, i) => <button key={j.q} type="button" aria-pressed={open(i)} className={open(i) ? "on" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{j.q}</strong><span>{open(i) ? j.a : "补一句"}</span></button>)}</div>
      </div>
      <At slide="boss" at={4} className="b-mid">最后，找一个没用过 Claude 的真人读一遍</At>
    </Frame>
  );
}

/* ───────────── 15 · 自己的一段 ───────────── */

const Practice = () => (
  <Sheet practiceId="explain-note" title="讲给没用过 AI 的人"
    fields={[
      { id: "did", label: "它做了哪一步", hint: "Claude 把二十份记录整理成表，起草了初稿", tint: "sky", rows: 3 }, { id: "not", label: "什么没交给它", hint: "它不了解每个人的处境，建议是我写的", tint: "coral", rows: 3 },
      { id: "who", label: "谁来把关", hint: "数字我对过原表，涉及个人的，人事主管逐条看", tint: "mint", rows: 3 }
    ]}
    compose={(v) => ["did", "not", "who"].map((k) => v[k]).filter(Boolean).join("\n")}
    empty="写好的一段话，在这儿"
    check={(v) => { const all = Object.values(v).join(""); return /保证|完全准确|绝对|百分之百|100%|不会出错|零错误/.test(all) ? "wrong:brag" : /^.{0,4}(人工审核|有人看|会审核|人工把关|人工复核).{0,3}$/.test(v.who ?? "") ? "wrong:who" : all.length > 260 ? "wrong:long" : ["did", "not", "who"].some((k) => (v[k] ?? "").length < 8) ? "other" : "correct"; }} />
);

/* ───────────── 16 · 改别人的说明 ───────────── */

const Pitfalls = () => {
  const step = useStep("pitfalls");
  return (
    <Frame slideId="pitfalls" eyebrow="先改别人的" title="每句只有一处要改" tone="night" compact>
      <Swaps items={[
        { say: "“我就让它润色了一下。”", title: "改成：整理了什么，起草了什么", fix: "照实写出它做的那一步，别人才不会在发现后连真的那部分也不信。", tint: "coral" },
        { say: "“Claude 太厉害了，一下就做完了！”", title: "加上：我核了什么，判断是谁的", fix: "你核了数字，你做了判断。写出来，出了事别人才知道找谁。", tint: "sunshine" },
        { say: "“之后会有人工审核的。”", title: "换成：谁，看什么", fix: "“人事主管，逐条看涉及个人的内容。”写不出来，这一环可能不存在。", tint: "mint" }
      ]} />
      <At slide="pitfalls" at={2} className="b-mid">回到你的草稿：这句里谁做了什么？拿着它能查吗？</At>
      <p className={`b-small ${show(step, 3)}`}>答不上来的那一句，圈出来改，不用重写整段。</p>
    </Frame>
  );
};

const Close = () => (
  <Wrap also={{ title: "Claude in action: use-cases by role", href: "https://academy.claude.com/courses/claude-101/claude-in-action-use-cases-by-role", length: "2 分钟" }} title="老板，我来讲一下"
    keeps={[
      { big: "回中间", text: "不吹什么都能，不怕什么都错", tint: "sky" },
      { big: "三件事", text: "做了哪步、什么没交、谁把关", tint: "mint" },
      { big: "我负责", text: "别拿“AI 说的”当依据", tint: "coral" }
    ]}
    next="你的 Project，东西都放对了吗？"
    read={{ title: "What happens when you talk to AI?", why: "五分钟短片，学学它怎么给外行讲。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai", length: "5 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>老板问<br />这靠谱吗？</>} lead="讲到他点头" orbit={["数据对吗？", "AI 写的？", "谁负责？", "都让它来！"]} art={<div className="art20"><Boss mood={0} /></div>} />,
  <Stakes />, <Step />, <Gap />, <Guard />, <Said />, <Short />, <Check />, <Options />, <Audience />, <Err />, <Pitch />, <Demo />, <Skeptic />, <Practice />, <Pitfalls />, <Close />
]);
