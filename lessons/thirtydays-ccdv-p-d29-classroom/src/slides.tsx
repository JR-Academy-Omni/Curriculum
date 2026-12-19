import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["约束", "线索", "排除", "标记", "归因", "弱域"]} title={<>七十道题，<br />两个小时</>} lead="今天不学新的，学怎么打这一仗"
    pts={[["开考前", "时间怎么花"], ["考试时", "四下拆开一道题"], ["考完后", "每道错题找个原因"]]}
    art={<Sheet tone="sky" head="模考" tag="120 分钟" rows={[["第一遍", "100 分钟"], ["回头看", "20 分钟"], ["手机", "静音"]]} stamp="开考" />} />;
}

function PaceSlide() {
  const step = useStep("pace");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ sec: number; stuck: boolean } | null>(null);
  const s = own ?? { sec: 86, stuck: isClassroom && step === 1 };
  const first = Math.round((s.sec * 70) / 60), extra = s.stuck ? 25 : 0, left = 120 - first - extra;
  return (
    <Frame slideId="pace" eyebrow="120 分钟，70 道题" title={left < 0 ? `不够了，还差 ${-left} 分钟` : left === 0 ? "刚好做完，没时间回头看" : `第一遍做完，还剩 ${left} 分钟`}>
      <div className="clockbar" role="status"><div><i className="first" style={{ width: `${(Math.min(first, 120) / 120) * 100}%` }}>第一遍 {first}</i>{extra > 0 && first < 120 && <i className="stuck" style={{ width: `${(Math.min(extra, 120 - first) / 120) * 100}%` }}>死磕</i>}{left > 0 && <i className="back" style={{ width: `${(left / 120) * 100}%` }}>{left >= 10 ? "回头看" : ""}</i>}</div></div>
      <div className="pace-row"><Dial label="每题平均" unit="秒" min={60} max={110} value={s.sec} onChange={(sec) => setOwn({ ...s, sec })} />
        <button type="button" data-sweep className={`tick ${s.stuck ? "on" : ""}`} aria-pressed={s.stuck} onClick={() => setOwn({ ...s, stuck: !s.stuck })}>{s.stuck ? "这五道，不磕了" : "有五道，各多磕 5 分钟"}</button></div>
      <p className={`foot-line ${show(step, 2)}`}>一题超过三分钟：<span className="marker">选一个，做标记，走</span></p>
    </Frame>
  );
}

const ACTS = ["先读最后一句", "圈约束", "找线索", "逐个排除"];
const SAY = ["它问：哪一个改动，最直接？", "没报错，也不是全部", "发布那天起，被截断了", "只剩一个，对着根因"];
const OPTS: [string, boolean][] = [["Retry every cut-off reply three times", false], ["Switch to another model provider", false], ["Fix the output limit changed in the release", true], ["Add an alert for cut-off replies", false]];
function FourSlide() {
  const step = useStep("four");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom ? Math.min(step, 3) : 0);
  const m = (n: number, t: string) => <mark className={at === n ? `lit k${n}` : at === 3 && n < 3 ? `lit k${n}` : ""}>{t}</mark>;
  return (
    <Frame slideId="four" eyebrow="看着很长，其实四下" title={SAY[at]} tone="night">
      <div className="pills" role="group" aria-label="四个动作">{ACTS.map((t, i) => <button key={t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{i + 1} {t}</button>)}</div>
      <div className="stem" lang="en"><p>After a release, about {m(1, "4% of replies")} stop mid-sentence. {m(1, "All requests return HTTP 200.")} Since {m(2, "the day of the release")}, the stop_reason {m(2, "max_tokens")} has spiked. {m(0, "Which change addresses the problem most directly?")}</p>
        <ul className={at === 3 ? "cut" : ""}>{OPTS.map(([t, ok]) => <li key={t} className={ok ? "ok" : "no"}>{t}</li>)}</ul></div>
    </Frame>
  );
}

const DOMAINS: [string, number][] = [["1 架构", 17], ["2 可靠性", 20], ["3 可观测", 12], ["4 事故", 10], ["5 评估", 12], ["6 成本", 8], ["7 安全", 11], ["8 agent 集群", 10]];
const LEVELS = [0, 25, 50, 75, 100];
function LostSlide() {
  const step = useStep("lost");
  const [miss, setMiss] = useState([25, 50, 25, 25, 25, 100, 25, 0]);
  const lost = DOMAINS.map(([, w], i) => (70 * w * miss[i]) / 10000);
  const order = lost.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  const top = order.filter(([v]) => v > 0).slice(0, 2).map(([, i]) => i);
  const names = top.map((i) => `域 ${i + 1}`).join(" 和");
  return (
    <Frame slideId="lost" eyebrow="点一条，改它错了多少" title={top.length ? `先补${names}` : "一道没错？再做一场"}>
      <div className="lostmap">{DOMAINS.map(([n], i) => <button key={n} type="button" data-sweep className={top.includes(i) ? "top" : ""} onClick={() => setMiss(miss.map((v, k) => (k === i ? LEVELS[(LEVELS.indexOf(v) + 1) % 5] : v)))}><b>{n}</b><i aria-hidden><u style={{ width: `${(lost[i] / 14) * 100}%` }} /></i><span>错 {miss[i]}%</span><em>丢 {Math.round(lost[i] * 10) / 10} 道</em></button>)}</div>
      <p className={`foot-line ${show(step, 1)}`}>看<span className="marker">丢了几道</span>，别看谁最惨</p>
    </Frame>
  );
}

