import { useState } from "react";

import { Bars, Cases, Check, CodeStage, Cover, Sheet, SheetMaker, Spotter, Track, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["提示词", "检索", "工具", "截断", "缓存", "下游"]} title={<>全是 200，<br />却越来越差</>} lead="考点 4.1 · Complex Failure Diagnosis"
    pts={[["看地图", "八层，毛病在哪层"], ["做实验", "一次只改一样"], ["往上游找", "扶起头一张牌"]]}
    art={<Sheet tone="coral" head="今日体检" tag="工单助手" rows={[["状态码", "全是 200"], ["报错日志", "0 条"], ["客户说", "答非所问"]]} stamp="39 度" />} />;
}

const REPLY = `HTTP/1.1 200 OK
{
  "content": [{
    "type": "text",
    "text": "{\\"label\\":\\"退款\\",\\"reason\\":\\"客户在邮件里"
  }],
  "stop_reason": "max_tokens",
  "usage": {
    "input_tokens": 3120,
    "output_tokens": 300
  }
}`;
function OkSlide() {
  return (
    <Frame slideId="ok200" eyebrow="一条“成功”的响应" title="200 下面，还有几行字" tone="night">
      <CodeStage step={useStep("ok200")} title="夜里给工单打标签" code={REPLY} notes={[
        { lines: [1, 1], big: "没报错，告警就不响", text: "老服务坏了会喊，它不会。" },
        { lines: [1, 1], big: "200 只说明：有响应回来了", text: "答得对不对，它没说。" },
        { lines: [3, 6], big: "话说到一半，没了", text: "引号没关上，后面的代码读不了。" },
        { lines: [7, 10], big: "停在 max_tokens", text: "输出上限 300，正好用满。" },
        { lines: [7, 7], big: "没报错 + 结果变差", text: "先看停止原因，再往下查。" }
      ]} />
    </Frame>
  );
}

/* 八层楼分两页讲：1–4 层是喂给模型的，5–8 层是它身边的 */
const FLOORS = [
  ["输入", "来了没见过的工单", "坏的集中在某一类请求", "按语言、长短、来源分开数"], ["提示词", "刚改过，或者自己打架", "开始变坏，正好在发布后", "提示词的版本号"], ["上下文", "太长，或者压缩时丢了", "坏的都聊了很久", "那一轮的完整输入"], ["检索", "没找到，或者找到旧的", "返回里没有该用的那份", "返回的文档编号和版本"],
  ["工具", "报错、超时、空手回来", "返回的大小突然变了", "工具的失败率和返回大小"], ["模型", "版本变了、截断、拒绝", "停止原因的比例变了", "每天的 stop_reason 占比"], ["平台", "限流、过载、区域故障", "状态码的比例变了", "429 和 529 各占多少"], ["下游", "你自己的代码读错了", "模型说对了，结果却不对", "把原始输出和最终结果摆一起"]
];
function Tower({ at, pick }: { at: number; pick: (i: number) => void }) {
  return (
    <div className="tower-wrap">
      <div className="tower" role="group" aria-label="八层">{FLOORS.map(([n], i) => <button key={n} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}><b>{i + 1}</b>{n}<i aria-hidden /><i aria-hidden /><i aria-hidden /></button>)}</div>
      <div className="floor-say" key={at} role="status"><small>第 {at + 1} 层 · {FLOORS[at][0]}</small><strong>{FLOORS[at][1]}</strong><p><em>它留下的线索</em>{FLOORS[at][2]}</p><p><em>去哪儿看</em>{FLOORS[at][3]}</p></div>
    </div>
  );
}
function useFloor(step: number, floors: number[]): [number, (i: number) => void] {
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : floors[isClassroom ? Math.max(0, Math.min(floors.length - 1, step)) : 0];
  return [at, (i) => setTap({ at: i, step })];
}
function FloorsSlide() {
  const [at, pick] = useFloor(useStep("floors"), [0, 0, 1, 2, 3]);
  return <Frame slideId="floors" eyebrow="1 到 4 层：喂给模型的" title="哪一层的灯，不对劲？" tone="night" compact><Tower at={at} pick={pick} /></Frame>;
}
function LowerSlide() {
  const [at, pick] = useFloor(useStep("lower"), [4, 5, 6, 7, 7]);
  return <Frame slideId="lower" eyebrow="5 到 8 层：模型身边的" title="东西给对了，还是坏" tone="night" compact><Tower at={at} pick={pick} /></Frame>;
}

