import { useState } from "react";

import { Check, Cover, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["stop_reason", "token", "trace", "版本", "脱敏", "耗时"]} title={<>全是 200，<br />客户在骂</>} lead="没记下来的东西，出事那天谁也变不出来"
    pts={[["四组字段", "一次调用记什么"], ["一棵树", "线索不能断"], ["三层", "原话记不记"]]}
    art={<Sheet tone="sky" head="一次模型调用" tag="200" rows={[["停止原因", "max_tokens"], ["提示词版本", "v15"], ["读缓存", "0"]]} stamp="半句话" />} />;
}

const MAIL = [
  { t: "半句话", raw: "您好，您的退款将在", why: "max_tokens", tone: "coral" },
  { t: "拒绝了", raw: "这个我没法帮您处理", why: "refusal", tone: "bubblegum" },
  { t: "绕了 12 圈", raw: "查订单，查订单，查订单……", why: "12 次 tool_use", tone: "sunshine" },
  { t: "答好了", raw: "已为您退款，3 天内到账", why: "end_turn", tone: "mint" }
];
function EnvelopesSlide() {
  const step = useStep("envelopes");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const all = isClassroom && step >= 2;
  const n = all ? 4 : open.length;
  return (
    <Frame slideId="envelopes" eyebrow="外面的章，一模一样" title="拆开看看，里面是什么？">
      <div className="mails">{MAIL.map((m, i) => { const on = all || open.includes(i); return (
        <button key={m.t} type="button" data-sweep className={`mail ${on ? `open t-${m.tone}` : ""}`} aria-expanded={on} onClick={() => setOpen(open.includes(i) ? open : [...open, i])}>
          <span className="mail-stamp">200</span>{on ? <><b>{m.t}</b><p>{m.raw}</p><code>{m.why}</code></> : <em>点开</em>}
        </button>); })}</div>
      <p className="mail-say" role="status">{n === 0 ? "四封信，四个 200" : n < 4 ? `拆了 ${n} 封，接着拆` : <>四个 200，<span className="marker">只有一封是真的好</span></>}</p>
    </Frame>
  );
}

function FieldsSlide() {
  return (
    <Frame slideId="fields" eyebrow="每次模型调用" title="四组，按顺序记">
      <Track step={useStep("fields")} items={[
        { short: "是谁", big: "哪次改动惹的祸", list: [["模型", "标识"], ["提示词", "版本"], ["工具集", "版本"]] },
        { short: "多少", big: "钱花在哪一段", list: [["输入", "没走缓存的"], ["缓存", "写了多少，读了多少"], ["输出", "生成了多少"]] },
        { short: "怎么停", big: "它是自己说完的吗", list: [["停止原因", "stop_reason"], ["重试", "几次，最后什么状态"], ["请求编号", "找官方时要报"]] },
        { short: "多久，替谁", big: "谁在等，谁在花", list: [["首个字", "等了多久"], ["总耗时", "多久答完"], ["标签", "租户、功能、路由"]] }
      ]} />
    </Frame>
  );
}

function TreeSlide() {
  const step = useStep("tree");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 2);
  const row = (lv: number, name: string, at: number, w: number, tone: string, t: string) => <div className={`span-row lv${lv}`} key={name}><span>{name}</span><i><u className={`t-${tone}`} style={{ marginLeft: `${at}%`, width: `${w}%` }}>{t}</u></i></div>;
  return (
    <Frame slideId="tree" eyebrow="客户问：我的订单到哪儿了？" title="八秒，花在哪儿？" tone="night">
      <div className="spans">
        {row(0, "用户请求", 0, 100, "sky", "12 秒")}
        {row(1, "第 1 轮模型", 0, 16, "sunshine", "2 秒")}
        {row(1, "查订单", 16, 67, "coral", "8 秒")}
        {on ? <>{row(2, "验证身份", 16, 8, "mint", "1 秒")}{row(2, "慢查询", 24, 59, "bubblegum", "7 秒，就是它")}</> : <div className="span-row lv2 dark"><span>订单服务</span><i>？？？</i></div>}
        {row(1, "第 2 轮模型", 83, 17, "sunshine", "2 秒")}
      </div>
      <button type="button" className="big-btn" data-sweep aria-pressed={on} onClick={() => setTap(!on)}>{on ? "把编号拿掉" : "把 trace 编号传过去"}</button>
    </Frame>
  );
}

