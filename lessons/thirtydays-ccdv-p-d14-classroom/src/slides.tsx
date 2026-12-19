import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["SLO", "p95", "基线", "429", "评分", "漂移"]} title={<>半夜三点，<br />该叫醒谁？</>} lead="该响的响，不该响的闭嘴"
    pts={[["四块表", "各看各的"], ["一根蜡烛", "烧得多快"], ["三条告警", "可靠性、成本、质量"]]}
    art={<Sheet tone="coral" head="03:00 来电" tag="值班手机" rows={[["告警", "机器 CPU 偏高"], ["受影响的客户", "0 位"], ["被吵醒的同事", "1 位"]]} stamp="又来了" />} />;
}

function FourSlide() {
  return (
    <Frame slideId="four" eyebrow="打开监控，先看四块表" title="客户好不好，问这四句">
      <Track step={useStep("four")} items={[
        { short: "可靠性", big: "它还在好好干活吗？", list: [["报错", "各状态码占多少"], ["停止原因", "截断、拒绝占多少"], ["重试", "工具失败了多少"]] },
        { short: "性能", big: "客户等了多久？", list: [["首个字", "多久出来"], ["总耗时", "看 95、99 分位"], ["轮数", "一个任务转几圈"]] },
        { short: "成本", big: "钱花在谁身上？", list: [["每个任务", "多少钱"], ["缓存", "命中多少"], ["切开", "租户、功能、路由"]] },
        { short: "质量", big: "答得对不对？", list: [["在线评分", "通过了多少"], ["客户反馈", "点踩多不多"], ["人工接管", "多久救一次场"]] }
      ]} />
    </Frame>
  );
}

function TailSlide() {
  const step = useStep("tail");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const p = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="tail" eyebrow="一百个客户，正在等" title="平均 4.8 秒，还行吧？" tone="night">
      <div className="pills" role="group" aria-label="看哪个数"><button type="button" data-sweep className={p ? "" : "on"} aria-pressed={!p} onClick={() => setTap(false)}>看平均</button><button type="button" data-sweep className={p ? "on" : ""} aria-pressed={p} onClick={() => setTap(true)}>看 95 分位</button></div>
      <div className="crowd"><div className={`crowd100 ${p ? "split" : ""}`} aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={i % 10 === 7 ? "slow" : ""} />)}</div>
        <div className="crowd-say" role="status"><b>{p ? "30" : "4.8"}<small>秒</small></b><p>{p ? "九十个人等 2 秒，十个人等 30 秒" : "听着还行，领导也点头"}</p></div></div>
    </Frame>
  );
}

function BurnSlide() {
  const step = useStep("burn");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const bad = own ?? (isClassroom && step >= 2 ? 20 : 2);
  const days = 30 / bad;
  const left = bad <= 1 ? "一个月" : days >= 2 ? `${days >= 10 ? Math.round(days) : Math.round(days * 10) / 10} 天` : `${Math.round(days * 24)} 小时`;
  const tone = bad >= 10 ? "hot" : bad >= 2 ? "warm" : "ok";
  return (
    <Frame slideId="burn" eyebrow="目标：99% 的请求，8 秒内出首个字" title="照这么烧，还能撑多久？">
      <div className="burner">
        <div className={`candle ${tone}`} aria-hidden><div className="wax" style={{ height: `${Math.max(9, Math.min(100, (Math.log(days + 1) / Math.log(31)) * 100))}%` }}><i className="flame" style={{ transform: `translateX(-50%) scale(${0.7 + Math.min(bad, 20) / 16})` }} /></div></div>
        <div>
          <Dial label="这一小时，没做到的有" unit="%" min={1} max={20} value={bad} onChange={setOwn} />
          <p className="burn-num"><small>预算还能撑</small><b>{left}</b></p>
          <p className={`burn-do ${tone}`} role="status">{tone === "hot" ? "马上叫人" : tone === "warm" ? "开张工单，明天处理" : "正常消耗，睡吧"}</p>
        </div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>几倍叫人，几倍开工单，<span className="marker">你们自己先定好</span></p>
    </Frame>
  );
}

