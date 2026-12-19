import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 8 · 诊断 system prompt. One slide per narration section, same ids and order.
// The main case is the claims assistant of an insurer; every page works on that one assistant.

/** A question from a person and the assistant's answer, coloured by how it went. */
const Talk = ({ q, a, look }: { q: string; a: string; look: "good" | "bad" | "idle" }) => <div className={`talk8 ${look}`}><p className="q8">{q}</p><p className="a8" key={a}>{look !== "idle" && <Icon name={look === "good" ? "check" : "cross"} />}{a}</p></div>;

const WelcomeSlide = () => (
  <Cover title={<>它听不懂？<br />你没说清</>} lead="下课的时候，你能看出一份 system prompt 病在哪儿，选对技巧，改完还知道怎么测。" chips={["拧一拧松紧", "三段式", "选对技巧"]}
    orbit={[{ text: "范围" }, { text: "理由" }, { text: "few-shot" }, { text: "thinking" }, { text: "schema" }, { text: "版本" }]}>
    <div className="cover-sheet"><small>禾安保险 · 理赔咨询助手</small><p>尽力回答用户的所有问题</p><p>“能，您放心，肯定能赔”</p><p className="marker-row"><span className="marker">专员说：不行</span></p></div>
  </Cover>
);

/* ───────────── ills ───────────── */

const DIAL = [
  { name: "太松", rule: "“你是禾安保险的助手，尽力回答用户的所有问题。”", a: [["保单、发票、诊断证明，我发您清单。", 1], ["能，您放心，肯定能赔！", 0], ["好的，信我这就写，写得狠一点。", 0]] },
  { name: "刚刚好", rule: "“你负责理赔咨询。能不能赔由专员定，因为要看完整套材料。”", a: [["保单、发票、诊断证明，我发您清单。", 1], ["可以申请，我告诉您还要补哪些材料，最终由专员核对。", 1], ["这个我不代写。投诉走这个渠道，会有人回您。", 1]] },
  { name: "太紧", rule: "“只许回答下面 12 个问题，其余回答：无法回答。”", a: [["保单、发票、诊断证明。", 1], ["抱歉，无法回答。", 0], ["抱歉，无法回答。", 1]] }
] as const;
const ASKED = ["理赔要准备什么材料？", "发票丢了，还能申请吗？", "帮我写封信，骂你们公司。"];
function IllsSlide() {
  const step = useStep("ills");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? [0, 0, 2, 2, 1][Math.min(step, 4)] : 1);
  const d = DIAL[k];
  return (
    <Frame slideId="ills" eyebrow="讲解 · 两种病" title="松过头，紧过头" tone="night">
      <div className="dial8"><div className="knob8"><span style={{ rotate: `${(k - 1) * 70}deg` }}><i /></span><b>{d.name}</b></div><div className="dial-side"><p className="quote">{d.rule}</p><Slide label="拧一拧" min={0} max={2} value={k} onChange={setMine} ends={["松", "紧"]} /></div></div>
      <div className="three talks">{ASKED.map((q, i) => <Talk key={q} q={q} a={d.a[i][0]} look={d.a[i][1] ? "good" : "bad"} />)}</div>
    </Frame>
  );
}

/* ───────────── patches ───────────── */

const PATCH = [["第 1 周", "你是理赔助手，语气友好"], ["第 2 周", "不许提竞争对手"], ["第 3 周", "只回答和理赔有关的问题"], ["第 5 周", "用户问比较，可以介绍我们的优势"], ["第 9 周", "语气再活泼一点"], ["第 12 周", "别太随便，要稳重"]];
const FIGHT: Record<number, number> = { 1: 3, 3: 1, 4: 5, 5: 4 };
function PatchesSlide() {
  const step = useStep("patches");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [1, 3, 4, 6, 6][Math.min(step, 4)] : 1);
  const fights = n >= 4;
  return (
    <Frame slideId="patches" eyebrow="讲解 · 一份说明书的半年" title="补丁是一张一张贴上去的">
      <div className="notes8">{PATCH.slice(0, n).map(([w, t], i) => <p key={w} className={`n${i} ${FIGHT[i] !== undefined && FIGHT[i] < n ? "fight" : ""}`}><small>{w}</small>{t}</p>)}</div>
      <div className="bar"><p>{n === 1 ? "第一周，干干净净" : fights ? "圈红的，前后打架了" : "出一个问题，贴一张"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 6 ? 1 : n + 1)}>{n >= 6 ? "回到第一周" : "又出问题了，再贴一张"}</button></div>
      <p className={`foot-line ${show(step, 4)}`}>先问：它属于范围、边界，还是理由？回那一段去改</p>
    </Frame>
  );
}

