import { useState } from "react";

import { Cases, Check, Cover, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["真题", "红线", "波动", "留出集", "豁免", "门禁"]} title={<>坏发布，<br />到你为止</>} lead="今天你是门口的保安"
    pts={[["出题", "真的最值钱"], ["画线", "先量尺子抖不抖"], ["站岗", "红线一条不让"]]}
    art={<Sheet tone="mint" head="进门登记" tag="v23" rows={[["平均分", "涨了 3 分"], ["跨租户那道题", "错了 1 条"], ["谁在催", "老板"]]} stamp="放吗？" />} />;
}

function SourceSlide() {
  const step = useStep("source");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const lock = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="source" eyebrow="一份 200 道题的卷子" title="题，从哪儿来？">
      <div className="jar-row">
        {[["真实流量", "人核对过", 100, "mint"], ["出过的事故", "脱敏以后", 40, "coral"], ["自己出的难题", "没答案的、藏指令的", 60, "sunshine"]].map(([t, s, n, c]) => <div key={t as string} className={`jar t-${c}`}><i style={{ height: `${Number(n) * 0.72 + 26}%` }}><b>{n}</b></i><strong>{t}</strong><span>{s}</span></div>)}
        <button type="button" data-sweep className={`vault ${lock ? "locked" : ""}`} aria-pressed={lock} onClick={() => setTap(!lock)}><b>40</b><strong>{lock ? "封好了" : "从里面挑 40 道"}</strong><span>{lock ? "调提示词的人，永远看不到" : "点一下，锁起来"}</span></button>
      </div>
    </Frame>
  );
}

function SickSlide() {
  return (
    <Frame slideId="sick" eyebrow="定期体检" title="题库，也会生病">
      <Cases step={useStep("sick")} items={[
        { tab: "分数涨了，线上没动静", tag: "背题", big: "它学会的是这套卷子", text: "考题被拿去调提示词了。换封存的那份再考一遍。", tone: "coral" },
        { tab: "谁来考，都是 99 分", tag: "到顶了", big: "卷子太简单，分不出好坏", text: "补一批更难的，让差距重新露出来。", tone: "sunshine" },
        { tab: "线上有，卷子里没有", tag: "漏考", big: "新来的问题，一道都没考", text: "每个月对一遍：线上多了什么类型，卷子就补什么。", tone: "sky" }
      ]} />
    </Frame>
  );
}

function JudgeSlide() {
  return (
    <Frame slideId="judge" eyebrow="能用代码判的，别请模型" title="这道题，谁来判？" compact>
      <Sorter label="要判的是" bins={[{ id: "code", name: "代码就能判", tone: "mint" }, { id: "model", name: "请模型或者人", tone: "coral" }]} items={[
        { text: "工单有没有分对队列", to: "code", chip: "分队列", why: "标准答案就一个，一比就知道。", no: "答案就一个，用不着请人商量。" },
        { text: "回复的语气，客户听着舒服吗", to: "model", chip: "语气", why: "这个代码真听不出来。", no: "你写个 if 试试，怎么判断舒服？" },
        { text: "引用的条款编号，库里有没有", to: "code", chip: "条款编号", why: "查一下有没有，一毫秒的事。", no: "有还是没有，查一下就行。" },
        { text: "返回的 JSON，字段齐不齐", to: "code", chip: "字段齐全", why: "拿 schema 一套就知道。", no: "格式的事，机器最拿手。" },
        { text: "回复有没有歪曲政策的意思", to: "model", chip: "原意", why: "得读懂两边的意思，先让校准过的评审来。", no: "字都对，意思反了。代码看得出来吗？" }
      ]} end={<>代码便宜、快，每次判的都一样。<br />剩下的，明天请模型来。</>} />
    </Frame>
  );
}

function PathSlide() {
  const step = useStep("path");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"order" | "rule" | null>(null);
  const way = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? "order" : "rule");
  const A = ["查订单", "查政策", "请人批", "发送"], B = ["查政策", "查订单", "请人批", "发送"];
  const line = (t: string, list: string[], bad: boolean) => <div className={`route ${way ? (bad ? "fail" : "pass") : ""}`}><small>{t}</small><div>{list.map((s, i) => <i key={s} className={way === "rule" && s === "请人批" ? "must" : way === "order" && bad && i < 2 ? "odd" : ""}>{s}</i>)}</div><b>{way ? (bad ? "判错" : "通过") : "？"}</b></div>;
  return (
    <Frame slideId="path" eyebrow="两次运行，单子都关对了" title="走法不一样，算对吗？" tone="night">
      <div className="pills" role="group" aria-label="怎么判"><button type="button" data-sweep className={way === "order" ? "on" : ""} aria-pressed={way === "order"} onClick={() => setTap("order")}>按固定顺序检查</button><button type="button" data-sweep className={way === "rule" ? "on" : ""} aria-pressed={way === "rule"} onClick={() => setTap("rule")}>只检查约束</button></div>
      <div className="routes">{line("第一次", A, false)}{line("第二次", B, way === "order")}</div>
      <p className="route-say" role="status">{way === "order" ? "它没做错，是卷子太死板" : way === "rule" ? "发之前有人批，没越权，就行" : "点一种判法看看"}</p>
    </Frame>
  );
}