function WhySlide() {
  return (
    <Frame slideId="why" eyebrow="考完常冒出的话" title="这道为什么错？" compact>
      <Sorter label="他说" bins={[{ id: "know", name: "不知道", tone: "coral" }, { id: "judge", name: "判断错", tone: "sunshine" }, { id: "read", name: "读错题", tone: "sky" }, { id: "time", name: "没时间", tone: "mint" }]} items={[
        { text: "pause_turn？第一次见。", to: "know", chip: "没见过", why: "没见过，就回那一天去学。", no: "他连这个词都没见过。" },
        { text: "四个我都懂，可我选了那个“也能做”的。", to: "judge", chip: "也能做", why: "知识够了，线索没对准。练圈线索。", no: { know: "他说了，四个都懂。", read: "题目他没看错，是选歪了。", time: "时间够，是选歪了。" } },
        { text: "原来它要选两个啊！", to: "read", chip: "要选两个", why: "先看要选几个，再看选项。", no: "选项他会。他漏看了什么？" },
        { text: "最后八道，我闭着眼点的。", to: "time", chip: "闭眼点", why: "不是不会，是没轮到。前面省时间。", no: "这八道，他连看都没看。" },
        { text: "它问“第一步”，我答了“怎么根治”。", to: "read", chip: "第一步", why: "最后一句没读准。", no: "他答得挺对，只是答了另一道题。" },
        { text: "我知道要对账，可还是选了直接重试。", to: "judge", chip: "直接重试", why: "会，但一紧张就选了最顺手的。", no: "他知道的呀，只是没选它。" }
      ]} end={<>哪一堆最多，<br />最后几天就练哪样。</>} />
    </Frame>
  );
}

const FLIPS = [[1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 0, 1], [0, 1, 0, 1, 0, 0], [1, 0, 0, 1, 1, 1], [0, 0, 1, 0, 1, 1]];
function LuckSlide() {
  const step = useStep("luck");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom && step >= 1 ? 1 : 0);
  const row = FLIPS[n % FLIPS.length], right = row.reduce((a, b) => a + b, 0);
  return (
    <Frame slideId="luck" eyebrow="这六道，他是蒙的" title={n % 5 === 0 ? "六道全对！真厉害？" : `再考一次，对了 ${right} 道`} tone="night">
      <div className="coins" key={n} role="status">{row.map((v, i) => <b key={i} className={v ? "y" : "n"} style={{ animationDelay: `${i * 90}ms` }}>{v ? "对" : "错"}</b>)}</div>
      <div className="act-row"><button type="button" data-sweep className="big-btn" onClick={() => setOwn(n + 1)}>再考一次</button><p className={`say-line ${show(step, 1)}`}>没把握的，对了也写进错题表</p></div>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="先写下来，再去考" title="给自己定一场模考" compact>
      <SheetMaker practiceId="mock" storeKey="mock" title="我的模考计划" doneTitle="定了，到点就坐下" next="去考证匠 CCDV-P 题库开一场限时模考。考完，拿错题来填原因。"
        sample={{ stuck: "三分钟没头绪，选一个，标记，走", multi: "先圈“选几个”，再看选项", guess: "没把握的都标记，对错都复盘", review: "每道错题写一个原因，再写漏掉的线索", again: "至少隔两天，中间只补两个弱域", when: "周六上午九点到十一点，家里书房" }}
        fields={[
          { id: "stuck", name: "卡住了", ask: "一道题，三分钟没头绪？", picks: [{ t: "想清楚为止，别留遗憾", no: "后面那七八道，才是遗憾。" }, { t: "选一个，标记，走" }] },
          { id: "multi", name: "多选题", ask: "碰到要选两个的？", picks: [{ t: "先圈“选几个”，再看选项" }, { t: "先看选项，哪个对就点哪个", no: "点了一个，就翻页了。" }] },
          { id: "guess", name: "蒙的题", ask: "蒙的那几道，考完怎么办？", picks: [{ t: "对了就算了，只看错的", no: "下次它就不一定对了。" }, { t: "都标记，对错都复盘" }] },
          { id: "review", name: "怎么复盘", ask: "错题怎么看？", picks: [{ t: "每道写一个原因、一条漏掉的线索" }, { t: "看一遍正确答案，记住它", no: "考场上，不会再出这一道。" }] },
          { id: "again", name: "第二场", ask: "第二场，隔多久？", picks: [{ t: "第二天，趁热打铁", no: "你记得的是答案。" }, { t: "至少两天，先补两个弱域" }] },
          { id: "when", name: "什么时候", ask: "哪天几点，在哪儿考？", hint: "两个小时，没人打扰。", min: 4, place: "比如：周六上午九点，家里书房" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="考完那天，常听见这三句" tone="night">
      <Traps step={step} items={[
        { say: "模考对了八成，稳了", fix: "换算不成官方的分", note: "它只管告诉你，哪儿弱" },
        { say: "隔天又做一遍，涨了十分", fix: "涨的是记性", note: "至少隔两天，中间去补" },
        { say: "八个域，我都再过一遍", fix: "最舒服，也最没用", note: "只补丢得最多的两个" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <PaceSlide key="pace" />, <FourSlide key="four" />, <Check key="check" title="四下，你来拆" />, <LostSlide key="lost" />, <WhySlide key="why" />,
  <LuckSlide key="luck" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
