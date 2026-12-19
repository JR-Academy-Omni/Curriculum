import { useState } from "react";

// Day 2 · Prompt 六要素. One page per narration section, in the same order.

import { ExamQuestion, FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import CoverScene from "./components/CoverScene";
import { parallax } from "./components/kit";
import { CopyButton, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The six parts keep one colour each on every page of the day. `guess`: what Claude assumes without it. */
const PARTS = [
  { id: "role", name: "角色背景", tint: "coral", ask: "你是谁，什么处境？", line: "我是培训公司的运营，下个月要开一门面向职场新人的 Excel 课。", guess: "随便哪家公司" },
  { id: "task", name: "任务", tint: "sky", ask: "具体产出什么？", line: "写一封邮件，邀请上过我们上一门课的学员报名。", guess: "一篇差不多的东西" },
  { id: "reader", name: "读者", tint: "mint", ask: "写给谁看？", line: "他们大多是三十岁左右的行政，平时用 Excel 记账。", guess: "所有人" },
  { id: "limit", name: "约束", tint: "sunshine", ask: "必须怎样，不能怎样？", line: "200 字以内，不提价格，不用感叹号。", guess: "想写多长写多长" },
  { id: "material", name: "材料", tint: "bubblegum", ask: "依据什么写？", line: "课程大纲、开课日期和讲师介绍，贴在下面。", guess: "自己编一点" },
  { id: "format", name: "输出格式", tint: "sky2", ask: "交出来长什么样？", line: "主题行一句，正文三段，最后一行是报名按钮的文案。", guess: "想到哪写到哪" }
] as const;

/* ───────────── 1 · 封面 ───────────── */

const Stack = () => (
  <div className="stack3d">{PARTS.map((p) => <span key={p.id} className={`tint-${p.tint}`}>{p.name}</span>)}</div>
);

function Welcome() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="Day 2" tone="night" backdrop={
      <CoverScene orbit={["给谁看？", "多少字？", "依据什么？", "长什么样？"].map((text) => ({ text }))}><div className="cover-result"><Stack /></div></CoverScene>
    }>
      <div className="cover-copy" {...parallax}>
        <h1 className="hero-title cover-in">Prompt<br />六要素</h1>
        <p className="lead">别再让 Claude 靠猜</p>
        <div className={`versus ${show(step, 2)}`}><p>帮我写封邮件</p><i aria-hidden>→</i><p>一份能直接用的</p></div>
        <div className="cover-result-phone"><Stack /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · 正确，但没用 ───────────── */

const SHOPS = [{ name: "培训公司", tint: "sky" }, { name: "健身房", tint: "coral" }, { name: "宠物店", tint: "mint" }];

function Stranger() {
  const step = useStep("stranger");
  const { isClassroom } = useLesson();
  const [shop, setShop] = useState(0);
  const [tried, setTried] = useState<number[]>([0]);
  const pick = (i: number) => { setShop(i); if (!tried.includes(i)) setTried([...tried, i]); };
  return (
    <Frame slideId="stranger" eyebrow="它不认识你" title="正确，但没用">
      <div className="shops">
        <div className="shop-ask"><p className="me">帮我写一篇新课程的宣传文案。</p></div>
        <div className={`poster3d tint-${SHOPS[shop].tint} ${show(step, 1)}`} key={shop}>
          <b>{SHOPS[shop].name}</b>
          <p>全新课程火热上线！内容系统全面，老师经验丰富，适合每一位想提升自己的你。名额有限，立即报名！</p>
        </div>
        <div className={`shop-pick ${show(step, 2)}`}>
          <h2>换一家试试</h2>
          <div role="group" aria-label="换一家公司">{SHOPS.map((s, i) => <button key={s.name} type="button" className={shop === i ? "on" : ""} aria-pressed={shop === i} onClick={() => pick(i)}>{s.name}</button>)}</div>
          <p className="swap" role="status"><strong>{tried.length}</strong>家用过<strong>0</strong>个字要改</p>
        </div>
      </div>
      <p className={`moral ${show(step, isClassroom ? 3 : 0)}`}>你不说，它就按<span className="marker">最常见的情况</span>去猜</p>
    </Frame>
  );
}

/* ───────────── 3 · 六样 ───────────── */

function Six() {
  const step = useStep("six");
  const { isClassroom } = useLesson();
  const [toggled, setToggled] = useState<string[]>([]);
  const taught = !isClassroom ? 0 : step >= 3 ? 6 : step === 2 ? 4 : step === 1 ? 2 : 0;
  // 任务 is what people already write, so it is there from the start.
  const isOn = (id: string, i: number) => (i < taught || id === "task") !== toggled.includes(id);
  const count = PARTS.filter((p, i) => isOn(p.id, i)).length;
  return (
    <Frame slideId="six" eyebrow="六样东西" title="缺一样，它就猜一样" compact>
      <div className="six">
        <div className="blocks" role="group" aria-label="六样东西">
          {PARTS.map((p, i) => {
            const on = isOn(p.id, i);
            return (
              <button key={p.id} type="button" aria-pressed={on} className={`block tint-${p.tint}${on ? " on" : ""}`}
                onClick={() => setToggled((old) => (old.includes(p.id) ? old.filter((id) => id !== p.id) : [...old, p.id]))}>
                <strong>{p.name}</strong><span>{p.ask}</span>
              </button>
            );
          })}
        </div>
        <div className="build">
          <p className="build-count"><strong>{count}</strong>/ 6 {count === 6 ? "可以发了" : "剩下的，它会猜"}</p>
          {PARTS.map((p, i) => isOn(p.id, i)
            ? <p key={p.id} className={`build-line tint-${p.tint}`}>{p.line}</p>
            : <p key={p.id} className="build-line guess">{p.name}没说，Claude 猜：{p.guess}</p>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 划边界 ───────────── */

function Source() {
  const step = useStep("source");
  const { isClassroom } = useLesson();
  const [pressed, setPressed] = useState<boolean | null>(null);
  const strict = pressed ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="source" eyebrow="材料" title="材料里没写的，让它直说没有" tone="night">
      <div className="bound">
        <div className="paper">
          <b>你贴的材料</b>
          <p>Excel 数据透视表入门</p><p>下周三 晚 7 点</p><p>讲师：陈老师</p>
        </div>
        <div className={`reply ${show(step, 1)}${strict ? " strict" : ""}`}>
          <b>Claude 写的讲师介绍</b>
          {strict
            ? <p>本次直播由陈老师主讲。<mark>从业年限：材料里没有写。</mark><mark>证书：材料里没有写。</mark></p>
            : <p>本次直播由陈老师主讲。陈老师<mark>有十年企业培训经验</mark>，<mark>持有专业讲师证书</mark>。</p>}
          <small>{strict ? "两个空，你去问清楚再补" : "亮起来的两处，材料里都没有"}</small>
        </div>
      </div>
      <button type="button" className={`rule-switch${strict ? " on" : ""}`} role="switch" aria-checked={strict} onClick={() => setPressed(!strict)}>
        <i aria-hidden /><span>只用这些材料里的信息，没写的，请直接说没有。</span>
      </button>
      <p className={`newcomer ${show(step, 3)}`}><b>新同事测试</b>他很聪明，但今天第一天上班。只看你这段话，能直接动手吗？</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Frame slideId="check" eyebrow="课堂提问" title="全是套话，先做哪一步？" compact>
    <div className="ask">
      <blockquote className="says"><i aria-hidden>“</i>帮我写一份<br />竞品简报。<footer>市场专员发给 Claude 的全部内容</footer></blockquote>
      <ExamQuestion practiceId="generic-brief"
        en="The brief comes back generic. What should she do first?" zh="拿回来的简报全是行业套话，最该先做什么？"
        options={[
          { en: "Ask Claude to go deeper.", zh: "让 Claude 写得更深入一点。", outcome: "wrong:deeper" },
          { en: "Send the same request to a stronger model.", zh: "换一个更强的模型，原样再发一遍。", outcome: "wrong:model" },
          { en: "Add which competitors to compare, who will read it and the format, then resend.", zh: "补上比哪几家、给谁看、要什么格式，再发一次。", outcome: "correct" },
          { en: "Ask Claude to check its own draft for problems.", zh: "让 Claude 检查一下自己写的有没有问题。", outcome: "wrong:self" }
        ]} />
    </div>
  </Frame>
);

/* ───────────── 6 · 演示 ───────────── */

const SHORT = "帮我写一封给学员的课程提醒邮件。";
const FULL = [
  { tint: "coral", text: "我是一家职业培训公司的运营，下周三晚上七点要开一场“Excel 数据透视表入门”的线上直播课，讲师是陈老师。" },
  { tint: "sky", text: "请写一封提醒邮件，" },
  { tint: "mint", text: "读者是已经报名的职场新人，大多是行政和销售助理，没学过透视表。" },
  { tint: "sunshine", text: "200 字以内，语气像同事提醒，不用感叹号，不提价格。" },
  { tint: "bubblegum", text: "邮件里要有直播时间、需要提前装好 Excel、以及如果错过可以看回放。" },
  { tint: "sky2", text: "输出格式：主题行一句，正文两段，最后一行放“加入直播”按钮的文案。" }
];
const TESTS = [
  { id: "length", name: "200 字以内", result: "不到 150 字，过" },
  { id: "tone", name: "像同事提醒，没有感叹号，没提价格", result: "一个感叹号都没有，也没写价格，过" },
  { id: "facts", name: "时间、装 Excel、看回放", result: "三样都在，过" },
  { id: "shape", name: "主题行 + 两段 + 按钮", result: "一行、两段、一个按钮，过" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<boolean | null>(null);
  const [tested, setTested] = useState<string[]>([]);
  const full = view ?? (isClassroom && step >= 2);
  const last = tested[tested.length - 1];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="同一封邮件，发两次" compact>
      <div className="two-way" role="group" aria-label="看哪一次">
        <button type="button" aria-pressed={!full} className={full ? "" : "on"} onClick={() => setView(false)}>只发一句</button>
        <button type="button" aria-pressed={full} className={full ? "on" : ""} onClick={() => setView(true)}>补齐六样</button>
      </div>
      <div className={`demo2${full ? " full" : ""}`}>
        <div className="sent-prompt">{full ? FULL.map((f) => <span key={f.text} className={`tint-${f.tint}`}>{f.text}</span>) : <p>{SHORT}</p>}</div>
        {full ? (
          <div className={`mail good look-${last ?? "none"}`} key="full">
            <p className="subject shape"><mark className="facts">下周三晚 7 点</mark>，Excel 数据透视表直播课</p>
            <p className="shape">你报名的“Excel 数据透视表入门”，下周三晚上七点线上开课，陈老师带着做。没学过透视表也没关系，这一节就是从头讲的入门课。</p>
            <p className="shape">上课前请<mark className="facts">先在电脑上装好 Excel</mark>，到时候可以跟着一起做。那天要是赶不上，<mark className="facts">课后可以看回放</mark>。</p>
            <p className="join shape">加入直播</p>
          </div>
        ) : (
          <div className="mail" key="short">
            <p className="subject">课程提醒</p>
            <p>亲爱的学员，您好！感谢您报名我们的课程。课程即将开始，请您提前做好准备，准时参加。</p>
            <p>如有任何疑问，欢迎随时与我们联系。祝您学习愉快！</p>
            <p className="blank">哪门课？几点？要准备什么？</p>
          </div>
        )}
      </div>
      {full && (
        <div className={`tests ${show(step, 4)}`} role="group" aria-label="逐条对">
          {TESTS.map((t) => <button key={t.id} type="button" aria-pressed={tested.includes(t.id)} className={tested.includes(t.id) ? "on" : ""} onClick={() => setTested([...tested.filter((id) => id !== t.id), t.id])}><i>{tested.includes(t.id) ? "✓" : ""}</i><span>{tested.includes(t.id) ? t.result : t.name}</span></button>)}
        </div>
      )}
    </Frame>
  );
}

/* ───────────── 7 · 你来做 ───────────── */

const HINTS: Record<string, string> = {
  role: "我是……，这周要……", task: "写一封 / 一张 / 一段……", reader: "给……看，他们……", limit: "多少字，什么不能提", material: "把真的内容贴进来", format: "几段，先写什么"
};
const EMPTY_WORDS = /某某|XX|xx|××|公司的情况|公司情况|相关资料/;

function Practice() {
  const { outcome, revealed, submit } = usePractice("six-parts");
  const [original, setOriginal] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [best, setBest] = useState<string | null>(null);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const filled = PARTS.filter((p) => fields[p.id]?.trim());
  const prompt = [...filled.map((p) => `${p.name}：${fields[p.id].trim()}`), ...(fields.material?.trim() ? ["只用材料里的信息，没写的，请直接说没有。"] : [])].join("\n");
  const finish = () => {
    setChanged(false);
    if (fields.material && EMPTY_WORDS.test(fields.material)) submit("wrong:material");
    else if (filled.length < 5) submit("wrong:thin");
    else if (!original.trim() || !best) submit("other");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="拿你自己的一句话来改" compact>
      <div className="do2">
        <div className="write">
          <label className="original"><b>这周真发过的一句</b>
            <textarea rows={1} value={original} disabled={done} placeholder="比如：帮我写一下这周的周报" onChange={(e) => { setChanged(true); setOriginal(e.target.value); }} /></label>
          <div className="fields">
            {PARTS.map((p) => (
              <label key={p.id} className={`field tint-${p.tint}${fields[p.id]?.trim() ? " on" : ""}`}><b>{p.name}</b>
                <textarea rows={2} value={fields[p.id] ?? ""} disabled={done} placeholder={HINTS[p.id]} onChange={(e) => { setChanged(true); setFields({ ...fields, [p.id]: e.target.value }); }} /></label>
            ))}
          </div>
        </div>
        <div className="result">
          <div className="full-prompt">
            <div className="full-text">{filled.length ? <>{filled.map((p) => <p key={p.id} className={`tint-${p.tint}`}><b>{p.name}</b>{fields[p.id]}</p>)}{fields.material?.trim() && <p>只用材料里的信息，没写的，请直接说没有。</p>}</> : <p className="waiting">左边写一样，这里就多一行</p>}</div>
            <div className="do-actions"><CopyButton text={original} label="复制原来那句" disabled={!original.trim()} /><CopyButton text={prompt} label="复制完整版" disabled={!filled.length} /></div>
          </div>
          <p className="which">两个新对话并排看，差别最大的是哪样带来的？</p>
          <div className="best" role="group" aria-label="差别最大的是哪一样">{PARTS.map((p) => <button key={p.id} type="button" disabled={done} aria-pressed={best === p.id} className={`tint-${p.tint}${best === p.id ? " on" : ""}`} onClick={() => { setChanged(true); setBest(p.id); }}>{p.name}</button>)}</div>
          {!done && <button type="button" className="run-btn" onClick={finish}>做完了</button>}
          {outcome && !changed && <TeacherReply practiceId="six-parts" outcome={outcome} />}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8、9 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个坑，翻开看看" tone="night">
    <FlipCards slideId="pitfalls" cards={[
      { say: "写得越长，它越懂我", title: "不是长，是各有位置", fix: "六样分行写，或者加小标题。它读起来像清单，你改起来也快。", tint: "coral" },
      { say: "根据我们公司的情况来写", title: "它没见过你们公司", fix: "这句话对它是空的。要么把内容贴上，要么把情况说清楚。", tint: "sunshine" },
      { say: "请认真一点，写专业些", title: "加了力，没加信息", fix: "考场选项里也常见。先问一句：缺的那样东西，它补上了吗？", tint: "sky" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="今天带走三句话"
    keeps={[
      { big: "不说就猜", text: "Claude 不知道你的情况，只会按最常见的来", tint: "coral" },
      { big: "先问六样", text: "输出空泛，看看缺了哪一样", tint: "sunshine" },
      { big: "补信息", text: "比催它“认真一点”有用得多", tint: "sky" }
    ]}
    next="活儿太大怎么办：把它拆成小步，每一步设一个检查点。"
    watch={{ title: "Lesson 7: Effective prompting techniques (Deep Dive)", why: "背景、例子、步骤、格式，一次讲清。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=2YCaBqP8muw", length: "11 分 54 秒" }} />
);

export const slides = withQuiz([<Welcome />, <Stranger />, <Six />, <Source />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />]);
