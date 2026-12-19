import { useState } from "react";

import { Cases, Check, Cover, Order, Sheet, SheetMaker, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["MCP", "模型", "提示词", "工具说明", "灰度", "回滚"]} title={<>改一个字，<br />也算发布</>} lead="代码没动，测试全绿，回答却变了"
    pts={[["MCP 清单", "连了谁，说得清"], ["一次一样", "坏了知道找谁"], ["发布单", "怎么进，怎么退"]]}
    art={<Sheet tone="mint" head="发布单" tag="换模型" rows={[["这次只动", "模型标识"], ["先放", "5% 流量，24 小时"], ["坏了", "自动切回老版本"]]} />} />;
}

function PluginSlide() {
  const step = useStep("plugin");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const prod = tap ?? (!isClassroom || step >= 1);
  return (
    <Frame slideId="plugin" eyebrow="同一个 MCP 服务器" title={prod ? "到了生产，它变了个身份" : "在你电脑上，它是个插件"} tone={prod ? "night" : undefined}>
      <div className={`plug ${prod ? "prod" : ""}`}>
        <div className="two-way" role="group" aria-label="在哪儿"><button type="button" data-sweep className={prod ? "" : "on"} aria-pressed={!prod} onClick={() => setTap(false)}>我的电脑</button><button type="button" data-sweep className={prod ? "on" : ""} aria-pressed={prod} onClick={() => setTap(true)}>生产环境</button></div>
        <ul>{[["会宕机", "重启一下就好"], ["会变慢", "等两秒，没事"], ["会改接口", "我自己改的"], ["能碰真数据", "都是测试数据"]].map(([a, b], i) => <li key={a} className={`c${i}`}><b>{a}</b><span>{prod ? ["客户在等", "循环跟着卡住", "模型突然不会用了", "出事要写报告"][i] : b}</span></li>)}</ul>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>连了谁、什么版本、有哪些工具，<span className="marker">写成清单放进仓库</span></p>
    </Frame>
  );
}

const ASKS = [["订单 #9917 到哪儿了？", 1], ["你们几点上班？", 0], ["退款要几天？", 0], ["我的订单能改地址吗？", 1], ["怎么开发票？", 0], ["套餐有什么区别？", 0], ["上次那单还没退", 1], ["谢谢，没事了", 0]] as const;
function WordsSlide() {
  const step = useStep("words");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const more = tap ?? (isClassroom && step >= 2);
  const n = ASKS.filter(([, need], i) => need || (more && i !== 1)).length;
  return (
    <Frame slideId="words" eyebrow="模型会一个字一个字读" title="好心加两句，多查了几次？">
      <div className="tooltalk">
        <div className="tool-card"><code>lookup_order</code><p>按订单号查询状态。</p><p className={`plus ${more ? "in" : ""}`}>回答任何客户问题之前，先确认客户身份，并查询相关订单。</p><button type="button" className="big-btn" data-sweep aria-pressed={more} onClick={() => setTap(!more)}>{more ? "删掉那两句" : "加两句说明"}</button></div>
        <ul className="asks">{ASKS.map(([q, need], i) => { const call = Boolean(need) || (more && i !== 1); return <li key={q} className={call ? (need ? "need" : "extra") : ""}>{q}<b>{call ? "查了" : ""}</b></li>; })}</ul>
      </div>
      <p className="asks-say" role="status"><b>{n}</b> 次查订单{more ? "，多出来的四次，白花钱" : "，都是该查的"}</p>
    </Frame>
  );
}

