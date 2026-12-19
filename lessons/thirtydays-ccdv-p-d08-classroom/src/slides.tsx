import { useState } from "react";

import { Cases, Check, Cover, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["429", "529", "400", "max_tokens", "refusal", "tool_use"]} title={<>失败，<br />也分好几种</>} lead="有的等等就好，有的等到明年也没用"
    pts={[["两层", "信封一层，信里一层"], ["一个问题", "再来一次，会变吗"], ["七个桶", "每个桶，都有下一步"]]}
    art={<Sheet tone="coral" head="HTTP 200" tag="看着没事" rows={[["stop_reason", "max_tokens"], ["意思是", "写到一半，纸不够了"], ["原样再发", "还是写到一半"]]} />} />;
}

function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const open = tap ?? (!isClassroom || step >= 1);
  return (
    <Frame slideId="layers" eyebrow="一次调用回来，像收到一封信" title="信封写着 200，先别高兴">
      <div className="mail">
        <button type="button" data-sweep data-free className={`envelope ${open ? "open" : ""}`} aria-expanded={open} onClick={() => setTap(!open)}><i aria-hidden /><b>200</b><span>{open ? "合上" : "点开看看"}</span></button>
        <div className={`letters ${open ? "in" : ""}`} aria-hidden={!open}>{[["max_tokens", "写到一半，没纸了", "coral"], ["refusal", "它不答应", "bubblegum"], ["tool_use", "等你干活呢", "sunshine"], ["end_turn", "这封才是好消息", "mint"]].map(([a, b, t]) => <p key={a} className={`t-${t}`}><code>{a}</code>{b}</p>)}</div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>只数非 200，<span className="marker">截断和拒绝全隐身</span></p>
    </Frame>
  );
}

function AgainSlide() {
  return (
    <Frame slideId="again" eyebrow="同样的请求，等会儿再发一次" title="结果会变吗？" compact>
      <Sorter label="收到一封信" bins={[{ id: "yes", name: "会变，等等再来", tone: "mint" }, { id: "no", name: "不会变，换个做法", tone: "coral" }]} items={[
        { text: "429，超过限流了", to: "yes", chip: "429", why: "过一会儿额度就回来了，先看 retry-after。", no: "额度是按分钟补的，等一等就有了。" },
        { text: "400，少填了一个字段", to: "no", chip: "400", why: "字段不会自己长出来，改请求。", no: "你再发一百遍，那个字段还是空的。" },
        { text: "529，平台太忙了", to: "yes", chip: "529", why: "忙完就好了，退避加错开。", no: "忙是一阵一阵的，等等会好。" },
        { text: "200，stop_reason 是 max_tokens", to: "no", chip: "截断", why: "上限没变，再写一遍还是写到一半。", no: "你给的上限没动，它只会再断一次。" },
        { text: "401，密钥过期了", to: "no", chip: "401", why: "等多久它都不会自己续上，去告警。", no: "过期的钥匙，多拧几下也开不了门。" },
        { text: "500，服务端出错", to: "yes", chip: "500", why: "多半能好，试有限的几次。", no: "多半是对面一时的毛病，可以再试几次。" },
        { text: "200，stop_reason 是 refusal", to: "no", chip: "拒绝", why: "同一个模型、同一句话，答案一样。先看它为什么拒绝。", no: "它不是忙，是不答应。等没有用。" },
        { text: "504，处理超时", to: "yes", chip: "504", why: "可以再试。请求很长的话，改用流式更稳。", no: "超时有时候就是那一下慢，可以再试，长请求改流式。" }
      ]} end={<>左边是对面太忙，可以等。<br />右边是信的内容，得自己改。</>} />
    </Frame>
  );
}

function InsideSlide() {
  return (
    <Frame slideId="inside" eyebrow="信封都是 200" title="信里四种话，四种治法">
      <Cases step={useStep("inside")} items={[
        { tab: "max_tokens", tag: "纸不够长", big: "加上限、接着写，或写短点", text: "它不是错误，是你给的输出上限到了。", tone: "coral" },
        { tab: "refusal", tag: "它不答应", big: "先读 stop_details 是哪一类", text: "再决定：换备用模型、改提示词，还是转给人。别原样发给同一个模型。", tone: "bubblegum" },
        { tab: "pause_turn", tag: "中场休息", big: "原样带回去，让它接着干", text: "服务端工具跑了太多轮，歇一下，不是出错。", tone: "sky" },
        { tab: "tool_use", tag: "等你干活", big: "执行工具，把结果送回去", text: "这是正常流程。算进失败率，真问题就被淹了。", tone: "sunshine" }
      ]} />
    </Frame>
  );
}

