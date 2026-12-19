import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ClassQuestion, ClosingSlide, NextButton, Reply, useStage } from "./components/lesson";
import { ACTIONS, BAD_LOOP, FAULTY, GOOD_LOOP, LINKS, MARKER_CASES, PITS, SIGNALS, VALUES, WALK } from "./content";
import { DAY_LABEL, Frame, lift, usePractice } from "./kit";
import { useStep } from "./lessonContext";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ───────────── 1 · 封面 ───────────── */

const ORBIT = [{ text: "tool_use", code: true }, { text: "end_turn", code: true }, { text: "max_tokens", code: true }, { text: "pause_turn", code: true }, { text: "refusal", code: true }];

function LoopMark() {
  return (
    <div className="loop-mark">
      <svg viewBox="0 0 400 400" aria-hidden><circle cx="200" cy="200" r="166" /><circle className="run" cx="200" cy="200" r="166" pathLength={100} /></svg>
      <p><span>只看它</span><b>stop_reason</b></p>
    </div>
  );
}

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night" backdrop={
      <CoverScene orbit={ORBIT}><div className="cover-result float"><LoopMark /></div></CoverScene>
    }>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一个循环<br />一个信号</h1>
        <p className="lead cover-in">agent 到底靠什么决定自己该停了？今天只讲这一个问题。</p>
        <ul className="meta-chips cover-in"><li>约 {narration.durationMin} 分钟</li><li>2 次提问</li><li>动手做 2 件</li></ul>
        <div className="cover-result-phone"><LoopMark /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · 三件事 ───────────── */

