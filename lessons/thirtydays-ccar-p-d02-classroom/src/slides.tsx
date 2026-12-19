import { Fragment, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ExamQuiz, FlipCard } from "./components/play";
import {
  BACK_PATHS, BLAME_LINES, CAUSES, CUT_PART, CUT_SCALE, CUT_TEXT, DEMO_AT, DESK_PAPERS, DESK_SLIM_N, DESK_SPOKEN, DOC_LINES, EXAM_HINTS, EXAM_ITEMS, FLIGHT, FLIGHT_QUESTIONS,
  HEADPHONES, LANE_NAME, type Label, LABELS, MEMORY_FULL, MEMORY_REPLY, REFUND_SPOKEN, REFUND_STEPS, REPLY_ROWS, REQUEST_TABS, STOP_CHIPS, SUB_BASE, SUB_SELF_ADDS, SUB_SUMMARY_ADDS, WHO
} from "./content";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 2 · Foundations 的前提速补. One slide per narration section, same ids and order. Every page works on the headphone return.

/** The item in focus: the teacher's in class, the learner's own pick as soon as they tap one. */
function useFocus<T>(step: number, spoken: T) {
  const [picked, setPicked] = useState<T | null>(null);
  useEffect(() => setPicked(null), [step]);
  return [picked ?? spoken, setPicked] as const;
}
/** The value for the segment being spoken; a lesson opened on its own gets `rest`. */
const spokenAt = <T,>(step: number, list: readonly T[], rest: T): T => (Number.isFinite(step) ? list[Math.min(step, list.length - 1)] : rest);
const fmt = (n: number) => n.toLocaleString("en-US");

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "tool_use", code: true }, { text: "end_turn", code: true }, { text: "上下文" }, { text: "MCP" }, { text: "Skills" }, { text: "工具描述" }];

