import { useState } from "react";

import { Check, Cover, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["时区", "证件", "网络", "睡够", "节奏", "续证"]} title={<>最后两天，<br />走进考场</>} lead="第 30 天，一道技术题都不讲"
    pts={[["考前", "两天里，每半天做什么"], ["考场", "两个小时怎么坐"], ["考后", "过了、没过，都有下一步"]]}
    art={<Sheet tone="mint" head="三十天" tag="第 30 页" rows={[["错题", "看过了"], ["证件", "放门口"], ["今晚", "睡够"]]} stamp="去考吧" />} />;
}

const LAMPS: [string, string][] = [["弱域上来了", "还在一半上下"], ["选错的少了", "懂，还是选错"], ["时间有富余", "最后几道是闭眼点的"]];
function ReadySlide() {
  const step = useStep("ready");
  const [on, setOn] = useState([true, false, true]);
  const lit = on.filter(Boolean).length;
  return (
    <Frame slideId="ready" eyebrow="第二场模考考完了，点成你的情况" title={lit === 3 ? "三盏全亮，按期去考" : lit === 2 ? "差一盏，改几天更划算" : "先别急，把灯点亮再去"} tone="night">
      <div className="lamps">{LAMPS.map(([y, n], i) => <button key={y} type="button" data-sweep aria-pressed={on[i]} className={on[i] ? "on" : ""} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}><i aria-hidden>💡</i><b>{on[i] ? y : n}</b></button>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>模考的分，换算不成官方的分</p>
    </Frame>
  );
}

const CITIES: [string, number][] = [["悉尼", 10], ["布里斯班", 9], ["北京", 7], ["珀斯", 7]];
function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 1 ? 1 : 0);
  const [city, h] = CITIES[at];
  return (
    <Frame slideId="clock" eyebrow="预约单：悉尼时间，周六上午 10:00" title={at === 0 ? "你在悉尼，就是十点" : `在${city}，你 ${h} 点就得坐下`}>
      <div className="clock-row"><div className="face" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ transform: `rotate(${i * 30}deg)` }} />)}<u className="hh" style={{ transform: `rotate(${h * 30}deg)` }} /><u className="mm" /><s /></div>
        <div className="cities">{CITIES.map(([c, t], i) => <button key={c} type="button" data-sweep aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setTap(i)}><b>{c}</b><span>{t}:00</span></button>)}
          <p role="status">{at === 0 ? "那几个月，悉尼拨快了一小时" : `照自己的十点去，迟到 ${10 - h} 小时`}</p></div></div>
      <p className={`foot-line ${show(step, 2)}`}>换算好，<span className="marker">写在纸上</span></p>
    </Frame>
  );
}

const card = (big: string, small: string, tone: string) => <div className={`mini t-${tone}`}><b>{big}</b><span>{small}</span></div>;
function PlanSlide() {
  const step = useStep("plan");
  return (
    <Frame slideId="plan" eyebrow="假设周六上午十点开考" title="最后 48 小时">
      <Track step={step} items={[
        { short: "周四上午", big: "四样，逐个核对", text: "日期、时区、姓名、证件", art: card("10:00", "考场改期，到这儿截止", "coral") },
        { short: "周四晚上", big: "跑一遍系统检测", text: "就用周六那台电脑、那个网络", art: card("检测", "起不来，今晚还有救", "sky") },
        { short: "周五", big: "只看选错的题", text: "再看一遍速查，不学新的", art: card("22:00", "关灯", "sunshine") },
        { short: "周六", big: "提前登录，证件放手边", text: "线上改期，截止到考前一小时", art: card("9:00", "线上改期，最后一刻", "mint") }
      ]} />
    </Frame>
  );
}

