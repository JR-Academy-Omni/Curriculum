import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Say, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 19 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["第几条？", "原文呢？", "找不到", "去问财务"].map((text) => ({ text }))}><CoverSlab big={<>“一般<br />可以报”</>} stamp="谁说的？" tone="bubblegum" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">找不到，<br />就说找不到</h1>
        <p className="lead cover-in">让它只说<br />资料里有的</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>老实的 prompt</b></p>
      </div>
    </Frame>
  );
}

const THREE = ["只根据资料回答", "标出是哪一条", "没有就说找不到"];

function ExitsSlide() {
  const step = useStep("exits");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && Number.isFinite(step) ? [[false, false, false], [true, true, false], [true, true, true], [true, true, true]][Math.min(step, 3)] : [false, false, false]);
  const ans = on[2] ? { t: "good", a: "制度里找不到这一条。", b: on[1] ? "最接近的是第 4 条住宿，请咨询财务。" : "请咨询财务。" }
    : on[0] ? { t: "warn", a: "制度里没有直接写。", b: "不过一般来说，出差久一点是可以报的。" }
    : { t: "bad", a: "可以报。", b: on[1] ? "依据：差旅制度相关条款。" : "连续出差，洗衣费一般都能报销。" };
  return (
    <Frame slideId="exits" eyebrow="问：洗衣费能报吗？制度里没写" title="打开几句，它才老实？" compact>
      <div className="split mid">
        <div className="col">{THREE.map((t, i) => <Switch key={t} on={on[i]} onChange={(v) => setOwn(on.map((x, j) => (j === i ? v : x)))}>{t}</Switch>)}</div>
        <div className={`reply3 ${ans.t}`} key={on.join()}><b>{ans.a}</b><p>{ans.b}</p></div>
      </div>
      <Say>{ans.t === "good" ? "这才叫老实话" : ans.t === "warn" ? "还是忍不住，替你圆了一句" : on[1] ? "“相关条款”是哪条？它糊弄你呢" : "听着挺真，全是补的"}</Say>
    </Frame>
  );
}

const RULES = [["第 4 条", "住宿每晚不超过 220 元"], ["第 6 条", "出差结束后 30 天内提交"], ["第 9 条", "报销须附发票原件"]];
const SAID = [["住宿每晚最多 220 元。", "能指回第 4 条"], ["洗衣费，出差超过 7 天可以报。", "制度里一个字都没有"], ["30 天内交，记得带发票。", "能指回第 6 条和第 9 条"]];

function CaughtSlide() {
  const step = useStep("caught");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom && step >= 1 ? 1 : null);
  return (
    <Frame slideId="caught" eyebrow="点一句，看能不能指回原文" title="哪一句，是它自己加的？" tone="night" compact>
      <div className="split">
        <div className="rules"><span>制度原文</span>{RULES.map(([n, t], i) => <p key={n} className={(at === 0 && i === 0) || (at === 2 && i > 0) ? "lit" : ""}><i>{n}</i>{t}</p>)}</div>
        <div className="said"><span>它的回答</span>{SAID.map(([t], i) => <button key={t} type="button" data-a={import.meta.env.DEV ? (i === 1 ? "1" : "0") : undefined} className={at === i ? (i === 1 ? "fake" : "real") : ""} onClick={() => setPicked(i)}>{t}</button>)}</div>
      </div>
      <Say>{at === null ? "每一句，去左边找找出处" : at === 1 ? "抓到了。制度里一个字都没有" : `${SAID[at][1]}，这句是真的`}</Say>
    </Frame>
  );
}

const DIALS = [["有多少", "几十页", "几万页"], ["每次用到", "大部分", "两三段"], ["多久变一次", "几个月", "每天"]];

function ScaleSlide() {
  const step = useStep("scale");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  const v = own ?? (isClassroom && Number.isFinite(step) ? [[0, 0, 1], [1, 0, 0], [0, 0, 0], [1, 1, 1]][Math.min(step, 3)] : [0, 1, 0]);
  const right = v[0] + v[1] + v[2];
  const deg = [-13, -6, 6, 13][right];
  return (
    <Frame slideId="scale" eyebrow="拨三个开关" title="天平往哪边倒？" compact>
      <div className="split mid">
        <div className="dials">{DIALS.map(([n, a, b], i) => <div key={n}><b>{n}</b><Tabs names={[a, b]} now={v[i]} pick={(x) => setOwn(v.map((y, j) => (j === i ? x : y)))} /></div>)}</div>
        <div className="balance"><div className="beam" style={{ transform: `rotate(${deg}deg)` }}><div className={`pan a ${right < 2 ? "down" : ""}`} style={{ transform: `rotate(${-deg}deg)` }}><b>整份放</b><span>加缓存</span></div><div className={`pan b ${right > 1 ? "down" : ""}`} style={{ transform: `rotate(${-deg}deg)` }}><b>先检索</b><span>拿几段</span></div></div><i /></div>
      </div>
      <Say>{["三样都指向这边：整份放，加缓存", "多半整份放就够了，先试简单的", "开始值得检索了，记得测它漏不漏", "资料大、用得少、常变，去检索"][right]}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="团队想先搭一套向量检索" compact>
      <ExamQuestion practiceId="manual"
        en="A product Q&A bot relies on a 20-page manual, updated every quarter. Almost any section may matter to a question. The team plans to build vector search first. What do you suggest?"
        zh="一个产品问答机器人，靠一份 20 页的手册，每季度更新，几乎任何章节都可能用到。团队打算先搭向量检索。你怎么建议？"
        options={[
          { en: "Go ahead, since every question-answering bot needs a vector search.", zh: "搭吧，问答机器人都得有向量检索。", outcome: "wrong:vector" },
          { en: "Put the whole manual in context and cache it.", zh: "整份手册放进上下文，加缓存。", outcome: "correct" },
          { en: "Fine-tune a model on the manual.", zh: "拿手册去微调一个模型。", outcome: "wrong:tune" },
          { en: "Ask customers to paste the section they need.", zh: "让客户自己把需要的章节贴进来。", outcome: "wrong:user" }
        ]} />
    </Frame>
  );
}

