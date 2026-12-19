import { Fragment, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ExamQuiz, FlipCard } from "./components/play";
import { DEMO_AT, EXAM_HINTS, EXAM_ITEMS, FLIGHT, FLIGHT_QUESTIONS, HEADPHONES, type Label, LABELS, WHO } from "./content";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 2 · Foundations 的前提速补. One slide per narration section, same ids and order.

/** The item in focus: the teacher's in class, the learner's own pick as soon as they tap one. */
function useFocus(step: number, spoken: number) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  return [picked ?? spoken, setPicked] as const;
}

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
      <div className="cover-copy">
        <h1 className="hero-title cover-in">哪一步<br />多余了？</h1>
        <p className="lead cover-in">下课的时候，你能读着一段 agent 的记录，把它揪出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>补三块地基</li>
          <li>读两段 trace</li>
        </ul>
        <div className="cover-result-phone"><div className="trace-shot"><CoverTrace /></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · loop ───────────── */

const TURNS = [
  { dir: "go", tag: "发给 Claude", main: "用户的话 + system prompt + 工具清单", note: "你的代码先开口" },
  { dir: "back", tag: "tool_use", main: "请帮我调 lookup_order", note: "Claude 只是请求，它自己不执行" },
  { dir: "work", tag: "执行", main: "去查数据库……", note: "轮到你的代码干活" },
  { dir: "go", tag: "tool_result", main: "订单查到了：耳机，派送中", note: "结果包好，发回给 Claude" },
  { dir: "end", tag: "end_turn", main: "“耳机明天就到。”", note: "直接回答完了，循环结束" }
];

function LoopSlide() {
  const step = useStep("loop");
  const [now, pick] = useFocus(step, Number.isFinite(step) ? Math.min(step, 4) : 0);
  const t = TURNS[now];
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
      <p className={`say-right ${show(step, 5)}`}><s>模型调用了退款工具</s><b>模型请求调用，你的代码执行</b></p>
    </Frame>
  );
}

/* ───────────── 3 · tools ───────────── */

const TOOLS = [
  { before: "search", name: "lookup_order", what: "查订单", when: "用户问买了什么、多少钱时用", args: "参数：用户 ID" },
  { before: "query", name: "track_package", what: "查包裹到哪儿了", when: "用户问物流时用，别拿来查订单", args: "参数：订单号" }
];

function ToolsSlide() {
  const step = useStep("tools");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(false);
  const [pick, setPick] = useState<number | null>(null);
  const clear = mine || (isClassroom && step >= 2);
  useEffect(() => setPick(null), [clear]);
  return (
    <Frame slideId="tools" eyebrow="讲解 · 工具描述" title="替模型选一个工具">
      <p className="bubble">“我的包裹到哪儿了？”</p>
      <div className={`tools ${clear ? "clear" : ""}`}>
        {TOOLS.map((t, i) => (
          <button key={t.before} type="button" className={`tool tone-${i ? "bubblegum" : "sky"} ${pick === i ? (clear ? (i === 1 ? "yes" : "no") : "maybe") : ""}`} aria-pressed={pick === i} onClick={() => setPick(i)}>
            <code>{clear ? t.name : t.before}</code>
            {clear ? <span className="tool-doc"><b>{t.what}</b>{t.when}<small>{t.args}</small></span> : <span className="tool-doc"><b>查询数据</b></span>}
          </button>
        ))}
      </div>
      <div className="tools-bar">
        <p aria-live="polite">{pick === null ? (clear ? "说明书改好了，再选一次" : "先选一个，凭感觉也行") : !clear ? "选对了吗？光看描述，谁也说不准" : pick === 1 ? "这回一眼就能选对" : "它是查订单的，再看看另一个"}</p>
        <button type="button" className="run-btn" disabled={clear} onClick={() => setMine(true)}>{clear ? "已经改清楚了" : "把说明书写清楚"}</button>
      </div>
      <p className={`next-level ${show(step, 3)}`}><b>考试会再往前问一步</b>这个 agent，到底该不该拿到这个工具？</p>
    </Frame>
  );
}