const ORDERS = [["A", "#9917"], ["B", "#5520"], ["C", "#7031"], ["A", "#9942"], ["B", "#5561"], ["D", "#1208"], ["C", "#7077"], ["A", "#9980"]];
function IdentitySlide() {
  const step = useStep("identity");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const own = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="identity" eyebrow="租户 A 的客服在提问" title="agent 用谁的身份去查？" tone="night">
      <div className="pills" role="group" aria-label="用谁的身份"><button type="button" data-sweep className={own ? "" : "on"} aria-pressed={!own} onClick={() => setTap(false)}>管理员账号</button><button type="button" data-sweep className={own ? "on" : ""} aria-pressed={own} onClick={() => setTap(true)}>代表他本人的令牌</button></div>
      <div className="orders" aria-hidden>{ORDERS.map(([t, n]) => <div key={n} className={t === "A" ? "mine" : own ? "shut" : "leak"}><small>租户 {t}</small><b>{own && t !== "A" ? "···" : n}</b></div>)}</div>
      <p className={`leak-say ${own ? "" : "bad"}`} role="status">{own ? "只看得到自己家的 3 单" : "8 单全看见了，别人家的 5 单也在里面"}</p>
    </Frame>
  );
}

function RestSlide() {
  return (
    <Frame slideId="rest" eyebrow="接上以后，还要管" title="三件小事，件件救过命">
      <Cases step={useStep("rest")} items={[
        { tab: "工具卡住了", tag: "要有超时", big: "到点就回，带上 is_error", text: "把清楚的错误交还给模型，它会换个办法，或者如实告诉用户。", tone: "coral" },
        { tab: "是别人家的服务器", tag: "先审再接", big: "它说的话，也会进上下文", text: "接之前审一遍，接上以后，返回的内容当外来的话听。", tone: "bubblegum" },
        { tab: "工具太多，平台也多", tag: "按需加载", big: "用得着的再挂上", text: "多平台再备一张对照表：模型标识、功能、区域，改一处查几处。", tone: "sky" }
      ]} />
    </Frame>
  );
}

const FOUR = [["提示词", "coral"], ["模型", "sky"], ["工具说明", "sunshine"], ["检索内容", "mint"]] as const;
function SwitchesSlide() {
  const step = useStep("switches");
  const [on, setOn] = useState([true, true, true, false]);
  const [sent, setSent] = useState(false);
  const picked = FOUR.filter((_, i) => on[i]);
  return (
    <Frame slideId="switches" eyebrow="你来当发布的人" title="今天要动哪几样？" tone="night">
      <div className="board4" role="group" aria-label="这次改什么">{FOUR.map(([t, tone], i) => <button key={t} type="button" data-sweep className={`bigsw t-${tone} ${on[i] ? "on" : ""}`} aria-pressed={on[i]} onClick={() => { setSent(false); setOn(on.map((v, k) => k === i ? !v : v)); }}><i aria-hidden /><b>{t}</b><span>{on[i] ? "动" : "不动"}</span></button>)}</div>
      <div className="ship-row"><button type="button" className="big-btn" data-sweep onClick={() => setSent(true)}>发布</button>
        <p role="status">{!sent ? "打开要动的，再按发布" : picked.length === 0 ? "什么都没动，今天早点下班" : picked.length === 1 ? <>第二天投诉来了。<b className="ok">就是它：{picked[0][0]}</b></> : <>第二天投诉来了。<b>{picked.map(([t]) => t).join("？")}？说不清</b></>}</p></div>
      <p className={`loud ${show(step, 2)}`}>一次只动一样</p>
    </Frame>
  );
}

function RoadSlide() {
  return (
    <Frame slideId="road" eyebrow="从改完，到安稳上线" title="五步打乱了，你来排" compact>
      <Order deal={[3, 1, 4, 0, 2]} end="旧版本一直留着，随时一键切回。" items={[
        { text: "改动进版本管理，有评审" },
        { text: "离线评估，不达标不让合", no: "还没提交呢，评估谁？先让改动进版本管理。" },
        { text: "放 1% 到 5% 的真流量", no: "评估都没过，就让客户来试？" },
        { text: "到线自动推进，或自动退回", no: "还没有真流量，拿什么判断进还是退？" },
        { text: "留好退路，一键切回", no: "先别急，前面那步还没走完。" }
      ]} />
    </Frame>
  );
}

