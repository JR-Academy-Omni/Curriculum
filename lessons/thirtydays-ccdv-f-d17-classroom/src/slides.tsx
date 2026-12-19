import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Say, Sorter, Steps, Tabs, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 17 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["归类", "改一处", "全部重跑", "加进用例"].map((text) => ({ text }))}><CoverSlab big={<>请务必<br />仔细！！</>} stamp="没用" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">叮嘱，<br />不算修改</h1>
        <p className="lead cover-in">对着没过的用例，<br />一次改一处</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>改动记录</b></p>
      </div>
    </Frame>
  );
}

function TriageSlide() {
  return (
    <Frame slideId="triage" eyebrow="十二条没过，先贴标签" title="这条，错在哪一类？" compact>
      <Sorter slideId="triage" at={2} bins={[{ id: "cls", name: "分错了类", note: "不懂边界" }, { id: "fmt", name: "格式坏了", note: "解析不了" }, { id: "lab", name: "我们标错了", note: "答案有误" }]} items={[
        { text: "客气地要求赔偿，它分成了“咨询”", bin: "cls", why: "它不知道，客气也可以是投诉" },
        { text: "“好的，结果如下：{…}”，JSON 外面多了一句", bin: "fmt", why: "内容对，程序读不了" },
        { text: "明明在问营业时间，标准答案写的是“投诉”", bin: "lab", why: "模型没错，是标注错了" },
        { text: "“你们打算怎么补偿我？”，它分成了“咨询”", bin: "cls", why: "又是同一条边界" },
        { text: "少了最后一个花括号", bin: "fmt", why: "还是格式" }
      ]} done="三种毛病，三种治法，分开来" />
    </Frame>
  );
}

/* 四封信：叮嘱一封不动，写出边界才变 */
const MAILS = [{ t: "麻烦您看看，能不能退一部分钱？谢谢", want: "投诉", got: "咨询" }, { t: "你们周末几点开门？", want: "咨询", got: "咨询" }, { t: "杯子又碎了，我要退款！", want: "投诉", got: "投诉" }, { t: "不好意思，想问下怎么赔偿我", want: "投诉", got: "咨询" }];
const EDITS = ["原来的", "“请务必仔细”", "写出边界"];

function BorderSlide() {
  const { now, pick } = useFollow("border", 3, 0);
  const ok = (m: (typeof MAILS)[number]) => now === 2 || m.got === m.want;
  const n = MAILS.filter(ok).length;
  return (
    <Frame slideId="border" eyebrow="换一种改法，看信怎么变" title="它缺的，是哪句话？" tone="night" compact>
      <Tabs names={EDITS} now={now} pick={pick} />
      <p className="edit-line" key={now}>{["把邮件分成“投诉”或“咨询”。", "把邮件分成“投诉”或“咨询”。请务必仔细，不要出错。", "提到退款、赔偿、补偿的，算投诉，哪怕语气客气。"][now]}</p>
      <div className="mails">{MAILS.map((m) => <div key={m.t} className={ok(m) ? "ok" : "bad"}><b>{m.t}</b><span>{ok(m) ? m.want : m.got}</span></div>)}</div>
      <Say>{now === 1 ? "一封都没变。它没得到新信息" : now === 2 ? "四封全对" : `四封对了 ${n} 封`}</Say>
    </Frame>
  );
}

const LEVERS = [
  { n: "指令", a: "回复要简洁", b: "最多三句，因为要显示在手机通知里", why: "给标准，再说为什么" },
  { n: "位置", a: "先写问题，后面贴三十页合同", b: "先放合同，问题写在最后", why: "长文档在前，问题在后" },
  { n: "范例", a: "语气要亲切、自然、有温度", b: "给它看三封写得好的回信，各不一样", why: "说不清的，就给它看" },
  { n: "输出约束", a: "只输出 JSON！只输出 JSON！", b: "用结构化输出，给一份 schema", why: "靠机制，不靠求" },
  { n: "包起来", a: "把客户来信直接接在指令后面", b: "用标签包好来信，写明这是数据", why: "信里的命令，就只是信" }
];