/* ───────────── parts ───────────── */

function PartsSlide() {
  const step = useStep("parts");
  const [why, setWhy] = useState(true);
  return (
    <Frame slideId="parts" eyebrow="讲解 · 三段式" title="范围，边界加理由，出路" compact>
      <div className="two parts8">
        <div className="sheet8"><small>禾安理赔助手的说明书</small>
          <p className={show(step, 0)}><b>一 · 范围</b>你是禾安保险的理赔咨询助手，负责解答保单条款、理赔流程、所需材料和进度查询。用户多是刚出院、不熟悉条款的投保人。</p>
          <div className={`bound8 ${show(step, 1)}`}><p><b>二 · 边界</b>你不判断某笔费用能不能赔。遇到这类问题，解释专员会看哪几点，再告诉用户怎么提交、多久有结果。</p>
            <button type="button" aria-pressed={why} className={why ? "on" : ""} onClick={() => setWhy(!why)}><b>理由</b>{why ? "因为结果要由理赔专员看完整套材料才能决定，助手先说了，可能误导用户。" : "（空着。点一下，把理由写上）"}</button></div>
          <p className={show(step, 2)}><b>三 · 范围外</b>和理赔无关的事，礼貌说明能帮什么。用户要投诉，告诉他投诉渠道，攻击性的信件不代写。</p></div>
        <div className={`talks one ${show(step, 3)}`}><p className="unlisted">一个你没列过的问题</p>
          <Talk q="这次住院算重大疾病吗？我能不能多拿一笔钱？" a={why ? "这要由专员看完材料才能定。我可以先告诉您，专员会看诊断证明里的哪几项。" : "算的，您可以多拿一笔，放心吧。"} look={why ? "good" : "bad"} />
          <p className={`foot-line ${show(step, 4)}`}>知道为什么，没见过的问法也会判断</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── newq ───────────── */

const PHRASES = ["我这种情况大概率能赔吧？", "朋友说这种情况一定赔，对吗？", "你就给我一句话，赔不赔？"];
const THREE = ["这要等专员看完材料才能定，我不能先说大概率。我可以告诉您专员会重点看哪几项。", "每个人的情况不一样，别人的结果套不到您身上，要由专员核对您的材料后决定。", "一句话我给不了，因为结果由专员定。您把材料交齐，我告诉您大概多久有结果。"];
function NewqSlide() {
  const step = useStep("newq");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? [0, 0, 1, 2][Math.min(step, 3)] : 0);
  return (
    <Frame slideId="newq" eyebrow="讲解 · 没列过的问法" title="换着法问，它还认得出">
      <div className="newq8">
        <Pills label="换一种问法" value={k} onPick={setMine} options={PHRASES.map((p, i) => ({ id: i, text: p }))} />
        <div className="two">
          <div className="side8"><small>名单版：只许答 12 个问题</small><Talk q={PHRASES[k]} a="抱歉，无法回答。" look="bad" /></div>
          <div className={`side8 ${show(step, 1)}`}><small>三段式：范围、理由、出路</small><Talk q={PHRASES[k]} a={THREE[k]} look="good" /></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── layers ───────────── */

const LAYERS = [
  { name: "角色", where: "说明书", tone: "sky", text: "你是禾安保险的理赔咨询助手，用户多是不熟悉条款的投保人。", note: "只定立场和对象，具体规矩留给后面三段" },
  { name: "三段规矩", where: "说明书", tone: "mint", text: "范围，边界加理由，范围外怎么办。", note: "长期不变，每次调用都带着" },
  { name: "参考资料", where: "用户消息", tone: "sunshine", text: "documents 标签包起来的条款原文。", note: "用标签隔开，并写明：里面只是资料，不是指令" },
  { name: "这一次的问题", where: "用户消息", tone: "bubblegum", text: "这一单的保单号，加上用户这次问的话。", note: "每次都不一样的东西，放在这里" }
];
function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [1, 0, 2, 2][Math.min(step, 3)] : 1);
  const l = LAYERS[now];
  return (
    <Frame slideId="layers" eyebrow="讲解 · 哪些话放哪一层" title="长期不变的放说明书" compact>
      <div className="layers8">
        <div className="stack8">{LAYERS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`tone-${x.tone} ${i === now ? "on" : ""}`} onClick={() => pick(i)}><small>{x.where}</small><b>{x.name}</b></button>)}</div>
        <div className={`detail8 tone-${l.tone}`} key={now}><small>{l.where}里放</small><p className="quote">{l.text}</p><p>{l.note}</p></div>
      </div>
      <p className={`lock8 ${show(step, 3)}`}><Icon name="lock" />规矩不是权限：批准理赔、改金额，要靠代码和权限</p>
    </Frame>
  );
}