function PlacesSlide() {
  return (
    <Frame slideId="places" eyebrow="考纲的说法：isolate the problem origin" title="毛病出在这四处的哪一处？">
      <Cases from={1} step={useStep("places")} items={[
        { tab: "数据 data", tag: "1 输入 · 4 检索", big: "给它的材料，本来就不对", text: "工单写错了，文档是旧的，库里缺了一段。", tone: "sunshine" },
        { tab: "工具 tools", tag: "5 工具", big: "材料是好的，取回来时坏了", text: "超时、返回空、少了几个字段。", tone: "coral" },
        { tab: "运行框架 agent harness", tag: "3 上下文 · 7 平台 · 8 下游", big: "你写的那圈代码，没接好", text: "拼上下文、派活、重试、解析，都归它。", tone: "sky" },
        { tab: "模型输出 model output", tag: "2 提示词 · 6 模型", big: "拿到的都对，它还是说错", text: "前面三处都排除了，才轮到它。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

const CUTS = [
  { t: "按租户", rows: [["租户 A · 4,000", 6.2], ["租户 B · 3,000", 5.8], ["租户 C · 3,000", 5.9]], say: "三家差不多，不是它" },
  { t: "按工单类型", rows: [["退款 · 3,500", 6.1], ["查订单 · 4,000", 5.9], ["改地址 · 2,500", 6]], say: "也差不多，再换一刀" },
  { t: "按工单长短", rows: [["短的 · 5,000", 0.5], ["中等 · 4,000", 0.5], ["长的 · 1,000", 55.5]], say: "找到了：长工单，只占一成" }
] as const;
function SliceSlide() {
  const step = useStep("slice");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom && step >= 1 ? Math.min(2, step - 1) : null;
  return (
    <Frame slideId="slice" eyebrow="第一步 · 界定范围" title="一万张里坏了 600 张，坏在哪一类？">
      <div className="pills" role="group" aria-label="怎么切">{CUTS.map((c, i) => <button key={c.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}>{c.t}</button>)}</div>
      {at === null ? <div className="whole"><b>6%</b><span>解析出错，平时是 0.5%</span></div> : <Bars key={at} max={62} className="cut-bars" rows={CUTS[at].rows.map(([name, v]) => ({ name, value: v, text: `${v}%`, tone: v > 20 ? "coral" as const : "sky" as const }))} />}
      <p className="cut-say" role="status">{at === null ? "先别打开那条最惨的" : CUTS[at].say}</p>
    </Frame>
  );
}

const EVENTS: { at: string; t: string; say: string; k?: "good" | "bad" | "hit" }[] = [
  { at: "周一 10:00", t: "知识库同步", say: "它之后那一批还是好的，排除" },
  { at: "周一 23:00", t: "夜间批量，出错 0.5%", say: "最后一次好的", k: "good" },
  { at: "周二 11:00", t: "提示词加了一句“写出理由”", say: "在窗口里，打标签正好用它。头号嫌疑", k: "hit" },
  { at: "周二 16:00", t: "退款接口升级", say: "也在窗口里，可打标签不调用它" },
  { at: "周二 23:00", t: "夜间批量，出错 6%", say: "第一次坏的", k: "bad" },
  { at: "周三 09:00", t: "查订单工具升级", say: "坏了以后才改的，排除" }
];
function WhenSlide() {
  const step = useStep("when");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom ? null : step >= 3 ? 2 : step === 2 ? 4 : null;
  const inside = (isClassroom && step >= 1) || tap !== null;
  return (
    <Frame slideId="when" eyebrow="第二步 · 对时间线" title="最后一次好，和头一次坏，中间改过什么？" compact>
      <div className="events">{EVENTS.map((e, i) => <button key={e.at} type="button" data-sweep className={`${e.k ?? ""} ${i === at ? "on" : ""} ${inside && i > 0 && i < 5 ? "in" : ""}`} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}><small>{e.at}</small><b>{e.t}</b></button>)}</div>
      <p className="cut-say" role="status">{at === null ? (inside ? "黄线圈住的这段，叫窗口" : "点一件事，看它有没有嫌疑") : EVENTS[at].say}</p>
    </Frame>
  );
}

const LUCKY = [0, 2, 6, 9, 13, 18];
function ReplaySlide() {
  const step = useStep("replay");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const n = tap ?? (!isClassroom || step < 1 ? 0 : step < 2 ? 1 : 20);
  return (
    <Frame slideId="replay" eyebrow="第三步 · 找一条能重现的" title={n === 20 ? "20 遍里，坏了 14 遍" : n === 1 ? "好的？那就没事了？" : "同一条坏输入，原样再放一遍"}>
      <div className="lab">
        <div className="knobs"><button type="button" data-sweep className={n === 1 ? "on" : ""} aria-pressed={n === 1} onClick={() => setTap(1)}>只放 1 遍</button><button type="button" data-sweep className={n === 20 ? "on" : ""} aria-pressed={n === 20} onClick={() => setTap(20)}>放 20 遍</button></div>
        <div className="runs" key={n} aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={i} className={i >= n ? "none" : LUCKY.includes(i) ? "ok" : "ko"} style={{ animationDelay: `${i * 30}ms` }} />)}</div>
      </div>
      <p className="cut-say" role="status">{n === 20 ? "坏的 14 遍，全停在 max_tokens" : n === 1 ? "碰巧是好的那三成" : "提示词、资料、工具结果，都用当时那份"}</p>
    </Frame>
  );
}

function OneChangeSlide() {
  const step = useStep("onechange");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[boolean, boolean] | null>(null);
  const auto: [boolean, boolean][] = [[false, false], [true, false], [false, true], [false, true], [true, true], [false, true]];
  const [old, high] = own ?? (isClassroom ? auto[Math.max(0, Math.min(5, step))] : [false, false]);
  const fixed = old || high;
  return (
    <Frame slideId="onechange" eyebrow="第四、五步 · 只改一样，再下结论" title={fixed ? "20 遍，坏了 0 遍" : "20 遍，坏了 14 遍"}>
      <div className="lab">
        <div className="knobs"><div><small>提示词</small><button type="button" data-sweep aria-pressed={old} className={old ? "on" : ""} onClick={() => setOwn([!old, high])}>{old ? "换回旧版" : "新版，写理由"}</button></div><div><small>输出上限</small><button type="button" data-sweep aria-pressed={high} className={high ? "on" : ""} onClick={() => setOwn([old, !high])}>{high ? "调到 800" : "还是 300"}</button></div></div>
        <div className="runs" key={`${old}${high}`} aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={i} className={fixed || LUCKY.includes(i) ? "ok" : "ko"} style={{ animationDelay: `${i * 30}ms` }} />)}</div>
      </div>
      <p className="cut-say" role="status">{old && high ? "好了。可动了两样，说不清是谁" : old ? "只换提示词，好了" : high ? "只调上限，也好了" : "两个旋钮，你先动哪一个？"}</p>
    </Frame>
  );
}

