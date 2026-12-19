import { useState } from "react";

// Day 4 · 先诊断，再动手. One page per narration section, in the same order.

import { Ask, Cover } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const ILLS = [
  { id: "empty", face: "空泛", sign: "放哪家公司都能用", cause: "缺背景和材料", cure: "把具体情况和资料补上", tint: "coral" },
  { id: "off", face: "答偏", sign: "不是你要的那件事", cause: "任务没说清", cure: "写明到底产出什么", tint: "sky" },
  { id: "long", face: "啰嗦", sign: "太长，语气也不对", cause: "缺约束", cure: "加上字数、语气、格式", tint: "mint" },
  { id: "math", face: "算不准", sign: "问几次，几个数", cause: "办法不对", cure: "换办法：让它跑代码算", tint: "sunshine" }
] as const;

const Files = () => <div className="files">{ILLS.map((x) => <span key={x.id} className={`tint-${x.tint}`}><b>{x.face}</b><i>{x.sign}</i></span>)}</div>;

/* ───────────── 2 · 四种症状 ───────────── */

function Symptoms() {
  const step = useStep("symptoms");
  const { isClassroom } = useLesson();
  const [toggled, setToggled] = useState<string[]>([]);
  const taught = isClassroom ? (step >= 2 ? 4 : step === 1 ? 2 : 0) : 0;
  return (
    <Frame slideId="symptoms" eyebrow="看病" title="先看症状，再说病因">
      <div className="b-four ward" role="group" aria-label="四种症状">
        {ILLS.map((x, i) => {
          const open = (i < taught) !== toggled.includes(x.id);
          return (
            <button key={x.id} type="button" aria-expanded={open} className={`patient tint-${x.tint}${open ? " open" : ""}`} onClick={() => setToggled((o) => (o.includes(x.id) ? o.filter((y) => y !== x.id) : [...o, x.id]))}>
              <strong>{x.face}</strong><span>{x.sign}</span>
              <div className="rx">{open ? <><small>病因</small><b>{x.cause}</b><small>药方</small><p>{x.cure}</p></> : <em>点开看病因</em>}</div>
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 开药台 ───────────── */

const SICK = [
  { id: "empty", name: "空泛的邀请函", text: "诚邀您出席我们的发布会，精彩内容敬请期待。", well: "下周四下午两点，城西书店二楼，新版记账本发布，请带上你的旧账本。", cure: "material" },
  { id: "long", name: "八百字的通知", text: "为了更好地提升协作效率，经综合考量，现将有关事项通知如下……", well: "周五站会改到十点。会议室不变。有事找小周。", cure: "limit" }
];
const DRUGS = [{ id: "hard", name: "请认真一点" }, { id: "material", name: "补上时间地点产品" }, { id: "limit", name: "三句以内，别用套话" }, { id: "model", name: "换更强的模型" }];
const NOTHING: Record<string, string> = { hard: "纹丝不动。它不知道该往哪儿认真。", material: "资料更多了，通知还是八百字。", limit: "短是短了，还是哪家都能用。", model: "写得更漂亮了，缺的还是缺着。" };

function Medicine() {
  const step = useStep("medicine");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState(0);
  const [drug, setDrug] = useState<string | null>(null);
  const given = drug ?? (isClassroom ? (step >= 2 ? "material" : step === 1 ? "hard" : null) : null);
  const p = SICK[who];
  const cured = given === p.cure;
  return (
    <Frame slideId="medicine" eyebrow="开药台" title="药不对症，吃了也白吃" tone="night">
      <div className="b-cols clinic">
        <div className="b-stack">
          <div className="b-row" role="group" aria-label="哪位病人">{SICK.map((s, i) => <button key={s.id} type="button" aria-pressed={who === i} className={`b-pill${who === i ? " on" : ""}`} onClick={() => { setWho(i); setDrug(""); }}>{s.name}</button>)}</div>
          <div key={`${who}${cured}`} className={`letter${cured ? " well" : ""}`}><p>{cured ? p.well : p.text}</p></div>
        </div>
        <div className="b-stack">
          <div className="drugs" role="group" aria-label="开哪味药">{DRUGS.map((d) => <button key={d.id} type="button" aria-pressed={given === d.id} className={given === d.id ? (cured ? "cure" : "dud") : ""} onClick={() => setDrug(d.id)}><i aria-hidden /><b>{d.name}</b></button>)}</div>
          <p className="drug-say" role="status">{cured ? "好了。缺什么，补什么。" : given ? NOTHING[given] : "挑一味药试试"}</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>最有效的下一步：<span className="sun">补上缺的那一样</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 算数 ───────────── */

const NUMS = [1284, 967, 2310, 745, 1892, 1136, 658, 2074];
const SUM = NUMS.reduce((a, b) => a + b, 0);
const GUESSES = [SUM - 130, SUM + 400, SUM - 66, SUM + 34, SUM - 1000];

function Maths() {
  const step = useStep("math");
  const { isClassroom } = useLesson();
  const [asks, setAsks] = useState(1);
  const [ran, setRan] = useState(false);
  const code = ran || (isClassroom && step >= 2);
  const times = isClassroom && step >= 1 ? Math.max(asks, 3) : asks;
  return (
    <Frame slideId="math" eyebrow="第四种病" title="问五遍，五个数">
      <div className="sums">
        <div className="b-sheet3d nums"><b>八家店这周的营业额</b><div>{NUMS.map((n) => <span key={n}>{n}</span>)}</div></div>
        <div className="b-stack">
          <h2>在对话里直接报</h2>
          <div className="guesses" role="status">{GUESSES.slice(0, times).map((g, i) => <b key={i}>{g}</b>)}</div>
          <button type="button" className="b-pill" disabled={times >= 5} onClick={() => setAsks(times + 1)}>{times >= 5 ? "再问也一样" : "再问一遍"}</button>
        </div>
        <div className="b-stack">
          <h2>让它跑代码算</h2>
          {code ? <div className="exact tint-mint" role="status"><b>{SUM}</b><span>再跑一次，还是它</span></div> : <button type="button" className="run-btn" onClick={() => setRan(true)}>换办法</button>}
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>算完再看一眼：它加的，是不是<span className="marker">你要的那一列</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="upgrade-notice" title="这封通知，得的是哪种病？"
    scene={<div className="b-quote tint-bubblegum">尊敬的客户，我们的服务全新升级，将为您带来更好的体验。<footer>客服主管等着发给老客户<br />升级了什么？一个字没提</footer></div>}
    en="Which diagnosis fits this draft best?" zh="哪个诊断最贴切？"
    options={[
      { en: "Ambiguous task: Claude did not know what kind of text to write.", zh: "任务含糊：它不知道要写哪种东西。", outcome: "wrong:vague" },
      { en: "Missing constraints: the draft runs far too long for an email.", zh: "缺约束：作为邮件，它太长了。", outcome: "wrong:long" },
      { en: "Missing material: nobody told it what the upgrade changes.", zh: "缺材料：没人告诉它升级改了什么。", outcome: "correct" },
      { en: "Wrong method: the task should be moved to code execution.", zh: "办法不对：该换成代码执行。", outcome: "wrong:method" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const FOUND = ["场地费没写包含哪几项", "应急预算没有单列", "人员成本和外包费有重复"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [clicked, setClicked] = useState<boolean | null>(null);
  const fixed = clicked ?? (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="“帮我看看”，看什么？" compact>
      <div className="b-cols fill looks">
        <div className="b-stack">
          <div className="b-me ask-now" key={String(fixed)}>{fixed ? <>这份方案下周要交给财务审批。<mark data-noclip>只检查预算</mark>：列出<mark data-noclip>可能被追问的三处</mark>，说明为什么，并建议我怎么准备。</> : "帮我看看这份活动方案。"}</div>
          <div className={`dx ${show(step, 2)}`}><b>我的诊断</b><p>要的是<strong>挑漏洞</strong>，说的是<strong>看看</strong></p><button type="button" className="run-btn" onClick={() => setClicked(!fixed)}>{fixed ? "看原来那句" : "改这句话"}</button></div>
        </div>
        <div className={`result4 ${show(step, 1)}`} key={`r${fixed}`}>
          {fixed ? <ol>{FOUND.map((f, i) => <li key={f}><b>{i + 1}</b>{f}</li>)}</ol>
            : <><p>这份方案整体思路清晰，结构完整。</p><p>亮点突出，安排合理。</p><p>建议进一步细化执行方案，并加强风险把控。</p><em>总结、夸奖、两句虚话</em></>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 四份病历 ───────────── */

const CASES = [
  { ask: "写一份新品发布会的邀请函", got: "“尊敬的嘉宾，诚挚邀请您参加我们的发布会。”没有时间，没有地点，也没有产品名。", cause: "empty", hint: "比如：补上时间地点、产品名、请的是谁" },
  { ask: "整理一下上周的客户反馈", got: "一篇很漂亮的总结。可你要的是按问题分类的清单，好交给产品部。", cause: "off", hint: "比如：写明按什么分类、每类要什么" },
  { ask: "给同事写一段内部通知", got: "足足八百字，满篇“为进一步提升协作效率”。你只想要三句话。", cause: "long", hint: "比如：几句话、什么语气、什么词不要" },
  { ask: "这两百行销售表，各区域占多少？", got: "报了一串百分比，口气很肯定。你抽查两个，都对不上。", cause: "math", hint: "比如：换成什么办法来算" }
];
const NO_CURE = /再问一[次遍]|重新问|更准确|认真|仔细|换.{0,3}模型/;

function Practice() {
  const { outcome, revealed, submit } = usePractice("four-cases");
  const [at, setAt] = useState(0);
  const [causes, setCauses] = useState<Record<number, string>>({});
  const [cures, setCures] = useState<Record<number, string>>({});
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const c = CASES[at];
  const ready = (i: number) => Boolean(causes[i] && cures[i]?.trim());
  const finish = () => {
    setChanged(false);
    if (!CASES.every((_, i) => ready(i))) submit("other");
    else if (CASES.some((x, i) => causes[i] !== x.cause)) submit("wrong:cause");
    else if (CASES.some((_, i) => cures[i].trim().length < 5 || NO_CURE.test(cures[i]))) submit("wrong:empty");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="四份病历，你来看" compact>
      <div className="b-cols r fill desk">
        <div className="queue" role="group" aria-label="四份病历">{CASES.map((x, i) => <button key={x.ask} type="button" aria-pressed={at === i} className={`${at === i ? "on" : ""}${ready(i) ? " ready" : ""}`} onClick={() => setAt(i)}><i>{ready(i) ? "✓" : i + 1}</i><span>{x.ask}</span></button>)}</div>
        <div className="chart" key={at}>
          <p className="got">{c.got}</p>
          <b>病因</b>
          <div className="b-row" role="group" aria-label="病因">{ILLS.map((x) => <button key={x.id} type="button" disabled={done} aria-pressed={causes[at] === x.id} className={`cause tint-${x.tint}${causes[at] === x.id ? " on" : ""}`} onClick={() => { setChanged(true); setCauses({ ...causes, [at]: x.id }); }}>{x.cause}</button>)}</div>
          <b>药方</b>
          <textarea rows={2} disabled={done} aria-label="药方" placeholder={c.hint} value={cures[at] ?? ""} onChange={(e) => { setChanged(true); setCures({ ...cures, [at]: e.target.value }); }} />
        </div>
      </div>
      <div className="desk-end">{!done && (at < 3 && !CASES.every((_, i) => ready(i)) ? <button type="button" className="copy-btn" disabled={!ready(at)} onClick={() => setAt(at + 1)}>下一位</button> : null)}{!done && <button type="button" className="run-btn" onClick={finish}>都看完了</button>}{outcome && !changed && <TeacherReply practiceId="four-cases" outcome={outcome} />}</div>
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三味开错的药，翻开看看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "反正都没用，空和偏有啥区别", title: "问自己：我说清了吗？", fix: "说清了要什么，还是空，缺材料。没说清，答偏了，是任务含糊。", tint: "coral" },
      { say: "肯定是模型不够强", title: "缺的是信息", fix: "再聪明的人，也猜不出你们公司的日程。先补，再谈换。", tint: "sky" },
      { say: "这道算术，我换个问法", title: "该换的是办法", fix: "要精确的数，让它跑代码算，你再抽两个核一下。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="今天带走三句话"
    keeps={[
      { big: "先看症状", text: "空泛、答偏、啰嗦、算不准，是四种病", tint: "coral" },
      { big: "缺啥补啥", text: "补上缺的那一样，别只说“请更好”", tint: "mint" },
      { big: "换办法", text: "怎么问都不行，就别再换说法了", tint: "sunshine" }
    ]}
    next="同一个对话改了十轮，越改越乱。接着改，还是重开？"
    read={{ title: "Getting better results（Claude 101）", why: "跑题、空泛、太长，各是什么原因，这里有对照。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/getting-better-results", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>先诊断<br />再动手</>} lead="今天，你是输出的医生" orbit={["再问一遍？", "换个说法？", "哪里不舒服", "缺什么"]} art={<Files />} />,
  <Symptoms />, <Medicine />, <Maths />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