/* ───────────── 4 · desk ───────────── */

const PAPERS = ["退款前先问用户", "查订单，返回 80 行", "查物流，返回 40 行", "用户又问了一句", "查订单，返回 80 行", "查退款规则，3 页", "用户换了个问题", "查库存，返回 60 行"];

function DeskSlide() {
  const step = useStep("desk");
  const [state, setState] = useState<{ papers: number; tidy: boolean } | null>(null);
  useEffect(() => setState(null), [step]);
  const spoken = step === 1 ? { papers: PAPERS.length, tidy: false } : step === 2 ? { papers: 1, tidy: true } : { papers: 2, tidy: false };
  const { papers, tidy } = state ?? spoken;
  const buried = papers > 4;
  return (
    <Frame slideId="desk" eyebrow="讲解 · 上下文" title="上下文就是一张桌子" tone="night">
      <div className="desk-grid">
        <div className="desk-scene" aria-hidden>
          <div className="desk">
            {PAPERS.slice(0, papers).map((p, i) => <span key={i} className={`paper ${i === 0 ? "rule" : ""} lv${i}`}>{p}</span>)}
            {tidy && <span className="paper result lv1">结论：耳机明天到</span>}
          </div>
        </div>
        <div className="desk-side">
          <p className="desk-q">还看得见那条规则吗？</p>
          <p className={`desk-a ${buried ? "no" : "yes"}`} aria-live="polite">{buried ? "压住了" : "看得见"}</p>
          <p className="desk-why">{tidy ? "脏活在 subagent 的桌子上干完，只交回一张结论。" : buried ? "聊着聊着答非所问，多半就是这么来的。" : "桌上东西还少，Claude 一眼就能找到它。"}</p>
          <div className="desk-btns">
            <button type="button" className="run-btn" disabled={papers >= PAPERS.length} onClick={() => setState({ papers: Math.min(PAPERS.length, papers + 2), tidy: false })}>再跑一轮</button>
            <button type="button" className="ghost-btn" disabled={tidy} onClick={() => setState({ papers: 1, tidy: true })}>交给 subagent</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · faces ───────────── */

const FACES = [
  { tone: "coral", name: "Claude Code", what: "在终端和代码库里干活的 agent", where: "规则写在 CLAUDE.md", ask: "怎么推给整个组织？" },
  { tone: "sky", name: "MCP", what: "把外部系统接给 Claude 的标准插口", where: "提供工具、资源、提示", ask: "什么时候用它，什么时候直接调 API？" },
  { tone: "mint", name: "Skills", what: "指令、脚本、资料，打成一个包", where: "需要时才加载", ask: "打成包，能省多少上下文？" }
];

function FacesSlide() {
  const step = useStep("faces");
  return (
    <Frame slideId="faces" eyebrow="讲解 · 先认个脸" title="三张脸，今天先认识">
      <div className="flips three">
        {FACES.map((f, i) => (
          <div key={f.name} className={lift(step, i, "flip")}>
            <FlipCard tone={f.tone} flipped={false}
              front={<><span className="flip-big">{f.name}</span><span className="flip-text">{f.what}</span><span className="face-where">{f.where}</span><span className="flip-tip">翻过来，看考试怎么问</span></>}
              back={<><span className="flip-tip">考试会问</span><span className="flip-big">{f.ask}</span></>} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · check ───────────── */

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
          retryNote="看看右边，有订单的内容吗？"
        />
        <div className="msg-wrap"><div className="msg-card flip">
          <p className="msg-who">Claude 发来一条消息</p>
          <pre>{`{\n  "type": "tool_use",\n  "name": "lookup_order",\n  "input": { "user_id": "u_2071" }\n}`}</pre>
          <p className="msg-stop"><span>停止原因</span><code>tool_use</code></p>
        </div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const live = isClassroom && Number.isFinite(step);
  const [now, pick] = useFocus(step, live ? DEMO_AT[step] : 1);
  const [farthest, setFarthest] = useState(1);
  useEffect(() => setFarthest((f) => Math.max(f, now)), [now]);
  const upTo = live && step < 6 ? Math.max(now, DEMO_AT[step]) : live ? 12 : farthest;
  const s = HEADPHONES[now - 1];
  const why = now === 6 && (!live || step >= 4);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一起读一段 trace" compact>
      <div className="read-grid">
        <ol className="trace">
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
            <div className={now === 6 ? "hit" : ""}><dt>前面有没有？</dt><dd>{now === 6 && live && step < 4 ? "想一想……" : s.seen}</dd></div>
          </dl>
          {why && <p className="ask3-why pop">返回太长，关键字段被埋了；或者描述没写清，它拿不准全不全。</p>}
          <button type="button" className="run-btn" onClick={() => pick(now === 12 ? 1 : now + 1)}>{now === 12 ? "从头再读" : "下一步"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · practice ───────────── */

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
        <ol className="label-list">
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

/* ───────────── 9 · traps ───────────── */

const TRAPS = [
  { tone: "coral", myth: "工具是模型执行的", truth: "是你的代码", text: "重试、超时，都在你那一层。" },
  { tone: "sky", myth: "重复了，就改 prompt", truth: "先查源头", text: "返回太乱，或者描述不清。" },
  { tone: "mint", myth: "Foundations 不考", truth: "题题都踩着它", text: "不单独考，但每道题都用得上。" },
  { tone: "bubblegum", myth: "这段是模型说的", truth: "可能是工具结果", text: "模型的话，看 assistant 那条。" }
];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [info, setInfo] = useState<boolean | null>(null);
  const picked = info ?? (isClassroom && step >= 5 ? false : null);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 常见的坑" title="四个坑，一种读法" tone="night">
      <div className="flips four">
        {TRAPS.map((t, i) => (
          <FlipCard key={t.myth} tone={t.tone} flipped={isClassroom && step >= i}
            front={<><span className="flip-big">“{t.myth}”</span><span className="flip-tip">点一下翻过来</span></>}
            back={<><span className="flip-big">{t.truth}</span><span className="flip-text">{t.text}</span></>} />
        ))}
      </div>
      <div className={`backward ${show(step, 4)}`}>
        <p className="back-title">考场上，倒着读</p>
        <ol><li>最后哪里不对？</li><li>第一次不对劲，是哪一步？</li><li>它拿到的信息对吗？</li></ol>
        <div className="back-pick">
          <button type="button" className={picked === false ? "on" : ""} aria-pressed={picked === false} onClick={() => setInfo(false)}>信息就错了</button>
          <button type="button" className={picked === true ? "on" : ""} aria-pressed={picked === true} onClick={() => setInfo(true)}>信息是对的</button>
          <p aria-live="polite">{picked === null ? "点一个，看该去查哪儿" : picked ? "去看 prompt 和模型" : "去查工具、检索、你的代码"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · quiz ───────────── */

function QuizSlide() {
  return (
    <Frame slideId="quiz" eyebrow="小测 · 匠人练习题" title="三道英文题，试试手" compact>
      <ExamQuiz practiceId="exam-warmup" items={EXAM_ITEMS} hints={EXAM_HINTS} />
    </Frame>
  );
}

/* ───────────── 11 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="地基补好了">
      <div className="ground3">
        <article className="rise tone-coral"><b>循环</b><p>模型请求，<br />你的代码执行</p></article>
        <article className="rise tone-sky"><b>工具</b><p>描述，就是<br />给模型的说明书</p></article>
        <article className="rise tone-mint"><b>上下文</b><p>一张有限的桌子，<br />会堆满</p></article>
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
  <WelcomeSlide key="welcome" />, <LoopSlide key="loop" />, <ToolsSlide key="tools" />, <DeskSlide key="desk" />, <FacesSlide key="faces" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizSlide key="quiz" />, <WrapSlide key="wrap" />
];
