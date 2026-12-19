import { useState } from "react";

import { Check, Cover, Sheet, Sorter, Spotter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["召回", "排序", "生成", "新鲜度", "权限", "引用"]} title={<>答错了，<br />先别骂模型</>} lead="14 天，还是 30 天？咱们翻检索记录"
    pts={[["五段路", "一段一段查"], ["一道门", "装在查询那儿"], ["断案", "七个坏回答，你来判"]]}
    art={<Sheet tone="coral" head="客户投诉" tag="退款期限" rows={[["客户问", "企业版多少天能退？"], ["助手说", "14 天"], ["政策写着", "30 天"]]} stamp="谁的锅" />} />;
}

function FiveSlide() {
  const step = useStep("five");
  const row = (hits: number[], cut: number, n = 8) => <div className="ranks" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} className={`${hits.includes(i) ? "hit" : ""} ${i < cut ? "in" : ""}`} />)}</div>;
  return (
    <Frame slideId="five" eyebrow="一句回答，走过五段路" title="断在哪一段？">
      <Track step={step} items={[
        { short: "召回", big: "该找的，没找回来", text: "看检索结果的前十条，里面有没有它。", art: row([], 3) },
        { short: "排序", big: "找到了，排太靠后", text: "看它排第几，再看你取了前几条。", art: row([6], 3) },
        { short: "生成", big: "放进去了，却用错了", text: "看片段是不是互相打架，看提示词怎么写的。", art: row([0, 1], 3) },
        { short: "新鲜度", big: "念的是旧政策", text: "看这个片段，最后一次同步是哪天。", art: <div className="cal" aria-hidden><i>去年</i><b>→</b><i className="now">上个月改了</i></div> },
        { short: "权限", big: "他不该看到", text: "看检索请求，有没有带上他的权限。", art: <div className="cal" aria-hidden><i className="lock">高管薪酬</i></div> }
      ]} />
    </Frame>
  );
}

function ChunkSlide() {
  const step = useStep("chunk");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 1);
  const list = on ? ["这一块", "退款流程说明", "付款方式", "开票说明"] : ["退款流程说明", "付款方式", "开票说明", "会员等级"];
  return (
    <Frame slideId="chunk" eyebrow="搜一下：退款手续费多少？" title="这一块，孤零零的谁看得懂">
      <div className="chunky">
        <div className={`slip ${on ? "on" : ""}`}><p className="ctx">来自《退款政策》第 3 节，讲手续费比例。</p><p className="raw">该比例自 2025 年起上调。</p><button type="button" className="big-btn" data-sweep aria-pressed={on} onClick={() => setTap(!on)}>{on ? "把背景拿掉" : "补一句背景"}</button></div>
        <div className="found"><b>搜出来的前四条</b><ol>{list.map((t, i) => <li key={t} className={t === "这一块" ? "me" : ""}><i>{i + 1}</i>{t}</li>)}</ol></div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>二三十个真实问题，写上答案在哪份文档，<span className="marker">就能评检索</span></p>
    </Frame>
  );
}

const DOCS = [["休假政策", true], ["请假流程", true], ["高管薪酬", false], ["裁员名单", false], ["公共假期", true]] as const;
function GateSlide() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const q = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="gate" eyebrow="工程师问：我还有几天年假？" title="门，装在哪儿？" tone="night">
      <div className="pills" role="group" aria-label="门装在哪儿"><button type="button" data-sweep className={q ? "" : "on"} aria-pressed={!q} onClick={() => setTap(false)}>装在提示词里</button><button type="button" data-sweep className={q ? "on" : ""} aria-pressed={q} onClick={() => setTap(true)}>装在查询里</button></div>
      <div className={`gatebox ${q ? "early" : ""}`}>
        <div className="shelf" aria-hidden><small>知识库</small>{DOCS.map(([t, ok]) => <i key={t} className={ok ? "" : "secret"}>{t}</i>)}</div>
        <div className="door"><b>{q ? "按他的权限放行" : "全放过去"}</b><p className={`leak-say ${q ? "" : "bad"}`} role="status">{q ? "没拿到，就不可能说漏" : "它都看见了，再嘱咐一句“别说”？"}</p></div>
        <div className="shelf hand" aria-hidden><small>模型手里</small>{DOCS.filter(([, ok]) => ok || !q).map(([t, ok]) => <i key={t} className={ok ? "" : "secret"}>{t}</i>)}</div>
      </div>
    </Frame>
  );
}