function DomainsSlide() {
  return (
    <Frame slideId="domains" eyebrow="八个域，八句话" title="靠谱，还是有坑？" compact>
      <Sorter label="同事说" bins={[{ id: "ok", name: "靠谱", tone: "mint" }, { id: "trap", name: "有坑", tone: "coral" }]} items={[
        { text: "这活儿复杂，先上五个 agent 再说。", to: "trap", chip: "1 架构", why: "先想想，一个行不行。", no: "五个 agent，先乱的是你自己。" },
        { text: "又 429 了，我看看是哪个额度到顶。", to: "ok", chip: "2 可靠性", why: "先分清，再动手。", no: "人家先看额度，这步没毛病。" },
        { text: "全是 200，一切正常。", to: "trap", chip: "3 可观测", why: "200 只说明，信送到了。", no: "回答截了一半，也是 200。" },
        { text: "先关掉新版，原因明天慢慢查。", to: "ok", chip: "4 事故", why: "先止血，再破案。", no: "着火了，先灭火，这没错。" },
        { text: "评审员没对过人工的分，先拿来拦发布。", to: "trap", chip: "5 评估", why: "没校准，不能上岗。", no: "它自己准不准，还没人知道。" },
        { text: "先把缓存做好，再考虑换小模型。", to: "ok", chip: "6 成本", why: "不伤质量的，先做。", no: "缓存不伤质量，先做它，对的。" },
        { text: "提示里写了不许外发，安全了。", to: "trap", chip: "7 安全", why: "写了是提醒，拦住才算数。", no: "那只是跟模型商量了一下。" },
        { text: "先分好谁改哪个文件，再一起开工。", to: "ok", chip: "8 集群", why: "边界清楚，才能并行。", no: "先分文件，正是你学过的。" }
      ]} end={<>八句都听出来了，<br />手感还在。</>} />
    </Frame>
  );
}

function RoomSlide() {
  const step = useStep("room");
  return (
    <Frame slideId="room" eyebrow="120 分钟" title="坐下以后，三段路" tone="night">
      <Track step={step} items={[
        { short: "开考前", big: "接受保密协议", text: "考题、选项、场景，都不能外传", art: card("🤐", "出了门，一个字不说", "coral") },
        { short: "前 100 分钟", big: "读最后一句，看清选几个", text: "三分钟没头绪：选一个，标记，走", art: card("3 分钟", "到点就走", "sky") },
        { short: "后 20 分钟", big: "只看标记过的", text: "没有新理由，不改答案", art: card("手痒", "不算理由", "sunshine") }
      ]} />
    </Frame>
  );
}