function TextSlide() {
  return (
    <Frame slideId="text" eyebrow="日志里有三个抽屉" title="这一项，放哪个抽屉？" compact>
      <Sorter label="这一项" bins={[{ id: "all", name: "全都记，长期留", tone: "mint" }, { id: "some", name: "抽样记，锁起来", tone: "sunshine" }, { id: "never", name: "永远不记", tone: "coral" }]} items={[
        { text: "用了多少 token，停在哪儿", to: "all", chip: "用量", why: "没有内容，放心记，告警全靠它。", no: "这里面没有客户的话，放心。" },
        { text: "工具参数里的访问令牌", to: "never", chip: "令牌", why: "日志一漏，钥匙就丢了。写之前滤掉。", no: "这是钥匙。钥匙能写进日志吗？" },
        { text: "客户和模型聊的原话", to: "some", chip: "原话", why: "抽样，或者出错时才记，先脱敏，短期就删。", no: { all: "全记？里面有邮箱有电话，还要存很久。", never: "一句都不留，失败的样本拿什么看？" } },
        { text: "提示词版本，工具集版本", to: "all", chip: "版本", why: "出了事，靠它对上是哪次改动。", no: "版本号没什么可怕的，而且天天要用。" },
        { text: "零数据保留客户的原话", to: "never", chip: "零保留客户", why: "合同写了不留，就一个字不留。留编号就够查了。", no: "这位客户的合同里写的是不留，抽样也算留。" }
      ]} end={<>记它，是为了回答哪个问题？<br />答不上来的，先别记。</>} />
    </Frame>
  );
}

const LOG = [["prompt_version", "v14", "v15"], ["input_tokens", "600", "600"], ["cache_read", "8,600", "0"], ["cache_write", "0", "8,800"], ["stop_reason", "end_turn", "end_turn"], ["status", "200", "200"]];
function ReadSlide() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const today = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="read" eyebrow="同一种请求，隔了一天" title={today ? "钱涨了，谁干的？" : "昨天，一切正常"}>
      <div className="two-way" role="group" aria-label="哪一天"><button type="button" data-sweep className={today ? "" : "on"} aria-pressed={!today} onClick={() => setTap(false)}>昨天</button><button type="button" data-sweep className={today ? "on" : ""} aria-pressed={today} onClick={() => setTap(true)}>今天</button></div>
      <div className="logs">{LOG.map(([k, a, b], i) => <div key={k} className={`${today && a !== b ? "diff" : ""} ${today && i === 0 && (step >= 2 || !isClassroom) ? "guilty" : ""}`}><code>{k}</code><b key={String(today)}>{today ? b : a}</b></div>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>版本变了，缓存就断了。<span className="marker">两行字段，一眼破案</span></p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="工单助手的字段表" compact>
      <SheetMaker practiceId="fields" storeKey="fields" title="调用日志字段表" doneTitle="今晚能睡踏实点了" next="再花五分钟，画一棵你们自己的任务树，标出编号要传过哪几道门。"
        sample={{ model: "版本、用量含缓存、停止原因、耗时、重试、请求编号、租户标签", tool: "名字、滤过的参数、耗时、成败、返回大小", trace: "一个请求一个根，编号带进每个内部服务", body: "抽样加出错时记，先脱敏，限人看，14 天删", zdr: "只记元数据和一个不含内容的编号", miss: "缺返回大小，查不出是谁把上下文撑爆了" }}
        fields={[
          { id: "model", name: "模型调用", ask: "每次模型调用，记哪些？", picks: [{ t: "状态码和耗时", no: "半句话的回答，状态码也是 200。" }, { t: "版本、用量、停止原因、耗时、重试、请求编号、租户" }] },
          { id: "tool", name: "工具调用", ask: "每次工具调用，记哪些？", picks: [{ t: "名字、滤过的参数、耗时、成败、返回大小" }, { t: "名字和完整的原始参数", no: "原始参数里，可能就带着令牌。" }] },
          { id: "trace", name: "怎么串", ask: "一个任务，怎么串成一条？", picks: [{ t: "每个服务自己生成编号", no: "各有各的编号，到门口就对不上了。" }, { t: "一个请求一个根，编号带进每个服务" }, { t: "按时间先后去猜", no: "高峰期一秒几百个请求，你怎么猜？" }] },
          { id: "body", name: "原话", ask: "客户的原话，怎么留？", picks: [{ t: "全部记下来，存一年", no: "存得越久，漏的时候越疼。" }, { t: "抽样加出错时记，先脱敏，短期就删" }] },
          { id: "zdr", name: "零保留客户", ask: "签了零数据保留的客户呢？", picks: [{ t: "加密以后再存", no: "加了密，也还是存了。" }, { t: "只记元数据，加一个不含内容的编号" }] },
          { id: "miss", name: "我们缺的", ask: "你们现在的日志，缺哪个字段？", hint: "缺了它，哪个问题答不上来？", min: 4, place: "比如：缺停止原因，不知道有多少半句话" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="记日志的时候，别这么想" tone="night">
      <Traps step={step} items={[
        { say: "全是 200，没问题", fix: "截断也是 200", note: "把停止原因一起记下来" },
        { say: "全文先都记着，以后再说", fix: "分三层", note: "元数据全记，原话抽样，密钥不碰" },
        { say: "字段名，各组自己定", fix: "用统一的名字", note: "照 OpenTelemetry 的约定，不用返工" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <EnvelopesSlide key="envelopes" />, <FieldsSlide key="fields" />, <TreeSlide key="tree" />, <TextSlide key="text" />,
  <Check key="check" title="这位客户的话，能记吗？" />, <ReadSlide key="read" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
