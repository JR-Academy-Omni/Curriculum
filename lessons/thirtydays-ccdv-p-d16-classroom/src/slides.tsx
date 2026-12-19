import { useState } from "react";

import { Bars, Check, Cover, Sheet, SheetMaker, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["提示词", "检索", "工具", "截断", "缓存", "下游"]} title={<>全是 200，<br />却越来越差</>} lead="它说一切正常，你摸摸额头"
    pts={[["八层楼", "毛病在哪一层"], ["重放", "一次只改一样"], ["骨牌", "扶起第一张"]]}
    art={<Sheet tone="coral" head="今日体检" tag="工单助手" rows={[["状态码", "全是 200"], ["报错日志", "0 条"], ["客户说", "答非所问"]]} stamp="39 度" />} />;
}

const FLOORS = [
  ["输入", "来了一批没见过的工单", "坏的都集中在某一类请求"], ["提示词", "刚改过，或者自己打架", "开始的时间，正好是发布那天"], ["上下文", "太长了，或者带着旧东西", "坏的都是聊了很久的会话"], ["检索", "没找到，或者找到旧的", "结果里根本没有那份文档"],
  ["工具", "报错、超时，或者空手回来", "返回的大小突然变了"], ["模型", "版本变了，截断，拒绝", "停止原因的比例变了"], ["平台", "限流、过载、区域故障", "状态码的比例变了"], ["下游", "你自己的代码解析错了", "模型说对了，结果却不对"]
];
function FloorsSlide() {
  const step = useStep("floors");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom || step < 1 ? 0 : step === 1 ? 2 : 7;
  return (
    <Frame slideId="floors" eyebrow="一栋楼，八层" title="哪一层的灯，不对劲？" tone="night">
      <div className="tower-wrap">
        <div className="tower" role="group" aria-label="八层">{FLOORS.map(([n], i) => <button key={n} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}><b>{i + 1}</b>{n}<i aria-hidden /><i aria-hidden /><i aria-hidden /></button>)}</div>
        <div className="floor-say" key={at} role="status"><small>{FLOORS[at][0]}</small><strong>{FLOORS[at][1]}</strong><p><em>它留下的线索</em>{FLOORS[at][2]}</p></div>
      </div>
    </Frame>
  );
}

const CUTS = [
  { t: "按租户切", rows: [["租户 A", 6.2], ["租户 B", 5.8], ["租户 C", 6.1]], say: "都差不多，不是它" },
  { t: "按时段切", rows: [["上午", 5.9], ["下午", 6.3], ["晚上", 5.8]], say: "也差不多，再换一刀" },
  { t: "按长短切", rows: [["短工单", 0.5], ["中等的", 0.6], ["长工单", 31]], say: "找到了，全在长工单里" }
] as const;
function SliceSlide() {
  const step = useStep("slice");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 2 ? 2 : null);
  return (
    <Frame slideId="slice" eyebrow="解析错误：0.5% 涨到 6%" title="换个方向，再切一刀">
      <div className="pills" role="group" aria-label="怎么切">{CUTS.map((c, i) => <button key={c.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{c.t}</button>)}</div>
      {at === null ? <div className="whole"><b>6%</b><span>坏的混在一起，看不出是谁</span></div> : <Bars key={at} max={34} className="cut-bars" rows={CUTS[at].rows.map(([name, v]) => ({ name, value: v, text: `${v}%`, tone: v > 20 ? "coral" as const : "sky" as const }))} />}
      <p className="cut-say" role="status">{at === null ? "先别打开那条最惨的" : CUTS[at].say}</p>
    </Frame>
  );
}

const LUCKY = [2, 6, 9, 13, 14, 18];
function ReplaySlide() {
  const step = useStep("replay");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[boolean, boolean] | null>(null);
  const [old, high] = own ?? (isClassroom && step >= 2 ? [false, true] : isClassroom && step >= 1 ? [true, false] : [false, false]);
  const fixed = old || high;
  return (
    <Frame slideId="replay" eyebrow="同一条输入，重放 20 遍" title={fixed ? "20 遍，全好了" : "20 遍里，坏了 14 遍"}>
      <div className="lab">
        <div className="knobs"><div><small>提示词</small><button type="button" data-sweep aria-pressed={old} className={old ? "on" : ""} onClick={() => setOwn([!old, high])}>{old ? "换回旧版" : "新版，要写理由"}</button></div><div><small>输出上限</small><button type="button" data-sweep aria-pressed={high} className={high ? "on" : ""} onClick={() => setOwn([old, !high])}>{high ? "调高了" : "还是老样子"}</button></div></div>
        <div className="runs" key={`${old}${high}`} aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={i} className={fixed || LUCKY.includes(i) ? "ok" : "ko"} style={{ animationDelay: `${i * 35}ms` }} />)}</div>
      </div>
      <p className="cut-say" role="status">{old && high ? "好是好了，可你动了两样，说不清是谁" : old ? "只换提示词，好了" : high ? "只调上限，也好了" : "全都停在 max_tokens，话没说完"}</p>
    </Frame>
  );
}