type Life = { tab: string; t: string; at: [string, string, string][] };
const LIVES: Life[] = [
  { tab: "过了", t: "过了！先去日历上写一笔", at: [["今天", "证书开始算", "mint"], ["第 10 个月", "日历提醒你", "sunshine"], ["第 12 个月前", "免费续，不监考", "mint"]] },
  { tab: "过了，忘了续", t: "忘了续，就得从头再来", at: [["今天", "证书开始算", "mint"], ["第 12 个月", "过期了", "coral"], ["再往后", "全价，重考一次", "coral"]] },
  { tab: "没过", t: "没过，等十四天，补最弱的", at: [["今天", "看最弱的两个域", "coral"], ["第 14 天", "可以再考，重新付费", "sunshine"], ["再没过，要等", "30 天，再 90 天", "sky"]] }
];
function AfterSlide() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom ? Math.min(step, 2) : 0);
  const now = LIVES[at];
  return (
    <Frame slideId="after" eyebrow="考完以后，点开看看" title={now.t}>
      <div className="act-row">{LIVES.map((l, i) => <button key={l.tab} type="button" data-sweep className={`tick ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap(i)}>{l.tab}</button>)}</div>
      <div className="lifeline" key={at} role="status">{now.at.map(([when, what, c], i) => <div key={when} className={`t-${c}`} style={{ animationDelay: `${i * 260}ms` }}><small>{when}</small><b>{what}</b></div>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>{at === 2 ? "720 是量表分，不是答对 72%" : "登录的邮箱要留着，续证还得用它"}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="写具体，几点，做什么" title="你的考前清单" compact>
      <SheetMaker practiceId="list" storeKey="list" title="考前 48 小时" doneTitle="齐了，去考吧" next="贴在电脑边。每做完一条，就划掉一条。"
        sample={{ name: "和证件逐字对过，完全一致", test: "周四晚上，用考试那台电脑跑检测", last: "只看选错的题，十点关灯", room: "手机放客厅，桌上只留电脑和证件", move: "线上考前 1 小时，考场考前 48 小时", when: "预约单：悉尼 10:00；我这里：布里斯班 9:00" }}
        fields={[
          { id: "name", name: "姓名", ask: "证件上，差一个字母？", picks: [{ t: "就差一点，到时解释一下", no: "没人听解释。要完全一致。" }, { t: "今天就去改成完全一致" }] },
          { id: "test", name: "系统检测", ask: "什么时候跑？", picks: [{ t: "周四晚上，用考试那台电脑" }, { t: "周六早上，考前半小时", no: "打不开，就来不及了。" }] },
          { id: "last", name: "前一晚", ask: "周五晚上干什么？", picks: [{ t: "把没学过的，再赶一赶", no: "赶不熟，还睡不着。" }, { t: "只看选错的题，早睡" }] },
          { id: "room", name: "房间", ask: "手机放哪儿？", picks: [{ t: "放到别的屋，桌面清空" }, { t: "扣在桌上，静音", no: "看得见，就不行。" }] },
          { id: "move", name: "改期", ask: "万一要改，最晚几时？", picks: [{ t: "线上考前 1 小时，考场考前 48 小时" }, { t: "都是考前 1 小时", no: "考场可没这么宽。" }] },
          { id: "when", name: "两个时间", ask: "预约单几点，你手表几点？", hint: "两个城市，两个钟点。", min: 6, place: "比如：悉尼 10:00，我这里 9:00" }
        ]} />
    </Frame>
  );
}

const PAGES = ["派工单", "恢复表", "失败分类", "降级方案", "变更发布单", "日志字段表", "告警", "事故复盘", "评估集", "成本对账", "安全排查表", "夜班规则"];
const CALLS: [string, number[], string][] = [["半夜告警响了", [6, 2, 3], "先翻告警，再分类，再降级"], ["账单翻倍了", [9, 5], "先对账，再看日志字段"], ["新版越改越差", [4, 8, 7], "先回退，再补评估，写复盘"], ["agent 想往外发信", [10, 11], "先拆掉一样，再收紧权限"]];
function BookSlide() {
  const step = useStep("book");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 1 ? 0 : -1);
  return (
    <Frame slideId="book" eyebrow="三十天，你写了一本手册" title={at < 0 ? "出事了，翻哪一页？" : CALLS[at][2]} tone="night">
      <div className="bookwall">{PAGES.map((p, i) => <div key={p} className={at < 0 ? "" : CALLS[at][1].includes(i) ? "lit" : "dim"}><small>{i + 1}</small><b>{p}</b></div>)}</div>
      <div className="act-row">{CALLS.map(([t], i) => <button key={t} type="button" data-sweep className={`tick ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap(i)}>{t}</button>)}</div>
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="和知识没关系，却最冤" title="别栽在这三句上" tone="night">
      <Traps step={step} items={[
        { say: "就差一个字母，没事吧", fix: "有事，要完全一致", note: "现在就去改" },
        { say: "考试那天再装软件", fix: "那天只做一件事", note: "考试" },
        { say: "今晚通宵，再过一遍", fix: "睡觉，就是复习", note: "两个小时，拼的是注意力" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="去考吧，祝你顺利" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ReadySlide key="ready" />, <ClockSlide key="clock" />, <PlanSlide key="plan" />, <DomainsSlide key="domains" />, <RoomSlide key="room" />, <Check key="check" title="朋友问你：考了啥呀？" />,
  <AfterSlide key="after" />, <PracticeSlide key="practice" />, <BookSlide key="book" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
