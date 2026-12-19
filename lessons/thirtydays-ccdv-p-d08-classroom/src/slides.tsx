import { useState } from "react";

import { Cases, Check, CodeStage, Cover, Flow, Grid, Sheet, SheetMaker, Sorter, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["429", "529", "400", "max_tokens", "refusal", "tool_use"]} title={<>失败，<br />也分好几种</>} lead="考点 2.1 · Reliability Engineering for Claude Services"
    pts={[["两层", "状态码一层，stop_reason 一层"], ["一个问题", "再来一次，会变吗"], ["七个桶", "每个桶，都有下一步"]]}
    art={<Sheet tone="coral" head="HTTP 200" tag="看着没事" rows={[["stop_reason", "max_tokens"], ["意思是", "写到一半，到上限了"], ["原样再发", "还是写到一半"]]} />} />;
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
      <p className={`foot-line ${show(step, 2)}`}>只数非 200，<span className="marker">截断和拒绝都看不见</span></p>
    </Frame>
  );
}

function CodesSlide() {
  return (
    <Frame slideId="codes" eyebrow="第一层：状态码" title="先看编号，再想等不等得来">
      <Cases step={useStep("codes")} items={[
        { tab: "429 限流", tag: "rate_limit_error", big: "你发得太快，等一等", text: "批量打标签的任务占满了额度，在线回复被挡。响应头 retry-after 写了等几秒。", tone: "sunshine" },
        { tab: "529 过载", tag: "overloaded_error", big: "平台太忙，跟你没关系", text: "退避再试，有限几次。一直不好，就走备用的做法。", tone: "coral" },
        { tab: "500 / 504", tag: "api_error / timeout_error", big: "对面出错或超时，试有限几次", text: "一份很长的报告常常撞上 504，改用流式，比多试几次管用。", tone: "sky" },
        { tab: "400 请求写错", tag: "invalid_request_error", big: "别重试，改请求", text: "工具的参数名改了，代码没跟上。发一百遍，还是 400。", tone: "bubblegum" },
        { tab: "401 / 403", tag: "认证、权限", big: "别重试，告警叫人", text: "401 是密钥不对，403 是没有权限。都得有人去处理。", tone: "mint" }
      ]} />
    </Frame>
  );
}

