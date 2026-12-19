import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCards, WrapSlide, teacherReply, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { DOMAINS, MATERIALS, TEACHER_ROWS, TEACHER_WEAK } from "./content";
import { Frame, lift, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";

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
  const [at, setAt] = useState(0);
  const now = MATERIALS[at];
  return (
    <Frame slideId="material" eyebrow="题目长什么样" title="一道题，给你三件东西" compact tone="night">
      <div className="mat">
        <div className={`mat-line ${lift(step, 1)}`}><b className="mat-no s">1</b><span className="mat-name">现象</span><p key={now.id} className="pop">{now.symptom}</p></div>
        <div className={`mat-line tall ${lift(step, 2)}`}>
          <b className="mat-no y">2</b><span className="mat-name">材料</span>
          <div className="mat-view">
            <div className="mat-tabs" role="tablist">
              {MATERIALS.map((m, i) => <button key={m.id} type="button" role="tab" aria-selected={i === at} className={i === at ? "on" : ""} onClick={() => setAt(i)}>{m.tab}</button>)}
            </div>
            <pre key={now.id}>{now.code.map((row, i) => <code key={i} className={row.key ? "key" : ""}>{row.text}</code>)}</pre>
          </div>
        </div>
        <div className={`mat-line ${lift(step, 3)}`}><b className="mat-no m">3</b><span className="mat-name">问题</span><p>哪项改动，<span className="marker dark">最直接地</span>解决它？</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · rootcause：按一下，灯灭了，又亮了 ───────────── */

const PATCHES = ["调大输出上限", "多重试几次", "prompt 里加“请务必”"];

function RootCauseSlide() {
  const step = useStep("rootcause");
  const [state, setState] = useState<"red" | "calm" | "back" | "fixed">("red");
  const [tried, setTried] = useState<string[]>([]);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const patch = (name: string) => {
    window.clearTimeout(timer.current);
    setTried((list) => (list.includes(name) ? list : [...list, name]));
    setState("calm");
    timer.current = window.setTimeout(() => setState("back"), 1500);
  };
  const root = () => { window.clearTimeout(timer.current); setState("fixed"); };
  const lamp = Number.isFinite(step) && step >= 2 && state === "red" ? "fixed" : state;
  const says = { red: "回答又断了", calm: "好像好了……", back: "过一会儿，又断了", fixed: "灯灭了，没再亮" }[lamp];
  return (
    <Frame slideId="rootcause" eyebrow="难在哪里" title="四个选项都“有点用”，按按看" compact>
      <div className="lamp-grid">
        <div className="lamp-buttons">
          {PATCHES.map((name) => (
            <button key={name} type="button" className={`patch ${tried.includes(name) ? "tried" : ""}`} onClick={() => patch(name)}>{name}</button>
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

/* ───────────── 5 · map：八根柱子 ───────────── */

function MapSlide() {
  const step = useStep("map");
  const [picked, setPicked] = useState(1);
  const domain = DOMAINS[picked];
  const old = step >= 2;
  return (
    <Frame slideId="map" eyebrow="八个域" title="柱子越高，分越多" compact>
      <div className="map-top" key={domain.id}>
        <b className="map-big">{domain.weight}%</b>
        <div><h2>域 {domain.id} · {domain.zh}</h2><p>{domain.about}</p></div>
      </div>
      <div className="bars">
        {DOMAINS.map((d, i) => (
          <button key={d.id} type="button" className={`bar b${i % 5} ${i === picked ? "on" : ""}`} aria-pressed={i === picked} aria-label={`域 ${d.id} ${d.en} ${d.weight}%`} onClick={() => setPicked(i)}>
            <span className="bar-col" style={{ height: d.weight * 14 }}>
              <b>{d.weight}</b>
              {d.old && <i className={`bar-old ${old ? "show" : ""}`} style={{ height: d.old * 14 }}>旧攻略</i>}
            </span>
            <span className="bar-name">{d.short}</span>
          </button>
        ))}
      </div>
      <p className={`map-foot ${old ? "reveal on" : "reveal"}`}>老攻略说能跳的两块，现在合计 <span className="marker">8% + 10% = 18%</span></p>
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

/* ───────────── 7 · demo：老师填一遍 ───────────── */

/** Which narration line fills each row: 1 → line 1, 2 → line 2, 4 → line 3, the rest → line 4. */
const FILL_AT = [0, 1, 3, 2, 3, 3, 3, 3];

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
    <Frame slideId="demo" eyebrow="老师先填" title="一行一件真事，写不出来就空着" compact>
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
            <p className="fill-like">比如老师写的：{TEACHER_ROWS[at] || "空着，真没做过"}</p>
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
    <Frame slideId="pitfalls" eyebrow="很多人卡在这里" title="三句话，一张一张翻" tone="night" compact>
      <FlipCards slideId="pitfalls" cards={[
        { id: "vague", front: "了解 MCP，熟悉 prompt", back: "写一件事", more: "一件你能讲出细节的事" },
        { id: "skip", front: "域 3、域 7 才 8%，跳过", back: "十来道题", more: "8% + 8%，70 题里就有这么多" },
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
  <WelcomeSlide key="welcome" />, <SceneSlide key="scene" />, <MaterialSlide key="material" />, <RootCauseSlide key="rootcause" />,
  <MapSlide key="map" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <PitfallsSlide key="pitfalls" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