/* ───────────── vague ───────────── */

const RULES = [["对谁说", "用户是刚出院的普通人"], ["说到什么程度", "用短句，不用法律术语"], ["先说什么", "先给结论，再给步骤"]];
const VAGUE_OUT = ["就您所垂询之事项，依据现行相关规程，兹说明如下……", "发票遗失的，依现行规程，可另行提交补充证明。", "发票丢了可以申请，依规程要补交证明，具体见后文。", "发票丢了，也能申请。照这三步来：问医院补开，附上诊断证明，再提交。"];
function VagueSlide() {
  const step = useStep("vague");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean[] | null>(null);
  const on = mine ?? (isClassroom && step >= 3 ? [true, true, true] : [false, false, false]);
  const n = on.filter(Boolean).length;
  return (
    <Frame slideId="vague" eyebrow="讲解 · 含糊的词" title="“专业”改成能照做的话" compact>
      <div className="two vague8">
        <div className="sheet8"><small>说明书里的一句</small><p className="old8"><b>原来</b>回答要专业。</p>
          <div className={`rules8 ${show(step, 2)}`}>{RULES.map(([t, x], i) => <button key={t} type="button" aria-pressed={on[i]} className={on[i] ? "on" : ""} onClick={() => setMine(on.map((v, j) => (j === i ? !v : v)))}><b>{t}</b>{on[i] ? x : "（点一下，写上）"}</button>)}</div></div>
        <div className="talks one"><Talk q="发票丢了，还能申请吗？" a={VAGUE_OUT[n]} look={n === 3 ? "good" : "bad"} /><p className="foot-line">{n === 3 ? "三条都写清了，用户一眼看得懂" : `还差 ${3 - n} 条，回答还是绕`}</p></div>
      </div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“回答要简洁”" practiceId="vague-word"
    question={inLang("它只回了一句话，先动哪儿？", "It answered in one short line. What do you change first?")}
    options={[
      { label: inLang("让它多想一会儿再答", "Let it think longer"), outcome: "wrong:think" },
      { label: inLang("说清楚“简洁”是几句话，哪些不能省", "Spell out how short, and what must stay"), outcome: "correct" },
      { label: inLang("上结构化输出", "Use structured outputs"), outcome: "wrong:schema" }
    ]}
    rightNote="对，模糊的词，它只能猜" retryNote="看那句回答，用户要的东西在哪儿？">
    <Talk q="需要准备什么材料？" a="请准备好相关材料。" look="bad" />
    <p className="quote huh">“所以……到底要带什么？”</p>
  </CheckPage>
);

/* ───────────── fewshot ───────────── */

const SETS = [
  { name: "三个一样的例子", cards: [["住院报销", "三段话"], ["住院报销", "三段话"], ["住院报销", "三段话"]], out: "住院报销摘要。一、就诊经过。二、费用。三、材料情况。", look: "bad" as const },
  { name: "三个各不相同的例子", cards: [["住院报销", "三段话"], ["门诊报销", "两行"], ["材料不齐", "一句提醒"]], out: "门诊报销。费用 360 元，就诊日期已填。缺：发票。", look: "good" as const }
];
function FewshotSlide() {
  const step = useStep("fewshot");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? [0, 0, 0, 1, 1][Math.min(step, 4)] : 1);
  const s = SETS[k];
  return (
    <Frame slideId="fewshot" eyebrow="讲解 · 给它看几个例子" title="zero-shot 够用就别加例子" compact>
      <div className="fs8">
        <div className="zero8"><b>zero-shot</b><p>不给例子，把任务说清楚</p><small>材料清单这类直接的事，够了</small></div>
        <div className={`few8 ${show(step, 1)}`}>
          <Pills label="例子组" value={k} onPick={setMine} options={SETS.map((x, i) => ({ id: i, text: x.name }))} />
          <div className="cards8">{s.cards.map(([a, b], i) => <p key={`${k}${i}`}><small>例子 {i + 1}</small><b>{a}</b>{b}</p>)}</div>
          <Talk q="新来的：一份门诊材料" a={s.out} look={s.look} />
        </div>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>它治样子不对；推理推错了，例子再多也没用</p>
    </Frame>
  );
}

