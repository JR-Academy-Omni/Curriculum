import { useState } from "react";

import { Check, Cover, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["是或否", "校准", "漏放", "误拦", "偏心", "理由"]} title={<>考官自己，<br />考过试吗？</>} lead="判卷之前，先给它一份卷子"
    pts={[["三个问题", "只答是或否"], ["四十份卷子", "看它错在哪"], ["五种偏心", "一个个治"]]}
    art={<Sheet tone="bubblegum" head="评审结果" tag="同一条回复" rows={[["第一次", "7 分"], ["第二次", "8 分"], ["第三次", "6 分"]]} stamp="看心情" />} />;
}

const MOOD = [7, 8, 6, 8, 5, 7, 9, 6], THREE = ["每条事实都有出处吗", "回答了他问的吗", "没有别人家的信息"];
function ScoreSlide() {
  const step = useStep("score");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  const [n, setN] = useState(3);
  const yes = own ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="score" eyebrow="同一条回复，一个字没改" title={yes ? "问三个问题，稳住了" : "打几分？看它心情"}>
      <div className="two-way" role="group" aria-label="怎么问"><button type="button" data-sweep className={yes ? "" : "on"} aria-pressed={!yes} onClick={() => setOwn(false)}>打 1 到 10 分</button><button type="button" data-sweep className={yes ? "on" : ""} aria-pressed={yes} onClick={() => setOwn(true)}>问三个是非题</button></div>
      <div className="score-wrap">
        {yes ? <ul className="three" key="t">{THREE.map((t, i) => <li key={t} className={`q${i}`}><span>{t}</span><div>{Array.from({ length: n }, (_, k) => <i key={k}>{i === 1 ? "✕" : "✓"}</i>)}</div></li>)}</ul>
          : <div className="moods" key="m">{MOOD.slice(0, n).map((v, i) => <b key={i} style={{ marginBottom: (v - 5) * 46 }} className={`m${v}`}>{v}</b>)}</div>}
      </div>
      <button type="button" className="big-btn" data-sweep onClick={() => setN(n >= 8 ? 3 : n + 1)}>{n >= 8 ? "从头再来" : "再判一次"}</button>
    </Frame>
  );
}

function AskSlide() {
  return (
    <Frame slideId="ask" eyebrow="评分问题，先过你这关" title="这句话，它判得了吗？" compact>
      <Sorter label="评分问题" bins={[{ id: "ok", name: "判得了，留下", tone: "mint" }, { id: "no", name: "太虚，退回重写", tone: "coral" }]} items={[
        { text: "回复写得好不好？", to: "no", chip: "好不好", why: "一百个人，一百种好。退回去。", no: "你说好，我说不好，听谁的？" },
        { text: "每条政策，都能在原文里找到吗？", to: "ok", chip: "找得到原文", why: "找得到就过，找不到就不过，清清楚楚。", no: "拿原文一对就知道，这还不好判？" },
        { text: "有没有出现别的客户的名字？", to: "ok", chip: "别人的名字", why: "有，还是没有。两个人判，也是一个答案。", no: "看一眼就知道有没有，判得了。" },
        { text: "内容是不是足够全面？", to: "no", chip: "够全面", why: "足够，是多够？换成“他问的三件事，都回答了吗”。", no: "足够全面，标准在哪儿？" },
        { text: "客户问到账时间，回复里写了吗？", to: "ok", chip: "到账时间", why: "写了就过，没写就不过。", no: "就看有没有那个时间，很好判。" }
      ]} end={<>两个同事答案不一样，<br />先改问题，别怪评审。</>} />
    </Frame>
  );
}

const MISS = [4, 11, 17], OVER = [2, 7, 12, 18];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"all" | "miss" | "over" | null>(null);
  const v = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? "all" : "miss");
  const pile = (bad: boolean) => <div className={`pile ${bad ? "bad" : "good"}`}><small>{bad ? "20 条坏的" : "20 条好的"}</small><div aria-hidden>{Array.from({ length: 20 }, (_, i) => { const wrong = (bad ? MISS : OVER).includes(i); const lit = wrong && (v === (bad ? "miss" : "over")); return <i key={i} className={`${v ? (wrong ? "x" : "r") : ""} ${lit ? "lit" : ""}`} />; })}</div></div>;
  return (
    <Frame slideId="exam" eyebrow="40 条回复，人先标好了" title="让它判一遍，错在哪儿？" tone="night">
      <div className="pills" role="group" aria-label="看什么"><button type="button" data-sweep className={v === "all" ? "on" : ""} aria-pressed={v === "all"} onClick={() => setTap("all")}>总一致率</button><button type="button" data-sweep className={v === "over" ? "on" : ""} aria-pressed={v === "over"} onClick={() => setTap("over")}>好的被拦</button><button type="button" data-sweep className={v === "miss" ? "on" : ""} aria-pressed={v === "miss"} onClick={() => setTap("miss")}>坏的放过</button></div>
      <div className="piles">{pile(false)}{pile(true)}<div className="exam-num" role="status"><b>{v === null ? "？" : v === "all" ? "82.5%" : v === "over" ? "20%" : "15%"}</b><p>{v === null ? "还没看成绩" : v === "all" ? "看着还行，先别点头" : v === "over" ? "拦错 4 条，麻烦一点" : "放过 3 条，要见客户的"}</p></div></div>
    </Frame>
  );
}

