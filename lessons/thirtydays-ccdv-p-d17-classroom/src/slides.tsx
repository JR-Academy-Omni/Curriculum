import { useState } from "react";

import { Check, Cover, Order, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["回滚", "指挥", "现场", "复盘", "开关", "行动项"]} title={<>先止血，<br />再破案</>} lead="厨房着火了，别蹲下来研究电线"
    pts={[["五件事", "有先后，别抢跑"], ["一排开关", "平时就练过"], ["一页复盘", "不骂人，也有用"]]}
    art={<Sheet tone="coral" head="事故进行中" tag="02:10" rows={[["影响", "回复只有半截"], ["指挥", "还没人站出来"], ["坏回复", "每分钟 30 条"]]} stamp="先干嘛？" />} />;
}

function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"solve" | "stop" | null>(null);
  const way = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? "solve" : "stop");
  const n = way === "solve" ? 1200 : way === "stop" ? 150 : 0;
  return (
    <Frame slideId="clock" eyebrow="每分钟 30 条坏回复" title="先按哪个？" tone="night">
      <div className="firebtns" role="group" aria-label="先做什么"><button type="button" data-sweep className={`solve ${way === "solve" ? "on" : ""}`} aria-pressed={way === "solve"} onClick={() => setTap("solve")}>先破案<small>40 分钟</small></button><button type="button" data-sweep className={`stop ${way === "stop" ? "on" : ""}`} aria-pressed={way === "stop"} onClick={() => setTap("stop")}>先回滚<small>5 分钟</small></button></div>
      <div className="victims"><div className="dots" aria-hidden>{Array.from({ length: 120 }, (_, i) => <i key={i} className={i < n / 10 ? "hit" : ""} style={{ transitionDelay: `${i * 8}ms` }} />)}</div>
        <p role="status"><b>{n.toLocaleString("en-US")}</b>{way ? "条坏回复，发到客户手里" : "一个点，十条坏回复"}</p></div>
    </Frame>
  );
}

function FiveSlide() {
  return (
    <Frame slideId="five" eyebrow="告警响了，你到场了" title="这五件事，谁先谁后？" compact>
      <Order deal={[2, 4, 0, 3, 1]} top="到场" end="报平安要一直做，没进展也说一声。" items={[
        { text: "看多严重，伤了谁" },
        { text: "定一个人指挥", no: "先看清楚有多大，才知道要叫几个人。" },
        { text: "存下现场：记录、日志、配置", no: "谁去存？先定一个人指挥。" },
        { text: "回滚，或者按下开关", no: "等等！一按现场就没了，先拍照。" },
        { text: "按点报平安，直到结束", no: "还没动手止血呢，报什么平安？" }
      ]} />
    </Frame>
  );
}

function PanelSlide() {
  return (
    <Frame slideId="panel" eyebrow="墙上的应急开关" title="出了这事，按哪个？" compact>
      <Sorter label="报告" bins={[{ id: "back", name: "回滚版本", tone: "sky" }, { id: "off", name: "关掉一个工具", tone: "sunshine" }, { id: "alt", name: "切备用路径", tone: "mint" }, { id: "human", name: "改成人工批", tone: "coral" }, { id: "limit", name: "给他限流", tone: "bubblegum" }]} items={[
        { text: "十点发了新提示词，十点零五开始乱答", to: "back", chip: "乱答", why: "时间对得这么齐，先退回去再说。", no: "五分钟前刚发了什么？退回去最快。" },
        { text: "查快递的工具坏了，别的都正常", to: "off", chip: "快递工具", why: "只关它一个，其他客户照常服务。", no: "就一个工具坏了，别动整个系统。" },
        { text: "上游一直 529，半小时没好", to: "alt", chip: "上游挂了", why: "不是你的错，可你得有第二条路。", no: "你自己没动过东西，退版本没用。" },
        { text: "它开始自己给客户打大额退款", to: "human", chip: "乱退款", why: "先让人站在门口，一笔一笔看。", no: "钱正在往外走，得让一个人站到门口去。" },
        { text: "一个租户的程序疯了，占了全部额度", to: "limit", chip: "一个租户", why: "只管住他，别人继续用。", no: "惹事的只有一个人，别让大家陪着。" }
      ]} end={<>开关要平时就练。<br />没练过的，等于没有。</>} />
    </Frame>
  );
}

const MORE = [["撤钥匙", "旧的作废，马上换新的"], ["冻结写权限", "只许看，不许动"], ["留住审计日志", "谁、什么时候、动了什么"], ["通知该通知的人", "按规定来，别自己扛"]];
function LeakSlide() {
  const step = useStep("leak");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const all = isClassroom && step >= 2;
  const isOn = (i: number) => all || open.includes(i) || (isClassroom && step >= 1 && i === 0);
  return (
    <Frame slideId="leak" eyebrow="疑似数据外泄，或者钥匙漏了" title="止血之外，再多四步">
      <div className="keys4">{MORE.map(([t, s], i) => <button key={t} type="button" data-sweep className={`k${i} ${isOn(i) ? "on" : ""}`} aria-expanded={isOn(i)} onClick={() => setOpen(open.includes(i) ? open : [...open, i])}><i>{i + 1}</i>{isOn(i) ? <><b>{t}</b><span>{s}</span></> : <em>点开</em>}</button>)}</div>
      <p className={`foot-line ${show(step, 1)}`}>别先查是谁偷的，<span className="marker">多查一分钟，他就多用一分钟</span></p>
    </Frame>
  );
}