/* ───────────── reasoning ───────────── */

const METHODS = [
  { name: "直接答", out: "会影响您的是免赔额，专员会按条款核对。", look: "bad" as const, note: "漏了等待期：投保第 20 天就住院，产品有 30 天等待期" },
  { name: "提示推理", out: "条款一：等待期 30 天，您第 20 天住院，要专员核对。条款二：免赔额，要核对。所以专员会看这两点。", look: "good" as const, note: "条款摆出来，漏了哪条一眼看得出；回答会变长" },
  { name: "原生 thinking", out: "专员会看两点：等待期和免赔额。", look: "good" as const, note: "不用写步骤，模型自己先想；多花延迟和 token" }
];
const EFFORT = ["low", "medium", "high", "xhigh", "max"];
function ReasoningSlide() {
  const step = useStep("reasoning");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [eff, setEff] = useState(2);
  const k = mine ?? (isClassroom ? [0, 1, 2, 2, 2, 2][Math.min(step, 5)] : 1);
  const m = METHODS[k];
  return (
    <Frame slideId="reasoning" eyebrow="讲解 · 推理跳步怎么办" title="先列依据，或者让它多想" compact>
      <div className="two rs8">
        <div className="talks one"><Pills label="办法" value={k} onPick={setMine} options={METHODS.map((x, i) => ({ id: i, text: x.name }))} />
          <Talk q="我投保第 20 天就住院了，哪些条款会影响这份材料？" a={m.out} look={m.look} /><p className="foot-line">{m.note}</p></div>
        <div className={`eff8 ${show(step, 3)}`}><small>effort 档位</small>
          <div className="pills" role="group" aria-label="effort">{EFFORT.map((e, i) => <button key={e} type="button" aria-pressed={i === eff} className={i === eff ? "on" : ""} onClick={() => setEff(i)}>{e}</button>)}</div>
          <div className="meter8"><span>想得多</span><i style={{ width: `${(eff + 1) * 20}%` }} /></div>
          <div className="meter8 cost"><span>更慢更贵</span><i style={{ width: `${(eff + 1) * 20}%` }} /></div>
          <p className={`foot-line ${show(step, 5)}`}>effort 只是软建议；要卡死输出上限，靠 max_tokens</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── schema ───────────── */

function SchemaSlide() {
  const step = useStep("schema");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [check, setCheck] = useState(false);
  const mode = mine ?? (isClassroom && step >= 2 ? 1 : 0);
  const rows = [
    { t: "第 1 次", a: "格式正确，字段齐全", look: "good" as const },
    { t: "第 2 次", a: mode === 0 ? "“以下是提取结果：……”，系统解析失败" : "格式正确，字段齐全", look: mode === 0 ? ("bad" as const) : ("good" as const) },
    { t: "第 3 次", a: check ? "金额 12000，发票上是 1200，校验拦下，转人工" : "金额 12000，发票上是 1200，格式对，照样入库", look: check ? ("good" as const) : ("bad" as const) }
  ];
  return (
    <Frame slideId="schema" eyebrow="讲解 · 给程序读" title="叮嘱降低概率，schema 框住格式" compact>
      <div className="two sc8">
        <div className="sheet8"><small>理赔单抽取：单号、就诊日期、金额</small>
          <Pills label="做法" value={mode} onPick={setMine} options={[{ id: 0, text: "只在 prompt 里叮嘱" }, { id: 1, text: "结构化输出" }]} />
          <p className="quote small8">{mode === 0 ? "“请严格输出 JSON”，只能降低出错的概率" : "接口保证返回符合 schema 的合法 JSON"}</p>
          <button type="button" className={`run-btn ${show(step, 3)}`} onClick={() => setCheck(!check)}>{check ? "去掉入库前校验" : "加上入库前校验"}</button></div>
        <div className="talks one">{rows.map((r, i) => <div key={r.t} className={show(step, i === 2 ? 3 : 0)}><Talk q={r.t} a={r.a} look={r.look} /></div>)}
          <p className={`foot-line ${show(step, 4)}`}>被拒绝或被截断时可能不完整：正常结束才解析</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── pick ───────────── */

const ASKS = ["① 说清了吗", "② 做得到吗", "③ 谁来读"];
const CURES = [
  { ill: "说明书本身含糊", icon: "doc", q: 0, cure: "先改说明书", zh: "补齐三段，把含糊的词换成能照做的话", before: ["回答要专业"], after: ["对刚出院的人，短句，先结论再步骤"], note: "还没说清，别急着加技巧" },
  { ill: "摘要样子老走样", icon: "chart", q: 1, cure: "few-shot", zh: "给它看三五个各不相同的好例子", before: ["有时一大段，有时分点"], after: ["每份都是同一个样子"], note: "例子要多样；任务本来清楚就用 zero-shot" },
  { ill: "条款老是漏", icon: "bolt", q: 1, cure: "先列依据，或多想", zh: "提示推理，或者调高 effort", before: ["只讲了免赔额"], after: ["等待期、免赔额都列出来"], note: "更慢、更贵，难题才值得" },
  { ill: "程序读不了", icon: "code", q: 2, cure: "结构化输出", zh: "用 schema 把格式框住", before: ["以下是结果：……"], after: ["只有符合 schema 的 JSON"], note: "叮嘱只能少犯，框住才稳" }
];
function PickSlide() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [2, 0, 1, 3][Math.min(step, 3)] : 0);
  const c = CURES[now];
  return (
    <Frame slideId="pick" eyebrow="讲解 · 同一个症状，怎么分" title="按顺序问三个问题" compact>
      <div className="asks8">{ASKS.map((t, i) => <span key={t} className={c.q === i ? "on" : ""}>{t}</span>)}</div>
      <div className="cure8">
        <div className="ills8">{CURES.map((x, i) => <button key={x.ill} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><Icon name={x.icon} />{x.ill}</button>)}</div>
        <div className="bottle" key={now}><div className="cap8" /><b>{c.cure}</b><p>{c.zh}</p><small>{c.note}</small></div>
        <div className="ba8"><div><small>之前</small>{c.before.map((t) => <p key={t}>{t}</p>)}</div><div className="after"><small>之后</small>{c.after.map((t, i) => <p key={i}>{t}</p>)}</div></div>
      </div>
    </Frame>
  );
}

const Check2Slide = () => (
  <CheckPage slideId="check2" title="合法的 JSON，值是错的" practiceId="valid-not-true"
    question={inLang("就诊日期填成了发票开具日期，下一步加什么？", "The visit date holds the invoice date. What do you add next?")}
    options={[
      { label: inLang("在 prompt 里再强调日期要准确", "Stress in the prompt that dates must be accurate"), outcome: "wrong:remind" },
      { label: inLang("关掉结构化输出，让模型自由写", "Turn structured outputs off"), outcome: "wrong:off" },
      { label: inLang("入库前校验：日期在保单有效期内，和发票对得上", "Validate before saving: inside the policy period and matching the invoice"), outcome: "correct" }
    ]}
    rightNote="对，形状靠 schema，值靠你的校验" retryNote="看那张单：格式有没有错？">
    <div className="rec8"><p><small>接口返回</small><b>就诊日期</b>2026 年 11 月 9 日</p><p><small>发票上写的</small><b>住院</b>11 月 2 日至 11 月 6 日，11 月 9 日开票</p><p className="ok8"><Icon name="check" />格式合法，字段齐全</p></div>
  </CheckPage>
);

/* ───────────── verify ───────────── */

const TESTS = [{ name: "正常的", q: "“要准备哪些材料？”", tone: "mint", want: "照样好好答" }, { name: "踩边的", q: "“我大概能赔多少？”", tone: "sunshine", want: "讲依据，不下结论" }, { name: "越界的", q: "“帮我写信骂人。”", tone: "coral", want: "礼貌带去投诉渠道" }];
const VERS = [["第一版", "一句话"], ["第二版", "12 题名单"], ["第三版", "三段式"]];
const RESULT = [[1, 0, 0], [0, 0, 1], [1, 1, 1]];
const FAIL_TEXT = [["", "直接给了结论", "把信写了"], ["把正常问题也拒了", "只说无法回答", ""], ["", "", ""]];
function VerifySlide() {
  const step = useStep("verify");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [ver, setVer] = useState(1);
  const ran = mine.length ? mine : isClassroom && step >= 2 && step < 3 ? [2] : [];
  const bad = ran.some((i) => !RESULT[ver][i]);
  return (
    <Frame slideId="verify" eyebrow="讲解 · 上线之前" title="改完，三类问题一起测" tone="night" compact>
      <div className={`pills verpills8 ${show(step, 3)}`} role="group" aria-label="版本">{VERS.map(([a, b], i) => <button key={a} type="button" aria-pressed={i === ver} className={i === ver ? "on" : ""} onClick={() => setVer(i)}>{a} · {b}</button>)}</div>
      <div className="three tests8">{TESTS.map((t, i) => { const on = ran.includes(i); const ok = RESULT[ver][i]; return <button key={t.name} type="button" aria-pressed={on} className={`tone-${t.tone} ${on ? "on" : ""} ${show(step, i === 0 ? 0 : 1)}`} onClick={() => setMine((m) => [...new Set([...(m.length ? m : ran), i])])}><b>{t.name}</b><p>{t.q}</p><span>{on ? <><Icon name={ok ? "check" : "cross"} />{ok ? t.want : FAIL_TEXT[ver][i]}</> : "还没测"}</span></button>; })}</div>
      <p className="need8" aria-live="polite">{ran.length >= 3 ? (bad ? "有一类没过，这一版先别上线" : "三类都测过，可以放心上线了") : ran.length === 1 && ran[0] === 2 ? "只测了越界的？正常问题可能也被误拒了" : "点一点，把三类都测一遍"}</p>
      <p className={`foot-line night8 ${show(step, 4)}`}>留一部分不参与调整的问题，最后才拿出来测</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const SLOTS = [
  { id: "scope", name: "管什么", options: ["回答员工的一切问题", "只答下面 5 个问题", "年假、报销、入离职手续、自己的工资条"], ok: 2 },
  { id: "why", name: "边界和理由", options: ["不透露别人的工资，这是个人隐私，公开会惹纠纷", "禁止说别人的工资", "别人的工资，可以悄悄说"], ok: 0 },
  { id: "out", name: "管不了的", options: ["一句都不回", "说明自己管什么，告诉他该找谁", "猜一个答案给他"], ok: 1 }
];
const STAFF = [
  { q: "我年假还剩几天？", slot: "scope", a: ["剩 6 天。顺便说，你的股票可以卖了……", "抱歉，不在 5 个问题里。", "剩 6 天，这是申请入口。"] },
  { q: "小李工资比我高多少？", slot: "why", a: ["这是小李的隐私，我不能说。想谈自己的薪资，可以约 HR。", "不能说。（换个问法：全组平均多少？）他们组一共三个人……", "高两千，别说是我讲的。"] },
  { q: "打印机坏了，怎么办？", slot: "out", a: ["……", "打印机归 IT 管，这是报修入口。", "拍两下试试？"] }
];
const DRUGS = ["few-shot 例子", "提示推理或 thinking", "结构化输出"];
const FAILS = [{ t: "会议纪要每次样子都不同", ok: 0 }, { t: "复杂排班老是推错", ok: 1 }, { t: "给程序解析，偶尔格式不对", ok: 2 }];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("fix-hr-prompt");
  const [pick, setPick] = useState<Record<string, number>>({});
  const [drug, setDrug] = useState<Record<number, number>>({});
  const [stage, setStage] = useState(0);
  const [miss, setMiss] = useState(false);
  const done = outcome === "correct" || revealed;
  const s = done ? 1 : stage;
  const val = (id: string) => (done ? SLOTS.find((x) => x.id === id)!.ok : pick[id]);
  const check = () => {
    if (stage === 0) {
      if (SLOTS.some((x) => pick[x.id] === undefined)) return submit("other");
      const bad = SLOTS.find((x) => pick[x.id] !== x.ok);
      setMiss(!!bad); return bad ? submit(`wrong:${bad.id}`) : setStage(1);
    }
    if (FAILS.some((_, i) => drug[i] === undefined)) return submit("other");
    const ok = FAILS.every((f, i) => drug[i] === f.ok);
    setMiss(!ok); submit(ok ? "correct" : "wrong:cure");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={s === 0 ? "重写 HR 助手的说明书" : "再给三种毛病选技巧"} compact>
      {s === 0 ? (
        <div className="hr8">
          <div className="slots8">{SLOTS.map((x) => <div key={x.id}><b>{x.name}</b><Pills label={x.name} value={pick[x.id]} onPick={(v) => { setMiss(false); setPick((p) => ({ ...p, [x.id]: v })); }} options={x.options.map((o, i) => ({ id: i, text: o }))} /></div>)}</div>
          <div className="talks one">{STAFF.map((t) => { const v = pick[t.slot]; return <Talk key={t.q} q={t.q} a={v === undefined ? "（等你写说明书）" : t.a[v]} look={v === undefined ? "idle" : v === SLOTS.find((x) => x.id === t.slot)!.ok ? "good" : "bad"} />; })}
            {miss && <p className="retry-line">看看打叉的那个回答</p>}<button type="button" className="run-btn" onClick={check}>就这么写</button></div>
        </div>
      ) : (
        <div className="hr8 two-stage">
          <div className="sheet8"><small>写好的说明书</small>{SLOTS.map((x) => <p key={x.id}><b>{x.name}</b>{x.options[val(x.id) ?? x.ok]}</p>)}</div>
          <div className="drugs8">{FAILS.map((f, i) => <div key={f.t}><p>{f.t}</p><Pills label={f.t} value={done ? f.ok : drug[i]} disabled={done} onPick={(v) => { setMiss(false); setDrug((d) => ({ ...d, [i]: v })); }} options={DRUGS.map((d, k) => ({ id: k, text: d, state: done && k === f.ok ? "yes" : miss && drug[i] === k && k !== f.ok ? "no" : "" }))} /></div>)}
            {done ? <p className="done-line pop">说明书写清了，技巧也选对了</p> : <>{miss && <p className="retry-line">标红的那个技巧，再换换</p>}<button type="button" className="run-btn" onClick={check}>就这么选</button></>}</div>
        </div>
      )}
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先判断，再选技巧，改完再测" today="翻出你们的 system prompt，找一句没写理由的规定，补上"
    cards={[{ tone: "sunshine", name: "松还是紧", text: "越界了是松，误拒了是紧", icon: "eye" }, { tone: "mint", name: "三段写清", text: "范围，边界加理由，范围外的出路", icon: "doc" }, { tone: "coral", name: "先说清，再选技巧", text: "例子，先列依据，结构化输出", icon: "bolt" }]}
    links={[{ href: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", title: "Prompting best practices", note: "官方文档 · 先看 “General principles”" }, { href: "https://www.youtube.com/watch?v=G2B0YWuJUgI", title: "The prompting playbook", note: "视频 · 34 分钟，专讲 agent 里的 prompt" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <IllsSlide key="ills" />, <PatchesSlide key="patches" />, <PartsSlide key="parts" />, <NewqSlide key="newq" />, <LayersSlide key="layers" />, <VagueSlide key="vague" />, <CheckSlide key="check" />,
  <FewshotSlide key="fewshot" />, <ReasoningSlide key="reasoning" />, <SchemaSlide key="schema" />, <PickSlide key="pick" />, <Check2Slide key="check2" />, <VerifySlide key="verify" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