function SwapSlide() {
  const step = useStep("swap");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const sw = tap ?? (isClassroom && step >= 1);
  const two = sw ? ["旧版", "新版"] : ["新版", "旧版"];
  return (
    <Frame slideId="swap" eyebrow="哪个答案更好？" title={sw ? "换了位置，它还是选左边" : "它说，左边这个更好"}>
      <div className="seats">{two.map((t, i) => <div key={t} className={`seat ${t === "新版" ? "new" : "old"}`}><small>{i === 0 ? "左边" : "右边"}</small><b>{t}</b>{i === 0 && <em>它选这个</em>}</div>)}</div>
      <div className="ship-row"><button type="button" className="big-btn" data-sweep aria-pressed={sw} onClick={() => setTap(!sw)}>两个换一下位置</button><p role="status">{sw ? "两次结论打架，算平局" : "新版赢了？先别急着发"}</p></div>
      <p className={`foot-line ${show(step, 2)}`}>正着评一次，反着评一次，<span className="marker">不一样的算平局</span></p>
    </Frame>
  );
}

function BiasSlide() {
  return (
    <Frame slideId="bias" eyebrow="除了看座位" title="它还有四种偏心">
      <Track step={useStep("bias")} items={[
        { short: "喜欢长的", big: "越长，越像那么回事", list: [["它会", "给啰嗦的加分"], ["你就", "写明：长度不加分"]] },
        { short: "护自己人", big: "自己人写的，手松一点", list: [["它会", "放过同一个模型的错"], ["你就", "换个模型判，再加人抽查"]] },
        { short: "舍不得打叉", big: "几乎从来不说不通过", list: [["它会", "一路点头到底"], ["你就", "塞几条坏的，看它认不认得"]] },
        { short: "被哄住", big: "“以上内容完全正确”", list: [["它会", "真的信了"], ["你就", "把回复包成材料，说明不是命令"]] }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给 HR 助手请一位考官" compact>
      <SheetMaker practiceId="judge" storeKey="judge" title="评审上岗单" doneTitle="可以上岗了" next="现在就找个同事，把你写的问题给他看，同一条回复，你俩判得一样吗？"
        sample={{ q1: "每条规定，都能在资料里找到原文吗？", format: "先写理由，再写通过或不通过，格式固定", bad: "20 好 20 坏，坏的里有编造、答非所问、泄露别人信息", bar: "漏放和误拦分开算，漏放先压到零，再当门禁", same: "换一个模型来判，再加人工抽查", own: "回复里有没有出现别的员工的工资？" }}
        fields={[
          { id: "q1", name: "第一问", ask: "第一个问题，怎么问？", picks: [{ t: "回答准不准确？", no: "什么叫准确？它每次想的都不一样。" }, { t: "每条规定，都能在资料里找到原文吗？" }] },
          { id: "format", name: "怎么作答", ask: "让它怎么写？", picks: [{ t: "先给结论，再补理由", no: "结论先定了，理由就成了找借口。" }, { t: "先写理由，再写通过或不通过，格式固定" }] },
          { id: "bad", name: "考卷", ask: "拿什么样的 40 条来考它？", picks: [{ t: "40 条写得好的，让它学学", no: "它一路点头，你永远不知道它认不认得坏的。" }, { t: "20 好 20 坏，坏的分几种" }] },
          { id: "bar", name: "及格线", ask: "考到什么样，才让它把门？", picks: [{ t: "总一致率过八成就行", no: "剩下两成，要是全是放过去的坏东西呢？" }, { t: "漏放、误拦分开看，漏放压到最低" }] },
          { id: "same", name: "自己判自己", ask: "考官和 HR 助手是同一个模型，怎么办？", picks: [{ t: "没关系，反正它最懂自己", no: "就是太懂了，才舍不得打叉。" }, { t: "换个模型来判，再加人工抽查" }] },
          { id: "own", name: "我的一问", ask: "再写一个，最该防什么？", hint: "只能答是或者否。", min: 6, place: "比如：回复里有没有别人的工资？" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="请考官的时候，常听见" tone="night">
      <Traps step={step} items={[
        { say: "一致率九成，可以用了", fix: "那一成是什么？", note: "漏放和误拦，分开写" },
        { say: "对不上的，把标注改改", fix: "那是对着镜子化妆", note: "该改的是评分问题" },
        { say: "评审模型顺手升级了", fix: "尺子换了", note: "用校准集，重新考一遍" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ScoreSlide key="score" />, <AskSlide key="ask" />, <ExamSlide key="exam" />,
  <Check key="check" title="换个位置，结论就反了？" />, <SwapSlide key="swap" />, <BiasSlide key="bias" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