const PAIRS = [
  { t: "提高输出上限", looks: "漏了后面几章，像没写完", asks: "摘要是不是写到一半断了？", miss: "章节没送到，上限再高也没得写" },
  { t: "写明每章都要", looks: "漏了就提醒它，别漏", asks: "它是不是没听懂要求？", miss: "没看到的章节，提醒也没用" },
  { t: "换更大的窗口", looks: "长文档才坏，像装不下", asks: "是不是塞不下了？", miss: "文档没变长，是工具给少了" }
];
function PairSlide() {
  const step = useStep("pair");
  const [at, pick] = useFollow(step, 2, 1);
  const p = PAIRS[at];
  return (
    <Frame slideId="pair" eyebrow="刚才那道题" title="少了 40%，这一步能不能解释它？" compact>
      <div className="pills" role="group" aria-label="和哪个比">{PAIRS.map((x, i) => <button key={x.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.t}</button>)}</div>
      <div className="duel" key={at}>
        <section className="t-coral"><small>看着也对</small><strong>{p.t}</strong><p><b>它在问</b>{p.asks}</p><p><b>为什么像</b>{p.looks}</p><p><b>解释不了 40%</b>{p.miss}</p></section>
        <section className="t-mint"><small>对的那个</small><strong>新旧两版各过一遍</strong><p><b>它在问</b>哪一版把后面几章弄丢了？</p><p><b>只改了什么</b>工具的版本</p><p><b>没动什么</b>文档、提示词、模型、上限</p></section>
      </div>
    </Frame>
  );
}