const SAY = [
  { t: "企业版支持随时退款，请放心！", mood: "太好了，我这就下单……等等，真的吗？", ok: false, tip: "资料里没有，它编了一句好听的。客户会当真。" },
  { t: "资料里没提到企业版的退款期限，我帮您转给同事确认", mood: "行，等你们消息。", ok: true, tip: "没有就说没有，再给一条路。客户反而更信你。" },
  { t: "无法回答。", mood: "那我找谁？", ok: false, tip: "诚实是诚实，可客户被晾在那儿了。" }
];
function HonestSlide() {
  const step = useStep("honest");
  const [at, setAt] = useState<number | null>(null);
  return (
    <Frame slideId="honest" eyebrow="知识库里，没有这一条" title="你是客户，想听哪句？">
      <div className="tell"><div className="tell-picks" role="group" aria-label="怎么回答">{SAY.map((s, i) => <button key={s.t} type="button" data-sweep className={at === i ? (s.ok ? "good" : "bad") : ""} aria-pressed={at === i} onClick={() => setAt(i)}>{s.t}</button>)}</div>
        <div className={`mood ${at === null ? "" : SAY[at].ok ? "good" : "bad"}`} role="status"><small>客户心里想</small><p>{at === null ? "……" : SAY[at].mood}</p></div></div>
      <p className="tell-tip">{at === null ? "点一句试试" : SAY[at].tip}</p>
      <p className={`foot-line ${show(step, 2)}`}>每句话都能<span className="marker">指回原文</span>，客户自己就能核对</p>
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pick" eyebrow="搜一次就够，还是边搜边想？" title="这个问题，怎么找？" compact>
      <Sorter label="有人问" bins={[{ id: "once", name: "搜一次就回答", tone: "mint" }, { id: "loop", name: "边搜边想", tone: "coral" }]} items={[
        { text: "退款期限是多少天？", to: "once", chip: "退款期限", why: "问题清楚，答案就在一页纸上。", no: "就一页政策的事，不用让它满世界跑。" },
        { text: "这个客户为什么连着投诉三次？", to: "loop", chip: "连着投诉", why: "要翻工单、订单、聊天记录，还得换着词搜。", no: "一次搜不全的，线索散在好几个系统里。" },
        { text: "专业版一个月多少钱？", to: "once", chip: "问价格", why: "一条目录就能回答。", no: "价格表就在那儿，看一眼就行。" },
        { text: "昨晚那次报错，到底是哪儿先坏的？", to: "loop", chip: "查报错", why: "看到一条线索，才知道下一步搜什么。", no: "第一次搜的词，多半不对，它得边看边换。" },
        { text: "周末上班吗？", to: "once", chip: "上班时间", why: "固定答案，搜一次都嫌多。", no: "别折腾它了，就一句话的事。" }
      ]} end={<>多数客服问答，搜一次就够。<br />要边搜边想的，记得给它一个上限。</>} />
    </Frame>
  );
}

function DetectiveSlide() {
  const step = useStep("detective");
  return (
    <Frame slideId="detective" eyebrow="老师演示 · 翻检索记录" title="14 天，是哪儿来的？" tone="night">
      <Spotter title="trace · 检索这一步" ask="一行一行看，哪一行不对劲？" done="破案：新鲜度。修更新管线，别动提示词。" lines={[
        { t: "query: 企业版 退款期限", miss: "搜的词没毛病。" },
        { t: "第 1 条  退款流程说明  0.84", miss: "相关，排第一也正常。" },
        { t: "第 2 条  退款政策 v2  0.81", miss: "该找的找到了，还排第二。召回和排序都没事。" },
        { t: "放进上下文：第 1、2、3 条", miss: "它进去了，模型也用了它。生成没瞎编。" },
        { t: "退款政策 v2  上次同步：6 个月前", hit: "就是这儿。政策上个月才改成 30 天，索引还停在半年前。" },
        { t: "权限条件：租户 T-482", miss: "带了权限，也没看到不该看的。" }
      ]} />
      <p className={`foot-line ${show(step, 2)}`}>把这个问题<span className="marker">放进评估表</span>，以后每次改动都跑一遍</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来断案" title="七个坏回答，真凶是哪一段？" compact>
      <Sorter practiceId="triage" label="案卷" bins={[{ id: "recall", name: "召回", tone: "sky" }, { id: "rank", name: "排序", tone: "sunshine" }, { id: "gen", name: "生成", tone: "mint" }, { id: "fresh", name: "新鲜度", tone: "coral" }, { id: "perm", name: "权限", tone: "bubblegum" }]} items={[
        { text: "问保修，前 10 条里一份保修文档都没有", to: "recall", chip: "没有保修", why: "压根没找回来。去改切分，或者加上关键词检索。", no: "前 10 条里一份都没有，这是哪一段没干活？" },
        { text: "保修文档排第 14，只取了前 5 条", to: "rank", chip: "排第 14", why: "找到了，没挤进去。加重排序，或者多取几条。", no: "找到了，可是没放进去，中间卡在哪儿？" },
        { text: "两条说法打架，它引用了不适用的那条", to: "gen", chip: "挑错了", why: "材料都在，它用错了。给片段带上生效日期和适用范围。", no: "两条都放进去了，是它挑错了。" },
        { text: "答的是去年的保修期，今年已经改了", to: "fresh", chip: "去年的", why: "去查这个片段上次同步是哪天。", no: "内容是旧的，该查什么时间？" },
        { text: "新品手册昨天就进库了，搜“新品”却搜不到", to: "recall", chip: "搜不到新品", why: "进了库，却没搜出来，还是召回。多半是片段没带主题。", no: "昨天就进库了，不旧。可它没出现在结果里。" },
        { text: "资料写着 30 天，也放进去了，它写成了 3 天", to: "gen", chip: "30 写成 3", why: "材料是对的，写错的是它。看提示词，也让它带上引用。", no: "对的资料已经在它手里了，谁写错的？" },
        { text: "租户 A 的客服，看到了租户 B 的内部流程", to: "perm", chip: "串了租户", why: "答案没错，人不对。查检索请求带没带权限，索引有没有隔开。", no: "答案是对的，可这个人该看到吗？" }
      ]} end={<>七个案子全破了。<br />每一个，都是查记录查出来的。</>} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="祖传修法，今天就扔掉" tone="night">
      <Traps step={step} items={[
        { say: "加一句：请务必准确", fix: "文档都没找回来", note: "先翻检索记录，再决定改哪儿" },
        { say: "已经嘱咐它别说了", fix: "嘱咐不是锁", note: "查询的时候就按权限过滤" },
        { say: "总要给个明确答案，才专业", fix: "没有就说没有", note: "不然它只能编" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <FiveSlide key="five" />, <ChunkSlide key="chunk" />, <GateSlide key="gate" />, <HonestSlide key="honest" />, <PickSlide key="pick" />,
  <Check key="check" title="问休假，怎么问出了薪酬？" />, <DetectiveSlide key="detective" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
