import { useState } from "react";

// Day 4 · 先诊断，再动手. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Switch } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const ILLS = [
  { id: "empty", en: "missing context", face: "空泛", sign: "放哪家公司都能用", cause: "缺背景和材料", cure: "把具体情况和资料补上", tint: "coral" },
  { id: "off", en: "ambiguous instructions", face: "答偏", sign: "不是你要的那件事", cause: "任务没说清", cure: "写明到底产出什么", tint: "sky" },
  { id: "long", en: "missing constraints", face: "啰嗦", sign: "太长，语气也不对", cause: "缺约束", cure: "加上字数、语气、格式", tint: "mint" },
  { id: "math", en: "wrong strategy", face: "算不准", sign: "问几次，几个数", cause: "办法不对", cure: "换办法：让它跑代码算", tint: "sunshine" }
] as const;

const Files = () => <div className="files">{ILLS.map((x) => <span key={x.id} className={`tint-${x.tint}`}><b>{x.face}</b><i>{x.sign}</i></span>)}</div>;

/* ───────────── 2 · 四种症状 ───────────── */

function Symptoms() {
  const step = useStep("symptoms");
  const { isClassroom } = useLesson();
  const [toggled, setToggled] = useState<string[]>([]);
  const taught = isClassroom ? (step >= 2 ? 4 : step === 1 ? 2 : 0) : 0;
  return (
    <Frame slideId="symptoms" eyebrow="四种毛病" title="先看症状，再说病因">
      <div className="b-four ward" role="group" aria-label="四种症状">
        {ILLS.map((x, i) => {
          const open = (i < taught) !== toggled.includes(x.id);
          return (
            <button key={x.id} type="button" aria-expanded={open} className={`patient tint-${x.tint}${open ? " open" : ""}`} onClick={() => setToggled((o) => (o.includes(x.id) ? o.filter((y) => y !== x.id) : [...o, x.id]))}>
              <strong>{x.face}</strong><span>{x.sign}</span>
              <div className="rx">{open ? <><small>病因</small><b>{x.cause}</b><i className="en04">{x.en}</i><small>药方</small><p>{x.cure}</p></> : <em>点开看病因</em>}</div>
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
      <p className={`b-moral ${show(step, 4)}`}>最有效的下一步：<span className="sun">补上缺的那一样</span></p>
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
    <Frame slideId="math" eyebrow="第四种 · 办法不对" title="问五遍，五个数">
      <div className="sums">
        <div className="b-sheet3d nums"><b>活动的八项开支</b><div>{NUMS.map((n) => <span key={n}>{n}</span>)}</div></div>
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

/* ───────────── 演示 ───────────── */

const FOUND = ["场地费没写包含哪几项", "应急预算没有单列", "人员成本和外包费有重复"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [clicked, setClicked] = useState<boolean | null>(null);
  const asked = clicked ?? (isClassroom && step >= 3);
  const got = clicked ?? (isClassroom && step >= 4);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="“帮我看看”，看什么？" compact>
      <div className="b-cols fill looks">
        <div className="b-stack">
          <div className="b-me ask-now" key={String(asked)}>{asked ? <>我是活动负责人，这份方案下周要交给财务审批。请<mark data-noclip>只检查预算部分</mark>，列出<mark data-noclip>可能被财务追问的三个地方</mark>，每个说明为什么，并建议我怎么先准备好回答。</> : "帮我看看这份活动方案。"}</div>
          <div className={`dx ${show(step, 2)}`}><b>我的诊断</b><p>要的是<strong>挑漏洞</strong>，说的是<strong>看看</strong></p><button type="button" className="run-btn" onClick={() => setClicked(!asked)}>{asked ? "看原来那句" : "改这句话"}</button></div>
        </div>
        <div className={`result4 ${show(step, 1)}`} key={`r${got}`}>
          {got ? <ol>{FOUND.map((f, i) => <li key={f}><b>{i + 1}</b>{f}</li>)}</ol>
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
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个容易开错药的地方" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "反正都没用，空和偏有啥区别", title: "问自己：我说清了吗？", fix: "说清了要什么，还是空，缺材料。没说清，答偏了，是任务含糊。", tint: "coral" },
      { say: "肯定是模型不够强", title: "缺的是信息", fix: "再聪明的人，也猜不出你们公司的日程。先补，再谈换。", tint: "sky" },
      { say: "这道算术，我换个问法", title: "该换的是办法", fix: "要精确的数，让它跑代码算，你再抽两个核一下。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "The Description-Discernment loop", href: "https://academy.claude.com/courses/ai-fluency-framework-foundations/the-description-discernment-loop", length: "10 分钟" }} title="今天带走这几条"
    keeps={[
      { big: "先看症状", text: "空泛、答偏、啰嗦、算不准，是四种病", tint: "coral" },
      { big: "缺啥补啥", text: "补上缺的那一样，别只说“请更好”", tint: "mint" },
      { big: "换办法", text: "怎么问都不行，就别再换说法了", tint: "sunshine" }
    ]}
    next="同一个对话改了十轮，越改越乱。接着改，还是重开？"
    read={{ title: "Getting better results（Claude 101）", why: "跑题、空泛、太长，各是什么原因，这里有对照。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/getting-better-results", length: "10 分钟" }} />
);


/* ───────────── 空泛 ───────────── */

const HAVES = [
  { id: "fee", chip: "场地费 2.4 万，含音响和灯光", line: "场地费 2.4 万，含音响和灯光。" },
  { id: "people", chip: "参加 120 人", line: "120 人参加。" },
  { id: "last", chip: "去年同类活动 2.1 万", line: "去年同类活动 2.1 万。" }
];

function Vague() {
  const step = useStep("vague");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const have = mine ?? (isClassroom && step >= 3 ? HAVES.map((h) => h.id) : []);
  const toggle = (id: string) => setMine(have.includes(id) ? have.filter((x) => x !== id) : [...have, id]);
  const lines = [
    ...HAVES.filter((h) => have.includes(h.id)).map((h) => h.line),
    ...(have.includes("fee") && have.includes("people") ? ["人均场地成本 200 元。"] : []),
    ...(have.includes("fee") && have.includes("last") ? ["比去年高出 3000 元。"] : [])
  ];
  return (
    <Frame slideId="vague" eyebrow="第一种 · 空泛" title="放哪个活动上都成立" compact>
      <div className="b-cols fill vague04">
        <div className="b-stack">
          <div className="b-me">请帮我写一段给财务的预算说明。</div>
          <div className={`asks04 ${show(step, 1)}`}><b>财务会问</b><span>一共多少钱？</span><span>花在哪儿？</span><span>凭什么说合理？</span></div>
          <div className={`gives04 ${show(step, 3)}`} role="group" aria-label="补上这些">
            <b>补上你手里的东西</b>
            {HAVES.map((h) => <button key={h.id} type="button" aria-pressed={have.includes(h.id)} className={have.includes(h.id) ? "on" : ""} onClick={() => toggle(h.id)}>{h.chip}</button>)}
          </div>
        </div>
        <div className={`memo04 ${lines.length ? "full" : ""}`} role="status" key={lines.length}>
          <b>{lines.length ? "有了这些，能写的话" : "回来的预算说明"}</b>
          {lines.length ? <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul> : <p>本次活动预算合理，投入产出比良好，资源配置科学高效。</p>}
        </div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>“请更具体一点”补不了：它不知道什么叫<span className="marker">你的</span>具体</p>
    </Frame>
  );
}

/* ───────────── 答偏 ───────────── */

const QUOTES = [["甲场地", "2.4 万", "含音响灯光", "7 天前可取消"], ["乙场地", "2.1 万", "只有场地", "14 天前可取消"], ["丙场地", "2.8 万", "含餐饮", "不可取消"]];

function Off() {
  const step = useStep("off");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"was" | "now" | null>(null);
  const view = mine ?? (isClassroom && step >= 3 ? "now" : "was");
  return (
    <Frame slideId="off" eyebrow="第二种 · 答偏" title="写得好，但不是我要的" compact>
      <Switch label="请求的两种写法" value={view} onChange={setMine} options={[{ id: "was", text: "整理一下这几份报价" }, { id: "now", text: "做成表，三家并排" }]} />
      <div className="b-cols fill off04" key={view}>
        <div className={`want04 ${show(step, 1)}`}><b>你要的</b><span>一张能直接挑的表</span><em className={show(step, 2)}>“整理”太宽：改写、归类、做表都算</em></div>
        {view === "was"
          ? <div className="prose04">{QUOTES.map((q) => <p key={q[0]}>{q[0]}的报价是 {q[1]}，{q[2]}，{q[3]}。</p>)}</div>
          : <table className="quotes04"><thead><tr><th /><th>价格</th><th>包含项目</th><th>取消条件</th></tr></thead><tbody>{QUOTES.map((q) => <tr key={q[0]}><th>{q[0]}</th><td>{q[1]}</td><td>{q[2]}</td><td>{q[3]}</td></tr>)}</tbody></table>}
      </div>
      <div className={`b-two vs04 ${show(step, 5)}`}>
        <div className="tint-coral"><b>预算说明那句</b><p>要什么写明白了，结果还是空</p><strong>缺材料</strong></div>
        <div className="tint-sky"><b>整理报价那句</b><p>要什么没说清，结果答偏了</p><strong>缺任务</strong></div>
      </div>
    </Frame>
  );
}

/* ───────────── 太长、语气不对 ───────────── */

const LIMITS = [{ id: "len", text: "三句话以内" }, { id: "tone", text: "像同事在群里说话" }, { id: "fmt", text: "不要标题" }];

function Loose() {
  const step = useStep("loose");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const [pasted, setPasted] = useState(false);
  const on = mine ?? (isClassroom && step >= 2 ? ["len", "tone", "fmt"] : []);
  const has = (id: string) => on.includes(id);
  const toggle = (id: string) => setMine(has(id) ? on.filter((x) => x !== id) : [...on, id]);
  const body = has("len")
    ? has("tone") ? "方案摘要来了：周六下午办，预算看附件。大家周三前回我意见就行。" : "现将活动方案摘要通知如下：周六下午举办，预算见附件。请于周三前反馈意见。"
    : has("tone") ? "大家好，方案摘要来啦，先说背景，再说安排，再说预算，再说分工……" : "为进一步提升协作效率，经综合考量，现将本次活动方案摘要通知如下，请各部门知悉并认真贯彻落实……";
  return (
    <Frame slideId="loose" eyebrow="第三种 · 太长、语气不对" title="内容没错，形状不对" compact>
      <div className="b-cols fill loose04">
        <div className="b-stack">
          <div className="b-me">把方案摘要发到部门群。</div>
          <div className={`limits04 ${show(step, 2)}`} role="group" aria-label="加约束">
            <b>加约束</b>
            {LIMITS.map((l) => <button key={l.id} type="button" aria-pressed={has(l.id)} className={has(l.id) ? "on" : ""} onClick={() => toggle(l.id)}>{l.text}</button>)}
            <button type="button" className={`paste04 ${show(step, 3)}${pasted ? " on" : ""}`} aria-pressed={pasted} onClick={() => setPasted(!pasted)}>贴上去年的活动总结</button>
          </div>
        </div>
        <div className="note04" role="status">
          {has("fmt") ? null : <b>【关于周五方案摘要的通知】</b>}
          <p>{body}</p>
          <em>{has("len") ? "三句" : pasted ? "约一千二百字，更长了" : "约八百字"}</em>
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>材料补的是空，约束补的是<span className="marker">形</span></p>
    </Frame>
  );
}

/* ───────────── 换办法的四条路 ───────────── */

const ROADS = [
  { ill: "要固定的样式", road: "给一两个范例", eg: "名称｜报价｜风险，写好一两家，让它照着排", tint: "coral", at: 2 },
  { ill: "活太大", road: "拆成几步，设检查点", eg: "昨天讲过的办法", tint: "sky", at: 3 },
  { ill: "要精确的数", road: "代码执行 code execution", eg: "写代码跑一遍，你再抽查", tint: "sunshine", at: 4 },
  { ill: "它手里没有的信息", road: "给材料，或用研究 research", eg: "上周才定下的场地价", tint: "mint", at: 5 }
] as const;

function Method() {
  const step = useStep("method");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= ROADS[i].at);
  return (
    <Frame slideId="method" eyebrow="第四种 · 办法不对" title="换说法，还是换办法" tone="night" compact>
      <div className={`pair04 ${show(step, 1)}`}><p><b>换说法</b>同一条路，换个走法</p><p><b>换办法</b>换一条路</p></div>
      <div className="b-four roads04" role="group" aria-label="四条路">
        {ROADS.map((r, i) => (
          <button key={r.ill} type="button" aria-pressed={on(i)} className={`tint-${r.tint}${on(i) ? " open" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
            <small>碰到</small><strong>{r.ill}</strong>
            <div>{on(i) ? <><small>走这条路</small><b>{r.road}</b><span>{r.eg}</span></> : <em>点开看</em>}</div>
          </button>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 两种毛病一起来 ───────────── */

const FIXES = [
  { id: "num", name: "先补数字", num: true, short: false, say: "财务能批了，稿子还是长。先治了大的，剩下的一处再改。" },
  { id: "cap", name: "先加字数限制", num: false, short: true, say: "短了，数字还没有，财务照样没法批。" },
  { id: "both", name: "两样一起改", num: true, short: true, say: "两处都好了。不过哪味药起了作用，你不知道。" }
];

function Two() {
  const step = useStep("two");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const pick = mine ?? (isClassroom && step >= 1 ? "num" : null);
  const f = FIXES.find((x) => x.id === pick);
  const num = f?.num ?? false;
  const short = f?.short ?? false;
  return (
    <Frame slideId="two" eyebrow="一份输出，两种毛病" title="先治哪一种？" compact>
      <div className="b-cols fill two04">
        <div className={`sheet04 ${show(step, 0)}`} role="status">
          <b>给财务的摘要</b>
          <p>{num ? "场地费 2.4 万，120 人参加，比去年高出 3000 元。" : "本次活动整体运行良好，预算合理，各项安排科学。"}</p>
          <div className="meters04"><span className={num ? "ok" : "bad"}>{num ? "有数字" : "没有数字"}</span><span className={short ? "ok" : "bad"}>{short ? "长度合适" : "太长"}</span></div>
          <em>{f ? f.say : "又空又长。你先动哪一处？"}</em>
        </div>
        <div className="b-stack fixes04" role="group" aria-label="先动哪一处">
          {FIXES.map((x) => <button key={x.id} type="button" aria-pressed={pick === x.id} className={pick === x.id ? "on" : ""} onClick={() => setMine(x.id)}>{x.name}</button>)}
          <p className={`b-mid once04 ${show(step, 2)}`}><span>一次改一处，改完看一眼</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 新请求拆开 ───────────── */

const CHUNKS = [
  { text: "我是活动负责人，这份方案下周要交给财务审批。", name: "背景", what: "你是谁，稿子去哪儿，谁来读", tint: "coral", at: 0 },
  { text: "请只检查预算部分，", name: "范围", what: "看哪一块，别的不碰", tint: "sky", at: 1 },
  { text: "列出可能被财务追问的三个地方，每个说明为什么，", name: "产出和形状", what: "几条，每条带什么", tint: "mint", at: 1 },
  { text: "并建议我怎么先准备好回答。", name: "下一步", what: "不止挑毛病，还要应对办法", tint: "sunshine", at: 2 }
] as const;

function Fixed() {
  const step = useStep("fixed");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= CHUNKS[i].at);
  return (
    <Frame slideId="fixed" eyebrow="新请求，逐句拆开" title="每半句，补了什么" compact>
      <p className="paper04" role="group" aria-label="新请求的四段">
        {CHUNKS.map((c, i) => <button key={c.name} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${c.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}>{c.text}</button>)}
      </p>
      <div className="b-four labels04">{CHUNKS.map((c, i) => <div key={c.name} className={`tint-${c.tint}${on(i) ? " on" : ""}`}><strong>{on(i) ? c.name : "？"}</strong><span>{on(i) ? c.what : "点上面那一段"}</span></div>)}</div>
      <At slide="fixed" at={3} className="else04"><b>换别的活也一样</b><span>改简历：投哪个岗位</span><span>写邮件：收信人，想要对方做什么</span></At>
      <At slide="fixed" at={4} className="b-moral">整句里没有一个字叫它<span className="strike04">更仔细</span></At>
    </Frame>
  );
}

/* ───────────── 参考药方 ───────────── */

const REFS = [
  { ask: "邀请函空空的", cause: "缺背景和材料", cure: "补上时间、地点、产品名，请的是谁", why: "没有这些，写得再漂亮也是通用邀请函", tint: "coral" },
  { ask: "要清单，来了总结", cause: "指令含糊", cure: "按问题类型分类，每类写条数和一两句原话", why: "要清单，就得把“清单”和“按什么分”说出口", tint: "sky" },
  { ask: "三句话，写了八百字", cause: "缺约束", cure: "三句以内，不用套话，像同事发消息", why: "毛病在形状，贴再多资料也改不了", tint: "mint" },
  { ask: "占比和抽查对不上", cause: "办法不对", cure: "让它写代码跑，说明算了哪几列，你抽查两个数", why: "精确的数不靠对话里心算", tint: "sunshine" }
] as const;

function Answers() {
  const step = useStep("answers");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i);
  return (
    <Frame slideId="answers" eyebrow="参考药方，和为什么" title="药方写到什么程度" compact>
      <div className="b-cols l fill ans04">
        <div className="refs04" role="group" aria-label="四份病历的参考药方">
          {REFS.map((r, i) => (
            <button key={r.ask} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${r.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}>
              <b>{r.ask}</b>
              {on(i) ? <><strong>{r.cause}：{r.cure}</strong><span>{r.why}</span></> : <em>点开看参考</em>}
            </button>
          ))}
        </div>
        <At slide="answers" at={4} className="b-stack"><h2 className="jd04">哪句药方合格？</h2><Judge yes="合格" no="不合格" items={[
          { say: "补上时间地点和产品名", truth: true, why: "别人拿着它，不用来问你，就知道该加什么。" },
          { say: "写具体点", truth: false, why: "具体什么？没说，等于没开药。" },
          { say: "再问一次，请更准确", truth: false, why: "没有补任何东西，只是换了个催法。" }
        ]} /></At>
      </div>
    </Frame>
  );
}

/* ───────────── 考题怎么读 ───────────── */

const DUDS = ["更坚决地要求它", "请它认真回答", "多跑几遍，挑最好的一版"];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [seen, setSeen] = useState<number[]>([]);
  const [case_, setCase] = useState<"gap" | "hard" | null>(null);
  const view = case_ ?? (isClassroom && step >= 5 ? "hard" : "gap");
  const shown = (i: number) => seen.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="exam" eyebrow="考题怎么读" title="先读症状，再问缺了什么" compact>
      <div className="stem04"><b>题干</b><span>一个请求</span><i>+</i><span>一份不理想的输出</span><i>→</i><em>most effective next step</em></div>
      <div className={`flow04 ${show(step, 1)}`}><span>1 读输出，认症状</span><i>→</i><span>2 看请求，缺什么</span><i>→</i><span>3 选补上它的那个</span></div>
      <div className="b-cols top exam04">
        <div className={`b-stack duds04 ${show(step, 2)}`} role="group" aria-label="三种选项">
          <b>碰到这几种选项</b>
          {DUDS.map((d, i) => <button key={d} type="button" aria-pressed={shown(i)} className={shown(i) ? "on" : ""} onClick={() => setSeen([...new Set([...seen, i])])}>{d}<em>{shown(i) ? "补了什么？没有" : "点开问一句"}</em></button>)}
        </div>
        <div className={`b-stack strong04 ${show(step, 3)}`}>
          <b>换更强的模型，什么时候才可能对</b>
          <Switch label="两种情况" value={view} onChange={setCase} options={[{ id: "gap", text: "漏了读者是谁" }, { id: "hard", text: "写全了，推理很难" }]} />
          <p className="b-mid" role="status">{view === "gap" ? "补上读者。信息没给全，更强的模型也只是猜得更漂亮。" : "换更强的模型才值得一试。该给的都给了，难在推理。"}</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>每个选项都问：它往请求里<span className="marker">加了什么</span></p>
    </Frame>
  );
}

export const slides = withQuiz([
  <Cover title={<>先诊断<br />再动手</>} lead="今天，你是输出的医生" orbit={["再问一遍？", "换个说法？", "哪里不舒服", "缺什么"]} art={<Files />} />,
  <Symptoms />, <Vague />, <Off />, <Loose />, <Medicine />, <Method />, <Maths />, <Two />, <Check />, <Demo />, <Fixed />, <Practice />, <Answers />, <Exam />, <Pitfalls />, <Close />
]);