const TOOLSAY = {
  empty: { tab: "空着手，说成功", code: "{\n  \"type\": \"tool_result\",\n  \"content\": \"[]\"\n}", reply: "系统里没有找到这个订单。", say: "客户明明下过单，这句成了瞎编" },
  error: { tab: "没查成，说没查成", code: "{\n  \"type\": \"tool_result\",\n  \"is_error\": true,\n  \"content\": \"订单库超时，请稍后重试\"\n}", reply: "我现在查不到订单，请稍后再试，或转人工。", say: "它知道出了错，就不用猜了" }
};
function SilentSlide() {
  const step = useStep("silent");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"empty" | "error" | null>(null);
  const k = tap ?? (isClassroom && step >= 3 ? "error" : "empty");
  const c = TOOLSAY[k];
  return (
    <Frame slideId="silent" eyebrow="看着像模型在编" title={k === "empty" ? "工具说成功，手里却是空的" : "同一次超时，换个说法"} tone="night">
      <div className="pills dark" role="group" aria-label="工具怎么回">{(["empty", "error"] as const).map((x) => <button key={x} type="button" data-sweep className={x === k ? "on" : ""} aria-pressed={x === k} onClick={() => setTap(x)}>{TOOLSAY[x].tab}</button>)}</div>
      <div className="hand" key={k}><div className="hand-code"><small>工具递给模型的</small><pre>{c.code}</pre></div><div className={`hand-say ${k}`}><small>模型对客户说</small><p>{c.reply}</p></div></div>
      <p className="cut-say sun" role="status">{c.say}</p>
    </Frame>
  );
}

function TrailSlide() {
  return (
    <Frame slideId="trail" eyebrow="retrieval-grounding failures" title="拿住一句错话，往回倒着查">
      <Track step={useStep("trail")} items={[
        { short: "回答里的话", big: "“换货运费，由店家出”", list: [["问一句", "这句挂着哪份文档？"], ["没挂出处", "多半是它自己补的"]] },
        { short: "挂着的出处", big: "《换货政策》第 2 段", list: [["问一句", "原文真这么写？"], ["原文没写", "毛病在模型输出"]] },
        { short: "检索给的", big: "“运费：店家出”，后面没了", list: [["问一句", "那次给它的全吗？"], ["给的就缺", "它没错，接着往回"]] },
        { short: "库里的原件", big: "原来是张表：质量问题，店家出；不喜欢，客户出", list: [["问一句", "进库前后一样吗？"], ["进库时丢了", "毛病在数据，重新导入"]] }
      ]} />
    </Frame>
  );
}

const HANDS: [string, string, string][] = [
  ["客户", "我是企业版，多久内能退？", "企业版，说得清清楚楚"],
  ["主 agent 派活", "查一下退款期限", "“企业版”三个字，在这里丢了"],
  ["子 agent 查", "搜到个人版：30 天", "没人告诉它是企业版，它没做错"],
  ["子 agent 回报", "退款期限 30 天", "照实回报，也没说是哪一版"],
  ["主 agent 回复", "30 天内都可以退", "每一步看着都对，最后是错的"]
];
function HandoffSlide() {
  const step = useStep("handoff");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom || step < 1 ? null : [1, 2, 1, 1][Math.min(3, step - 1)];
  return (
    <Frame slideId="handoff" eyebrow="multi-agent，multi-turn" title="五次交接，哪一次丢了东西？" tone="night">
      <div className="hands">{HANDS.map(([who, t], i) => <button key={who} type="button" data-sweep className={`${at === i ? "on" : ""} ${at !== null && i === 1 ? "lost" : ""}`} aria-pressed={at === i} onClick={() => setTap({ at: i, step })}><small>{who}</small><b>{t}</b></button>)}</div>
      <p className="cut-say sun" role="status">{at === null ? "从左往右，比一比每次递过去的话" : HANDS[at][2]}</p>
      <p className={`foot-line ${show(step, 4)}`}>一个 agent 聊久了也一样：第 3 轮说过的，压缩时丢了</p>
    </Frame>
  );
}

const REFUSE = `// 提示词，这次改动
  给工单打一个标签，返回 JSON。
+ 把你的推理过程，一字不漏写进 reasoning。

// 拿回来的响应，HTTP 200
{
  "content": [],
  "stop_reason": "refusal",
  "stop_details": {
    "category": "reasoning_extraction"
  }
}`;
function RefuseSlide() {
  return (
    <Frame slideId="refuse" eyebrow="model refusals as a failure class" title="拒绝变多了，先别加重试">
      <CodeStage step={useStep("refuse")} title="另一个打标签的任务" code={REFUSE} notes={[
        { lines: [5, 8], big: "它也是 200", text: "只盯着错误率，永远看不见。" },
        { lines: [8, 8], big: "单独数，单独画一条线", text: "按版本、按输入类型切开看。" },
        { lines: [9, 11], big: "看它归哪一类", text: "category 可能是空的。" },
        { lines: [1, 3], big: "对上了：是新加的这句", text: "要它交出推理原文，就会被拒。" },
        { lines: [3, 3], big: "改提示词，别硬试", text: "改成：用一句话说明理由。" }
      ]} />
    </Frame>
  );
}