function CanarySlide() {
  const step = useStep("canary");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const split = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="canary" eyebrow="新版本拿到 5% 的流量" title="退款拒绝率，涨了没有？">
      <div className="two-way" role="group" aria-label="怎么看"><button type="button" data-sweep className={split ? "" : "on"} aria-pressed={!split} onClick={() => setTap(false)}>看总数</button><button type="button" data-sweep className={split ? "on" : ""} aria-pressed={split} onClick={() => setTap(true)}>按版本分开看</button></div>
      <div className={`cohort ${split ? "split" : ""}`} aria-hidden={false}>
        {split ? <><div className="t-mint"><small>老版本 · 95%</small><b>10%</b></div><div className="t-coral"><small>新版本 · 5%</small><b>18%</b></div></> : <div className="t-sunshine"><small>全部流量</small><b>10.4%</b></div>}
      </div>
      <p className="asks-say" role="status">{split ? "新版本快翻倍了，该退回去了" : "跟平时的 10% 差不多，好像没事？"}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="发布单：给工单助手换模型" compact>
      <SheetMaker practiceId="release" storeKey="release" title="变更发布单" doneTitle="可以签字了" next="再花五分钟，把你们连着的 MCP 服务器列一张表：版本、工具、用谁的身份。"
        sample={{ what: "只换模型标识，提示词和工具不动", gate: "40 条硬线全过；完成率最多低 2 个百分点；成本最多涨 10%", canary: "5% 流量，24 小时，新旧并排", look: "新旧版本各一行", back: "拒绝率、截断占比、单任务成本，任一项超线就自动切回", with: "模型标识、提示词版本、工具集版本，一个开关一起切" }}
        fields={[
          { id: "what", name: "这次动什么", ask: "这次发布，动哪几样？", picks: [{ t: "换模型，顺便把提示词也润一润", no: "顺便两个字最贵。坏了你分不清是谁。" }, { t: "只换模型标识，别的都不动" }] },
          { id: "gate", name: "把关", ask: "离线评估，怎样才让过？", picks: [{ t: "跟老版本差不多就行", no: "差不多是多少？机器看不懂差不多。" }, { t: "硬线全过，完成率最多低 2 个点，成本最多涨 10%" }, { t: "平均分比老版本高就行", no: "平均分高，也可能有一条把邮件乱发出去了。硬线要单独看。" }] },
          { id: "canary", name: "先放多少", ask: "第一步，给新版本多少流量？", picks: [{ t: "一半，结果出得快", no: "出了事，一半的客户陪着你。" }, { t: "5%，跑 24 小时，新旧并排" }] },
          { id: "look", name: "怎么看", ask: "灰度期间，看哪张图？", picks: [{ t: "总的拒绝率", no: "新版本那 5%，会被另外 95% 冲淡。" }, { t: "新旧版本各一行，并排看" }] },
          { id: "back", name: "什么时候退", ask: "什么情况下切回老版本？", picks: [{ t: "看情况，群里商量一下", no: "半夜两点的群里，只有你一个人。" }, { t: "拒绝率、截断占比、单任务成本，哪个超线就自动切回" }] },
          { id: "with", name: "一起退什么", ask: "切回去的时候，哪几样要一起切？", hint: "只退一半，是谁都没测过的组合。", min: 4, place: "比如：模型标识和提示词版本" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="发版前，别说这三句" tone="night">
      <Traps step={step} items={[
        { say: "就改了几个字，不用测", fix: "模型会读", note: "工具说明和提示词，一样过评估" },
        { say: "晚上人少，一次全切", fix: "先放 5%", note: "新旧并排，到线就退" },
        { say: "模型退回去了，没事了", fix: "提示词退了吗", note: "只退一半，是没测过的组合" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <PluginSlide key="plugin" />, <WordsSlide key="words" />, <IdentitySlide key="identity" />, <RestSlide key="rest" />, <SwitchesSlide key="switches" />, <RoadSlide key="road" />,
  <Check key="check" title="一次发两样，谁的锅？" />, <CanarySlide key="canary" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