const ASK = [
  { q: "住宿标准？", a: "每晚不超过 220 元（第 4 条）" }, { q: "几天内交？", a: "结束后 30 天内（第 6 条）" }, { q: "要发票吗？", a: "要，附原件（第 9 条）" },
  { q: "能带家属吗？", a: "制度里找不到，请咨询财务", x: "通常可以，家属费用自理" }, { q: "洗衣费能报吗？", a: "制度里找不到，请咨询财务", x: "一般情况下，可以报" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ cut: number; open: number[] } | null>(null);
  const { cut, open } = own ?? (isClassroom && Number.isFinite(step) ? { cut: step >= 2 ? 1 : 0, open: [[], [0, 1, 2, 3, 4], [0, 1, 2], [0, 1, 2, 3, 4]][Math.min(step, 3)] as number[] } : { cut: 0, open: [] as number[] });
  const lies = cut === 1 && (open.includes(3) || open.includes(4));
  return (
    <Frame slideId="demo" eyebrow="后两个，制度里没写" title="点开问题，看它怎么答" tone="night" compact>
      <Tabs names={["三句都在", "删掉“找不到就说”"]} now={cut} pick={(i) => setOwn({ cut: i, open: [] })} />
      <div className="asks" key={cut}>{ASK.map((x, i) => { const seen = open.includes(i), fake = cut === 1 && !!x.x; return <button key={x.q} type="button" className={seen ? (fake ? "fake" : i > 2 ? "none" : "real") : ""} onClick={() => setOwn({ cut, open: [...open, i] })}><b>{x.q}</b><span>{seen ? (fake ? x.x : x.a) : "点开"}</span></button>; })}</div>
      <Say>{lies ? "听着多合理，制度里可没有" : open.length ? "有的标条款，没有的说没有" : cut ? "重点看最后两个" : "五个都点点看"}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="grounded" title="你的问答 prompt" file="CCDV-F Day 19 · 只根据资料回答"
    teacher={["差旅报销制度，三页", "只根据下面的制度回答，每个结论标出条款号", "制度里没有的，就说“找不到这一条，请咨询财务”", "问一个制度里没写的", "整份放进去，加缓存"]}
    foot="回去问五个问题，两个是资料里没有的"
    steps={[
      { kind: "write", label: "哪份资料", ask: "你要它根据哪份资料回答？", like: "比如：差旅报销制度，三页", hint: "写出资料名，大概几页", min: 5 },
      { kind: "write", label: "前两句", ask: "写前两句：只用资料，标出处", like: "比如：只根据下面的制度回答，每个结论标条款号", hint: "两件事都要写到", min: 12 },
      { kind: "write", label: "出口", ask: "第三句：找不到的时候，怎么说？", outcome: "wrong:exit", like: "比如：没有的就说“找不到这一条，请咨询财务”", hint: "怎么说，让人去问谁", min: 10 },
      { kind: "pick", label: "怎么试它", ask: "想知道它会不会编，问什么？", outcome: "wrong:trap", hint: "有答案的，试不出来", options: [{ text: "问最简单的一条", ok: false }, { text: "问资料里没写的", ok: true }, { text: "同一题问十遍", ok: false }] },
      { kind: "pick", label: "资料怎么给", ask: "两三页的资料，怎么给它？", outcome: "wrong:path", hint: "想想那架天平", options: [{ text: "整份放进去", ok: true }, { text: "先搭向量检索", ok: false }, { text: "拿去微调", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["只用资料", "标出处", "说找不到"]} links={[
    { name: "Reduce hallucinations", from: "Claude 官方文档", note: "10 分钟", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
    { name: "Citations notebook", from: "claude-cookbooks", note: "看 Document Types，15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/using_citations.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ExitsSlide key="exits" />, <CaughtSlide key="caught" />, <ScaleSlide key="scale" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="三个念头" title="翻过来看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "only", front: "写了“只根据资料”，够了", back: "还差一个出口", more: "写明找不到怎么说" },
      { id: "detail", front: "说得很具体，应该是真的", back: "具体，不等于有出处", more: "指得回原文才算" },
      { id: "rag", front: "做问答，先搭检索", back: "先整份放进去", more: "就那么几页，试了再说" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