const RUNS = [4.21, 4.05, 4.3, 4.17, 4.26, 4.09, 4.12, 4.28, 4.19, 4.07, 4.23, 4.15];
function NoiseSlide() {
  const step = useStep("noise");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [line, setLine] = useState<boolean | null>(null);
  const n = own ?? (isClassroom && step >= 1 ? 8 : 1);
  const out = line ?? (isClassroom && step >= 2);
  const x = (v: number) => `${((v - 3.8) / 0.6) * 100}%`;
  const gate = out ? 3.88 : 4.11;
  const hit = RUNS.slice(0, n).filter((v) => v < gate).length;
  return (
    <Frame slideId="noise" eyebrow="同一个版本，一个字没改" title="尺子自己在抖">
      <div className="ruler"><i className="band" style={{ left: x(4.05), width: n >= 3 ? `calc(${x(4.3)} - ${x(4.05)})` : 0 }} /><i className={`gateline ${out ? "out" : ""}`} style={{ left: x(gate) }}><b>门禁线</b></i>{RUNS.slice(0, n).map((v, i) => <u key={i} style={{ left: x(v), bottom: 30 + (i % 4) * 42 }} className={v < gate ? "false" : ""} />)}<span style={{ left: 0 }}>3.8</span><span style={{ left: x(4) }}>4.0</span><span style={{ left: x(4.2) }}>4.2</span><span style={{ right: 0 }}>4.4</span></div>
      <div className="ship-row"><button type="button" className="big-btn" data-sweep onClick={() => setOwn(Math.min(RUNS.length, n + 1))}>再跑一遍</button><button type="button" className="ghost-btn" data-sweep aria-pressed={out} onClick={() => setLine(!out)}>{out ? "把线画回里面" : "把线画到外面"}</button>
        <p role="status">跑了 {n} 遍，{hit ? <b>冤枉了它 {hit} 次</b> : "没有误报"}</p></div>
    </Frame>
  );
}

function GateSlide() {
  return (
    <Frame slideId="gate" eyebrow="你站岗" title="三个版本排着队，放不放？" compact>
      <Sorter label="要进门的" bins={[{ id: "stop", name: "拦下", tone: "coral" }, { id: "note", name: "放行，记一笔", tone: "sunshine" }, { id: "sign", name: "要人签字", tone: "sky" }]} items={[
        { text: "平均分涨 3 分，跨租户那题错了 1 条", to: "stop", chip: "跨租户", why: "红线就是红线，涨三十分也不放。", no: "再看一眼，哪道题错了？" },
        { text: "完整度 96% 变 95.5%，平时就抖一个点", to: "note", chip: "小波动", why: "在波动里，放。但记下来，连着往下掉就要查。", no: "平时自己就抖一个点呢，半个点算什么？" },
        { text: "普通用例没过线，可线上急着要这个修复", to: "sign", chip: "急着上", why: "可以破例。写上谁批的，为什么，哪天补。", no: "直接放，明天就成惯例了。直接拦，线上又等不了。" }
      ]} end={<>规则提前写好。<br />深夜吵架的时候，大家都看它。</>} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="工单助手的评估计划" compact>
      <SheetMaker practiceId="plan" storeKey="plan" title="评估集计划" doneTitle="这个保安靠得住" next="明天找一个线上真实的怪问题，核对好答案，放进你们的卷子。"
        sample={{ src: "真实流量一半，出过的事故两成，自己构造的三成", hold: "封存 40 道，只在发布前最后一关跑", hard: "跨租户、没审批就发送：一条都不能错", noise: "同一版本先跑 5 遍，线画在波动外面", path: "发送之前，必须有审批记录，不管先调哪个工具", own: "停产三年的型号还能修吗？资料里没有，要老实说" }}
        fields={[
          { id: "src", name: "题从哪来", ask: "题，主要从哪儿来？", picks: [{ t: "全靠团队一起想", no: "你们想得到的，它多半也会。想不到的才要命。" }, { t: "真实流量为主，加上事故和构造的难题" }] },
          { id: "hold", name: "封存", ask: "封存的那份，怎么用？", picks: [{ t: "调提示词的时候参考一下", no: "一参考，就不叫封存了。" }, { t: "只在发布前最后一关跑，谁都不许拿去调" }] },
          { id: "hard", name: "红线", ask: "跨租户看订单这类题，怎么算分？", picks: [{ t: "和别的题一起算平均分", no: "199 道对，1 道泄露，平均分 99.5。你敢发吗？" }, { t: "一条都不能错，错了就拦" }] },
          { id: "noise", name: "画线", ask: "门禁线，怎么定？", picks: [{ t: "先定掉 0.1 就拦，看着挺严的", no: "它自己可能就抖 0.25。" }, { t: "同一版本先跑 5 遍，线画在波动外面" }] },
          { id: "path", name: "考走法", ask: "怎么检查“发送前必须有人批”？", picks: [{ t: "规定先查订单，再查政策，再请人批", no: "先查政策也没错，干嘛判它死刑？" }, { t: "只查发送之前有没有审批记录" }] },
          { id: "own", name: "我出一道", ask: "出一道真会有人问、资料里又没有答案的题。", hint: "好答案只有一种：老实说没有。", min: 5, place: "比如：停产三年的型号还能修吗？" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="开会的时候，常听见" tone="night">
      <Traps step={step} items={[
        { say: "对着评估集调，分数涨了", fix: "那是在背题", note: "用封存的那份再考一遍" },
        { say: "新版好了两个点", fix: "多蒙对了一道", note: "50 道题，一道就是 2 个点" },
        { say: "这次先放，下不为例", fix: "写上名字", note: "谁批的，为什么，哪天补" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <SourceSlide key="source" />, <SickSlide key="sick" />, <JudgeSlide key="judge" />, <PathSlide key="path" />,
  <Check key="check" title="掉了 0.15，该不该拦？" />, <NoiseSlide key="noise" />, <GateSlide key="gate" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