function WakeSlide() {
  return (
    <Frame slideId="wake" eyebrow="现在是凌晨三点" title="这件事，叫醒他吗？" compact>
      <Sorter label="监控说" bins={[{ id: "page", name: "叫醒他", tone: "coral" }, { id: "ticket", name: "开工单", tone: "sunshine" }, { id: "report", name: "放进周报", tone: "mint" }]} items={[
        { text: "任务完成率在掉，预算三小时就烧光", to: "page", chip: "完成率", why: "客户正在难受，而且拖不得。叫。", no: "等到早上，预算早烧光了。" },
        { text: "一台机器 CPU 到了 85%，客户没感觉", to: "report", chip: "CPU", why: "机器累了，客户不知道。周报里看看趋势就行。", no: "叫起来干嘛？给机器扇扇子？" },
        { text: "首个字慢了一点，预算还能撑十五天", to: "ticket", chip: "慢了点", why: "是真问题，但不急。白天清醒着修，更不容易出错。", no: { page: "还有十五天呢，让人家睡。", report: "放周报里就没人管了，它可是在慢慢烧。" } },
        { text: "一个租户的用量，一小时翻了八倍", to: "page", chip: "用量八倍", why: "可能是程序疯了，也可能钥匙被偷了。每拖一分钟都在花钱。", no: "要是钥匙被偷了，等到明天就晚了。" },
        { text: "日志的行数，比昨天多了一倍", to: "report", chip: "日志多了", why: "看一眼就好，它自己不疼。", no: "行数多，谁难受了？" }
      ]} end={<>响一次，就要有一个人能做点什么。<br />做不了的，别让它响。</>} />
    </Frame>
  );
}

const OLD = [4, 12, 26, 30, 18, 7, 2, 1, 0, 0], NEW = [12, 22, 24, 17, 9, 4, 2, 2, 4, 4];
function DriftSlide() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="drift" eyebrow="回复有多长" title={on ? "平均没动，两头翘起来了" : "换了模型，看着一切正常"}>
      <div className="pills light" role="group" aria-label="看哪个版本"><button type="button" data-sweep className={on ? "" : "on"} aria-pressed={!on} onClick={() => setTap(false)}>只看旧版</button><button type="button" data-sweep className={on ? "on" : ""} aria-pressed={on} onClick={() => setTap(true)}>叠上新版</button></div>
      <div className="hist" aria-hidden>{OLD.map((v, i) => <div key={i}><i style={{ height: `${v * 3}%` }} /><u style={{ height: on ? `${NEW[i] * 3}%` : 0 }} className={i > 7 ? "far" : ""} /></div>)}</div>
      <p className="hist-axis" aria-hidden><span>短</span><span>特别长</span></p>
      <p className={`foot-line ${show(step, 2)}`}>长度、拒绝率、工具次数、评分，<span className="marker">比形状，不比平均</span></p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="三条告警，响了就有人动" compact>
      <SheetMaker practiceId="alerts" storeKey="alerts" title="工单助手的告警" doneTitle="今晚的值班表" next="明天上班，把你们现在的告警拉出来，一条条问：它响的时候，谁能做什么？"
        sample={{ rel: "首个字达标率的预算，6 小时内会烧光", cost: "单任务成本比 7 天基线高 30%，按租户和功能切开", qual: "评分通过率比 7 天基线低 5 个点，持续 30 分钟", slice: "新旧版本各算各的", first: "先把灰度流量切回旧版，再读失败的样本", own: "人工接管率。上次是客户先骂的" }}
        fields={[
          { id: "rel", name: "可靠性", ask: "可靠性这条，什么时候响？", picks: [{ t: "一小时 429 超过 100 次", no: "高峰期 100 次是零头，凌晨 100 次是出事。" }, { t: "首个字达标率的预算，6 小时内会烧光" }] },
          { id: "cost", name: "成本", ask: "成本这条，看什么？", picks: [{ t: "每天总花费超过一个固定数", no: "客户多了也会涨，你分不清是好事还是坏事。" }, { t: "单任务成本比基线高 30%，按租户和功能切开" }] },
          { id: "qual", name: "质量", ask: "质量这条，看什么？", picks: [{ t: "报错率", no: "答错了，也不会报错。" }, { t: "评分通过率比基线低 5 个点，持续 30 分钟" }, { t: "等客户投诉够多", no: "那是客户在替你当告警。" }] },
          { id: "slice", name: "怎么切", ask: "灰度的时候，这几条怎么算？", picks: [{ t: "新旧版本各算各的" }, { t: "看整个服务的总数", no: "新版本那 5%，会被冲淡到看不见。" }] },
          { id: "first", name: "先做什么", ask: "响了以后，第一步写什么？", picks: [{ t: "调查一下原因", no: "他刚睡醒，你让他从哪儿查起？" }, { t: "先把灰度流量切回旧版，再读失败的样本" }] },
          { id: "own", name: "我们最缺的", ask: "你们最该有、却没有的那条告警？", hint: "想想上次出事，是谁先发现的。", min: 4, place: "比如：人工接管率" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="配告警的时候，常听见" tone="night">
      <Traps step={step} items={[
        { say: "多配点，保险", fix: "天天响，就没人看了", note: "没人能动手的，降成报表" },
        { say: "质量不好量，先不配", fix: "粗糙也比没有强", note: "它是唯一会说变差了的" },
        { say: "灰度了，总数没事", fix: "被冲淡了", note: "告警和回滚，都按版本看" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <FourSlide key="four" />, <TailSlide key="tail" />, <BurnSlide key="burn" />, <WakeSlide key="wake" />,
  <Check key="check" title="凌晨三点准时响，怎么改？" />, <DriftSlide key="drift" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
