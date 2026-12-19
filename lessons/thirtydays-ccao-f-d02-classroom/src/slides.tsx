import { useState } from "react";

// Day 2 · Prompt 六要素. One page per narration section, in the same order.

import { Ask, At, Judge, Switch } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import CoverScene from "./components/CoverScene";
import { parallax } from "./components/kit";
import { CopyButton, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The six parts keep one colour each on every page of the day. `guess`: what Claude assumes without it. */
const PARTS = [
  { id: "role", name: "角色背景", tint: "coral", ask: "你是谁，什么处境？", line: "我是培训公司的运营，下周三晚上七点有一场 Excel 数据透视表直播，要提醒报名的人。", guess: "随便哪家公司" },
  { id: "task", name: "任务", tint: "sky", ask: "具体产出什么？", line: "写一封提醒邮件，发给已经报名的学员。", guess: "一篇差不多的东西" },
  { id: "reader", name: "读者", tint: "mint", ask: "写给谁看？", line: "他们是已报名的职场新人，大多是行政和销售助理，没学过透视表。", guess: "所有人" },
  { id: "limit", name: "约束", tint: "sunshine", ask: "必须怎样，不能怎样？", line: "200 字以内，语气像同事提醒，不用感叹号，不提价格。", guess: "想写多长写多长" },
  { id: "material", name: "材料", tint: "bubblegum", ask: "依据什么写？", line: "“Excel 数据透视表入门”，下周三晚七点，讲师陈老师。", guess: "自己编一点" },
  { id: "format", name: "输出格式", tint: "sky2", ask: "交出来长什么样？", line: "主题行一句，正文两段，最后一行是“加入直播”的按钮文案。", guess: "想到哪写到哪" }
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
  const taught = !isClassroom ? 0 : [0, 2, 4, 6][Math.min(step, 3)];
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
  const strict = pressed ?? (isClassroom && step >= 3);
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
      <p className={`newcomer ${show(step, 4)}`}><b>出来以后</b>时间、人名、要带的东西，回头对一遍材料，对得上再发。</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="generic-brief" title="全是套话，先做哪一步？"
    scene={<blockquote className="b-quote tint-sky">帮我写一份竞品简报。<footer>市场专员发给 Claude 的全部内容</footer></blockquote>}
    en="The brief comes back generic. What should she do first?" zh="拿回来的简报全是行业套话，最该先做什么？"
    options={[
      { en: "Ask Claude to go deeper.", zh: "让 Claude 写得更深入一点。", outcome: "wrong:deeper" },
      { en: "Send the same request to a stronger model.", zh: "换一个更强的模型，原样再发一遍。", outcome: "wrong:model" },
      { en: "Add which competitors to compare, who will read it and the format, then resend.", zh: "补上比哪几家、给谁看、要什么格式，再发一次。", outcome: "correct" },
      { en: "Ask Claude to check its own draft for problems.", zh: "让 Claude 检查一下自己写的有没有问题。", outcome: "wrong:self" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const SHORT = "帮我写一封给学员的课程提醒邮件。";
const FULL = [
  { tint: "coral", text: "我是一家职业培训公司的运营，下周三晚上七点，有一场“Excel 数据透视表入门”线上直播，讲师是陈老师。" },
  { tint: "sky", text: "请写一封提醒邮件，发给已报名的职场新人。" },
  { tint: "mint", text: "他们大多是行政和销售助理，没学过透视表。" },
  { tint: "sunshine", text: "要求：200 字以内，语气像同事提醒，不用感叹号，不提价格。" },
  { tint: "bubblegum", text: "邮件里要有直播时间、提前装好 Excel、错过可以看回放。" },
  { tint: "sky2", text: "格式是，主题行一句，正文两段，最后一行放“加入直播”的按钮文案。" }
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
  const auto = isClassroom && view === null;
  const full = view ?? (isClassroom && step >= 1);
  const upto = auto ? (step >= 2 ? 6 : 3) : 6;
  const last = tested[tested.length - 1];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="同一封邮件，发两次" compact>
      <div className="two-way" role="group" aria-label="看哪一次">
        <button type="button" aria-pressed={!full} className={full ? "" : "on"} onClick={() => setView(false)}>只发一句</button>
        <button type="button" aria-pressed={full} className={full ? "on" : ""} onClick={() => setView(true)}>补齐六样</button>
      </div>
      <div className={`demo2${full ? " full" : ""}`}>
        <div className="sent-prompt">{full ? FULL.slice(0, upto).map((f) => <span key={f.text} className={`tint-${f.tint}`}>{f.text}</span>) : <p>{SHORT}</p>}</div>
        {full ? (
          <div className={`mail good look-${last ?? "none"} ${auto ? show(step, 3) : ""}`} key="full">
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
            <div className="full-text" data-noclip>{filled.length ? <>{filled.map((p) => <p key={p.id} className={`tint-${p.tint}`}><b>{p.name}</b>{fields[p.id]}</p>)}{fields.material?.trim() && <p>只用材料里的信息，没写的，请直接说没有。</p>}</> : <p className="waiting">左边写一样，这里就多一行</p>}</div>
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
      { say: "写得越长，它越懂我", title: "不是长，是各有位置", fix: "每样一行，加个小标题，读起来就是清单。", tint: "coral" },
      { say: "材料我贴过了，应该没问题", title: "贴的是这一期的吗", fix: "日期、讲师、入口变了，它不会知道。贴之前扫一眼。", tint: "sunshine" },
      { say: "输出看着不错，就发吧", title: "拿要求逐条对一遍", fix: "字数、语气、要点、格式，一条条对。", tint: "sky" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Lesson 7: Effective prompting techniques (Deep Dive)", href: "https://www.youtube.com/watch?v=2YCaBqP8muw", length: "11 分 54 秒" }} title="今天带走三样"
    keeps={[
      { big: "不说就猜", text: "Claude 不知道你的情况，只会按最常见的来", tint: "coral" },
      { big: "先问六样", text: "输出空泛，看看缺了哪一样", tint: "sunshine" },
      { big: "补信息", text: "比催它“认真一点”有用得多", tint: "sky" }
    ]}
    next="活儿太大怎么办：把它拆成小步，每一步设一个检查点。"
    read={{ title: "Getting better results（Claude 101）", why: "和你平时的提问对号入座。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/getting-better-results", length: "10 分钟" }} />
);

/* ───────────── 角色背景和任务 ───────────── */

function Parts() {
  const step = useStep("parts");
  const { isClassroom } = useLesson();
  const [role, setRole] = useState<string | null>(null);
  const [task, setTask] = useState<string | null>(null);
  const roleOn = (role ?? (isClassroom ? (step === 1 ? "off" : "on") : "off")) === "on";
  const taskOn = (task ?? (isClassroom ? (step >= 3 ? "on" : "off") : "off")) === "on";
  return (
    <Frame slideId="parts" eyebrow="六样里的前两样" title="站在哪里，交出什么" compact>
      <div className="b-cols top parts02">
        <div className="b-stack">
          <h2 className="head02 tint-coral">角色背景</h2>
          <Switch label="角色背景" value={roleOn ? "on" : "off"} onChange={setRole} options={[{ id: "off", text: "没写身份" }, { id: "on", text: "写了身份" }]} />
          <div className={`card02 tint-${roleOn ? "coral" : "none"}`} key={String(roleOn)}>
            {roleOn
              ? <><p className="say02">我是培训公司的运营，下周三晚上七点有一场直播，要提醒报名的人。</p><p className="read02">Claude 读到：谁在写，为什么写。站在运营的位置，对着学员说话。</p></>
              : <><p className="say02">（什么身份都没说）</p><p className="read02">Claude 读到：一个人要一封邮件。只能当通用助手，口气按最常见的来。</p></>}
          </div>
        </div>
        <div className="b-stack">
          <h2 className="head02 tint-sky">任务</h2>
          <Switch label="任务" value={taskOn ? "on" : "off"} onChange={setTask} options={[{ id: "off", text: "弄一下" }, { id: "on", text: "写出成品" }]} />
          <div className={`card02 tint-${taskOn ? "sky" : "none"}`} key={String(taskOn)}>
            {taskOn
              ? <><p className="say02">写一封提醒邮件，发给已经报名的学员。</p><p className="read02">成品：一封邮件。收信人：已报名的学员。写到这里，就算完。</p></>
              : <><p className="say02">帮我弄一下提醒邮件。</p><div className="chips02"><span>写一封？</span><span>改一封？</span><span>列提纲？</span></div><p className="read02">弄，是哪一种？Claude 只能挑最常见的。</p></>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 读者 ───────────── */

const READERS = [
  { id: "new", text: "行政新人", who: "刚入职半年的行政，没学过透视表，听到这个词还有点怕。", lines: ["零基础，跟着做就行", "提前装好 Excel", "错过了可以看回放"], tint: "mint" },
  { id: "boss", text: "部门老板", who: "替员工报名的部门老板，想知道这节课值不值得让人那晚抽出来。", lines: ["这节课讲什么：把一堆数据汇总成表", "时间和入口", "员工那晚要做什么"], tint: "sky" },
  { id: "none", text: "没写读者", who: "没写。Claude 只好写给所有人。", lines: ["一句对谁都能说的客气话", "没有哪一句对着具体的人"], tint: "coral" }
];

function Reader() {
  const step = useStep("reader");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? ["none", "new", "boss", "none", "new"][Math.min(step, 4)] : "new");
  const r = READERS.find((x) => x.id === id) ?? READERS[0];
  return (
    <Frame slideId="reader" eyebrow="六样里的第三样" title="同一封提醒，换个人来读" compact>
      <Switch label="换一位读者" value={id} onChange={setMine} options={READERS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className={`reader02 tint-${r.tint}`} key={id}>
        <p className="who02">{r.who}</p>
        <ul>{r.lines.map((l) => <li key={l}>{l}</li>)}</ul>
      </div>
      <p className={`good02 ${show(step, 4)}`}><b>好写法</b>读者是已经报名的职场新人，大多是行政和销售助理，没学过透视表。</p>
    </Frame>
  );
}

/* ───────────── 约束 ───────────── */

const LIMITS = [
  { t: "专业一点", ok: false, res: "怎么量？没法检查", at: 1 },
  { t: "简洁点", ok: false, res: "多简洁？没法检查", at: 1 },
  { t: "200 字以内", ok: true, res: "数一下字数，过", at: 2 },
  { t: "不提价格", ok: true, res: "搜一下，没有，过", at: 2 },
  { t: "不用感叹号", ok: true, res: "扫一眼，一个都没有，过", at: 2 }
];

function Limit() {
  const step = useStep("limit");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= LIMITS[i].at);
  return (
    <Frame slideId="limit" eyebrow="六样里的第四样" title="能拿尺子量吗？" compact>
      <div className="limits02" role="group" aria-label="五条约束">
        {LIMITS.map((l, i) => (
          <button key={l.t} type="button" aria-pressed={on(i)} className={`${on(i) ? `on ${l.ok ? "pass" : "fail"}` : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
            <strong>{l.t}</strong><span>{on(i) ? l.res : "点一下，量量看"}</span>
          </button>
        ))}
      </div>
      <p className={`why02 ${show(step, 3)}`}><b>带上理由</b>价格不提，因为收信的人已经报了名，价格对他们没有用。</p>
    </Frame>
  );
}

/* ───────────── 目标和考纲四个词 ───────────── */

const WORDS = [
  { en: "business objectives", zh: "业务目标", match: "六样里没有单独的格，藏在任务背后", tint: "coral", at: 2 },
  { en: "audience", zh: "读者", match: "就是第三样：读者", tint: "mint", at: 1 },
  { en: "constraints", zh: "约束", match: "就是第四样：约束", tint: "sunshine", at: 1 },
  { en: "source material", zh: "源材料", match: "就是第五样：材料", tint: "bubblegum", at: 1 }
];
const GOALS = [
  { id: "join", text: "让他们当晚上线", lines: ["写清时间", "写清入口", "提前装好 Excel", "错过了怎么办"] },
  { id: "brand", text: "让人记住品牌", lines: ["我们是谁", "为什么值得记住"] }
];

function Goal() {
  const step = useStep("goal");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [goal, setGoal] = useState<string | null>(null);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= WORDS[i].at);
  const g = GOALS.find((x) => x.id === (goal ?? "join")) ?? GOALS[0];
  return (
    <Frame slideId="goal" eyebrow="考纲的四个词" title="Prompt Construction 点了哪几样" compact>
      <div className="words02" role="group" aria-label="考纲四个词">
        {WORDS.map((w, i) => (
          <button key={w.en} type="button" aria-pressed={on(i)} className={`tint-${w.tint}${on(i) ? " on" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
            <strong>{w.en}</strong><b>{w.zh}</b><span>{on(i) ? w.match : "点一下，对到六样"}</span>
          </button>
        ))}
      </div>
      <div className={`aim02 ${show(step, 3)}`}>
        <Switch label="目标" value={g.id} onChange={setGoal} options={GOALS.map((x) => ({ id: x.id, text: x.text }))} />
        <div className="chips02 big" key={g.id}>{g.lines.map((l) => <span key={l}>{l}</span>)}</div>
      </div>
      <p className={`ctx02 ${show(step, 4)}`}><b>context Claude would not otherwise have</b>Claude 本来不会有的上下文：目标、读者、材料，都得你来补</p>
    </Frame>
  );
}

/* ───────────── 输出格式和分行 ───────────── */

const LABELED = [
  ["coral", "背景", "培训公司运营，下周三晚七点有直播"], ["sky", "任务", "写一封提醒邮件"], ["mint", "读者", "已报名的职场新人"],
  ["sunshine", "要求", "200 字以内，不用感叹号，不提价格"], ["bubblegum", "材料", "Excel 数据透视表入门，陈老师"], ["sky2", "格式", "主题行、两段、按钮"]
] as const;

function Format() {
  const step = useStep("format");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<string | null>(null);
  const labeled = (view ?? (isClassroom ? (step >= 3 ? "tag" : "blob") : "tag")) === "tag";
  return (
    <Frame slideId="format" eyebrow="六样里的第六样" title="交出来的样子，和请求自己的样子" compact>
      <div className="b-cols top format02">
        <div className="shape02">
          <b>要它交出来</b>
          <p className="tint-sky2">主题行，一句</p><p className="tint-mint">正文第一段</p><p className="tint-mint">正文第二段</p><p className="tint-coral join">加入直播</p>
        </div>
        <div className={`b-stack ${show(step, 2)}`}>
          <Switch label="请求怎么写" value={labeled ? "tag" : "blob"} onChange={setView} options={[{ id: "blob", text: "揉成一大段" }, { id: "tag", text: "分行加标签" }]} />
          {labeled
            ? <div className="req02 tag" key="tag">{LABELED.map(([tint, k, v]) => <p key={k} className={`tint-${tint}`}><b>{k}</b>{v}</p>)}</div>
            : <p className="req02 blob" key="blob">我是培训公司的运营下周三晚七点有直播请写一封提醒邮件发给已报名的职场新人200字以内不用感叹号不提价格材料是Excel数据透视表入门陈老师格式是主题行两段按钮</p>}
        </div>
      </div>
      <p className={`good02 ${show(step, 4)}`}><b>长度本身不是问题</b>揉成一团很乱，分好块，反而清楚。</p>
    </Frame>
  );
}

/* ───────────── 新同事测试 ───────────── */

const ASKS = [
  { q: "哪门课？", part: "材料", tint: "bubblegum" }, { q: "几点开始？", part: "材料", tint: "bubblegum" }, { q: "发给谁？", part: "读者", tint: "mint" },
  { q: "写多长？", part: "约束", tint: "sunshine" }, { q: "要不要提价格？", part: "约束", tint: "sunshine" }
];

function Newcomer() {
  const step = useStep("newcomer");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="newcomer" eyebrow="一个检查办法" title="交给一位第一天上班的同事" compact>
      <div className="b-cols top newcomer02">
        <div className="b-stack">
          <p className="b-me">帮我写一封课程提醒邮件。</p>
          <p className="b-small">他很聪明，可今天第一天上班，只有这一行字。</p>
        </div>
        <div className={`asks02 ${show(step, 1)}`} role="group" aria-label="他会问的问题">
          {ASKS.map((a, i) => (
            <button key={a.q} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${a.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}>
              <strong>{a.q}</strong><span>{on(i) ? `是${a.part}` : "点一下，对到六样"}</span>
            </button>
          ))}
        </div>
      </div>
      <p className={`good02 ${show(step, 3)}`}><b>结果</b>一个问题都没有，就差不多了。五个都卡在“不知道”，先别发。</p>
    </Frame>
  );
}

/* ───────────── 哪些话没补信息 ───────────── */

const Empty = () => {
  const step = useStep("empty");
  return (
    <Frame slideId="empty" eyebrow="补了信息吗" title="这句话，补了什么？" compact>
      <At slide="empty" at={1} className="b-stack empty02">
        <Judge yes="补了信息" no="没补信息" items={[
          { say: "“请认真回答”", truth: false, why: "没有告诉 Claude 任何它不知道的事。" },
          { say: "“写得更专业一点”", truth: false, why: "谁觉得专业，专业到什么程度，都没说。" },
          { say: "“你是世界级专家”", truth: false, why: "一顶帽子，它还是不知道这是哪一场课。" },
          { say: "“我是培训公司的运营，在给报名学员写提醒”", truth: true, why: "场景交代出来了，Claude 知道自己站在哪里。" }
        ]} />
      </At>
      <p className={`b-mid ask02 ${show(step, 3)}`}>加一句话之前，问：这句里有没有一件 Claude 之前不知道的事？</p>
    </Frame>
  );
};

/* ───────────── 什么时候不用全写 ───────────── */

const SMALLS = [
  { id: "tr", text: "把一句英文翻成中文", n: "0", say: "他读完，直接动手了", res: "一句话就够，不用凑六样", tint: "mint" },
  { id: "mail", text: "写那封提醒邮件", n: "5", say: "哪门课？几点？发给谁？写多长？提不提价格？", res: "缺哪样，补哪样，补到他不用问", tint: "coral" }
];

function Small() {
  const step = useStep("small");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom && step >= 2 ? "mail" : "tr");
  const s = SMALLS.find((x) => x.id === id) ?? SMALLS[0];
  return (
    <Frame slideId="small" eyebrow="六样是检查用的" title="什么时候，一句话就够" compact>
      <Switch label="换一件事" value={id} onChange={setMine} options={SMALLS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className={`small02 tint-${s.tint}`} key={id}>
        <p className="n02"><strong>{s.n}</strong>个问题</p>
        <div><p className="say02">{s.say}</p><p className="read02">{s.res}</p></div>
      </div>
      <div className={`ladder02 ${show(step, 3)}`}><span>先发一句短的</span><i aria-hidden>→</i><span>看输出</span><i aria-hidden>→</i><span>问缺哪样</span><i aria-hidden>→</i><span>补一两样</span></div>
    </Frame>
  );
}

/* ───────────── 错项错在哪 ───────────── */

const DUDS = [
  { t: "写得更深入一点", why: "深入到哪个方向？没说，Claude 只能再猜一次。", ok: false },
  { t: "换更强的模型", why: "换的是脑力。缺的是比哪几家、写给谁，再聪明的脑子也猜不出来。", ok: false },
  { t: "让它检查自己写的", why: "它能查通不通顺、有没有错字，查不出请求里缺了什么。", ok: false },
  { t: "补上比哪几家、给谁看、要什么格式", why: "这一步把缺的那样东西补上了，所以才对。", ok: true }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const on = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="exam" eyebrow="回头看那道题" title="每个选项，补了什么？" compact>
      <div className="b-cols top duds02">
        <div className="duds" role="group" aria-label="四个选项">
          {DUDS.map((d, i) => <button key={d.t} type="button" aria-pressed={on === i} className={`${on === i ? "on" : ""}${d.ok ? " right" : ""}`} onClick={() => setMine(i)}><i>{"ABDC"[i]}</i>{d.t}</button>)}
        </div>
        <div className={`verdict02 ${DUDS[on].ok ? "right" : "wrong"}`} key={on} role="status"><b>{DUDS[on].ok ? "补上了" : "没补"}</b><p>{DUDS[on].why}</p></div>
      </div>
      <p className={`b-mid ask02 ${show(step, isClassroom ? 3 : 0)}`}>读到这类选项，问：这一步把缺的那样东西补上了吗？</p>
    </Frame>
  );
}

/* ───────────── 英文题走一遍 ───────────── */

const OPTS = [
  { en: "Tell Claude to read more carefully.", zh: "叫它读得更仔细一点。", why: "催它，没有补信息。分不清哪段是谁说的，还是分不清。", ok: false },
  { en: "Say that Claude is a world-class support expert.", zh: "说它是顶级客服专家。", why: "一顶帽子，没有解决混在一起的问题。", ok: false },
  { en: "Cut the policy down to a few lines.", zh: "把政策删成几行。", why: "丢了信息，毛病没解决：两块还是贴在一起。", ok: false },
  { en: "Label the two pieces and say what each one is for.", zh: "给两块各加标签，说清各是什么。", why: "对着毛病来：给每一块起名字，Claude 就不会把政策当成客户说的。", ok: true }
];

function English() {
  const step = useStep("english");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const fixed = mine === 3;
  return (
    <Frame slideId="english" eyebrow="英文题走一遍" title="先圈出毛病，再看选项" compact>
      <div className="b-cols top english02">
        <div className="stem02">
          <p className="en">A support lead pastes a refund policy and a customer’s email into one block, with no labels, and asks Claude to draft a reply. Sometimes Claude treats lines from the policy as things the customer said. Which change is most likely to fix this?</p>
          <div className={`paste02 ${fixed ? "fixed" : ""} ${show(step, isClassroom ? 1 : 0)}`}>
            {fixed
              ? <><p className="tint-sky"><b>Policy:</b> refunds within 14 days…</p><p className="tint-coral"><b>Customer email:</b> I want my money back…</p></>
              : <><p className="tint-sky">refunds within 14 days…</p><p className="tint-coral">I want my money back…</p></>}
            <small>{fixed ? "两块各有名字" : "两段贴在一起，没有分开"}</small>
          </div>
        </div>
        <div className={`opts02 ${show(step, 2)}`} role="group" aria-label="四个选项">
          {OPTS.map((o, i) => (
            <button key={o.en} type="button" aria-pressed={mine === i} className={mine === i ? (o.ok ? "on right" : "on wrong") : ""} onClick={() => setMine(i)}>
              <strong>{o.en}</strong><small>{mine === i ? o.why : o.zh}</small>
            </button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export const slides = withQuiz([<Welcome />, <Stranger />, <Six />, <Parts />, <Reader />, <Limit />, <Goal />, <Source />, <Format />, <Newcomer />, <Empty />, <Small />, <Check />, <Exam />, <English />, <Demo />, <Practice />, <Pitfalls />, <Close />]);