function GoalSlide() {
  const step = useStep("goal");
  const items = [["g-ok", "它靠什么停"], ["g-early", "会不会提前停"], ["g-never", "会不会停不下来"]];
  return (
    <Frame slideId="goal" eyebrow="开场" title="下课以后，你能一眼看出三件事">
      <div className="goals3">
        {items.map(([id, text], i) => (
          <div key={id} className={`${id} ${lift(step, i)}`}>
            <svg viewBox="0 0 300 300" aria-hidden><circle cx="150" cy="150" r="118" /><circle className="run" cx="150" cy="150" r="118" pathLength={100} /><rect className="end" x="126" y="8" width="48" height="48" rx="12" /></svg>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 循环 ───────────── */

const NODES = ["发请求", "读信号", "执行工具", "交出答复"];

function LoopSlide() {
  const step = useStep("loop");
  const inClass = Number.isFinite(step);
  const { at, next, go, atEnd } = useStage(Number.POSITIVE_INFINITY, WALK.length - 1);
  // The teacher's five parts cover the seven taps of the walk.
  useEffect(() => { if (inClass) go([0, 0, 2, 4, 6][Math.max(0, Math.min(4, step))]); }, [inClass, step]);
  const now = WALK[at];
  const log = WALK.slice(0, at + 1).filter((item) => item.log);
  return (
    <Frame slideId="loop" eyebrow="讲解" title="agent 的骨架，就是一个循环" tone="night">
      <div className="walk">
        <div className={`ring ${now.signal === "end_turn" ? "done" : ""}`}>
          <svg viewBox="0 0 560 520" aria-hidden><path d="M280 84 A176 176 0 1 1 279 84" /><path className="run" d="M280 84 A176 176 0 1 1 279 84" /></svg>
          {NODES.map((name, i) => <span key={name} className={`node n${i}${now.node === i ? " on" : ""}`}>{name}</span>)}
          <div className="ring-core"><small>第 {now.round} 轮</small><b key={at} className={now.signal}>{now.signal || "…"}</b></div>
        </div>
        <div className="talk">
          <p className="bubble me">我想退款</p>
          {log.map((item) => item.round === 3
            ? <p key="end" className="bubble bot">{item.log}</p>
            : <p key={item.log} className="tool-call"><i>第 {item.round} 轮</i>{item.log}</p>)}
          <div className="talk-now"><p key={at}>{now.say}</p><NextButton atEnd={atEnd} onClick={next} label="走一步" /></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 七个值 ───────────── */

function ValuesSlide() {
  const step = useStep("values");
  const [at, setAt] = useState(0);
  const taught = step === 2 ? 2 : step === 3 ? 5 : step === 4 ? 2 : 0;
  useEffect(() => setAt(taught), [taught]);
  const now = VALUES[at];
  return (
    <Frame slideId="values" eyebrow="讲解" title="stop_reason 有七个，不是两个">
      <div className="values">
        <div className="value-list">
          {VALUES.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={at === i} onClick={() => setAt(i)}
              className={`value ${"drive" in item ? "drive" : ""} v${i}${at === i ? " on" : ""}`}>{item.id}</button>
          ))}
        </div>
        <div className={`value-now ${"drive" in now ? `d${at}` : ""}`} key={now.id}>
          <span>{"drive" in now ? "驱动循环" : "异常分支"}</span>
          <h2>{now.mean}</h2>
          <p>{now.todo}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 只看第一个块 ───────────── */

function Blocks({ scan, children }: { scan?: "first" | "signal"; children?: ReactNode }) {
  return (
    <div className={`blocks ${scan ?? ""}`}>
      <p className="blocks-name">一个响应</p>
      <div className="block text"><i>text</i><b>“我来帮你查一下”</b></div>
      <div className="block tool"><i>tool_use</i><b>查订单</b></div>
      <div className="block signal"><i>stop_reason</i><b>tool_use</b></div>
      {children}
    </div>
  );
}

function BugSlide() {
  const step = useStep("bug");
  const [look, setLook] = useState<"first" | "signal">("first");
  useEffect(() => setLook(step === 3 ? "signal" : "first"), [step]);
  const wrong = look === "first";
  return (
    <Frame slideId="bug" eyebrow="讲解" title="最经典的 bug：只看第一个块">
      <div className="bug">
        <Blocks scan={look} />
        <div className="bug-side">
          <div className="switch" role="group" aria-label="循环看哪里">
            <button type="button" aria-pressed={wrong} className={wrong ? "on bad" : ""} onClick={() => setLook("first")}>看第一个块</button>
            <button type="button" aria-pressed={!wrong} className={!wrong ? "on good" : ""} onClick={() => setLook("signal")}>看 stop_reason</button>
          </div>
          <code className="line-code" key={look}>{wrong ? 'content[0].type == "text"' : 'stop_reason == "tool_use"'}</code>
          <div className={`verdict-big ${wrong ? "bad" : "good"}`} key={`${look}-v`}>
            <b>{wrong ? "收工了" : "继续下一轮"}</b>
            <p>{wrong ? "客户只看到“我来帮你查一下”，然后什么都没发生。" : "先去查订单，把结果追加回对话，再往下走。"}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 暗号 ───────────── */

function MarkerSlide() {
  const step = useStep("marker");
  const [at, setAt] = useState(0);
  useEffect(() => setAt(step === 2 ? 1 : step === 3 ? 2 : 0), [step]);
  const now = MARKER_CASES[at];
  const [before, after] = now.hit ? now.reply.split(now.hit) : [now.reply, ""];
  return (
    <Frame slideId="marker" eyebrow="错误停法一" title="让模型写暗号" tone="night">
      <div className="marker-tabs">{MARKER_CASES.map((item, i) => (
        <button key={item.id} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setAt(i)}>{item.tab}</button>
      ))}</div>
      <div className="marker-stage" key={now.id}>
        <p className="marker-reply">{before}{now.hit && <mark>{now.hit}</mark>}{after}</p>
        <div className={`marker-result ${now.tone}`}><b>{now.result}</b><p>{now.why}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 上限 ───────────── */

function CapSlide() {
  const step = useStep("cap");
  const [cap, setCap] = useState(10);
  const [fixed, setFixed] = useState(false);
  useEffect(() => { if (!Number.isFinite(step)) return; setCap(step >= 3 ? 30 : 10); setFixed(step >= 4); }, [step]);
  const stopAt = fixed ? 7 : 3;
  return (
    <Frame slideId="cap" eyebrow="错误停法二" title="靠轮数上限来停">
      <div className="track" aria-hidden>
        {range(30).map((i) => {
          const n = i + 1;
          return <span key={n} className={`${n <= stopAt ? (n === stopAt ? (fixed ? "end" : "quit") : "ran") : ""}${n > cap ? " beyond" : ""}${n === cap ? " cap" : ""}`}>{n}</span>;
        })}
      </div>
      <div className="cap-read">
        <p className={fixed ? "good" : "bad"}><b>第 {stopAt} 轮</b><span>{fixed ? "end_turn，正常结束" : "活没干完就退出了"}</span></p>
        <p><b>{cap} 轮</b><span>安全网在这里</span></p>
      </div>
      <div className="cap-controls">
        <label><span>把上限调大试试</span><input type="range" min={10} max={30} value={cap} aria-label="迭代上限" onChange={(e) => setCap(Number(e.target.value))} style={vars({ "--at": `${((cap - 10) / 20) * 100}%` })} /></label>
        <button type="button" className={fixed ? "soft-btn" : "go-btn"} onClick={() => setFixed((on) => !on)}>{fixed ? "换回原来的判断" : "改修终止判断"}</button>
      </div>
      <p className="cap-say" role="status">{fixed ? "上限一动没动，它自己走到了终点。" : cap > 10 ? "上限加了，还是第 3 轮退出。" : "它总在第 3 轮退出，是轮数不够吗？"}</p>
    </Frame>
  );
}

/* ───────────── 8 · any ───────────── */

function AnySlide() {
  const step = useStep("any");
  const [mode, setMode] = useState<"any" | "auto">("any");
  const [rounds, setRounds] = useState(1);
  useEffect(() => { if (Number.isFinite(step)) setRounds([1, 3, 7, 9][Math.max(0, Math.min(3, step))]); }, [step]);
  const ended = mode === "auto" && rounds >= 3;
  const say = ended ? "第 3 轮用一段话收尾，end_turn。" : mode === "any" && rounds > 3 ? "答复早就能给了，可它还得再调一次工具。" : mode === "any" && rounds === 3 ? "本该在这一轮收尾，它却被逼着调工具。" : "客户问退款，先查订单，再查资格。";
  const change = (value: "any" | "auto") => { setMode(value); setRounds(1); };
  return (
    <Frame slideId="any" eyebrow="错误停法三" title="逼它每轮都调工具" tone="night">
      <div className="any-top">
        <div className="switch night" role="group" aria-label="tool_choice">
          <button type="button" aria-pressed={mode === "any"} className={mode === "any" ? "on bad" : ""} onClick={() => change("any")}>any</button>
          <button type="button" aria-pressed={mode === "auto"} className={mode === "auto" ? "on good" : ""} onClick={() => change("auto")}>auto</button>
        </div>
        <p>{mode === "any" ? "每一轮都必须调工具" : "调不调工具，模型自己决定"}</p>
      </div>
      <div className="any-track">
        {range(12).map((i) => {
          const on = i < rounds;
          const answer = mode === "auto" && i === 2;
          return <span key={`${mode}-${i}`} className={on ? (answer ? "answer-tile" : i >= 2 ? "forced" : "tool-tile") : ""}><i>{i + 1}</i>{on && <b>{answer ? "答复" : i === 0 ? "查订单" : i === 1 ? "查资格" : "又调工具"}</b>}</span>;
        })}
      </div>
      <div className="any-foot">
        <p role="status">{say}</p>
        <button type="button" className="go-btn" disabled={ended} onClick={() => setRounds((n) => (n >= 12 ? 1 : n + 1))}>{ended ? "结束了" : rounds >= 12 ? "还没停，重来" : "下一轮"}</button>
      </div>
    </Frame>
  );
}

/* ───────────── 9–10 · 课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问">
      <ClassQuestion practiceId="text-and-tool" question="This response has a text block and a tool call. What should your loop do?" options={[
        { label: "Return the text as the final answer.", outcome: "wrong:return" },
        { label: "Treat it as a bug and resend the request.", outcome: "wrong:retry" },
        { label: "Remove the text, then ask again.", outcome: "wrong:drop" },
        { label: "Run the tool, append the result, and continue.", outcome: "correct" }
      ]}><Blocks /></ClassQuestion>
    </Frame>
  );
}

function Check2Slide() {
  return (
    <Frame slideId="check2" eyebrow="课堂提问">
      <ClassQuestion practiceId="where-to-fix" question="The cap is 10 rounds, but your agent always quits in round 3 with work left. What do you check first?" options={[
        { label: "The cap. Raise it to 30.", outcome: "wrong:cap" },
        { label: "The code that reads stop_reason.", outcome: "correct" },
        { label: "The tool_choice setting. Use any.", outcome: "wrong:any" },
        { label: "The prompt. Tell it not to stop.", outcome: "wrong:prompt" }
      ]}>
        <div className="quit-art" aria-hidden>{range(10).map((i) => <span key={i} className={i < 2 ? "ran" : i === 2 ? "quit" : ""}>{i + 1}</span>)}<p>第 3 轮退出</p></div>
      </ClassQuestion>
    </Frame>
  );
}

/* ───────────── 11–12 · 演示 ───────────── */

function DemoSlide() {
  const { at, next, atEnd } = useStage(useStep("demo"), 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先给这段循环挑毛病" tone="night">
      <ol className="pseudo">
        {BAD_LOOP.map((row, i) => {
          const found = row.fault && at >= row.fault.at;
          return (
            <li key={row.code} className={`${found ? "found" : ""}${row.fault && row.fault.at === at ? " now" : ""}`}>
              <i>{i + 1}</i><code>{row.code}</code>
              {found && row.fault && <p><b>{row.fault.name}</b>{row.fault.text}</p>}
            </li>
          );
        })}
      </ol>
      <div className="pseudo-foot"><p>{["四行代码，能跑。毛病在哪？", "第一个毛病，在第 2 行。", "第二个毛病，在第 4 行。"][at]}</p><NextButton atEnd={atEnd} onClick={next} label="挑下一处" /></div>
    </Frame>
  );
}

function GoodRow({ row, on }: { row: { signal: string; act: string; tone: string }; on: boolean }) {
  return <li className={`good-row ${row.tone} ${on ? "rise" : "ghost"}`}><code>{row.signal}</code><i aria-hidden>→</i><span>{on ? row.act : "……"}</span></li>;
}

function Demo2Slide() {
  const { at, next, atEnd } = useStage(useStep("demo2"), GOOD_LOOP.length - 1);
  return (
    <Frame slideId="demo2" eyebrow="老师演示" title="改法很短，出口只有一个信号">
      <ol className="good-loop">{GOOD_LOOP.map((row, i) => <GoodRow key={row.signal} row={row} on={i <= at} />)}</ol>
      <div className="pseudo-foot"><p>{atEnd ? "上限还在，身份变了：它是安全网。" : "一行一行改。"}</p><NextButton atEnd={atEnd} onClick={next} label="改下一行" /></div>
    </Frame>
  );
}

/* ───────────── 13 · 你来做：挑错 ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("spot-faults");
  const [picked, setPicked] = useState<string[]>([]);
  const done = outcome === "correct" || revealed;
  const toggle = (id: string) => setPicked((all) => all.includes(id) ? all.filter((item) => item !== id) : [...all, id]);
  const check = () => {
    if (!picked.length) return submit("other");
    if (FAULTY.some((row) => !("fault" in row) && picked.includes(row.id))) return submit("wrong:extra");
    if (!picked.includes("marker")) return submit("wrong:missed-marker");
    if (!picked.includes("cap")) return submit("wrong:missed-cap");
    submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把毛病点出来">
      <div className="spot">
        {FAULTY.map((row, i) => {
          const on = done ? "fault" in row : picked.includes(row.id);
          return <button key={row.id} type="button" disabled={done} aria-pressed={on} className={`spot-row${on ? " on" : ""}${done && !("fault" in row) ? " fine" : ""}`} onClick={() => toggle(row.id)}><i>{i + 1}</i><code>{row.code}</code><span>{on ? "有毛病" : done ? "没问题" : ""}</span></button>;
        })}
      </div>
      <div className="spot-foot">
        {!outcome && !revealed && <p>每一轮都从第 1 行走到第 5 行。哪行不对，就点哪行。</p>}
        <Reply practiceId="spot-faults" outcome={outcome} revealed={revealed} />
        {!done && <button type="button" className="go-btn" onClick={check}>交给老师看</button>}
      </div>
    </Frame>
  );
}

/* ───────────── 14 · 你来做：改对 ───────────── */

function Practice2Slide() {
  const { outcome, revealed, submit } = usePractice("rewrite-loop");
  const [pairs, setPairs] = useState<Record<string, string>>({ tool: "run" });
  const [row, setRow] = useState("end");
  const [copied, setCopied] = useState(false);
  const done = outcome === "correct" || revealed;
  const shown: Record<string, string> = revealed ? Object.fromEntries(SIGNALS.map((item) => [item.id, item.answer])) : pairs;
  const textOf = (id?: string) => ACTIONS.find((item) => item.id === id)?.text;
  const put = (action: string) => {
    const nextPairs = { ...pairs, [row]: action };
    setPairs(nextPairs);
    const empty = SIGNALS.find((item) => !nextPairs[item.id]);
    if (empty) setRow(empty.id);
  };
  const check = () => {
    if (SIGNALS.some((item) => !pairs[item.id])) return submit("other");
    const wrong = SIGNALS.find((item) => pairs[item.id] !== item.answer);
    if (wrong) { setRow(wrong.id); return submit(`wrong:${wrong.id}`); }
    submit("correct");
  };
  const copy = async () => {
    const text = `每一轮：发请求，只读 stop_reason\n${SIGNALS.map((item) => `${item.name} → ${textOf(item.answer)}`).join("\n")}`;
    try { await navigator.clipboard.writeText(text); } catch {
      const field = document.createElement("textarea"); field.value = text; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove();
    }
    setCopied(true);
  };
  return (
    <Frame slideId="practice2" eyebrow="你来做" title="把它改对" compact>
      <div className="match">
        <div className="match-rows">
          {SIGNALS.map((item) => {
            const locked = item.id === "tool" || done;
            return <button key={item.id} type="button" disabled={locked} aria-pressed={row === item.id} className={`match-row${!locked && row === item.id ? " on" : ""}${shown[item.id] ? " set" : ""}${done || item.id === "tool" ? " right" : ""}`} onClick={() => setRow(item.id)}><code>{item.name}</code><span>{textOf(shown[item.id]) ?? "点右边，配一个动作"}</span></button>;
          })}
        </div>
        <div className="match-acts"><p>这时候该做什么？</p>{ACTIONS.map((item) => <button key={item.id} type="button" disabled={done} onClick={() => put(item.id)}>{item.text}</button>)}</div>
      </div>
      <div className="spot-foot">
        {!outcome && !revealed && <p>第一行配好了，照着配完剩下三行。</p>}
        <Reply practiceId="rewrite-loop" outcome={outcome} revealed={revealed} />
        {done ? <button type="button" className="soft-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制带走"}</button> : <button type="button" className="go-btn" onClick={check}>交给老师看</button>}
      </div>
    </Frame>
  );
}

/* ───────────── 15–17 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setOpen(range(Math.min(Math.max(step, 0), PITS.length))); }, [step]);
  return (
    <Frame slideId="verify" eyebrow="常见错误" title="三个坑，很多人踩过" tone="night">
      <div className="pits">
        {PITS.map((pit, i) => (
          <button key={pit.short} type="button" className={`pit t${i + 1}${open.includes(i) ? " open" : ""}`} aria-expanded={open.includes(i)}
            onClick={() => setOpen((all) => all.includes(i) ? all.filter((n) => n !== i) : [...all, i])}>
            <span className="pit-face front"><em>{pit.short}</em><b>“{pit.wrong}”</b><i>点开看</i></span>
            <span className="pit-face back"><em>应该这样</em><b>{pit.right}</b><span>{pit.why}</span></span>
          </button>
        ))}
      </div>
    </Frame>
  );
}

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="今天就记三句">
      <ol className="three">
        <li className="rise"><b>stop_reason</b><p>出口只看它：tool_use 继续，end_turn 结束</p></li>
        <li className={lift(step, 1)}><b>安全网</b><p>迭代上限只防失控，暗号更不能当出口</p></li>
        <li className={lift(step, 2)}><b>修判断</b><p>提前退出，去修终止判断，不去调上限</p></li>
      </ol>
      <p className={`tomorrow ${lift(step, 3)}`}><span>明天</span>到底该用一个 agent，还是上多个？</p>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide />, <GoalSlide />, <LoopSlide />, <ValuesSlide />, <BugSlide />, <MarkerSlide />, <CapSlide />, <AnySlide />, <CheckSlide />, <Check2Slide />,
  <DemoSlide />, <Demo2Slide />, <PracticeSlide />, <Practice2Slide />, <VerifySlide />, <WrapSlide />, <ClosingSlide links={LINKS} />
];