const SPREAD = [[-14, 8, -6], [6, -18, 14], [-4, 16, -26], [18, -4, 30], [-20, 22, 6], [10, 2, -14]];
function JitterSlide() {
  const step = useStep("jitter");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="jitter" eyebrow="六个客户端，都在退避" title="到点了，又一起来了" tone="night">
      <div className="crowd" aria-hidden>
        <div className="crowd-axis">{["1 秒", "2 秒", "4 秒"].map((t, i) => <b key={t} style={{ left: `${[16, 42, 82][i]}%` }}>{t}</b>)}</div>
        {SPREAD.map((row, r) => <div key={r} className="crowd-row">{row.map((d, i) => <i key={i} className={on ? "ok" : "hit"} style={{ left: `${[16, 42, 82][i] + (on ? d * 0.45 : 0)}%` }} />)}</div>)}
      </div>
      <div className="kill-foot"><button type="button" data-sweep className={`key-switch ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setTap(!on)}><i />随机抖动{on ? "开着" : "关着"}</button>
        <p role="status">{on ? "一个一个来，刚站起来的服务撑得住" : "刚站起来，六个人又一起扑上去"}</p></div>
    </Frame>
  );
}

function StackSlide() {
  const step = useStep("stack");
  const [on, setOn] = useState([true, true, true]);
  const names = ["SDK，一共试 3 次", "你的代码，再包 3 次", "网关，再来 3 次"];
  const n = (on[0] ? 3 : 1) * (on[1] ? 4 : 1) * (on[2] ? 4 : 1);
  return (
    <Frame slideId="stack" eyebrow="最坏的情况" title="你只发了一个请求">
      <div className="stacker">
        <div className="stack-sw" role="group" aria-label="哪几层在重试">{names.map((t, i) => <button key={t} type="button" data-sweep className={`key-switch t-${["sky", "sunshine", "coral"][i]} ${on[i] ? "on" : ""}`} aria-pressed={on[i]} onClick={() => setOn(on.map((v, k) => k === i ? !v : v))}><i />{t}</button>)}
          <p className="stack-n" role="status"><b>{n}</b>次打到服务端</p></div>
        <div className="shots" aria-hidden>{Array.from({ length: 48 }, (_, i) => <i key={i} className={i < n ? "on" : ""} style={{ transitionDelay: `${i * 8}ms` }} />)}</div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}><span className="marker">只留一层</span>负责重试，其他关掉</p>
    </Frame>
  );
}

function BudgetSlide() {
  const step = useStep("budget");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const tries = tap ?? (isClassroom && step >= 1 ? 1 : 0);
  const parts: [string, number][] = [["调用", 4], ["等", 1], ["调用", 4], ["等", 2], ["调用", 4]];
  const used = parts.slice(0, tries * 2 + 1);
  const sum = used.reduce((a, [, s]) => a + s, 0);
  return (
    <Frame slideId="budget" eyebrow="10 秒内要给答复" title="用户等得起几次重试？" tone="night">
      <div className="pills" role="group" aria-label="重试几次">{["不重试", "重试 1 次", "重试 2 次"].map((t, i) => <button key={t} type="button" data-sweep className={i === tries ? "on" : ""} aria-pressed={i === tries} onClick={() => setTap(i)}>{t}</button>)}</div>
      <div className="tape" aria-hidden><div className="tape-run">{used.map(([t, s], i) => <i key={i} className={t === "等" ? "gap" : ""} style={{ width: `${(s / 15) * 100}%` }}>{t} {s}</i>)}</div><b style={{ left: `${(10 / 15) * 100}%` }}>10 秒</b></div>
      <p className={`tape-say ${sum > 10 ? "bad" : ""}`} role="status"><b>{sum}</b>秒<span>{sum > 10 ? "人早走了。别硬试，走备用的做法" : tries ? "刚好赶得上，再多就没戏了" : "还剩 6 秒，够再试一次"}</span></p>
    </Frame>
  );
}

const LOG = [{ t: "限流", n: 190, ok: true, say: "等等就好，该重试" }, { t: "过载、服务端错误", n: 110, ok: true, say: "退避再来，该重试" }, { t: "请求写错、没权限", n: 145, ok: false, say: "改代码、去告警，试几遍都没用" }, { t: "截断", n: 130, ok: false, say: "上限没变，再试还是一半" }, { t: "拒绝", n: 25, ok: false, say: "先看类别，别原样再发" }];
function LogsSlide() {
  const step = useStep("logs");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const showAll = !isClassroom || step >= 1;
  return (
    <Frame slideId="logs" eyebrow="一周 10,000 次调用" title="进了重试的 600 次，都是谁？">
      <div className="logbar" role="group" aria-label="600 次里有什么">{LOG.map((l, i) => <button key={l.t} type="button" data-sweep style={{ flexGrow: l.n }} className={`${showAll || tap !== null ? (l.ok ? "ok" : "no") : ""} ${tap === i ? "on" : ""}`} aria-pressed={tap === i} onClick={() => setTap(i)}><b>{l.n}</b><span>{l.t}</span></button>)}</div>
      <p className="log-say" role="status">{tap === null ? (showAll ? "绿的该重试，红的试几遍都没用" : "点开看看") : LOG[tap].say}</p>
      <div className={`waste ${show(step, 2)}`}><b>300</b><span>次白试</span><i>×</i><b>3</b><span>遍</span><i>=</i><b className="red">900</b><span>次白打的调用</span></div>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="七个桶，每个桶写下一步" compact>
      <SheetMaker practiceId="buckets" storeKey="buckets" title="classify_outcome" doneTitle="七个桶，都有人管了" next="顺手再数一件事：你们从 SDK 到网关，一共有几层在自动重试？"
        sample={{ tool: "执行工具，把结果送回去", limit: "读 retry-after，等够了再来", over: "指数退避加抖动，试有限几次，还不行就降级", cut: "提高上限、接着写，或让它写短点", refuse: "读 stop_details 的类别，再选备用模型、改提示词或转人工", bad: "不重试，改请求或告警", ok: "end_turn，往下走" }}
        fields={[
          { id: "tool", name: "tool_use", ask: "stop_reason 是 tool_use，下一步？", picks: [{ t: "算一次失败，记进失败率", no: "它在等你执行工具，这是正常流程。" }, { t: "执行工具，把结果送回去" }] },
          { id: "limit", name: "429", ask: "被限流了，下一步？", picks: [{ t: "立刻再发一次", no: "额度还没回来，又撞一次墙。" }, { t: "读 retry-after，等够了再来" }] },
          { id: "over", name: "529 / 5xx", ask: "对面过载或出错，下一步？", picks: [{ t: "每隔 1 秒整试一次，直到好", no: "大家都整点回来，又把它打垮了。" }, { t: "退避加抖动，试有限几次，再不行降级" }, { t: "不管，直接报错给用户", no: "多半等一下就好，先试几次再说。" }] },
          { id: "cut", name: "max_tokens", ask: "写到一半被截断，下一步？", picks: [{ t: "原样再发一次", no: "上限没变，再发还是一半。" }, { t: "提高上限、接着写，或让它写短点" }] },
          { id: "refuse", name: "refusal", ask: "模型拒绝了，下一步？", picks: [{ t: "读 stop_details 的类别，再选处理路径" }, { t: "原样重发，多试几次", no: "同一个模型，同一句话，答案一样。" }] },
          { id: "bad", name: "400 / 401", ask: "请求写错，或者没权限，下一步？", picks: [{ t: "退避重试五次", no: "错的还是错的，过期的还是过期的。" }, { t: "不重试，改请求或告警" }] },
          { id: "ok", name: "成功", ask: "最后一个，什么样才算成功？", hint: "只看 200 够不够？", min: 4, place: "比如：200，而且 stop_reason 是……" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="半夜告警时，常听见的三句" tone="night">
      <Traps step={step} items={[
        { say: "都是 200，没问题啊", fix: "拆开看了吗", note: "截断和拒绝，状态码都是 200" },
        { say: "失败了就重试三次", fix: "哪一种失败", note: "再来一次会变的，才值得试" },
        { say: "多包一层重试更保险", fix: "那是 48 次", note: "只留一层，其他关掉" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LayersSlide key="layers" />, <AgainSlide key="again" />, <InsideSlide key="inside" />, <JitterSlide key="jitter" />, <StackSlide key="stack" />, <BudgetSlide key="budget" />,
  <Check key="check" title="200 里写着 max_tokens，怎么办？" />, <LogsSlide key="logs" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