const TILES = [["加了当前时间", "系统提示"], ["缓存全废", "命中率归零"], ["输入暴涨", "每次重新算"], ["撞上限流", "满屏 429"], ["客户在骂", "半天没回音"]];
function DominoSlide() {
  const step = useStep("domino");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 2 ? 0 : null);
  return (
    <Frame slideId="domino" eyebrow="倒了一排，先扶哪张？" title={at === 0 ? "扶起第一张，全都站起来了" : "点一张，把它扶起来"} tone="night">
      <div className="dominoes">{TILES.map(([t, s], i) => { const up = at !== null && i >= at; return <button key={t} type="button" data-sweep className={`${up ? "up" : "down"} k${i}`} aria-pressed={at === i} onClick={() => setTap(i)}><b>{t}</b><span>{s}</span></button>; })}</div>
      <p className="domino-say" role="status">{at === null ? "团队喊：加重试！" : at === 0 ? "把时间挪出系统提示，就这一下" : `前面 ${at} 张还倒着，一会儿又会压过来`}</p>
    </Frame>
  );
}

function FacesSlide() {
  return (
    <Frame slideId="faces" eyebrow="看着像甲，其实是乙" title="四张熟面孔">
      <Track step={useStep("faces")} items={[
        { short: "半截 JSON", big: "看着像解析坏了", list: [["其实是", "输出太长，被截断了"], ["去扶", "输出上限，或者让它少写点"]] },
        { short: "空手回来", big: "看着像模型在编", list: [["其实是", "工具返回了空，却说成功"], ["去扶", "工具：没查到，就明说没查到"]] },
        { short: "一起重试", big: "看着像平台不行", list: [["其实是", "所有人同一秒再冲一次"], ["去扶", "重试：错开时间，只在一层做"]] },
        { short: "一个拖全队", big: "看着像额度太少", list: [["其实是", "一个子 agent 在转圈"], ["去扶", "给它轮数和 token 的上限"]] }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来断案" title="三个案子，哪一层？怎么验？" compact>
      <SheetMaker practiceId="cases" storeKey="cases" title="诊断单" doneTitle="结案" next="再想一步：要是改完还没好，你的下一个嫌疑人是哪一层？"
        sample={{ alayer: "检索：每次拿回旧文档，新的在库里", aexp: "同一个问题，只重建索引，再看召回", blayer: "工具：成功状态，返回是空的", bexp: "直接调工具，看它返回了什么", clayer: "agent 循环：没有轮数和 token 上限", cfix: "同样的任务，只加一个轮数上限再跑" }}
        fields={[
          { id: "alayer", name: "案子 A", ask: "引用了三个月前废止的政策，新的已经在库里。哪一层？", picks: [{ t: "模型：记性不好", no: "它手里拿的就是旧的，念旧的有什么错？" }, { t: "检索：每次拿回来的都是旧文档" }] },
          { id: "aexp", name: "A 的实验", ask: "第一个实验，怎么做？", picks: [{ t: "重建索引，同时把提示词改严", no: "两样一起动，好了算谁的？" }, { t: "同一个问题，只重建索引，再看召回" }] },
          { id: "blayer", name: "案子 B", ask: "老说没有这个订单，订单明明在，工具全是成功。哪一层？", picks: [{ t: "工具：说成功，却空着手回来" }, { t: "模型：又在瞎编", no: "它是照着空结果说的。谁给的空结果？" }] },
          { id: "bexp", name: "B 的实验", ask: "第一个实验，怎么做？", picks: [{ t: "提示词里加一句不许编", no: "还是没搞清楚它看到了什么。" }, { t: "拿同一个订单号直接调工具，看返回什么" }] },
          { id: "clayer", name: "案子 C", ask: "一个子 agent，同样的参数查了一夜，额度光了。根子在哪？", picks: [{ t: "平台：给的额度太少", no: "给再多，它也能转到天亮。" }, { t: "agent 循环：没设轮数和 token 上限" }] },
          { id: "cfix", name: "C 的实验", ask: "第一个实验，你来写。", hint: "只改一样，写清楚改什么、不改什么。", min: 6, place: "比如：任务不变，只加一个上限再跑" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="一着急，就容易这么说" tone="night">
      <Traps step={step} items={[
        { say: "先把提示词写严一点", fix: "还不知道病在哪", note: "先切范围，再对时间线" },
        { say: "都换了一遍，好了就行", fix: "是谁治好的？", note: "一次只改一样，其实最快" },
        { say: "拒绝多了，加个重试", fix: "线索没了", note: "查是哪类输入触发的" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <FloorsSlide key="floors" />, <SliceSlide key="slice" />, <ReplaySlide key="replay" />, <DominoSlide key="domino" />, <FacesSlide key="faces" />,
  <Check key="check" title="最后几章，去哪儿了？" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