function GapSlide() {
  const step = useStep("gap");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? 0 : 2);
  const say = [["90 分钟", "客户先喊的，告警没响。缺一条告警"], ["40 分钟", "为什么晚这么久才限流？不知道，列成待查，别编"], ["一次发布，两个改动", "加了当前时间，又把上限砍了一半，没人拆开看"]];
  return (
    <Frame slideId="gap" eyebrow="周二下午" title="答案在空白的地方">
      <div className="tl">
        <button type="button" data-sweep className={`ev e0 ${at === 2 ? "on" : ""}`} onClick={() => setTap(2)}><b>14:00</b>发布</button>
        <button type="button" data-sweep className={`hole h0 ${at === 0 ? "on" : ""}`} onClick={() => setTap(0)}>90 分钟</button>
        <div className="ev e1"><b>15:30</b>客户投诉：只有半截</div>
        <button type="button" data-sweep className={`hole h1 ${at === 1 ? "on" : ""}`} onClick={() => setTap(1)}>40 分钟</button>
        <div className="ev e2"><b>16:10</b>开始 429</div>
      </div>
      <div className="tl-say" role="status">{at === null ? <strong>点点看，哪一段最要命？</strong> : <><strong>{say[at][0]}</strong><p>{say[at][1]}</p></>}</div>
    </Frame>
  );
}

const CARDS = [["小李没仔细检查", "发布单上，没有缓存命中率这一项", "加一项，不填不让发"], ["老王改提示词太随便", "两处改动能挤进同一次发布", "一次只许动一样"], ["值班的人反应太慢", "截断变多了，没有任何告警", "给截断占比配一条告警"]];
function BlameSlide() {
  const step = useStep("blame");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  return (
    <Frame slideId="blame" eyebrow="复盘会上" title="翻过来，再念一遍" tone="night">
      <div className="flips">{CARDS.map(([who, sys, act], i) => { const on = open.includes(i) || (isClassroom && step >= 1); return (
        <button key={who} type="button" data-sweep className={`flip f${i} ${on ? "on" : ""}`} aria-expanded={on} onClick={() => setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i])}>{on ? <><small>系统让它发生了</small><b>{sys}</b><span>{act}</span></> : <><small>有人说</small><b>“{who}”</b></>}</button>); })}</div>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="14:00 加了当前时间，上限 4096 砍到 2048" title="写一页复盘" compact>
      <SheetMaker practiceId="review" storeKey="review" title="周二事故复盘" doneTitle="可以归档了" next="明天找你的同事，把你们的回滚开关真按一次，掐个表。"
        sample={{ why1: "上限从 4096 砍到 2048，长回复被截断", why2: "系统提示里的时间每次都变，缓存全废，输入暴涨", stop: "先存记录和配置，再整个回滚", why: "两处改动挤进一次发布，没有评估把关", eval: "把被截断的输入加进评估集，要求完整结束", own: "一键切回提示词。负责人写上，这周五前演练" }}
        fields={[
          { id: "why1", name: "半截回复", ask: "回复只有半截，根因是什么？", picks: [{ t: "系统提示里加了当前时间", no: "时间字段不会把话砍断，再看另一处改动。" }, { t: "上限从 4096 砍到 2048，长回复被截断" }] },
          { id: "why2", name: "429", ask: "16:10 的 429，根因是什么？", picks: [{ t: "时间每次都变，缓存全废，输入暴涨" }, { t: "平台那天不稳定", no: "先看自己动过什么。缓存命中率是不是掉到零了？" }] },
          { id: "stop", name: "怎么止血", ask: "当时最快的缓解动作？", picks: [{ t: "在线上把上限一点点调回去", no: "一边猜一边改，现场越来越乱。" }, { t: "先存记录和配置，再整个回滚" }] },
          { id: "why", name: "为什么放进来", ask: "为什么没拦住？", picks: [{ t: "改的人不够仔细", no: "换个人，下个月照样来一遍。" }, { t: "两处改动挤进一次发布，没有评估把关" }] },
          { id: "eval", name: "以后不再犯", ask: "哪一条能让它不再发生？", picks: [{ t: "群里提醒大家小心", no: "下周就忘了。" }, { t: "被截断的输入进评估集，必须完整结束" }] },
          { id: "own", name: "我们缺的开关", ask: "你们最缺哪个开关？谁做，哪天做完？", hint: "三样都写上，才算一条行动项。", min: 6, place: "比如：一键切回提示词，小陈，周五前" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="事故现场，常听见这三句" tone="night">
      <Traps step={step} items={[
        { say: "再给我十分钟，马上找到了", fix: "这十分钟，客户付钱", note: "能回滚，先回滚" },
        { say: "这是谁改的？", fix: "下次没人敢说了", note: "问系统为什么放它进来" },
        { say: "大家都记住了吧，散会", fix: "名字呢？日期呢？", note: "没写上的，等于没说" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ClockSlide key="clock" />, <FiveSlide key="five" />, <PanelSlide key="panel" />, <LeakSlide key="leak" />,
  <Check key="check" title="凌晨两点，先做哪件事？" />, <GapSlide key="gap" />, <BlameSlide key="blame" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