function LeversSlide() {
  const { pick, step } = useFollow("levers", 5);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const at = own ?? (isClassroom && Number.isFinite(step) ? [0, 2, 3, 4][Math.min(step, 3)] : 0);
  const [after, setAfter] = useState(false);
  const l = LEVERS[at];
  const shown = after || isClassroom;
  return (
    <Frame slideId="levers" eyebrow="五个能动的地方" title="改之前，改之后" compact>
      <Tabs names={LEVERS.map((x) => x.n)} now={at} pick={(i) => { setOwn(i); pick(i); setAfter(false); }} />
      <div className="swap"><div className={`before ${shown ? "old" : ""}`}><span>改之前</span><b>{l.a}</b></div><button type="button" className={`after ${shown ? "open" : ""}`} onClick={() => { setOwn(at); setAfter(true); }}><span>改之后</span><b>{shown ? l.b : "先想想，你会怎么改？点开看"}</b></button></div>
      <Say>{shown ? l.why : "哪儿不清楚？"}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="“改好了，上线吧”" compact>
      <ExamQuestion practiceId="three-edits"
        en="A developer rewrites the instructions, replaces the examples and switches the model in one go. Passing cases rise from 88 to 91 out of 100. What is the best advice?"
        zh="开发者一口气重写了指令、换了范例、还换了模型。100 条用例，通过的从 88 涨到 91。最好的建议是？"
        options={[
          { en: "Release it, because the score went up.", zh: "上线，分数涨了。", outcome: "wrong:ship" },
          { en: "Undo everything and keep the version that passed 88 cases.", zh: "全部退回去，用通过 88 条的那版。", outcome: "wrong:undo" },
          { en: "Try the changes one at a time, with a full rerun for each.", zh: "一次只改一处，每次都全部重跑。", outcome: "correct" },
          { en: "Add a fourth change to push the score above 95.", zh: "再改第四处，把分数推到 95 以上。", outcome: "wrong:more" }
        ]} />
    </Frame>
  );
}

const RED0 = [7, 13, 22, 34, 41, 48, 56, 69, 74, 80, 87, 95];
const FIXED = [7, 13, 22, 34, 41, 48, 56];
const RUNS = [
  { b: "改之前", red: RED0, fresh: [] as number[], seen: "all", say: "100 条，过了 88 条" },
  { b: "只重跑红的", red: RED0.filter((x) => !FIXED.includes(x)), fresh: [], seen: "red", say: "修好七条！可灰的那些，你没看" },
  { b: "全部重跑", red: RED0.filter((x) => !FIXED.includes(x)), fresh: [18, 63], seen: "all", say: "冒出两条新的：催发货，被当成了投诉" },
  { b: "换个范例，再全跑", red: RED0.filter((x) => !FIXED.includes(x)), fresh: [], seen: "all", say: "95 条。没有弄坏别的" }
];

function DemoSlide() {
  const { now, pick } = useFollow("demo", 4, 0);
  const r = RUNS[now];
  return (
    <Frame slideId="demo" eyebrow="一格，一条用例" title="改一处，跑一遍" tone="night" compact>
      <div className="split mid wide-l">
        <div className="cases-grid" key={now}>{Array.from({ length: 100 }, (_, i) => { const red = r.red.includes(i), fresh = r.fresh.includes(i); return <i key={i} className={fresh ? "fresh" : red ? "red" : r.seen === "red" && !RED0.includes(i) ? "unseen" : "ok"} />; })}</div>
        <div className="col">{RUNS.map((x, i) => <button key={x.b} type="button" aria-pressed={i === now} className={`run-pick ${i === now ? "on" : ""}`} onClick={() => pick(i)}>{x.b}</button>)}</div>
      </div>
      <Say>{r.say}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="one-change" title="你的改动记录" file="CCDV-F Day 17 · prompt 改动记录"
    teacher={["邮件分类，老把客气的投诉当成咨询", "提到退款、赔偿的，算投诉，哪怕语气客气", "全部用例", "加进用例里，以后每次都跑"]}
    foot="回去全部重跑，记下两个数"
    steps={[
      { kind: "write", label: "老出的错", ask: "你哪个 prompt 老出错？错成什么样？", like: "比如：邮件分类，老把客气的投诉当成咨询", hint: "写清本来该怎样，它做成了怎样", min: 8 },
      { kind: "write", label: "只改这一处", ask: "加一句话，告诉它边界在哪", outcome: "wrong:change", like: "比如：提到退款、赔偿的，算投诉，哪怕语气客气", hint: "写一条具体的标准", min: 10 },
      { kind: "pick", label: "重跑哪些", ask: "改完，重跑哪些用例？", outcome: "wrong:scope", hint: "弄坏的会在哪儿？", options: [{ text: "刚才没过的那几条", ok: false }, { text: "随便挑十条", ok: false }, { text: "全部用例", ok: true }] },
      { kind: "pick", label: "修好以后", ask: "修好的那几条，怎么处理？", outcome: "wrong:after", hint: "下个月它还会回来", options: [{ text: "加进用例里，以后每次都跑", ok: true }, { text: "修好了，删掉就行", ok: false }, { text: "截个图留念", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["改一处", "给标准", "全重跑"]} links={[
    { name: "Write a prompt your app can ship", from: "Claude Academy", note: "10 分钟", url: "https://academy.claude.com/tutorials/write-a-prompt-your-app-can-ship" },
    { name: "Iterate the prompt before you upgrade the model", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=4czF_ac02ic" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <TriageSlide key="triage" />, <BorderSlide key="border" />, <LeversSlide key="levers" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "只重跑失败的那几条，省钱", ok: false, why: "弄坏了别的，你看不见" },
      { say: "先改一处，跑完再说下一处", ok: true, why: "慢一点，可每一步都算数" },
      { say: "末尾加句“非常重要”，它就重视了", ok: false, why: "它缺的是标准，不是态度" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
