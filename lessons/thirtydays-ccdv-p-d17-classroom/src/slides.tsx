import { useState } from "react";

import { Cases, Check, CodeStage, Cover, Order, Sheet, SheetMaker, Sorter, Track, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["回滚", "指挥", "现场", "复盘", "开关", "行动项"]} title={<>先止血，<br />再破案</>} lead="考点 4.2 · Incident Response"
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

function KindsSlide() {
  return (
    <Frame slideId="kinds" eyebrow="outage，quality regression，security" title="先认一认，是哪种出事" tone="night">
      <Cases from={1} step={useStep("kinds")} items={[
        { tab: "用不了了 outage", tag: "会报错，告警会响", big: "先找一条还通的路", text: "切备用路径，或者先转人工。", tone: "sky" },
        { tab: "变差了 quality regression", tag: "全是 200", big: "先退回上一个好版本", text: "多半跟着某次改动来的。", tone: "sunshine" },
        { tab: "可能漏了 security", tag: "数据、钥匙、权限", big: "先把口子堵上", text: "比前两种多四步，一会儿细讲。", tone: "coral" }
      ]} />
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

/* 三个问题定级：安全直接一级；剩下两条都占算一级，占一条二级，都不占三级 */
const ASKS = [["影响的人多吗？", "一大片客户", "就几个"], ["还能用吗？", "完全用不了", "能用，只是变差"], ["碰到安全或数据了吗？", "有，或者说不准", "没有"]];
const CASES3 = [[false, false, false], [true, false, false], [true, true, false], [false, false, true], [false, false, true]];
const LEVEL = [["一级", "马上叫人，通知负责人和客户", "t-coral"], ["二级", "值班的人现在处理，定时更新", "t-sunshine"], ["三级", "记下来，上班时间处理", "t-mint"]];
function TriageSlide() {
  const step = useStep("triage");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ v: boolean[]; step: number } | null>(null);
  const v = own && own.step === step ? own.v : CASES3[isClassroom ? Math.max(0, Math.min(4, step)) : 0];
  const lv = v[2] || (v[0] && v[1]) ? 0 : v[0] || v[1] ? 1 : 2;
  return (
    <Frame slideId="triage" eyebrow="第一件 · 定级 triage" title="三个问题，决定叫醒几个人">
      <div className="triage">
        <div className="asks">{ASKS.map(([q, yes, no], i) => <button key={q} type="button" data-sweep className={v[i] ? "yes" : ""} aria-pressed={v[i]} onClick={() => setOwn({ v: v.map((x, j) => (j === i ? !x : x)), step })}><span>{q}</span><b>{v[i] ? yes : no}</b></button>)}</div>
        <div key={lv} className={`level ${LEVEL[lv][2]}`} role="status"><small>这次算</small><b>{LEVEL[lv][0]}</b><p>{LEVEL[lv][1]}</p></div>
      </div>
    </Frame>
  );
}

const ROOM = {
  none: { tab: "没人指挥", rows: [["02:12 你", "调低了温度"], ["02:12 他", "回滚了提示词"], ["02:13 她", "重启了工具服务"]], say: "好了。是谁治好的？没人知道" },
  lead: { tab: "一个人指挥", rows: [["指挥", "只管分派和拍板，自己不动手"], ["动手的", "只有他能改线上，一次一样"], ["对外的", "记时间，按点发更新"]], say: "每一下是谁、几点、改了什么，都说得清" }
} as const;
function LeadSlide() {
  const step = useStep("lead");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"none" | "lead" | null>(null);
  const k = tap ?? (isClassroom && step >= 2 ? "lead" : "none");
  return (
    <Frame slideId="lead" eyebrow="第二件 · 定一个人指挥 incident lead" title={k === "none" ? "三个人一起修，谁修好的？" : "三个位置，一人站一个"} tone="night">
      <div className="pills" role="group" aria-label="有没有指挥">{(["none", "lead"] as const).map((x) => <button key={x} type="button" data-sweep className={x === k ? "on" : ""} aria-pressed={x === k} onClick={() => setTap(x)}>{ROOM[x].tab}</button>)}</div>
      <div className={`room ${k === "lead" ? "led" : ""}`} key={k}>{ROOM[k].rows.map(([who, t]) => <p key={who}><small>{who}</small><b>{t}</b></p>)}</div>
      <p className="say17 sun" role="status">{ROOM[k].say}</p>
    </Frame>
  );
}

const SAVE = [["坏记录的编号", "先抄二十条，够用了"], ["现在的版本", "提示词、模型、工具，各是哪版"], ["配置和开关", "输出上限、路由，导出一份"], ["日志和指标图", "标好开始变坏的时间"]];
function FreezeSlide() {
  const step = useStep("freeze");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[]>([]);
  const n = isClassroom ? [0, 2, 4, 4, 4][Math.max(0, Math.min(4, step))] : 0;
  const on = (i: number) => i < n || own.includes(i);
  const all = SAVE.every((_, i) => on(i));
  return (
    <Frame slideId="freeze" eyebrow="第三件 · 存下现场" title={all ? "存好了，可以按回滚" : "按回滚之前，先拍张照"}>
      <div className="saves">{SAVE.map(([t, s], i) => <button key={t} type="button" data-sweep className={on(i) ? "on" : ""} aria-pressed={on(i)} onClick={() => setOwn(own.includes(i) ? own.filter((x) => x !== i) : [...own, i])}><i aria-hidden>{on(i) ? "✓" : ""}</i><b>{t}</b><span>{s}</span></button>)}</div>
      <p className={`back-bar ${all ? "go" : ""}`} role="status">{all ? "回滚，现在就按" : "回滚，先等等"}</p>
      <p className={`foot-line ${show(step, 3)}`}>记不全也别拖，<span className="marker">几分钟存不完，就先存编号</span></p>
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

function PartialSlide() {
  return (
    <Frame slideId="partial" eyebrow="rollback 管不到的地方" title="版本退回去了，这些还在">
      <Cases step={useStep("partial")} items={[
        { tab: "版本和配置", tag: "退得回", big: "按一下，就回到昨天", text: "提示词、模型、开关，都算。", tone: "mint" },
        { tab: "已经发出的回复", tag: "退不回", big: "找出名单，逐个更正", text: "客户可能已经照着做了。", tone: "coral" },
        { tab: "已经做了的动作", tag: "退不回", big: "退掉的款，要人来核", text: "照着记录，一笔一笔对。", tone: "sunshine" },
        { tab: "写进去的内容", tag: "会接着坏", big: "记忆和知识库，要单独清", text: "新版老版，读的是同一份。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

const UPDATE = `02:30 更新 · 工单助手
影响：约一成回复只有半截，退款没受影响
从什么时候：昨晚 23:00 发布之后
正在做：回滚到上一版，预计 10 分钟
客户现在：急的可以转人工
下次更新：03:00，没进展也会发`;
function TellSlide() {
  return (
    <Frame slideId="tell" eyebrow="第五件 · 按点报平安 communication" title="“正在处理”，等于没说" tone="night">
      <CodeStage step={useStep("tell")} title="发给客服和负责人" code={UPDATE} notes={[
        { lines: [1, 1], big: "没消息，比坏消息难熬", text: "客服每隔十分钟来问一次。" },
        { lines: [2, 3], big: "谁受影响，多大范围", text: "没受影响的，也要说。" },
        { lines: [4, 5], big: "我们在做什么，他能做什么", text: "原因没查清，就说没查清。" },
        { lines: [6, 6], big: "约好下一次的时间", text: "到点就发，没进展也发。" }
      ]} />
    </Frame>
  );
}

const MORE = [["撤钥匙", "旧的作废，马上换新的"], ["冻结写权限", "只许看，不许动"], ["留住审计日志", "谁、什么时候、动了什么"], ["通知该通知的人", "按规定来，别自己扛"]];
function LeakSlide() {
  const step = useStep("leak");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const isOn = (i: number) => open.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="leak" eyebrow="疑似数据外泄，或者钥匙漏了" title="止血之外，再多四步">
      <div className="keys4">{MORE.map(([t, s], i) => <button key={t} type="button" data-sweep className={`k${i} ${isOn(i) ? "on" : ""}`} aria-expanded={isOn(i)} onClick={() => setOpen(open.includes(i) ? open : [...open, i])}><i>{i + 1}</i>{isOn(i) ? <><b>{t}</b><span>{s}</span></> : <em>点开</em>}</button>)}</div>
      <p className={`foot-line ${show(step, 1)}`}>别先查是谁偷的，<span className="marker">多查一分钟，他就多用一分钟</span></p>
    </Frame>
  );
}

function SplitSlide() {
  return (
    <Frame slideId="split" eyebrow="刚才那道题" title="哪一个，让它别再往外漏？">
      <Cases step={useStep("split")} items={[
        { tab: "指挥、撤换、冻结、留日志", tag: "对", big: "口子堵上，证据还在", text: "读日志也有人安排，只是排在后面。", tone: "mint" },
        { tab: "三个人一起读日志", tag: "像在抢时间", big: "读的时候，它还在漏", text: "没人指挥，也没动钥匙和权限。", tone: "coral" },
        { tab: "等早上写完复盘再说", tag: "像很稳妥", big: "复盘要写，但排最后", text: "两点到八点，又多漏六个小时。", tone: "sunshine" },
        { tab: "提示词里加一句", tag: "像对症下药", big: "一句话，关不上权限", text: "漏出去的收不回，钥匙也还能用。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

/* 周二下午：发布、投诉、429、回滚 */
const SPOTS = [["事实", "先只写几点、发生了什么，不写谁的错"], ["90 分钟", "客户先喊的，告警没响：缺一条告警"], ["40 分钟", "429 为什么晚这么久？不知道，列成待查"], ["20 分钟", "从开始 429，到按下回滚"]];
function GapSlide() {
  const step = useStep("gap");
  const [at, pick] = useFollow(step, 3);
  return (
    <Frame slideId="gap" eyebrow="复盘第一段 · 时间线 timeline" title="答案在空白的地方">
      <div className="tl">
        <div className={`ev ${at === 0 ? "on" : ""}`}><b>14:00</b>发布</div>
        <button type="button" data-sweep className={`hole ${at === 1 ? "on" : ""}`} aria-pressed={at === 1} onClick={() => pick(1)}>90 分钟</button>
        <div className={`ev ${at === 0 ? "on" : ""}`}><b>15:30</b>客户投诉</div>
        <button type="button" data-sweep className={`hole ${at === 2 ? "on" : ""}`} aria-pressed={at === 2} onClick={() => pick(2)}>40 分钟</button>
        <div className={`ev ${at === 0 ? "on" : ""}`}><b>16:10</b>开始 429</div>
        <button type="button" data-sweep className={`hole ${at === 3 ? "on" : ""}`} aria-pressed={at === 3} onClick={() => pick(3)}>20 分钟</button>
        <div className={`ev ${at === 0 ? "on" : ""}`}><b>16:30</b>回滚，好了</div>
      </div>
      <div className="tl-say" role="status" key={at}><strong>{SPOTS[at][0]}</strong><p>{SPOTS[at][1]}</p></div>
    </Frame>
  );
}

function RootsSlide() {
  return (
    <Frame slideId="roots" eyebrow="复盘第二段 · 根因和促成因素" title="两个毛病，同一次发布带进来">
      <Track step={useStep("roots")} items={[
        { short: "半截回复", big: "上限从 4096 砍到 2048", list: [["怎么坏的", "长一点的回复，写到一半就断"], ["证据", "坏回复的停止原因，全是 max_tokens"]] },
        { short: "满屏 429", big: "系统提示里加了当前时间", list: [["怎么坏的", "缓存全废，输入暴涨，撞上限流"], ["证据", "缓存命中率，发布后掉到零"]] },
        { short: "没拦住", big: "两处改动，挤进一张发布单", list: [["促成因素", "没拆开审，发布前也没跑评估"], ["先去核实", "翻发布单和评审记录，再写进来"]] }
      ]} />
    </Frame>
  );
}

const SUM = [["坏了多久", "14:00 到 16:30", "150 分钟"], ["发了多少", "每分钟 30 条", "4,500 条"], ["坏了多少", "长回复占一成", "约 450 条"]];
function ImpactSlide() {
  const step = useStep("impact");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[]>([]);
  const on = (i: number) => own.includes(i) || (isClassroom && step >= 1 && i < (step >= 2 ? 3 : 2));
  return (
    <Frame slideId="impact" eyebrow="复盘第三段 · 影响 impact" title="“很多客户”，到底是多少？" tone="night">
      <div className="sums">{SUM.map(([q, how, n], i) => <button key={q} type="button" data-sweep className={on(i) ? "on" : ""} aria-expanded={on(i)} onClick={() => setOwn(own.includes(i) ? own.filter((x) => x !== i) : [...own, i])}><small>{q}</small><b>{on(i) ? n : "？"}</b><span>{how}</span></button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>429 那二十分钟，失败了多少？<span className="marker">从日志里数，别估</span></p>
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
        <button key={who} type="button" data-sweep className={`flip fl${i} ${on ? "on" : ""}`} aria-expanded={on} onClick={() => setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i])}>{on ? <><small>系统让它发生了</small><b>{sys}</b><span>{act}</span></> : <><small>有人说</small><b>“{who}”</b></>}</button>); })}</div>
    </Frame>
  );
}

function LoopsSlide() {
  return (
    <Frame slideId="loops" eyebrow="复盘第四段 · 行动项 action items" title="一次事故，换回三样东西">
      <Cases step={useStep("loops")} items={[
        { tab: "一条评估用例", tag: "regression evaluation", big: "以后不再发生", text: "截断的那批输入，去掉个人信息再放进去。通过标准：停止原因不能是 max_tokens。", tone: "mint" },
        { tab: "一条告警", tag: "monitoring coverage", big: "以后更早知道", text: "截断占比一条，缓存命中率一条。再问：还有哪些症状没人盯？", tone: "sky" },
        { tab: "一个开关", tag: "mitigation", big: "以后更快好转", text: "一键退回上一版提示词，每个月真按一次。", tone: "sunshine" },
        { tab: "名字和日期", tag: "owner + due date", big: "没有这两样，等于没写", text: "“大家注意”不算。“小陈，周五前”才算。", tone: "coral" }
      ]} />
    </Frame>
  );
}

const STEMS: { en: [string, string, string]; go: string; not: string }[] = [
  { en: ["A release an hour ago made answers worse. ", "The previous version is known to work", ". What first?"], go: "存下现场，回滚", not: "先查清原因：它问的是先做什么" },
  { en: ["The team suspects ", "possible data exfiltration", " through a tool. What first?"], go: "撤换钥匙，冻结写权限", not: "只回滚版本：钥匙还能用" },
  { en: ["Customers reported it ", "90 minutes before any alert fired", ". Which action item follows?"], go: "补一条告警", not: "多派人值班：没有信号，人也看不见" },
  { en: ["Which action item ", "best prevents a recurrence", "?"], go: "把坏输入加进回归评估", not: "提醒大家小心：没法检查" }
];
function StemsSlide() {
  const [at, pick] = useFollow(useStep("stems"), 3, 1);
  const s = STEMS[at];
  return (
    <Frame slideId="stems" eyebrow="英文题干，圈出那几个词" title="圈对了，答案就剩一个" compact>
      <div className="pills light" role="group" aria-label="第几道">{["已知好版本", "数据外泄", "客户先发现", "防再犯"].map((x, i) => <button key={x} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x}</button>)}</div>
      <p className="stem" lang="en" key={at}>{s.en[0]}<mark>{s.en[1]}</mark>{s.en[2]}</p>
      <div className="stem-two"><p className="t-mint"><small>往这儿想</small><b>{s.go}</b></p><p className="t-coral"><small>容易选错</small><b>{s.not}</b></p></div>
    </Frame>
  );
}

function SortSlide() {
  return (
    <Frame slideId="sort" eyebrow="现场听到的七句话" title="现在做，回头做，还是别做？" compact>
      <Sorter label="有人说" bins={[{ id: "now", name: "现在就做", tone: "coral" }, { id: "later", name: "好了以后做", tone: "sky" }, { id: "no", name: "别这么做", tone: "sunshine" }]} items={[
        { text: "“再给我十分钟，原因马上就找到了”", to: "no", chip: "再等十分钟", why: "有好版本就先退，原因回头查。", no: "这十分钟，客户还在收坏回复。" },
        { text: "“把坏记录的编号和现在的配置存一份”", to: "now", chip: "存现场", why: "一回滚现场就变了，得赶在前面。", no: "等回滚完再存，存下的就是好版本了。" },
        { text: "“把那批坏输入去掉个人信息，加进评估集”", to: "later", chip: "加评估", why: "该做，等客户先好起来。", no: "事是对的，想想它急不急。" },
        { text: "“我们三个各改一样，总有一样管用”", to: "no", chip: "各改各的", why: "好了也不知道是谁治好的。", no: "三只手一起改线上，后面谁说得清？" },
        { text: "“没进展，也按点发一条更新”", to: "now", chip: "报平安", why: "约好的时间到了，就发。", no: "外面的人正等着呢，等不到事后。" },
        { text: "“复盘里写：小李没仔细检查”", to: "no", chip: "写人名", why: "换成：流程为什么没拦住。", no: "写了这句，下次没人敢第一个开口。" },
        { text: "“给截断占比配一条告警，小陈，周五前”", to: "later", chip: "补告警", why: "有名字，有日期，是条好行动项。", no: "它有名字有日期，想想几时做。" }
      ]} end={<>先让客户好起来。<br />该补的，一条条写上名字和日期。</>} />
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

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先救人，再破案，最后补墙" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ClockSlide key="clock" />, <KindsSlide key="kinds" />, <FiveSlide key="five" />, <TriageSlide key="triage" />, <LeadSlide key="lead" />,
  <FreezeSlide key="freeze" />, <PanelSlide key="panel" />, <PartialSlide key="partial" />, <TellSlide key="tell" />, <LeakSlide key="leak" />,
  <Check key="check" title="凌晨两点，先做哪件事？" />, <SplitSlide key="split" />,
  <GapSlide key="gap" />, <RootsSlide key="roots" />, <ImpactSlide key="impact" />, <BlameSlide key="blame" />, <LoopsSlide key="loops" />,
  <StemsSlide key="stems" />, <SortSlide key="sort" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