/** Two things that look alike, side by side; the one being talked about is lit. */
function Pair({ at, pick, items }: { at: number; pick: (n: number) => void; items: { code: string; big: string; rows: [string, string][]; tone: string }[] }) {
  return (
    <div className="pair8">{items.map((x, i) => <button key={x.big} type="button" data-sweep className={`t-${x.tone} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}>
      <code>{x.code}</code><strong>{x.big}</strong>{x.rows.map(([k, v]) => <p key={k}><small>{k}</small>{v}</p>)}</button>)}</div>
  );
}

function SpendSlide() {
  const step = useStep("spend");
  const [at, pick] = useFollow(step, 1);
  return (
    <Frame slideId="spend" eyebrow="看着一模一样的两张 429" title="一张等几秒，一张等到下个月" compact>
      <Pair at={at} pick={pick} items={[
        { code: "429 rate_limit_error", big: "发得太快了", tone: "sunshine", rows: [["retry-after", "有，写着几秒"], ["等一等", "会好"], ["下一步", "照它写的时间等，再试"]] },
        { code: "429 rate_limit_error", big: "这个月的花费到顶了", tone: "coral", rows: [["retry-after", "没有"], ["error_code", "enforced_spend_limit_reached"], ["下一步", "停止重试，叫人去提额度"]] }
      ]} />
      <p className={`foot-line ${show(step, 3)}`}>天天都有 429，<span className="marker">要错峰或提额度，重试治不了</span></p>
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

function OptionsSlide() {
  return (
    <Frame slideId="options" eyebrow="刚才四个选项" title="题干写着 200，它一点都不忙">
      <Cases step={useStep("options")} items={[
        { tab: "间隔拉长一点", tag: "用错了地方", big: "把原因看成了过载", text: "退避是等对面忙完。这里回的是 200，没有人在忙。", tone: "sky" },
        { tab: "多试几次", tag: "什么都没改", big: "每一次都断在同一个地方", text: "请求没变，上限没变，多试的都是白花的钱。", tone: "sunshine" },
        { tab: "换备用模型", tag: "换人没用", big: "上限写在你的请求里", text: "同一个 max_tokens 跟着请求一起过去，换谁都会碰到。", tone: "bubblegum" },
        { tab: "改上限、续写、写短", tag: "对的", big: "只有它改了那个请求", text: "三种做法都动了原因，所以结果才会变。", tone: "mint" }
      ]} />
    </Frame>
  );
}

const CUTS = [
  { tab: "报告写到一半", code: "max_tokens", lines: ["本周工单共分四类", "退款类的主要原因是", "第三点，客户反映"], big: "你给的输出上限到了", acts: ["提高 max_tokens", "接着写下去", "让它写短一点"] },
  { tab: "工具参数写到一半", code: "max_tokens", lines: ["tool_use: refund", "order: 9917", "amount: 1,2"], big: "半截参数，不能执行", acts: ["提高 max_tokens", "重发，拿到完整的调用"] },
  { tab: "整个窗口装满了", code: "model_context_window_exceeded", lines: ["前面聊过的八十轮", "六份旧日志", "回复才写了个开头"], big: "调高上限也没用", acts: ["当成截断处理", "清理或压缩前面的内容"] }
];
function CutSlide() {
  const step = useStep("cut");
  const [at, pick] = useFollow(step, 2, 1);
  const c = CUTS[at];
  return (
    <Frame slideId="cut" eyebrow="第二层：写到一半停了" title="断在哪儿，治法不一样" compact>
      <div className="pills8" role="group" aria-label="哪一种截断">{CUTS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="cut8" key={at}>
        <div className="cut8-paper">{c.lines.map((l) => <p key={l}>{l}</p>)}<i aria-hidden /></div>
        <div className="cut8-say" role="status"><code>{c.code}</code><strong>{c.big}</strong><ul>{c.acts.map((a) => <li key={a}>{a}</li>)}</ul></div>
      </div>
    </Frame>
  );
}

function RefuseSlide() {
  const step = useStep("refuse");
  const { isClassroom } = useLesson();
  const at = isClassroom ? step : 4;
  const on = ["r", "d", "m", "p", "h"].slice(0, at + 1);
  return (
    <Frame slideId="refuse" eyebrow="第二层：它拒绝了" title="先问为什么，再选走哪条路" compact>
      <Flow h={470} on={on} run={["", "r>d", "d>m", "d>p", "d>h"][at] || undefined} nodes={[
        { id: "r", x: 170, y: 235, t: "refusal", sub: "状态码是 200", tone: "bubblegum", w: 280 },
        { id: "d", x: 600, y: 235, t: "stop_details", sub: "看 category 写的类别", tone: "sunshine", w: 340 },
        { id: "m", x: 1190, y: 72, t: "换一个 Claude 模型", sub: "多数类别，通常能拿到回答", tone: "sky", w: 500 },
        { id: "p", x: 1190, y: 235, t: "改提示词", sub: "类别是 reasoning_extraction", tone: "coral", w: 500 },
        { id: "h", x: 1190, y: 398, t: "转给人，或者告诉客户", sub: "换了还是不行", tone: "mint", w: 500 }
      ]} edges={[["r", "d"], ["d", "m"], ["d", "p"], ["d", "h"]]} />
      <p className={`foot-line ${show(step, 4)}`}>拒绝之前写出来的半截，<span className="marker">别发给客户</span></p>
    </Frame>
  );
}

function GoingSlide() {
  const step = useStep("going");
  const [at, pick] = useFollow(step, 1);
  return (
    <Frame slideId="going" eyebrow="第二层：其实没失败" title="这两种，是它在等你" compact>
      <Pair at={at} pick={pick} items={[
        { code: "tool_use", big: "等你执行工具", tone: "mint", rows: [["工单助手", "想查订单 #9917"], ["下一步", "执行，把结果送回去"]] },
        { code: "pause_turn", big: "服务端工具跑累了，歇一下", tone: "sky", rows: [["工单助手", "联网搜了很多轮"], ["下一步", "把回复原样带回去，接着跑"]] }
      ]} />
      <p className={`foot-line ${show(step, 2)}`}>把 1,000 次 tool_use 算成失败，<span className="marker">6% 就变成了 16%</span></p>
    </Frame>
  );
}

function MidwaySlide() {
  const step = useStep("midway");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const cut = tap ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="midway" eyebrow="流式输出" title="200 已经收到了，后面还会断" tone="night">
      <div className={`stream8 ${cut ? "cut" : ""}`}><b>200</b>{["您好，", "您的退款", "已经提交，", "预计", "三个工作日"].map((w, i) => <span key={w} className={cut && i > 2 ? "gone" : ""}>{w}</span>)}<em>{cut ? "error 事件" : "正在写"}</em></div>
      <div className="kill-foot"><button type="button" data-sweep className={`key-switch ${cut ? "on" : ""}`} aria-pressed={cut} onClick={() => setTap(!cut)}><i />{cut ? "中途断了" : "一路顺利"}</button>
        <p role="status">{cut ? "客户只看到半句话，状态码不会再改" : "字一个一个往外走"}</p></div>
      <p className={`foot-line ${show(step, 2)}`}>没等到结束信号，<span className="marker">就不算写完</span></p>
    </Frame>
  );
}

const CODE = `def classify_outcome(result):
    if is_error(result):
        s = status_of(result)
        if s == 429:
            return "rate_limited"
        if s is None or s >= 500:
            return "overloaded"
        return "bad_request"
    r = result.stop_reason
    if r in ("tool_use", "pause_turn"):
        return "keep_going"
    if r in ("max_tokens", WINDOW_FULL):
        return "truncated"
    if r == "refusal":
        return "refused"
    if r in ("end_turn", "stop_sequence"):
        return "success"
    return "unknown"`;
function CodeSlide() {
  return (
    <Frame slideId="code" eyebrow="classify_outcome" title="先看状态码，再看 stop_reason" compact>
      <CodeStage step={useStep("code")} title="outcomes.py" code={CODE} notes={[
        { lines: [1, 3], big: "第一步：有没有报错", text: "有错误，才去看状态码。" },
        { lines: [4, 7], big: "这两个桶值得重试", text: "没有状态码，就是连都没连上，也放这儿。" },
        { lines: [8, 8], big: "剩下的 4xx，去改、去告警", text: "400、401、403，等不来。" },
        { lines: [9, 15], big: "没报错，再拆开看", text: "状态码都是 200，全靠 stop_reason 分。" },
        { lines: [16, 18], big: "认得的才算成功", text: "不认识的放进 unknown，记日志，告警。" }
      ]} />
    </Frame>
  );
}

const SPREAD = [[-14, 8, -6], [6, -18, 14], [-4, 16, -26], [18, -4, 30], [-20, 22, 6], [10, 2, -14]];
function JitterSlide() {
  const step = useStep("jitter");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="jitter" eyebrow="六个客户端，都在退避" title={on ? "每人错开一点，就不挤了" : "到点了，又一起来了"} tone="night">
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
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ on: boolean[]; step: number } | null>(null);
  const led = !isClassroom ? [true, true, true] : step >= 4 ? [true, false, false] : [true, step >= 1, step >= 2];
  const on = tap && tap.step === step ? tap.on : led;
  const names = ["SDK，一共试 3 次", "你的代码，再重试 3 次", "网关，再重试 3 次"];
  const n = (on[0] ? 3 : 1) * (on[1] ? 4 : 1) * (on[2] ? 4 : 1);
  return (
    <Frame slideId="stack" eyebrow="最坏的情况" title="你只发了一个请求">
      <div className="stacker">
        <div className="stack-sw" role="group" aria-label="哪几层在重试">{names.map((t, i) => <button key={t} type="button" data-sweep className={`key-switch t-${["sky", "sunshine", "coral"][i]} ${on[i] ? "on" : ""}`} aria-pressed={on[i]} onClick={() => setTap({ on: on.map((v, k) => k === i ? !v : v), step })}><i />{t}</button>)}
          <p className="stack-n" role="status"><b>{n}</b>次打到服务端</p></div>
        <div className="shots" aria-hidden>{Array.from({ length: 48 }, (_, i) => <i key={i} className={i < n ? "on" : ""} style={{ transitionDelay: `${i * 8}ms` }} />)}</div>
      </div>
      <p className={`foot-line ${show(step, 4)}`}><span className="marker">只留一层</span>负责重试，其他关掉</p>
    </Frame>
  );
}

function OnceSlide() {
  const step = useStep("once");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const key = tap ?? (isClassroom && step >= 2);
  const again = !isClassroom || step >= 1;
  return (
    <Frame slideId="once" eyebrow="工具去退 1,200，等来一个超时" title="没回音，不等于没退" compact>
      <div className="once8">
        <p><b>第 1 次</b><span>退 1,200 到原卡{key && <code>refund-9917-1</code>}</span><i className="ok">钱已退，回信丢了</i></p>
        <p className={again ? "" : "wait"}><b>第 2 次</b><span>重试，再发一遍{key && <code>refund-9917-1</code>}</span><i className={key ? "ok" : "bad"}>{key ? "见过这个键，返回上次结果" : "当成新的，又退了一次"}</i></p>
      </div>
      <div className="once8-foot"><button type="button" data-sweep className={`key-switch ${key ? "on" : ""}`} aria-pressed={key} onClick={() => setTap(!key)}><i />幂等键{key ? "带上了" : "没带"}</button>
        <p role="status">客户收到<b className={key || !again ? "" : "bad"}>{key || !again ? "1,200" : "2,400"}</b></p></div>
      <p className={`foot-line ${show(step, 3)}`}>键在第一次发之前就定好，<span className="marker">重试时不换</span></p>
    </Frame>
  );
}

function BudgetSlide() {
  const step = useStep("budget");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const tries = tap ?? (isClassroom ? Math.min(step, 2) : 0);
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
      <div className={`waste ${show(step, 3)}`}><b>300</b><span>次白试</span><i>×</i><b>3</b><span>遍</span><i>=</i><b className="red">900</b><span>次白打的调用</span></div>
    </Frame>
  );
}

const WATCH = [["无效重试占比", "300 ÷ 600，50%", "有没有代码绕过了分类函数"], ["截断占比", "130 次，1.3%", "最近谁改了提示词，输出变长了"], ["拒绝占比", "25 次，0.25%", "哪一类工单、哪个类别在涨"], ["请求错误占比", "145 次，1.45%", "最近一次发布改了什么"]];
function WatchSlide() {
  const [at, pick] = useFollow(useStep("watch"), 3);
  return (
    <Frame slideId="watch" eyebrow="分完桶，挂到监控上" title="哪个数一动，先去查哪儿" compact>
      <Grid head={["盯哪个数", "这一周", "涨了先查"]} rows={WATCH} lit={[at]} onPick={pick} />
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

const TURNS = [
  { en: "The calls return 529.", zh: "平台过载", big: "退避加抖动，试有限几次", text: "忙是一阵一阵的，等等会好。", t: "coral" },
  { en: "The 429 response carries a retry-after header.", zh: "响应里写了等多久", big: "照它写的时间等", text: "别用自己算的间隔去抢跑。", t: "sunshine" },
  { en: "The 429s appear every day at noon.", zh: "天天中午都有", big: "错峰，或者提额度", text: "量本来就超了，重试只是晚点再撞。", t: "bubblegum" },
  { en: "The calls return 200 with stop_reason max_tokens.", zh: "写到一半", big: "提上限、续写，或写短", text: "原样重发，断在同一个地方。", t: "mint" },
  { en: "One failed call turns into dozens of calls.", zh: "一个变几十个", big: "只留一层重试", text: "多层重试会相乘。", t: "sky" }
];
function TurnSlide() {
  const [at, pick] = useFollow(useStep("turn"), 4, 1);
  const s = TURNS[at];
  return (
    <Frame slideId="turn" eyebrow="同一个场景，换一句话" title="题干变一句，答案就变" compact>
      <p className="turn8-scene" lang="en">A support agent starts failing during a busy hour.</p>
      <div className="turn8">
        <div className="turn8-list">{TURNS.map((x, i) => <button key={x.en} type="button" data-sweep lang="en" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.en}</button>)}</div>
        <section className={`caser-stage t-${s.t}`} key={at} role="status"><em>{s.zh}</em><strong>{s.big}</strong><p>{s.text}</p></section>
      </div>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先分清是哪种失败，再决定试不试" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LayersSlide key="layers" />, <CodesSlide key="codes" />, <SpendSlide key="spend" />, <AgainSlide key="again" />,
  <Check key="check" title="200 里写着 max_tokens，怎么办？" />, <OptionsSlide key="options" />, <CutSlide key="cut" />, <RefuseSlide key="refuse" />, <GoingSlide key="going" />, <MidwaySlide key="midway" />, <CodeSlide key="code" />,
  <JitterSlide key="jitter" />, <StackSlide key="stack" />, <OnceSlide key="once" />, <BudgetSlide key="budget" />, <LogsSlide key="logs" />, <WatchSlide key="watch" />,
  <PracticeSlide key="practice" />, <TurnSlide key="turn" />, <WrapSlide key="wrap" />
];
