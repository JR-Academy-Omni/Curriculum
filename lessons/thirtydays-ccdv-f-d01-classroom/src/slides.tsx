import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCards, WrapSlide, teacherReply, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { DOMAINS, MATERIALS, TEACHER_ROWS, TEACHER_WEAK } from "./content";
import { Frame, lift, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { Say, Stage } from "./play";

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow="开场 · 第 1 天，共 30 天"
      tone="night"
      backdrop={
        <CoverScene orbit={DOMAINS.map((d) => ({ text: d.short }))}>
          <div className="cover-case float">
            <div className="case-bubble">查到了，您的退款预计会在<i className="caret" /></div>
            <div className="case-done">✓ 已完成</div>
            <svg className="case-lens" viewBox="0 0 200 200" aria-hidden>
              <circle cx="82" cy="82" r="62" fill="rgba(255,212,59,.16)" stroke="var(--jc-sunshine)" strokeWidth="14" />
              <path d="M128 128 L182 182" stroke="var(--jc-sunshine)" strokeWidth="22" strokeLinecap="round" />
            </svg>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">考的是排查<br />不是背书</h1>
        <p className="lead cover-in">Claude Certified Developer<br />Foundations · CCDV-F</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张你自己的<b>八域自评表</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · scene：三处都看一眼 ───────────── */

const CLUES = [
  { id: "front", ask: "前端怎么说？", big: "已完成", note: "它只是以为自己完成了" },
  { id: "http", ask: "日志怎么说？", big: "HTTP 200", note: "没有报错，到这里开始猜就晚了" },
  { id: "stop", ask: "它为什么停？", big: "没有人读过", note: "代码里没读 stop_reason" }
];

function SceneSlide() {
  const { isOpen, open, step } = useOpened("scene");
  const all = CLUES.every((c, i) => isOpen(c.id, i + 1));
  return (
    <Frame slideId="scene" eyebrow="周五下午" title="机器人说了一半，前端却说“已完成”" compact>
      <div className="scene-grid">
        <div className="chat-phone rise">
          <p className="bubble me">我的退款到账了吗？</p>
          <p className="bubble bot">查到了，您的退款预计会在<i className="caret dark" /></p>
          <p className="chat-done">✓ 已完成</p>
          <p className="bubble me angry">在哪天？？</p>
        </div>
        <div className="clues">
          {CLUES.map((clue, i) => {
            const on = isOpen(clue.id, i + 1);
            return (
              <button key={clue.id} type="button" className={`clue c${i} ${on ? "on" : ""}`} aria-expanded={on} onClick={() => open(clue.id)}>
                <span className="clue-ask">{clue.ask}</span>
                {on ? <span className="clue-found"><b>{clue.big}</b><i>{clue.note}</i></span> : <span className="clue-go">点开看</span>}
              </button>
            );
          })}
        </div>
      </div>
      <p className={`scene-end ${all || (Number.isFinite(step) && step >= 4) ? "reveal on" : "reveal"}`}>先问<span className="marker">它为什么停</span>，再想怎么修</p>
    </Frame>
  );
}

/* ───────────── 3 · material：一道题 = 现象 + 材料 + 问题 ───────────── */

function MaterialSlide() {
  const step = useStep("material");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  // narration: 0 intro, 1 symptom, 2–5 the four materials, 6 the question
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.max(0, Math.min(step - 2, MATERIALS.length - 1)) : 0);
  const now = MATERIALS[at];
  return (
    <Frame slideId="material" eyebrow="题目长什么样" title="一道题，给你三样东西" compact tone="night">
      <div className="mat">
        <div className={`mat-line ${lift(step, 1)}`}><b className="mat-no s">1</b><span className="mat-name">现象</span><p key={now.id} className="pop">{now.symptom}</p></div>
        <div className={`mat-line tall ${lift(step, 2)}`}>
          <b className="mat-no y">2</b><span className="mat-name">材料</span>
          <div className="mat-view">
            <div className="mat-tabs" role="tablist">
              {MATERIALS.map((m, i) => <button key={m.id} type="button" role="tab" aria-selected={i === at} className={i === at ? "on" : ""} onClick={() => setOwn(i)}>{m.tab}</button>)}
            </div>
            <pre key={now.id}>{now.code.map((row, i) => <code key={i} className={row.key ? "key" : ""}>{row.text}</code>)}</pre>
          </div>
        </div>
        <div className={`mat-line ${lift(step, 6)}`}><b className="mat-no m">3</b><span className="mat-name">问题</span><p>哪项改动，<span className="marker dark">最直接地</span>解决它？</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · rootcause：按一下，灯灭了，又亮了 ───────────── */

const PATCHES = ["调大输出上限", "多重试几次", "prompt 里加“请务必”"];
type Lamp = "red" | "calm" | "back" | "fixed";
const LAMP_TAUGHT: Lamp[] = ["red", "calm", "back", "fixed"];

function RootCauseSlide() {
  const step = useStep("rootcause");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<Lamp | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const timer = useRef(0);
  useEffect(() => { window.clearTimeout(timer.current); setOwn(null); }, [step]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const patch = (name: string) => {
    window.clearTimeout(timer.current);
    setTried((list) => (list.includes(name) ? list : [...list, name]));
    setOwn("calm");
    timer.current = window.setTimeout(() => setOwn("back"), 1500);
  };
  const root = () => { window.clearTimeout(timer.current); setOwn("fixed"); };
  const taught = isClassroom && Number.isFinite(step);
  const lamp: Lamp = own ?? (taught ? LAMP_TAUGHT[Math.min(step, 3)] : "red");
  const wasTried = (name: string, i: number) => tried.includes(name) || (taught && step >= (i === 0 ? 1 : 2));
  const says = { red: "回答又断了", calm: "好像好了……", back: "过一会儿，又断了", fixed: "灯灭了，没再亮" }[lamp];
  return (
    <Frame slideId="rootcause" eyebrow="难在哪里" title="四个选项都“有点用”，按按看" compact>
      <div className="lamp-grid">
        <div className="lamp-buttons">
          {PATCHES.map((name, i) => (
            <button key={name} type="button" className={`patch ${wasTried(name, i) ? "tried" : ""}`} onClick={() => patch(name)}>{name}</button>
          ))}
          <button type="button" className={`patch ${lamp === "fixed" ? "root" : ""}`} onClick={root}>先找它为什么停，再改那里</button>
        </div>
        <div className={`lamp ${lamp}`} role="status">
          <span className="lamp-glow" aria-hidden />
          <span className="lamp-dome" aria-hidden />
          <span className="lamp-base" aria-hidden />
          <p>{says}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · howread：怎么读一道题 ───────────── */

const STEM_LOG = [
  { t: "23:00:00  start report-nightly  run=a1", ev: false },
  { t: "23:00:30  timeout, retry        run=a2", ev: true },
  { t: "23:01:20  run=a1  email sent", ev: true },
  { t: "23:01:34  run=a2  email sent", ev: false }
];
const HOW_STEPS = ["① 最后一句", "② 限定词", "③ 找证据", "④ 排除"];
const HOW_SAY = ["先跳到最后一句，弄清它问什么", "圈出限定词，它决定哪些办法不算数", "回到材料，找能支持答案的证据行", "每个选项都问：日志里有证据吗？"];

function HowReadSlide() {
  const step = useStep("howread");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="howread" eyebrow="读题的顺序" title="先看最后一句，再回头找证据" compact>
      <div className="hr-q">
        <p className="hr-stem">A nightly report agent now sends every report twice. The scheduler log shows:</p>
        <pre className="hr-log">{STEM_LOG.map((row) => <code key={row.t} className={at === 2 ? (row.ev ? "lit" : "dim") : ""}>{row.t}</code>)}</pre>
        <p className={`hr-ask ${at === 0 ? "on" : ""}`}>Which change <mark className={at >= 1 ? "on" : ""}>most directly</mark> stops the duplicate emails?</p>
      </div>
      <div className="hr-steps">
        {HOW_STEPS.map((name, i) => <button key={name} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setOwn(i)}>{name}</button>)}
      </div>
      <Say>{HOW_SAY[at]}</Say>
    </Frame>
  );
}

/* ───────────── 6 · options：四个选项，逐个问证据 ───────────── */

const OPTIONS = [
  { k: "A", en: "Switch to a larger model.", looks: "大模型更聪明，出错应该更少", gap: "没有一封邮件写错，是同一个 job 被调度了两次，换模型还是跑两遍" },
  { k: "B", en: "Tell the agent in the prompt to check whether the report was already sent.", looks: "让 agent 自己去重，听着很聪明", gap: "a2 启动时 a1 还没发信，没东西可查，叮嘱也不是机制" },
  { k: "C", en: "Set the scheduler timeout above the job's normal run time.", looks: "日志里 30 秒就超时重试，任务却要跑 80 秒", gap: "重试由超时触发，改它就切断源头，所以这一项对", ok: true },
  { k: "D", en: "Delete the second email each morning.", looks: "用户当天就不抱怨了", gap: "第二封信每晚照发，只是多了一份早班，根因没动" }
];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? (step >= 1 ? Math.min(step - 1, 3) : null) : null;
  const now = own ?? taught;
  const option = now === null ? null : OPTIONS[now];
  return (
    <Frame slideId="options" eyebrow="同一道题" title="每个选项为什么像对的" compact>
      <div className="op-grid">
        <div className="op-list">
          {OPTIONS.map((o, i) => (
            <button key={o.k} type="button" className={`${now === i ? "on" : ""} ${now === i && o.ok ? "yes" : ""}`} aria-pressed={now === i} onClick={() => setOwn(i)}><b>{o.k}</b><span>{o.en}</span></button>
          ))}
        </div>
        <Stage tone={option === null ? undefined : option.ok ? "good" : "warn"} className="op-stage">
          {option === null
            ? <div className="pop-in"><b>点一个选项</b><p>先问：它为什么看着像对的？</p></div>
            : <div key={now} className="pop-in"><b>{option.k} 的情况</b><p><i>{option.ok ? "证据" : "像对的地方"}</i>{option.looks}</p><p><i>{option.ok ? "结论" : "差在哪"}</i>{option.gap}</p></div>}
        </Stage>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · format：考场规矩，和多选怎么做 ───────────── */

const TILES = [
  { big: "70 题", note: "60 计分，10 不计分", tone: "g-sky" },
  { big: "120 分钟", note: "每题约 1 分 43 秒", tone: "g-coral" },
  { big: "单选 + 多选", note: "每题写明选几个", tone: "g-mint" },
  { big: "闭卷监考", note: "没有前置要求", tone: "g-sunshine" }
];
const PICKS = [
  { en: "The retry line appears 30 seconds after the start line.", ok: true, why: "支持：重试是超时触发的" },
  { en: "Run a1 finished sending after the retry had started.", ok: true, why: "支持：a1 没做完就被重跑" },
  { en: "The second email is longer than the first.", ok: false, why: "邮件长短解释不了重复" },
  { en: "The agent used a different model that night.", ok: false, why: "日志里没有这个证据" }
];

function FormatSlide() {
  const step = useStep("format");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const shown = checked || (isClassroom && step >= 4);
  const toggle = (i: number) => { if (!shown) setMine((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i])); };
  const verdict = PICKS.every((o, i) => o.ok === mine.includes(i));
  return (
    <Frame slideId="format" eyebrow="考场上的规矩" title="70 题，两个小时，闭卷" compact>
      <div className="fm-tiles">
        {TILES.map((t, i) => <div key={t.big} className={`fm-tile ${t.tone} ${lift(step, i < 2 ? i : 2, "pop")}`}><b>{t.big}</b><span>{t.note}</span></div>)}
      </div>
      <div className={`fm-drill ${lift(step, 3)}`}>
        <p className="fm-ask">Select TWO. Which lines show the retry came from the timeout?</p>
        <div className="fm-rows">
          {PICKS.map((o, i) => (
            <button key={o.en} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined}
              className={`${mine.includes(i) ? "pick" : ""} ${shown ? (o.ok ? "right" : "wrong") : ""}`} aria-pressed={mine.includes(i)} onClick={() => toggle(i)}>
              <span>{o.en}</span>{shown && <small>{o.why}</small>}
            </button>
          ))}
        </div>
        <div className="row">
          {!shown && <button type="button" className="big-btn" disabled={mine.length === 0} onClick={() => setChecked(true)}>逐项核对</button>}
          <Say>{shown ? (isClassroom || verdict ? "一项一项判，证据说了算" : "有一项判错了，对着右边的理由再看") : "每一项单独问：对不对，有证据吗"}</Say>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · map / 9 · map2：八根柱子，分两页看 ───────────── */

function useTaughtDomain(slideId: string, order: number[]) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const picked = own ?? (isClassroom && Number.isFinite(step) ? order[Math.min(step, order.length - 1)] : order[0]);
  return { step, picked, setPicked: setOwn };
}

function DomainChart({ lit, picked, setPicked, old }: { lit: number[]; picked: number; setPicked: (i: number) => void; old: boolean }) {
  const domain = DOMAINS[picked];
  return (
    <>
      <div className="hm-top" key={domain.id}>
        <b className="map-big">{domain.weight}%</b>
        <div><h2>域 {domain.id} · {domain.zh}</h2><p>{domain.about}</p><p className="hm-sees">会碰到：{domain.sees}</p></div>
      </div>
      <div className="bars hbars">
        {DOMAINS.map((d, i) => (
          <button key={d.id} type="button" className={`bar b${i % 5} ${i === picked ? "on" : ""} ${lit.includes(i) ? "" : "dim"}`} aria-pressed={i === picked} aria-label={`域 ${d.id} ${d.en} ${d.weight}%`} onClick={() => setPicked(i)}>
            <span className="bar-col" style={{ height: d.weight * 12 }}>
              <b>{d.weight}</b>
              {old && d.old && <i className="bar-old show" style={{ height: d.old * 12 }}>旧攻略</i>}
            </span>
            <span className="bar-name">{d.short}</span>
          </button>
        ))}
      </div>
    </>
  );
}

/** Domain indexes (domain id - 1), in the order the teacher talks about them. */
const MAP_ORDER = [1, 0, 5, 4];
const MAP2_ORDER = [3, 7, 2, 6];

function MapSlide() {
  const { picked, setPicked } = useTaughtDomain("map", MAP_ORDER);
  return (
    <Frame slideId="map" eyebrow="八个域，先看最重的四个" title="柱子越高，分越多" compact>
      <DomainChart lit={MAP_ORDER} picked={picked} setPicked={setPicked} old={false} />
    </Frame>
  );
}

function Map2Slide() {
  const { step, picked, setPicked } = useTaughtDomain("map2", MAP2_ORDER);
  return (
    <Frame slideId="map2" eyebrow="另外四个域" title="虚线是旧攻略，别再信它" compact>
      <DomainChart lit={MAP2_ORDER} picked={picked} setPicked={setPicked} old />
      <p className={`hm-foot ${step >= 4 ? "reveal on" : "reveal"}`}>老攻略说能跳的两块，现在合计 <span className="marker">8% + 10% = 18%</span>；Strands、LangGraph、PydanticAI 已不在考纲</p>
    </Frame>
  );
}

/* ───────────── 6 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来选" compact>
      <ExamQuestion
        practiceId="cut-off-reply"
        en="A support bot's replies sometimes stop mid-sentence, but the front end marks them complete. HTTP status is 200 and the logs show no error. Which change fixes the cause?"
        zh="客服机器人的回答有时说到一半就断，前端却标记为完成。HTTP 状态 200，日志没有报错。哪项改动修在根因上？"
        options={[
          { en: "Increase the HTTP client timeout.", zh: "把 HTTP 客户端的超时时间调长。", outcome: "wrong:timeout" },
          { en: "Resend the request whenever a reply looks too short.", zh: "回答看着太短，就自动再发一次。", outcome: "wrong:resend" },
          { en: "Wait for the real end-of-message event, then branch on stop_reason.", zh: "等真正的结束事件，再按 stop_reason 分别处理。", outcome: "correct" },
          { en: "Add \"Always give a complete answer\" to the system prompt.", zh: "在 system prompt 里写“请完整回答”。", outcome: "wrong:prompt" }
        ]}
      />
    </Frame>
  );
}

/* ───────────── 11 · plan：三十天怎么排 ───────────── */

/** Which domain each day belongs to: 0 = exam and sign-up, 1–8 = a domain, 9 = mock exams and review. */
const DAY_DOMAIN = [0, 0, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2, 5, 5, 5, 6, 6, 6, 6, 8, 8, 7, 7, 3, 3, 4, 4, 9, 9, 9, 9];
const DAY_NOTE: Record<number, string> = { 28: "模考 A", 29: "补弱", 30: "冲刺", 31: "模考 B" };
const daysOf = (sel: number) => DAY_DOMAIN.flatMap((d, i) => (d === sel ? [i + 1] : []));

function PlanSlide() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? [0, 2, 9][Math.min(step, 2)] : 0);
  const days = sel === 0 ? [] : daysOf(sel);
  const info = sel === 0 ? "点一个域，看它排在哪几天" : sel === 9
    ? "第 28 天模考 A，第 29 天补弱，第 30 天考前冲刺，模考 B 在第 31 天"
    : `域 ${sel} ${DOMAINS[sel - 1].zh}：第 ${days.join("、")} 天，共 ${days.length} 天`;
  return (
    <Frame slideId="plan" eyebrow="30 天的排法" title="每个域，排在哪几天" compact>
      <div className="pl-chips">
        {DOMAINS.map((d) => <button key={d.id} type="button" className={sel === d.id ? "on" : ""} aria-pressed={sel === d.id} onClick={() => setOwn(sel === d.id ? 0 : d.id)}>域 {d.id}</button>)}
        <button type="button" className={sel === 9 ? "on" : ""} aria-pressed={sel === 9} onClick={() => setOwn(sel === 9 ? 0 : 9)}>模考</button>
      </div>
      <div className="pl-cal">
        {DAY_DOMAIN.map((dom, i) => {
          const tone = dom >= 1 && dom <= 8 ? `pl-t${(dom - 1) % 5}` : dom === 9 ? "pl-mock" : "pl-over";
          return <div key={i} className={`pl-day ${tone} ${sel === 0 ? "" : sel === dom ? "on" : "dim"}`}><b>{i + 1}</b>{DAY_NOTE[i + 1] && <small>{DAY_NOTE[i + 1]}</small>}</div>;
        })}
      </div>
      <Say>{info}</Say>
    </Frame>
  );
}

/* ───────────── 7 · demo：老师填一遍 ───────────── */

/** Which narration segment fills each row; the blank rows (Eval, Security) are left empty at segment 3. */
const FILL_AT = [0, 1, 2, 3, 2, 2, 3, 2];

function DemoRow({ index, step }: { index: number; step: number }) {
  const at = FILL_AT[index];
  const text = TEACHER_ROWS[index];
  const typed = useTypewriter(text, step === at, step > at, 1);
  const circled = TEACHER_WEAK.includes(index) && step >= 3;
  return (
    <li className={`sheet-row ${circled ? "weak" : ""}`}>
      <b>{index + 1}</b><span className="sheet-name">{DOMAINS[index].short}</span>
      <p className={text ? "" : "blank"}>{text ? typed : step >= at ? "空着" : ""}</p>
    </li>
  );
}

function DemoSlide() {
  const step = useStep("demo");
  return (
    <Frame slideId="demo" eyebrow="替小林填" title="一行一件真事，写不出来就空着" compact>
      <ol className="sheet rise">{DOMAINS.map((d, i) => <DemoRow key={d.id} index={i} step={step} />)}</ol>
      <p className={`sheet-foot ${step >= 4 ? "reveal on" : "reveal"}`}>最有用的，是<span className="marker">写不出来的那几行</span></p>
    </Frame>
  );
}

/* ───────────── 8 · practice：一个域一个域填，再圈三个 ───────────── */

const VAGUE = /^(我)?(比较|大概|基本|有点)?(了解|熟悉|知道|懂|会|掌握|学过|看过|用过)/;
const tooVague = (text: string) => VAGUE.test(text.trim()) && text.trim().length < 14;
const UNTOUCHED = "没碰过";

function PracticeSlide() {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit } = usePractice("self-assessment");
  const [rows, setRows] = useState<string[]>(() => DOMAINS.map(() => ""));
  const [at, setAt] = useState(0);
  const [draft, setDraft] = useState("");
  const [weak, setWeak] = useState<number[]>([]);
  const [vague, setVague] = useState(false);
  const done = outcome === "correct" || revealed;
  const teacher = revealed && outcome !== "correct";

  const go = (index: number, list = rows) => { setAt(index); setDraft(list[index] === UNTOUCHED ? "" : list[index]); setVague(false); };
  const save = (value: string) => {
    if (value !== UNTOUCHED && tooVague(value)) { setVague(true); submit("wrong:vague"); return; }
    const next = rows.map((row, i) => (i === at ? value : row));
    setRows(next);
    const empty = next.findIndex((row) => !row);
    if (empty >= 0) go(empty, next); else setAt(-1);
  };
  const mark = (index: number) => setWeak((list) => (list.includes(index) ? list.filter((i) => i !== index) : list.length < 3 ? [...list, index] : list));
  const shownRows = teacher ? TEACHER_ROWS.map((row) => row || UNTOUCHED) : rows;
  const shownWeak = teacher ? TEACHER_WEAK : weak;
  const asText = ["CCDV-F 八域自评表", ...DOMAINS.map((d, i) => `${shownWeak.includes(i) ? "◎ " : ""}域 ${d.id} ${d.en}（${d.weight}%）：${shownRows[i]}`), `最弱的三个域：${shownWeak.map((i) => `域 ${DOMAINS[i].id}`).join("、")}`].join("\n");

  if (at >= 0 && !teacher) {
    const domain = DOMAINS[at];
    return (
      <Frame slideId="practice" eyebrow="你来做" title={`第 ${domain.id} 个，共 8 个`} compact>
        <div className="fill">
          <div className="fill-dots">
            {DOMAINS.map((d, i) => <button key={d.id} type="button" className={`${i === at ? "on" : ""} ${rows[i] ? "ok" : ""}`} aria-label={`域 ${d.id}`} onClick={() => go(i)}>{rows[i] && i !== at ? "✓" : d.id}</button>)}
          </div>
          <div className="fill-card" key={domain.id}>
            <h2>{domain.zh}<em>{domain.weight}%</em></h2>
            <label htmlFor="real-thing">{domain.ask}</label>
            <p className="fill-like">比如小林写的：{TEACHER_ROWS[at] || "空着，真没做过"}</p>
            <textarea id="real-thing" rows={2} value={draft} placeholder="写一件真做过的事" onChange={(e) => { setDraft(e.target.value); setVague(false); }} />
            <div className="row">
              <button type="button" className="big-btn" disabled={!draft.trim()} onClick={() => save(draft.trim())}>写好了</button>
              <button type="button" className="big-btn ghost" onClick={() => save(UNTOUCHED)}>没碰过</button>
              {vague && <p className="fill-hint" role="status">{isClassroom ? "太虚了，换成一件讲得出细节的事" : teacherReply("self-assessment", "wrong:vague")}</p>}
            </div>
          </div>
        </div>
      </Frame>
    );
  }

  return (
    <Frame slideId="practice" eyebrow="你来做" title={done ? "你的八域自评表" : `圈出最没底的三个（${weak.length} / 3）`} compact>
      <div className="sheet pick">
        {DOMAINS.map((d, i) => (
          <button key={d.id} type="button" className={`sheet-row ${shownWeak.includes(i) ? "weak" : ""}`} aria-pressed={shownWeak.includes(i)} disabled={done} onClick={() => mark(i)}>
            <b>{d.id}</b><span className="sheet-name">{d.short}</span><p className={shownRows[i] === UNTOUCHED ? "blank" : ""}>{shownRows[i]}</p>
          </button>
        ))}
      </div>
      <div className="row sheet-actions">
        {!done && <button type="button" className="big-btn" disabled={weak.length !== 3} onClick={() => submit("correct")}>就这三个</button>}
        {!done && <button type="button" className="big-btn ghost" onClick={() => go(0)}>回去改</button>}
        {done && <CopyButton text={asText} label="复制我的自评表" />}
        {done && <p className="reply right" role="status">{isClassroom ? "存好它，第 28 天模考后拿出来对" : teacherReply("self-assessment", teacher ? "revealed" : "correct")}</p>}
      </div>
    </Frame>
  );
}

/* ───────────── 9 · pitfalls ───────────── */

function PitfallsSlide() {
  return (
    <Frame slideId="pitfalls" eyebrow="很多人卡在这里" title="听着有道理的三种想法" tone="night" compact>
      <FlipCards slideId="pitfalls" cards={[
        { id: "vague", front: "了解 MCP，熟悉 prompt", back: "没有细节", more: "写一件你能讲出细节的事" },
        { id: "skip", front: "域 3、域 7 才 8%，跳过", back: "十道上下", more: "8% + 8%，按 70 题粗算" },
        { id: "percent", front: "720 分，就是答对 72%", back: "量表分", more: "范围 100 到 1000，明天细讲" }
      ]} />
    </Frame>
  );
}

/* ───────────── 10 · wrap ───────────── */

const wrap = (
  <WrapSlide key="wrap" big={["排查", "18%", "3 个"]} links={[
    { name: "What is the Claude Platform?", from: "Claude Academy", note: "6 分钟", url: "https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform" },
    { name: "认证常见问题", from: "Anthropic Partner Academy", note: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SceneSlide key="scene" />, <MaterialSlide key="material" />, <RootCauseSlide key="rootcause" />, <HowReadSlide key="howread" />, <OptionsSlide key="options" />, <FormatSlide key="format" />,
  <MapSlide key="map" />, <Map2Slide key="map2" />, <CheckSlide key="check" />, <PlanSlide key="plan" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <PitfallsSlide key="pitfalls" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