function CoverTrace() {
  return (
    <ol className="cover-trace">
      {HEADPHONES.slice(1, 7).map((s, i) => <li key={i} className={`k-${s.kind}`}><b>{i + 2}</b><span>{s.text}</span></li>)}
    </ol>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><div className="shot trace-shot"><CoverTrace /></div></div></CoverScene>}
    >
      <div className="cover-copy gate">
        <h1 className="hero-title cover-in">哪一步<br />多余了？</h1>
        <p className="lead cover-in">下课的时候，你能读着一段 agent 的记录，把它揪出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>一段 12 步的 trace</li>
          <li>循环、工具、上下文</li>
        </ul>
        <div className="cover-result-phone"><div className="trace-shot"><CoverTrace /></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · request ───────────── */

function RequestSlide() {
  const step = useStep("request");
  const [tab, pick] = useFocus(step, step === 2 ? 2 : step === 1 ? 1 : 0);
  const t = REQUEST_TABS[tab];
  return (
    <Frame slideId="request" eyebrow="讲解 · 请求" title="一次请求，带了什么">
      <div className="req02">
        <div className="req-in02">
          <p className="cap02">发给 Claude 的请求</p>
          <div className="tabs02" role="group" aria-label="请求里的三样">
            {REQUEST_TABS.map((x, i) => (
              <button key={x.key} type="button" className={`tab02 ${i === tab ? "on" : ""}`} aria-pressed={i === tab} onClick={() => pick(i)}>
                <b>{x.name}</b><span>{x.note}</span>
              </button>
            ))}
          </div>
          <div className="peek02" aria-live="polite">{t.body.map((l) => <p key={l}>{l}</p>)}</div>
        </div>
        <div className={`req-out02 ${show(step, 3)}`}>
          <p className="cap02">Claude 回来的消息</p>
          <div className="reply02">
            <b className="blk02">tool_use 块</b>
            <dl>{REPLY_ROWS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="rstop02"><span>停止原因</span><code>tool_use</code></p>
          </div>
        </div>
      </div>
      <p className={`only02 ${show(step, 2)}`}><b>它只看得到这三样</b>订单在哪个数据库、用户是谁，它一概不知道，所以才要工具</p>
    </Frame>
  );
}

/* ───────────── 3 · loop ───────────── */

const TURNS = [
  { dir: "go", tag: "发给 Claude", main: "system prompt + 历史 + 工具清单", note: "你的代码先开口，然后等着" },
  { dir: "back", tag: "tool_use", main: "请求：订单工具，user_id = u_2071", note: "Claude 只是提出请求，订单还没查" },
  { dir: "work", tag: "你的代码", main: "找工具 → 校验参数 → 去查数据库", note: "三件事，全是你的代码在做" },
  { dir: "go", tag: "tool_result", main: "订单结果 + 同一个编号 toolu_01…", note: "连同全部历史，再发一次" },
  { dir: "end", tag: "end_turn", main: "“耳机明天就到。”", note: "Claude 不再要工具，循环结束" }
];
const CODE_STEPS = ["① 按工具名找到函数", "② 校验参数格式", "③ 真的去查数据库", "④ 包成 tool_result，带上编号"];

function LoopSlide() {
  const step = useStep("loop");
  const [now, pick] = useFocus(step, Number.isFinite(step) ? Math.min(step, 4) : 0);
  const t = TURNS[now];
  const lit = now === 2 ? 3 : now === 3 ? 4 : 0;
  return (
    <Frame slideId="loop" eyebrow="讲解 · agent 循环" title="说白了，就是一个 while" tone="night">
      <div className={`loop dir-${t.dir}`}>
        <div className={`actor code ${t.dir !== "end" && now !== 1 ? "busy" : ""}`}>
          <svg viewBox="0 0 80 80" aria-hidden className="gear"><circle cx="40" cy="40" r="22" /><circle cx="40" cy="40" r="8" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M40 6v12" transform={`rotate(${a} 40 40)`} />)}</svg>
          <b>你的代码</b><span>动手的</span>
        </div>
        <div className="wire">
          <svg viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden><path d="M8 30H592" className="track" /><path d="M8 30H592" className="flow" /></svg>
          <div key={now} className="packet"><b>{t.tag}</b><p>{t.main}</p></div>
        </div>
        <div className={`actor claude ${now === 1 || now === 4 ? "busy" : ""}`}>
          <svg viewBox="0 0 80 80" aria-hidden><path d="M14 18h52v34H38L24 66V52H14z" /><circle cx="30" cy="35" r="3" /><circle cx="40" cy="35" r="3" /><circle cx="50" cy="35" r="3" /></svg>
          <b>Claude</b><span>动脑的</span>
        </div>
      </div>
      <div className="loop-bar">
        <div className="loop-steps" role="group" aria-label="循环的五步">
          {TURNS.map((x, i) => <button key={i} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} aria-label={x.tag} onClick={() => pick(i)}>{i + 1}</button>)}
        </div>
        <p aria-live="polite">{t.note}</p>
        <button type="button" className="run-btn" onClick={() => pick(now === 4 ? 1 : now + 1)}>{now === 4 ? "再转一圈" : "走一步"}</button>
      </div>
      <ol className="code4-02" aria-label="你的代码做的事">
        {CODE_STEPS.map((c, i) => <li key={c} className={i < lit && (now === 2 ? i < 3 : i === 3) ? "lit" : ""}>{c}</li>)}
      </ol>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="看清楚，再回答">
      <div className="split">
        <ChoiceQuestion
          practiceId="order-found"
          question={inLang("Claude 刚发来这一条。订单查到了吗？", "Claude has just sent this message. Has the order been retrieved?")}
          options={[
            { label: inLang("查到了，它已经调了工具", "Yes, it already called the tool"), outcome: "wrong:found" },
            { label: inLang("还没有，要等我的代码去查", "Not yet. My code still has to run it"), outcome: "correct" },
            { label: inLang("没查到，这次调用失败了", "No, the call failed"), outcome: "wrong:failed" }
          ]}
          rightNote="对：它在请求，你的代码还没动手"
          retryNote="看看这条消息，有订单的内容吗？"
        />
        <div className="msg-wrap"><div className="msg-card gate">
          <p className="msg-who">Claude 发来一条消息</p>
          <pre>{`{\n  "type": "tool_use",\n  "name": "lookup_orders",\n  "input": { "user_id": "u_2071" }\n}`}</pre>
          <p className="msg-stop"><span>停止原因</span><code>tool_use</code></p>
        </div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · memory ───────────── */

function MemorySlide() {
  const step = useStep("memory");
  const [withHistory, setWith] = useFocus(step, !(Number.isFinite(step) && step >= 2));
  const rows = withHistory ? MEMORY_FULL : MEMORY_FULL.slice(3);
  return (
    <Frame slideId="memory" eyebrow="讲解 · 为什么记得" title="它其实不记得">
      <div className="mem02">
        <div className="mem-in02">
          <div className="mem-head02">
            <p className="cap02">这一次请求带了什么</p>
            <button type="button" role="switch" aria-checked={withHistory} className={`switch02 ${withHistory ? "on" : ""}`} onClick={() => setWith(!withHistory)}>
              <i aria-hidden /><span>带上历史</span>
            </button>
          </div>
          <ul className="sent02" aria-live="polite">
            {rows.map((r) => <li key={r.text} className={`k-${r.kind}`}><i>{r.who}</i><span>{r.text}</span></li>)}
          </ul>
        </div>
        <div className="mem-out02">
          <p className="cap02">Claude 的回复</p>
          <p key={String(withHistory)} className={`say02 ${withHistory ? "yes" : "no"} pop`} aria-live="polite">{withHistory ? MEMORY_REPLY.full : MEMORY_REPLY.bare}</p>
          <p className="why02">{withHistory ? "整段历史都在，它知道这是在替那副耳机查订单。" : "只有一份订单结果，它不知道用户问了什么，也不知道自己请求过什么。"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · stop ───────────── */

const CAP_MIN = 20;
const CAP_MAX = 140;

function StopSlide() {
  const step = useStep("stop");
  const [cap, setCap] = useFocus(step, Number.isFinite(step) && step >= 1 ? 50 : CAP_MAX);
  const [chip, setChip] = useState<number | null>(null);
  useEffect(() => setChip(null), [step]);
  const shown = Math.min(CUT_TEXT.length, Math.floor(cap * CUT_SCALE));
  const cut = shown < CUT_TEXT.length;
  const spokenChip = Number.isFinite(step) && step >= 3 ? 3 : cut ? 2 : 0;
  const active = chip ?? spokenChip;
  return (
    <Frame slideId="stop" eyebrow="讲解 · 停止原因" title="它为什么停下来" tone="night">
      <div className="stop02">
        <div className="cutbox02">
          <p className={`cut-text02 ${cut ? "cut" : ""}`} aria-live="polite"><span>{CUT_TEXT.slice(0, shown)}</span><s>{CUT_TEXT.slice(shown)}</s></p>
          <p className="cut-tag02"><span>停止原因</span><code>{cut ? "max_tokens" : "end_turn"}</code></p>
        </div>
        <label className="cap-row02">
          <span>输出上限</span>
          <input type="range" min={CAP_MIN} max={CAP_MAX} step={10} value={cap} aria-label="输出上限" onChange={(e) => setCap(Number(e.target.value))} />
          <b>{cap}</b>
        </label>
        <div className="chips02" role="group" aria-label="四种停法">
          {STOP_CHIPS.map((c, i) => (
            <button key={c.name} type="button" className={`chip02 ${i === active ? "on" : ""}`} aria-pressed={i === active} onClick={() => setChip(i)}>
              <code>{c.name}</code><span>{c.what}</span>
            </button>
          ))}
        </div>
        <p className="todo02" aria-live="polite"><b>你的代码该做什么</b>{STOP_CHIPS[active].todo}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · check2 ───────────── */

function CheckCutSlide() {
  return (
    <Frame slideId="check2" eyebrow="课堂提问" title="停在半句话">
      <div className="split">
        <ChoiceQuestion
          practiceId="stop-cut"
          question={inLang("回复停在半句，停止原因是 max_tokens。你的代码该怎么办？", "The reply stops mid-sentence with stop reason max_tokens. What should your code do?")}
          options={[
            { label: inLang("把这半句话发给用户", "Send the half sentence to the user"), outcome: "wrong:done" },
            { label: inLang("原样再发一遍，上限不变", "Send the same request again, same cap"), outcome: "wrong:same" },
            { label: inLang("放宽上限，或让它接着写", "Raise the cap, or let it continue"), outcome: "correct" }
          ]}
          rightNote="对：话没说完，要放宽上限或续写"
          retryNote="看看停止原因，它是说完了，还是被截断了？"
        />
        <div className="msg-wrap"><div className="msg-card gate">
          <p className="msg-who">Claude 的回复</p>
          <pre>{CUT_PART}</pre>
          <p className="msg-stop"><span>停止原因</span><code>max_tokens</code></p>
        </div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · who ───────────── */

function WhoSlide() {
  const step = useStep("who");
  const [n, setN] = useFocus(step, spokenAt(step, REFUND_SPOKEN, REFUND_STEPS.length));
  return (
    <Frame slideId="who" eyebrow="讲解 · 请求与执行" title="请求的是模型，执行的是代码" compact>
      <div className="who02">
        <ol className="lanes02">
          {REFUND_STEPS.map((r, i) => (
            <li key={i} className={`lane-${r.lane} ${i < n ? "on" : ""} ${i === n - 1 ? "now" : ""}`}>
              <b>{LANE_NAME[r.lane]}</b><span>{i < n ? r.text : ""}</span>
            </li>
          ))}
        </ol>
        <div className="seen02" aria-live="polite">
          <p className="cap02">Claude 看到的</p>
          <p className={`seen-card02 ${n >= 6 ? "on" : ""}`}>{n >= 6 ? "一个 tool_result：已退款" : "还没收到结果"}</p>
          <p className="cap02">支付系统里实际发生的</p>
          <p className={`real02 ${n >= 5 ? "twice" : ""}`}><b>{n >= 5 ? 2 : n >= 3 ? 1 : 0}</b> 笔退款</p>
          <button type="button" className="run-btn" onClick={() => setN(n >= REFUND_STEPS.length ? 1 : n + 1)}>{n >= REFUND_STEPS.length ? "再看一遍" : "走一步"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · tools ───────────── */

function ToolsSlide() {
  const step = useStep("tools");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(false);
  const clear = mine || (isClassroom && step >= 2);
  const spoken = step === 2 ? 1 : step === 3 ? 3 : 4;
  const [sel, pick] = useFocus(step, spoken);
  const d = DOC_LINES[sel];
  return (
    <Frame slideId="tools" eyebrow="讲解 · 工具描述" title="替模型选一个工具" compact>
      <p className="bubble02">用户问：“我的包裹到哪儿了？”</p>
      <div className={`tools02 ${clear ? "clear" : ""}`}>
        <div className="doc02 tone-sky">
          <code>lookup_orders</code>
          {clear ? (
            <ol className="doclines02">
              {DOC_LINES.map((l, i) => <li key={l.line}><button type="button" className={i === sel ? "on" : ""} aria-pressed={i === sel} onClick={() => pick(i)}><b>{i + 1}</b><span>{l.line}</span></button></li>)}
            </ol>
          ) : <p className="doc-old02">查询数据</p>}
        </div>
        <div className="side02">
          <div className="hint02" aria-live="polite">
            {clear ? <><p className="cap02">这一句挡住的错误</p><b>{d.stops}</b><p>{d.why}</p></> : <><p className="cap02">两本说明书</p><b>一模一样</b><p>订单工具和物流工具都只写了查询数据，选哪个都是碰运气。</p></>}
          </div>
          <div className="doc02 mini tone-bubblegum"><code>track_package</code><p>{clear ? "查某个订单的物流。用户问包裹到哪儿了时用。参数是订单号。" : "查询数据"}</p></div>
        </div>
      </div>
      <div className="tools-bar">
        <p aria-live="polite">{clear ? "点一句，看它挡住了哪种错" : "两个都叫查询数据，你选哪个？"}</p>
        <button type="button" className="run-btn" disabled={clear} onClick={() => setMine(true)}>{clear ? "已经改清楚了" : "把说明书写清楚"}</button>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · desk ───────────── */

function DeskSlide() {
  const step = useStep("desk");
  const [state, setState] = useState<{ papers: number; slim: boolean } | null>(null);
  useEffect(() => setState(null), [step]);
  const spoken = { papers: spokenAt(step, DESK_SPOKEN, 6), slim: Number.isFinite(step) && step >= 5 };
  const { papers, slim } = state ?? spoken;
  const shown = DESK_PAPERS.slice(0, papers);
  const total = shown.reduce((a, p, i) => a + (slim && (i === 3 || i === 5) ? DESK_SLIM_N : p.n), 0);
  return (
    <Frame slideId="desk" eyebrow="讲解 · 上下文" title="上下文就是一张桌子" tone="night">
      <div className="desk-grid">
        <div className="desk-scene" aria-hidden>
          <div className="desk gate">
            {shown.map((p, i) => <span key={i} className={`paper ${i === 0 ? "rule" : ""} ${!slim && (i === 3 || i === 5) ? "big02" : ""} lv${i}`}>{slim ? p.slim : p.text}</span>)}
          </div>
        </div>
        <div className="desk-side">
          <p className="desk-q">桌上一共约</p>
          <p className="desk-a tot02" aria-live="polite"><b>{fmt(total)}</b> token</p>
          <p className="desk-why">{slim ? "只留需要的字段，桌子轻了一大半，那条规则又露出来了。" : papers >= 6 ? "同一份订单放了两遍，最早那条规则被压到了最底下。" : papers >= 4 ? "订单结果是桌上最大的一件。" : "桌上东西还少，一眼就能找到规则。"}</p>
          <div className="desk-btns">
            <button type="button" className="run-btn" disabled={papers >= DESK_PAPERS.length} onClick={() => setState({ papers: Math.min(DESK_PAPERS.length, papers + 2), slim })}>再放两样</button>
            <button type="button" className="ghost-btn" disabled={slim || papers < 4} onClick={() => setState({ papers, slim: true })}>只留需要的字段</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · sub ───────────── */

function SubSlide() {
  const step = useStep("sub");
  const [viaSub, setVia] = useFocus(step, Number.isFinite(step) && step >= 1);
  const [brief, setBrief] = useState<"short" | "full">(Number.isFinite(step) ? "short" : "full");
  useEffect(() => setBrief(Number.isFinite(step) ? "short" : "full"), [step]);
  const main = SUB_BASE + (viaSub ? SUB_SUMMARY_ADDS : SUB_SELF_ADDS);
  const pct = (n: number) => `${(n / (SUB_BASE + SUB_SELF_ADDS)) * 100}%`;
  return (
    <Frame slideId="sub" eyebrow="讲解 · subagent" title="让 subagent 去干脏活" tone="night" compact>
      <div className="sub02">
        <div className="sub-switch02" role="group" aria-label="谁来查">
          <button type="button" className={!viaSub ? "on" : ""} aria-pressed={!viaSub} onClick={() => setVia(false)}>主 agent 自己查</button>
          <button type="button" className={viaSub ? "on" : ""} aria-pressed={viaSub} onClick={() => setVia(true)}>交给 subagent</button>
        </div>
        <div className="sub-desks02">
          <div className="sdesk02">
            <p className="cap02">主 agent 的桌子 <b>约 {fmt(main)}</b></p>
            <div className="bar02"><i className="base" style={{ width: pct(SUB_BASE) }} />{viaSub ? <i className="sum" style={{ width: pct(SUB_SUMMARY_ADDS) }} /> : <i className="mess" style={{ width: pct(SUB_SELF_ADDS) }} />}</div>
            <p className="note02">{viaSub ? "多了一句结论：A-118 是上周买的耳机，派送中。" : "多了 86 行订单结果和物流记录，过程全在这里。"}</p>
          </div>
          <div className={`sdesk02 ${viaSub ? "" : "idle"}`}>
            <p className="cap02">subagent 的桌子 <b>{viaSub ? `约 ${fmt(SUB_SELF_ADDS + 150)}` : "没派出去"}</b></p>
            <div className="bar02"><i className="mess" style={{ width: viaSub ? pct(SUB_SELF_ADDS + 150) : "0%" }} /></div>
            <p className="note02">{viaSub ? "订单、物流、中间过程，都摊在它自己的桌子上。" : "没有用到。"}</p>
          </div>
        </div>
        {viaSub && (
          <div className="brief02">
            <div role="group" aria-label="任务单怎么写">
              <button type="button" className={brief === "short" ? "on" : ""} aria-pressed={brief === "short"} onClick={() => setBrief("short")}>任务单只写：查订单</button>
              <button type="button" className={brief === "full" ? "on" : ""} aria-pressed={brief === "full"} onClick={() => setBrief("full")}>写清用户编号和目的</button>
            </div>
            <p className={brief === "short" ? "bad" : "good"} aria-live="polite">{brief === "short" ? "它从空白开始，不知道查谁的，可能查错人。过程你也看不到，只能去翻它的记录。" : "它知道是 u_2071 的订单、要找上周的耳机，查对了。过程仍然看不到，要翻它的记录。"}</p>
          </div>
        )}
      </div>
    </Frame>
  );
}

/* ───────────── 12 · faces ───────────── */

const FACES = [
  { tone: "coral", name: "Claude Code", what: "在终端和代码库里干活的 agent", where: "案例里：工程师用它读日志、改说明书", ask: "怎么推给整个组织？", answer: "用统一下发的配置。CLAUDE.md 是指导，要硬拦就靠权限设置或 hooks" },
  { tone: "sky", name: "MCP", what: "把外部系统接给 Claude 的标准接法", where: "案例里：订单和物流系统做成一个 server", ask: "用 MCP，还是直接调 API？", answer: "每个接进来的工具，说明书都占上下文" },
  { tone: "mint", name: "Skills", what: "指令、脚本、资料打成一个包", where: "案例里：退货流程的详细规则", ask: "打成包，能省多少上下文？", answer: "用到才加载。每次都要用的规则，另当别论" }
];

function FacesSlide() {
  const step = useStep("faces");
  return (
    <Frame slideId="faces" eyebrow="讲解 · 先认个脸" title="三样东西，各有用处">
      <div className="flips three gate">
        {FACES.map((f, i) => (
          <div key={f.name} className={lift(step, i * 2, "flip")}>
            <FlipCard tone={f.tone} flipped={Number.isFinite(step) && step >= i * 2 + 1}
              front={<><span className="flip-big">{f.name}</span><span className="flip-text">{f.what}</span><span className="face-where">{f.where}</span><span className="flip-tip">翻过来，看考试怎么问</span></>}
              back={<><span className="flip-tip">考试会问</span><span className="flip-big">{f.ask}</span><span className="flip-text">{f.answer}</span></>} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 13 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const live = isClassroom && Number.isFinite(step);
  const [now, pick] = useFocus(step, live ? DEMO_AT[step] : 1);
  const [farthest, setFarthest] = useState(1);
  useEffect(() => setFarthest((f) => Math.max(f, now)), [now]);
  const upTo = live ? (step < 3 ? Math.max(now, DEMO_AT[step]) : 12) : farthest;
  const s = HEADPHONES[now - 1];
  const why = now === 6 && (!live || step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="读一遍完整的 trace" compact>
      <div className="read-grid">
        <ol className="trace gate">
          {HEADPHONES.map((row, i) => (
            <li key={i}>
              <button type="button" disabled={i + 1 > upTo} className={`k-${row.kind} ${i + 1 === now ? "now" : ""} ${i === 5 && upTo >= 6 ? "odd" : ""}`} aria-pressed={i + 1 === now} onClick={() => pick(i + 1)}>
                <b>{i + 1}</b><i>{WHO[row.kind]}</i><span>{i + 1 > upTo ? "" : row.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className={`ask3 ${now === 6 ? "odd" : ""}`} aria-live="polite">
          <p className="ask3-no">第 {now} 步</p>
          <dl>
            <div><dt>谁说的？</dt><dd>{WHO[s.kind]}</dd></div>
            <div><dt>请求，还是回答？</dt><dd>{s.ask}</dd></div>
            <div className={now === 6 ? "hit" : ""}><dt>前面有没有？</dt><dd>{now === 6 && live && step < 2 ? "想一想……" : s.seen}</dd></div>
          </dl>
          {why && <p className="ask3-why pop">它已经有了订单结果，为什么还要查？下一页拆开看。</p>}
          <button type="button" className="run-btn" onClick={() => pick(now === 12 ? 1 : now + 1)}>{now === 12 ? "从头再读" : "下一步"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · cause ───────────── */

function CauseSlide() {
  const step = useStep("cause");
  const [now, pick] = useFocus(step, step === 1 ? 1 : 0);
  const [patched, setPatched] = useState(false);
  useEffect(() => setPatched(false), [now, step]);
  const c = CAUSES[now];
  const judge = !Number.isFinite(step) || step >= 2;
  const fix = !Number.isFinite(step) || step >= 3;
  const patch = patched || (Number.isFinite(step) && step >= 4);
  return (
    <Frame slideId="cause" eyebrow="讲解 · 第 6 步" title="第 6 步，为什么又查" compact>
      <div className="cause02">
        <div className="cause-pick02" role="group" aria-label="两个原因">
          {CAUSES.map((x, i) => <button key={x.name} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} onClick={() => pick(i)}>{x.name}</button>)}
        </div>
        <div className="cause-grid02">
          <div className="res02">
            <p className="cap02">第 3 步，订单工具返回</p>
            <ul>{c.rows.map((r, i) => <li key={i} className={i === c.hit ? "hit" : r === "……" ? "gap" : ""}>{r}</li>)}</ul>
          </div>
          <div className="doc2-02">
            <p className="cap02">订单工具的说明书</p>
            <p className="doc-txt02">{c.doc}</p>
            <div className={`row02 ${judge ? "on" : ""}`}><b>怎么分辨</b><span>{c.judge}</span></div>
            <div className={`row02 ${fix ? "on" : ""}`}><b>该怎么改</b><span>{c.fix}</span></div>
          </div>
        </div>
        <div className="patch02">
          <button type="button" className="ghost-btn" disabled={patch} onClick={() => setPatched(true)}>在 prompt 里加一句：别重复调用</button>
          <p className={patch ? "on" : ""} aria-live="polite">{patch ? c.patch : ""}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · backward ───────────── */

function BackwardSlide() {
  const step = useStep("backward");
  const [now, pick] = useFocus(step, step === 2 ? 1 : 0);
  const p = BACK_PATHS[now];
  return (
    <Frame slideId="backward" eyebrow="讲解 · 考场读法" title="考场上，倒着读" tone="night" compact>
      <div className="back02 gate">
        <div className="back-pick02" role="group" aria-label="两条路">
          {BACK_PATHS.map((x, i) => <button key={x.name} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} onClick={() => pick(i)}>{x.name}</button>)}
        </div>
        <ol className="back-steps02">
          {p.steps.map((x, i) => <li key={`${now}${i}`} className={`${i === 2 ? "last" : ""}`}><b>{x.head}</b><span>{x.text}</span></li>)}
        </ol>
        <p key={now} className={`verdict02 ${now === 0 ? "mod" : "tool"}`} aria-live="polite">{p.verdict}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 16 · blame ───────────── */

type Who = "claude" | "code";
function BlameSlide() {
  const step = useStep("blame");
  const [picks, setPicks] = useState<Record<number, Who>>({});
  const rows = BLAME_LINES.map((l, i) => ({ ...l, i })).filter((l) => l.who !== "user");
  const right = rows.filter((r) => picks[r.i] === r.who).length;
  const done = right === rows.length || (Number.isFinite(step) && step >= 2);
  return (
    <Frame slideId="blame" eyebrow="讲解 · 常见的坑" title="别冤枉模型" compact>
      <div className="blame02 gate">
        <ol className="lines02">
          {BLAME_LINES.map((l, i) => {
            const mine = done ? l.who : picks[i];
            const bad = !done && mine !== undefined && mine !== l.who;
            return (
              <li key={i} className={`${l.who === "user" ? "user" : ""} ${mine ? `is-${mine}` : ""} ${bad ? "bad" : ""}`}>
                <b>{i + 1}</b>
                <span>{l.text}</span>
                {l.who === "user" ? <i className="who-tag">用户</i> : (
                  <span className="pick02" role="group" aria-label={`第 ${i + 1} 行是谁发的`}>
                    <button type="button" className={mine === "claude" ? "on" : ""} aria-pressed={mine === "claude"} disabled={done} onClick={() => setPicks((p) => ({ ...p, [i]: "claude" }))}>Claude 说的</button>
                    <button type="button" className={mine === "code" ? "on" : ""} aria-pressed={mine === "code"} disabled={done} onClick={() => setPicks((p) => ({ ...p, [i]: "code" }))}>代码送回的</button>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <p className={`blame-note02 ${done ? "good" : ""}`} aria-live="polite">
          {done ? "第 4 行是 Claude 说的，可它只是照着第 3 行转述。错在第 3 行，该去查物流工具。" : right ? "还有几行没选对，看看谁发的：带工具名的请求是 Claude，送回来的数据是你的代码。" : "给每一行选一个发话人。"}
        </p>
      </div>
    </Frame>
  );
}

/* ───────────── 17 · practice ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("label-trace");
  const [labels, setLabels] = useState<Record<number, Label>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);
  const done = outcome === "correct" || revealed;
  const filled = Object.keys(labels).length;
  const full = filled === FLIGHT.length && FLIGHT_QUESTIONS.every((x) => answers[x.id] !== undefined);
  const check = () => {
    setChecked(true);
    if (!full) return submit("other");
    if (FLIGHT.some((row, i) => labels[i] !== row.label)) return submit("wrong:labels");
    const miss = FLIGHT_QUESTIONS.find((x) => answers[x.id] !== x.answer);
    submit(miss ? `wrong:${miss.id}` : "correct");
  };
  const wrongs = FLIGHT.flatMap((row, i) => (labels[i] && labels[i] !== row.label ? [i + 1] : []));
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给 12 步贴标签" compact>
      <div className="label-grid">
        <ol className="label-list gate">
          {FLIGHT.map((row, i) => {
            const mine = done ? row.label : labels[i];
            const bad = checked && !done && labels[i] !== undefined && labels[i] !== row.label;
            return (
              <Fragment key={i}>
                {row.userBefore && <li className="user-line"><b>用户</b>{row.userBefore}</li>}
                <li className={`label-row ${bad ? "bad" : ""} ${done && i === 6 ? "extra" : ""}`}>
                  <b>{i + 1}</b>
                  <span className="label-text"><code>{row.text}</code>{row.stop && <em>{row.stop}</em>}</span>
                  <span className="label-btns" role="group" aria-label={`第 ${i + 1} 步`}>
                    {LABELS.map((l) => <button key={l} type="button" disabled={done} className={`l-${l === "想" ? "say" : l === "调" ? "call" : "result"} ${mine === l ? "on" : ""}`} aria-pressed={mine === l} onClick={() => { setChecked(false); setLabels((x) => ({ ...x, [i]: l })); }}>{l}</button>)}
                  </span>
                </li>
              </Fragment>
            );
          })}
        </ol>
        <div className="label-side">
          <p className="legend3"><span className="l-say">想</span>模型在回复　<span className="l-call">调</span>请求工具　<span className="l-result">回</span>代码送结果</p>
          {FLIGHT_QUESTIONS.map((x) => (
            <div key={x.id} className="side-q">
              <p>{x.text}</p>
              <div role="group" aria-label={x.text} className={x.options.length === 2 ? "two" : ""}>
                {x.options.map((o, i) => {
                  const on = done ? i === x.answer : answers[x.id] === i;
                  return <button key={o} type="button" disabled={done} className={`${on ? "on" : ""} ${checked && full && !wrongs.length && !done && answers[x.id] === i && i !== x.answer ? "bad" : ""}`} aria-pressed={on} onClick={() => { setChecked(false); setAnswers((a) => ({ ...a, [x.id]: i })); }}>{o}</button>;
                })}
              </div>
            </div>
          ))}
          {done ? <p className="side-done pop">{revealed && outcome !== "correct" ? "第 7 步和第 1 步一模一样，就是它" : "揪出来了！第 7 步，和第 1 步一模一样"}</p>
            : <button type="button" className="run-btn" onClick={check}>对一下（{filled}/12）</button>}
          {checked && !done && <p className="side-note">{!full ? (filled < 12 ? `还有 ${12 - filled} 步没标` : "右边三个问题，都选一个") : wrongs.length ? `第 ${wrongs.join("、")} 步标反了，再看看` : "标签都对。标红的这题，再想想"}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 18 · quiz ───────────── */

function QuizSlide() {
  return (
    <Frame slideId="quiz" eyebrow="小测 · 匠人练习题" title="三道英文题，试试手" compact>
      <ExamQuiz practiceId="exam-warmup" items={EXAM_ITEMS} hints={EXAM_HINTS} />
    </Frame>
  );
}

/* ───────────── 19 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="地基补好了">
      <div className="ground3">
        <article className="rise tone-coral"><b>循环</b><p>模型请求，你的代码执行，<br />先看停止原因</p></article>
        <article className="rise tone-sky"><b>工具</b><p>说明书写清返回什么、<br />什么时候用</p></article>
        <article className="rise tone-mint"><b>上下文</b><p>一张有限的桌子，<br />别让没用的进来</p></article>
      </div>
      <div className="wrap-foot">
        <div className={`watch ${show(step, 1)}`}>
          <p className="watch-title">推荐观看<small>选看，不看也不耽误</small></p>
          <a href="https://www.youtube.com/watch?v=6bs5b4FltCU" target="_blank" rel="noopener noreferrer"><b>How Claude Code Works</b><span>Anthropic 官方 YouTube · 2:50，把 agent 循环演一遍</span></a>
          <a href="https://code.claude.com/docs/en/agent-sdk/agent-loop" target="_blank" rel="noopener noreferrer"><b>How the agent loop works</b><span>官方文档 · 看 “The loop at a glance” 那张流程</span></a>
        </div>
        <div className={`todo ${show(step, 2)}`}>
          <p><b>今天就做</b>找一段自己项目的日志，用那三个问题读一读</p>
          <p><b>明天</b>{narration.summary.next.split(" · ")[1]}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />, <RequestSlide key="request" />, <LoopSlide key="loop" />, <CheckSlide key="check" />, <MemorySlide key="memory" />, <StopSlide key="stop" />, <CheckCutSlide key="check2" />,
  <WhoSlide key="who" />, <ToolsSlide key="tools" />, <DeskSlide key="desk" />, <SubSlide key="sub" />, <FacesSlide key="faces" />, <DemoSlide key="demo" />, <CauseSlide key="cause" />,
  <BackwardSlide key="backward" />, <BlameSlide key="blame" />, <PracticeSlide key="practice" />, <QuizSlide key="quiz" />, <WrapSlide key="wrap" />
];