const TILES = [["加了时间", "在系统提示里"], ["缓存全废", "命中率归零"], ["输入暴涨", "每次重新算"], ["撞上限流", "满屏 429"], ["客户在骂", "半天没回音"]];
function DominoSlide() {
  const step = useStep("domino");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom || step < 1 ? null : [3, 2, 1, 0, 0][Math.min(4, step - 1)];
  return (
    <Frame slideId="domino" eyebrow="倒了一排，先扶哪张？" title={at === 0 ? "扶起头一张，全都站起来了" : "点一张，把它扶起来"} tone="night">
      <div className="dominoes">{TILES.map(([t, s], i) => { const up = at !== null && i >= at; return <button key={t} type="button" data-sweep className={`${up ? "up" : "down"} k${i}`} aria-pressed={at === i} onClick={() => setTap({ at: i, step })}><b>{t}</b><span>{s}</span></button>; })}</div>
      <p className="domino-say" role="status">{at === null ? "团队喊：加重试！" : at === 0 ? "把时间挪到用户消息里，就这一下" : `前面 ${at} 张还倒着，一会儿又会压过来`}</p>
    </Frame>
  );
}

function FacesSlide() {
  return (
    <Frame slideId="faces" eyebrow="几层一起坏，复合故障" title="看着像这个，其实是那个">
      <Track step={useStep("faces")} items={[
        { short: "半截 JSON", big: "看着像解析坏了", list: [["其实是", "被截断；重试一遍，又截断"], ["去扶", "输出上限，或者让它少写点"]] },
        { short: "一起重试", big: "看着像平台不行", list: [["其实是", "所有人在同一秒再冲一次"], ["去扶", "等待时间错开，只在一层重试"]] },
        { short: "一个拖全队", big: "看着像额度太少", list: [["其实是", "一个子 agent 在原地转圈"], ["去扶", "给它轮数和 token 的上限"]] },
        { short: "两拨人吵架", big: "一个说没写完，一个说被限流", list: [["其实是", "同一次发布，带进来两个毛病"], ["去扶", "两个现象都解释得了的那一点"]] }
      ]} />
    </Frame>
  );
}

function SpotSlide() {
  return (
    <Frame slideId="spot" eyebrow="同事的排查记录" title="哪四行，站不住？" compact>
      <Spotter mono={false} title="退款回复变差 · 排查记录" ask="点一行，看看站不站得住。" done="四行都找到了。剩下三行，是好习惯。" lines={[
        { t: "1 退款类的差评，从周四开始变多", miss: "有范围，有开始时间，写得好。" },
        { t: "2 先把系统提示写严一点，加了“务必”", hit: "还不知道坏在哪一层，就动手改了。" },
        { t: "3 查了周三晚到周四的全部变更", miss: "对时间线，没问题。" },
        { t: "4 重放了一遍，没出错，排除检索", hit: "一遍不算数，要多放几遍看比例。" },
        { t: "5 换了模型，也换回旧提示词，好了", hit: "动了两样，不知道是谁治好的。" },
        { t: "6 拒绝多了一点，加了自动重试", hit: "线索被重试盖住了，先查哪类输入被拒。" },
        { t: "7 留下那条坏输入，以后每次都跑", miss: "好习惯，明天就接着讲它。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来断案" title="三个案子，哪一层？怎么验？" compact>
      <SheetMaker practiceId="cases" storeKey="cases" title="诊断单" doneTitle="结案" next="再想一步：要是改完还没好，你的下一个嫌疑是哪一层？"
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

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先定位，再动手" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <OkSlide key="ok200" />, <FloorsSlide key="floors" />, <LowerSlide key="lower" />, <PlacesSlide key="places" />,
  <SliceSlide key="slice" />, <WhenSlide key="when" />, <ReplaySlide key="replay" />, <OneChangeSlide key="onechange" />,
  <Check key="check" title="最后几章，去哪儿了？" />, <PairSlide key="pair" />,
  <SilentSlide key="silent" />, <TrailSlide key="trail" />, <HandoffSlide key="handoff" />, <RefuseSlide key="refuse" />, <DominoSlide key="domino" />, <FacesSlide key="faces" />,
  <SpotSlide key="spot" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
