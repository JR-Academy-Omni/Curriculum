import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ExamQuiz } from "./components/play";
import { ASKED, CALENDAR, CONTROLS, DOMAINS, EXAM_HINTS, EXAM_ITEMS, type Domain, MAILBOXES, MOCK_DAYS, OFFICIAL_LINKS, PATH_STEPS, REFUND_LOG, ROOMS, SELF_ASKS, STUDY_TIMES } from "./content";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 1 · 这门考试到底考什么. One slide per narration section, same ids and order.
// Every page shows its parts as the teacher reaches them: `step` is the index of the segment being spoken.

/** The item in focus: the teacher's in class, the learner's own pick as soon as they tap one. */
function useFocus(step: number, spoken: number) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  return [picked ?? spoken, setPicked] as const;
}

/** A row of exclusive choices (two or three round buttons). */
function Pills({ items, value, onPick, label, className = "" }: { items: string[]; value: number; onPick: (i: number) => void; label: string; className?: string }) {
  return (
    <div className={`pills01 ${className}`} role="group" aria-label={label}>
      {items.map((text, i) => <button key={text} type="button" className={i === value ? "on" : ""} aria-pressed={i === value} onClick={() => onPick(i)}>{text}</button>)}
    </div>
  );
}

const asVars = (vars: Record<string, string | number>) => vars as unknown as CSSProperties;

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "70 道题" }, { text: "120 分钟" }, { text: "720 量表分" }, { text: "7 个 domain" }, { text: "CCAR-P" }, { text: "30 天" }];

function RatingPreview() {
  return (
    <div className="preview">
      <span className="preview-title">我的自评表</span>
      {DOMAINS.map((d, i) => (
        <p key={d.no}><span>{d.short}</span><i className={`bar tone-${d.tone}`} data-level={[3, 4, 2, 3, 3, 4, 2][i]} /></p>
      ))}
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome" eyebrow={`开场 · ${DAY_LABEL}`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-result float ${step >= 3 ? "lit" : ""}`}><div className="shot preview-card"><RatingPreview /></div></div></CoverScene>}
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先把这门考试<br />看清楚</h1>
        <p className="lead cover-in">跟着老陈，看懂三个数字，算好时间，办好报名，排好一个月。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>老陈的一个月</li>
          <li>带走一张自评表</li>
        </ul>
        <div className="cover-result-phone"><div className="preview-card"><RatingPreview /></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · items：70 道题，圆点点一点 ───────────── */

function ItemsSlide() {
  const step = useStep("items");
  const [guess, setGuess] = useState<number[]>([]);
  const toggle = (i: number) => setGuess((g) => (g.includes(i) ? g.filter((x) => x !== i) : [...g, i]));
  return (
    <Frame slideId="items" eyebrow="讲解 · 第一个数字" title="70 道题，每道都当真">
      <div className="items01">
        <div className="dots01" role="group" aria-label="70 道题，点一下猜一道">
          {Array.from({ length: 70 }, (_, i) => (
            <button key={i} type="button" className={guess.includes(i) ? "guess" : ""} aria-pressed={guess.includes(i)} aria-label={`第 ${i + 1} 题`} onClick={() => toggle(i)} />
          ))}
        </div>
        <div className="facts01">
          <p className={`fact01 tone-mint ${show(step, 0)}`}><b>60</b>道计分</p>
          <p className={`fact01 tone-sunshine ${show(step, 1)}`}><b>10</b>道不计分，没有标记</p>
          <p className={`guess01 ${show(step, 2)}`}>{guess.length ? `你猜了 ${guess.length} 道，这些时间都白花了` : "点一点圆点，猜猜哪 10 道不计分"}</p>
          <p className={`kind01 ${show(step, 3)}`}><b>情景单选和多选</b>多选会写明选几个，比如选两项</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · clock：1 分 42 秒，拖滑块 ───────────── */

const CHECKPOINTS = [20, 35, 50, 70];
const AVERAGE_SECONDS = 102;

function ClockSlide() {
  const step = useStep("clock");
  const [read, setRead] = useState(50);
  const [q, setQ] = useState(35);
  const decide = Math.max(0, AVERAGE_SECONDS - read);
  const at = Math.round((q * 120) / 70);
  return (
    <Frame slideId="clock" eyebrow="讲解 · 第二个数字" title="一道题只有 1 分 42 秒">
      <div className="clock01">
        <div className={`card01 ${show(step, 0)}`}>
          <p className="cap01"><b>120 分钟 ÷ 70 道题</b>平均一道 {AVERAGE_SECONDS} 秒</p>
          <div className={`timebar01 ${show(step, 1)}`} style={asVars({ "--r": read })} aria-hidden>
            <i className="read"><span>读材料 {read} 秒</span></i>
            <i className="decide"><span>{decide >= 40 ? `做决定 ${decide} 秒` : `${decide} 秒`}</span></i>
          </div>
          <label className={`slider01 ${show(step, 2)}`}>
            <span>读材料用了几秒</span>
            <input className="range01" type="range" min={0} max={90} value={read} aria-label="读材料用了几秒" onChange={(e) => setRead(Number(e.target.value))} />
            <b>{read} 秒</b>
          </label>
        </div>
        <div className={`card01 ${show(step, 3)}`}>
          <p className="cap01"><b>看表</b>平均速度下，考到第几题，应该过去多久</p>
          <Pills className="pick01" label="考到第几题" items={CHECKPOINTS.map((n) => `第 ${n} 题`)} value={CHECKPOINTS.indexOf(q)} onPick={(i) => setQ(CHECKPOINTS[i])} />
          <p className="read01" aria-live="polite"><b>{at} 分钟</b>{q === 35 ? "题目过半，时间也过半" : q === 70 ? "整场考完" : "平均速度下的位置"}</p>
          <p className={`late01 ${show(step, 4)}`}><b>75 分钟</b>才到第 35 题，已经慢了 15 分钟，要加快</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · pace：第 35 题，75 分钟 ───────────── */

function PaceSlide() {
  return (
    <Frame slideId="pace" eyebrow="课堂提问" title="第 35 题，75 分钟">
      <div className="split">
        <ChoiceQuestion
          practiceId="pace-check"
          question={inLang("老陈做模考，做到第 35 题已过去 75 分钟。后面怎么办最合理？", "Mock exam: 75 minutes have gone by at item 35. What is the most sensible next step?")}
          options={[
            { label: inLang("前面慢是因为认真，后面保持这个速度", "Keep the same pace, since slow means careful"), outcome: "wrong:keep" },
            { label: inLang("加快读材料：先看问什么，再带着问题读", "Read faster: find the question first, then read with it in mind"), outcome: "correct" },
            { label: inLang("每题随手选一个，先把题做完", "Pick any answer so every item gets done"), outcome: "wrong:guess" },
            { label: inLang("长材料题全部放弃，只做短题", "Give up every long-material item"), outcome: "wrong:skip" }
          ]}
          rightNote="对：算清后面每题的时间，再调整读法"
          retryNote="先算一算：剩下 45 分钟，35 道题，每题多少时间？"
        />
        <div className="gauge01">
          <p className="gauge-row01"><span>已用</span><b>75 分钟</b></p>
          <p className="gauge-row01"><span>还剩</span><b>45 分钟</b></p>
          <p className="gauge-row01"><span>还有</span><b>35 道题</b></p>
          <p className="gauge-row01 ask"><span>平均每题</span><b>？</b></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · scale：720 是一条固定的线 ───────────── */

function ScaleSlide() {
  const step = useStep("scale");
  const [hard, setHard] = useState(0);
  return (
    <Frame slideId="scale" eyebrow="讲解 · 第三个数字" title="720 不是答对 72%">
      <div className="scale01">
        <div className="ruler-card01">
          <div className="ruler01">
            <i className="pass" /><i className="pin" /><b className="pin-label">720 及格</b>
          </div>
          <p className="ends01"><span>100</span><span>量表分</span><span>1000</span></p>
          <p className={`fixed01 ${show(step, 3)}`}><b>跟固定的线比</b>不跟别的考生比，也不抢名额</p>
        </div>
        <div className={`papers01 ${show(step, 1)}`}>
          <Pills className="pick01" label="哪一份卷子" items={["容易一点的卷子", "难一点的卷子"]} value={hard} onPick={setHard} />
          <div className={`line01 ${hard ? "hard" : "easy"}`}>
            <i className="you" />
            <span className="you-label"><b className={show(step, 4)}>老陈 70%</b></span>
            <i className="cut" />
            <span className="cut-label"><b>及格线</b></span>
          </div>
          <p className="said01" aria-live="polite">{hard ? "难的卷子：同样答对 70%，可能已经过线" : "容易的卷子：同样答对 70%，可能还没到线"}</p>
        </div>
        <div className={`trend01 ${show(step, 5)}`}>
          <p><b>看趋势</b>连着几套，是往上走，还是原地打转</p>
          <p><b>看弱项</b>丢分集中在哪几个领域</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · report：成绩单只做诊断 ───────────── */

const WEAK = [{ label: "Domain 6 · 7%", weight: 7 }, { label: "Domain 3 · 21%", weight: 21 }];

function ReportSlide() {
  const step = useStep("report");
  const [which, setWhich] = useState(0);
  const [pct, setPct] = useState(40);
  const items = (WEAK[which].weight * 60) / 100;
  const lost = Math.round(items * (1 - pct / 100));
  return (
    <Frame slideId="report" eyebrow="讲解 · 成绩单" title="成绩单上的百分比，只做诊断" tone="night">
      <div className="report01">
        <div className="sheet01">
          <p className="row01"><b>通过 / 不通过</b><span>成绩单上的结果</span></p>
          <p className="row01"><b>总的量表分</b><span className="decides">决定过不过，到没到 720</span></p>
          <p className="row01"><b>每个领域答对百分之几</b><span className={`only ${show(step, 1)}`}>只诊断，不判定</span></p>
        </div>
        <div className={`est01 ${show(step, 2)}`}>
          <Pills className="pick01" label="哪个领域低" items={WEAK.map((w) => w.label)} value={which} onPick={setWhich} />
          <label className="slider01">
            <span>这个领域答对</span>
            <input className="range01" type="range" min={0} max={100} step={5} value={pct} aria-label="这个领域答对百分之几" onChange={(e) => setPct(Number(e.target.value))} />
            <b>{pct}%</b>
          </label>
          <p className="out01" aria-live="polite">约占 <b>{Math.round(items)}</b> 道计分题，丢掉约 <b className={lost >= 6 ? "big" : ""}>{lost}</b> 道</p>
          <div className="blocks01" aria-hidden>
            {Array.from({ length: 60 }, (_, i) => <i key={i} className={i < lost ? "lost" : i < Math.round(items) ? "own" : ""} />)}
          </div>
        </div>
        <p className={`use01 ${show(step, 5)}`}><b>怎么用</b>先看哪个领域低，再看它的权重大不大</p>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="他真的挂了吗？">
      <div className="split">
        <ChoiceQuestion
          practiceId="domain-six"
          question={inLang("同事说：“Domain 6 我只答对了 40%，肯定挂了。”他说得对吗？", "A colleague says, \"I only got 40% in Domain 6, so I must have failed.\" Is that right?")}
          options={[
            { label: inLang("对，有一个 domain 没过线，就算挂", "Yes. One weak domain means a fail"), outcome: "wrong:fail" },
            { label: inLang("对，每个 domain 都要答对 72%", "Yes. Every domain needs 72%"), outcome: "wrong:seventy-two" },
            { label: inLang("还说不准，要看总的量表分", "Not yet known. The overall scaled score decides"), outcome: "correct" }
          ]}
          rightNote="对：过不过，只看总的量表分到没到 720"
          retryNote="看看这张成绩单，还缺哪个关键的数？"
        />
        <div className="sheet-wrap">
          <div className="score-sheet flip">
            <p className="sheet-name">同事的成绩单</p>
            <div className="sheet-total"><span>总的量表分</span><b>？</b><em>他没说</em></div>
            <div className="sheet-row weak"><span>Domain 6</span><i><u /></i><b>40%</b></div>
            <div className="sheet-row rest"><span>其他六个</span><i /><b>他也没说</b></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · weights：七根柱子 ───────────── */

function WeightsSlide() {
  const step = useStep("weights");
  const spoken = !Number.isFinite(step) ? 0 : [0, 0, 0, 0, 0, 5][step] ?? 0;
  const [now, pick] = useFocus(step, spoken);
  const lit = (i: number) => (!Number.isFinite(step) || step === 0 || step === 3 ? true : step === 1 ? i <= 3 : step === 2 ? true : step === 4 ? i <= 1 : i >= 5);
  const d = DOMAINS[now];
  return (
    <Frame slideId="weights" eyebrow="讲解 · 七个领域" title="越高的柱子，越值得花时间" tone="night">
      <div className="weights">
        <div className="bars" role="group" aria-label="七个 domain 的权重">
          {DOMAINS.map((x, i) => (
            <button key={x.no} type="button" className={`tower tone-${x.tone} w${x.weight} ${i === now ? "on" : ""} ${lit(i) ? "" : "dim"}`} aria-pressed={i === now} onClick={() => pick(i)}>
              <b>{x.weight}%</b>
              <span className="prism" aria-hidden><i className="top" /><i className="side" /></span>
              <span className="tower-name">{x.short}</span>
            </button>
          ))}
        </div>
        <div className={`domain-panel tone-${d.tone}`} aria-live="polite">
          <span className="domain-no">Domain {d.no} · {d.weight}%</span>
          <h2>{d.zh}</h2>
          <p className="domain-en">{d.en}</p>
          <p className="domain-about">{d.about}</p>
          <p className="domain-days"><b>{d.dayCount} 天</b>{d.days}</p>
        </div>
      </div>
      <p className={`ground ${show(step, 2)}`}><b>前四个</b>21 + 18 + 17 + 16 = 72%，七成多的题在这里</p>
    </Frame>
  );
}

/* ───────────── 9 · domainsA / domainsB：每个领域考什么决定 ───────────── */

function DomainRow({ d, sceneAt, step }: { d: Domain; sceneAt: number; step: number }) {
  const [tapped, setTapped] = useState(false);
  const open = tapped || step >= sceneAt + 1;
  return (
    <button type="button" className={`drow01 tone-${d.tone} ${lift(step, sceneAt)} ${open ? "open" : ""}`} aria-expanded={open} onClick={() => setTapped(true)}>
      <span className="dname01"><b>Domain {d.no} · {d.zh}<em>{d.weight}%</em></b><small>{d.en}</small></span>
      <span className="dscene01"><i>老陈的场面</i>{d.scene}</span>
      <span className="ddecide01">{open ? <><i>考的决定</i>{d.decide}</> : <span className="hint">点开，看它考什么决定</span>}</span>
    </button>
  );
}

function DomainsSlide({ slideId, title, list }: { slideId: string; title: string; list: Domain[] }) {
  const step = useStep(slideId);
  return (
    <Frame slideId={slideId} eyebrow="讲解 · 考什么决定" title={title} compact>
      <div className="deck01">
        {list.map((d, k) => <DomainRow key={d.no} d={d} sceneAt={2 * k} step={step} />)}
      </div>
    </Frame>
  );
}

const DomainsASlide = () => <DomainsSlide slideId="domainsA" title="权重最高的四个领域" list={DOMAINS.slice(0, 4)} />;
const DomainsBSlide = () => <DomainsSlide slideId="domainsB" title="权重小的三个领域" list={DOMAINS.slice(4)} />;

/* ───────────── 10 · base：Foundations 的关系 ───────────── */

function BaseSlide() {
  const step = useStep("base");
  const [mode, setMode] = useFocus(step, step >= 2 ? 1 : 0);
  return (
    <Frame slideId="base" eyebrow="讲解 · 和 Foundations 的关系" title="不强制先考，但默认你会" compact>
      <div className="base01">
        <div className="pair01">
          <p className={`${show(step, 0)} tone-mint`}><b>不强制先考</b>没有 CCAR-F 证书，一样可以报名</p>
          <p className={`${show(step, 1)} tone-sky`}><b>范围是已知前提</b>agent 循环、工具、上下文，考场不会从头讲</p>
        </div>
        <div className={`asked01 ${show(step, 2)}`}>
          <Pills className="pick01" label="哪种问法" items={["Foundations 怎么问", "Professional 怎么问"]} value={mode} onPick={setMode} />
          {ASKED.map((a) => (
            <p key={a.topic} className="ask-row01"><b>{a.topic}</b><span>{mode ? a.p : a.f}</span></p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · demo：四个选项，一个一个划掉 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [opened, setOpened] = useState<number[]>([]);
  const taught = isClassroom ? Math.max(0, Math.min(4, step - 2)) : 0;
  const isOpen = (i: number) => i < taught || opened.includes(i);
  return (
    <Frame slideId="demo" eyebrow="老师演示 · 匠人练习题" title="同一笔退款，执行了两次" compact>
      <div className="demo-grid">
        <div className="log-card">
          <p className="log-head">客服 agent 的日志</p>
          <ol>
            {REFUND_LOG.map((row, i) => (
              <li key={i} className={`${row.hot && step >= 2 ? "hot" : ""} ${i === 4 ? "bad" : ""}`}>
                <span className="log-at">{row.at}</span><code>{row.text}</code><em>{row.note}</em>
              </li>
            ))}
          </ol>
          <p className={`log-sum ${isOpen(3) ? "ok" : ""}`}>{isOpen(3) ? "带上同一个键，钱只退一次" : "钱退了两次"}</p>
        </div>
        <div className="stack">
          <p className="demo-q">Which control should be added first?<small>最该加的控制是哪个？点一个试试</small></p>
          <div className="controls">
            {CONTROLS.map((c, i) => (
              <button key={c.en} type="button" className={`control ${isOpen(i) ? (c.right ? "right" : "out") : ""}`} aria-expanded={isOpen(i)} onClick={() => setOpened((o) => (o.includes(i) ? o : [...o, i]))}>
                <b>{"ABCD"[i]}</b>
                <span><strong>{c.en}</strong><small>{c.zh}</small>{isOpen(i) && <em>{c.why}</em>}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="rule01">
          <p className="rule-line">套路：<span className="marker">找出起决定作用的那个约束，接受它的代价</span></p>
          <p className={`cost01 ${show(step, 7)}`}><b>幂等键的代价</b>记住用过的键，键由调用方生成，定好保存多久</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · idem：重试时到底发生了什么 ───────────── */

function IdemSlide() {
  const step = useStep("idem");
  const [manual, setManual] = useState(false);
  const [sent, setSent] = useState(false);
  const [retries, setRetries] = useState<("same" | "new")[]>([]);
  const [fresh, setFresh] = useState(0);
  // Until the learner touches something the page follows the teacher; after that it follows the learner.
  const sentNow = manual ? sent : step >= 1;
  const tries: ("same" | "new")[] = manual ? retries : step >= 3 ? ["same"] : [];
  const keys: string[] = sentNow ? ["K1"] : [];
  tries.forEach((t) => { if (t === "new") keys.push(`K${keys.length + 1}`); });
  const lastSame = tries.length > 0 && tries[tries.length - 1] === "same";
  const send = () => { setManual(true); setSent(true); setRetries([]); };
  const retry = () => { setManual(true); setSent(true); setRetries([...tries, fresh ? "new" : "same"]); };
  const reset = () => { setManual(true); setSent(false); setRetries([]); };
  return (
    <Frame slideId="idem" eyebrow="老师演示 · 幂等键" title="重试的时候，到底发生了什么" compact>
      <div className="idem01">
        <div className={`caller01 ${show(step, 0)}`}>
          <p className="cap01"><b>调用方</b>每次请求都带一个键</p>
          <button type="button" className="run-btn" disabled={sentNow} onClick={send}>发出退款请求，键 K1</button>
          <p className="lost01">{sentNow ? "回音丢了，等到超时" : "还没发出"}</p>
          <Pills className="pick01" label="重试用哪个键" items={["重试用同一个键", "重试换新键"]} value={fresh} onPick={setFresh} />
          <button type="button" className="ghost-btn" disabled={!sentNow} onClick={retry}>自动重试一次</button>
          <button type="button" className="link01" onClick={reset}>重来</button>
        </div>
        <div className={`ledger01 ${show(step, 1)}`}>
          <p className="cap01"><b>退款工具的记录本</b>键对应什么结果</p>
          <ul>
            {keys.length === 0 && <li className="empty">还没有记录</li>}
            {keys.map((k) => <li key={k}><code>{k}</code><span>已退款</span></li>)}
          </ul>
          <p className={`verdict01 ${lastSame ? "ok" : ""}`} aria-live="polite">
            {lastSame ? "这个键见过，直接还回第一次的结果" : tries.length ? "新键，当成新请求处理" : sentNow ? "等待重试" : ""}
          </p>
          <p className={`money01 ${keys.length > 1 ? "bad" : ""}`}>钱退出 <b>{keys.length}</b> 次</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 13 · weekend：评审会和考场 ───────────── */

function WeekendSlide() {
  const step = useStep("weekend");
  const [room, setRoom] = useFocus(step, step >= 1 ? 1 : 0);
  return (
    <Frame slideId="weekend" eyebrow="讲解 · 为什么不能突击" title="评审会上的决策，不等于考场上的" compact>
      <div className="weekend01">
        <div className="rooms01">
          <Pills className="pick01" label="在哪里做决定" items={["公司里开评审会", "考场上"]} value={room} onPick={setRoom} />
          {ROOMS.map((r) => <p key={r.label} className={`room-row01 ${room ? "exam" : ""}`}><b>{r.label}</b><span>{room ? r.exam : r.meeting}</span></p>)}
        </div>
        <div className="side-notes01">
          <p className={`tone-sky ${show(step, 3)}`}><b>官方建议</b>自己交付过一个完整方案，再反复练审阅别人做的架构图、配置和日志</p>
          <p className={`tone-mint ${show(step, 3)}`}><b>每天一件事</b>通勤路上听讲解，晚上 20 分钟做练习</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · selfscore：用 Integration 打一次分 ───────────── */

function SelfScoreSlide() {
  const step = useStep("selfscore");
  const [own, setOwn] = useState<(boolean | null)[]>([null, null, null]);
  const spoken = [true, false, false];
  const ans = (i: number): boolean | null => own[i] ?? (step >= i + 1 ? spoken[i] : null);
  const score = ans(0) === null ? null : ans(0) === false ? "1–2" : ans(1) !== true ? "3" : ans(2) !== true ? "4" : "5";
  const set = (i: number, v: boolean) => setOwn((o) => o.map((x, k) => (k === i ? v : x)));
  return (
    <Frame slideId="selfscore" eyebrow="讲解 · 自评怎么打才准" title="给老陈的 Integration 打分" compact>
      <div className="self01">
        <div className="asks01">
          {SELF_ASKS.map((a, i) => (
            <div key={a.q} className={`ask01 ${show(step, i + 1)}`}>
              <p><b>{a.q}</b><small>{a.hint}</small></p>
              <div className="yn01" role="group" aria-label={a.q}>
                <button type="button" className={ans(i) === true ? "on" : ""} aria-pressed={ans(i) === true} onClick={() => set(i, true)}>能</button>
                <button type="button" className={ans(i) === false ? "on no" : ""} aria-pressed={ans(i) === false} onClick={() => set(i, false)}>还不能</button>
              </div>
            </div>
          ))}
        </div>
        <div className="score01" aria-live="polite">
          <span>Integration</span>
          <b>{score ?? "？"}<small> 分</small></b>
          <p className={show(step, 4)}>{score === "3" ? "能做但讲不清，就是 3 分，也说明值得多花时间" : "回答三个问题，看分数怎么动"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · practice：自评表 ───────────── */

const DAYS_TO_AGAIN = 30;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("self-rating");
  const [scores, setScores] = useState<Record<number, number>>({});
  const [time, setTime] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const filled = DOMAINS.filter((d) => scores[d.no]).length;
  const ready = outcome === "correct" || revealed;
  // Weight × distance from 5: the domain where a point of improvement is worth most comes first.
  const order = [...DOMAINS].sort((a, b) => b.weight * (5 - (scores[b.no] ?? 3)) - a.weight * (5 - (scores[a.no] ?? 3)));
  const first = DOMAINS.find((d) => !scores[d.no]) ?? DOMAINS[0];

  const rate = (no: number, n: number) => setScores((s) => ({ ...s, [no]: n }));
  const check = () => {
    if (filled < DOMAINS.length) return submit("wrong:missing");
    if (!time) return submit("wrong:time");
    if (new Set(Object.values(scores)).size === 1 && outcome !== "wrong:same") return submit("wrong:same");
    submit("correct");
  };
  const copy = async () => {
    const today = new Date().toLocaleDateString("zh-CN");
    const text = [`CCAR-P 自评表 · ${today}`, ...DOMAINS.map((d) => `Domain ${d.no} ${d.zh}（${d.weight}%）：${scores[d.no] ?? "-"} 分`), `每天学习的时间：${time ?? "-"}`, `先补：${order.slice(0, 3).map((d) => d.zh).join("、")}`, `${DAYS_TO_AGAIN} 天后再填一次`].join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="给七个 domain 打个分" compact>
      <div className="rating">
        <div className="rate-list">
          <p className="rate-legend"><span><b>1</b>词都不太懂</span><span><b>3</b>碰过，讲着有点虚</span><span><b>5</b>能给同事讲半小时</span></p>
          {DOMAINS.map((d) => (
            <div key={d.no} className={`rate-row tone-${d.tone} ${scores[d.no] ? "done" : ""}`}>
              <p><b>{d.zh}</b><small>{d.ask}</small></p>
              <div className="rate-btns" role="group" aria-label={d.zh}>
                {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={n <= (scores[d.no] ?? 0) ? "on" : ""} aria-pressed={scores[d.no] === n} aria-label={`${d.zh} ${n} 分`} onClick={() => rate(d.no, n)}>{n}</button>)}
              </div>
            </div>
          ))}
        </div>
        <div className="rate-side">
          <p className="side-title">每天几点学？</p>
          <div className="times" role="group" aria-label="每天几点学">
            {STUDY_TIMES.map((t) => <button key={t} type="button" className={time === t ? "on" : ""} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}
          </div>
          {ready ? (
            <>
              <p className="side-title">先补这三个</p>
              <ol className="order">
                {order.slice(0, 3).map((d, i) => <li key={d.no} className={`tone-${d.tone} pop`}><b>{i + 1}</b><span>{d.zh}<small>{d.days} · 权重 {d.weight}%</small></span></li>)}
              </ol>
              <button type="button" className="run-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制我的自评表"}</button>
            </>
          ) : (
            <>
              <p className="rate-count"><b>{filled}</b>/ {DOMAINS.length}</p>
              <button type="button" className="run-btn" onClick={check}>排出我的顺序</button>
              {outcome && <p className="verdict wrong">{outcome === "wrong:missing" ? `还差：${first.zh}` : outcome === "wrong:time" ? "挑一个每天学习的时间" : "全一样就排不出先后，挑一个最怕被追问的调低一分"}</p>}
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 16 · register：一道门 ───────────── */

function RegisterSlide() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [box, setBox] = useState<number | null>(null);
  const spoken = isClassroom ? (step >= 3 ? MAILBOXES[3] : step >= 2 ? MAILBOXES[0] : null) : null;
  const tried = box === null ? spoken : MAILBOXES[box];
  return (
    <Frame slideId="register" eyebrow="讲解 · 报名" title="哪个邮箱推得开门？" tone="night">
      <div className="register">
        <div className="gate-side">
          <div className={`gate ${tried ? (tried.open ? "open" : "shut") : ""}`}>
            <div className="gate-in"><b>进来吧</b><span>用已登记的公司域名邮箱</span></div>
            <i className="leaf left" aria-hidden /><i className="leaf right" aria-hidden />
            <span className="gate-sign">Partner Academy</span>
          </div>
          <div className="mailboxes" role="group" aria-label="试一个邮箱">
            {MAILBOXES.map((m, i) => <button key={m.label} type="button" className={`mailbox ${tried === m ? (m.open ? "yes" : "no") : ""}`} aria-pressed={tried === m} onClick={() => setBox(i)}>{m.label}</button>)}
          </div>
          <p className="gate-note" aria-live="polite">{!tried ? "点一个邮箱，推一下试试" : tried.open ? "门开了。" : "推不开。个人邮箱注册不了。"}</p>
        </div>
        <div className="routes01">
          <p className={`why01 ${show(step, 1)}`}><b>为什么</b>只有加入 Claude 合作伙伴网络的公司，才有人在后台为你开通账号</p>
          <p className={`route01 tone-sky ${show(step, 3)}`}><b>走匠人通道</b>我们开一个匠人学院自己域名的邮箱给你</p>
          <p className={`route01 tone-mint ${show(step, 3)}`}><b>公司本来就是伙伴</b>用公司邮箱就行，不用经过我们</p>
        </div>
      </div>
      <p className={`ground ${show(step, 4)}`}><b>要等</b>域名没登记，官方写的是 7 到 10 天。今天就去办。</p>
    </Frame>
  );
}

/* ───────────── 17 · path：五步，每步卡在哪 ───────────── */

function PathSlide() {
  const step = useStep("path");
  const spoken = !Number.isFinite(step) ? 0 : step >= 0 && step <= 4 ? step : -1;
  const [now, pick] = useFocus(step, spoken);
  return (
    <Frame slideId="path" eyebrow="讲解 · 报名五步" title="五步，都由你本人来走" compact>
      <div className="path01">
        <ol className="steps01">
          {PATH_STEPS.map((s, i) => (
            <li key={s.title} className={i === now ? "on" : ""}>
              <button type="button" aria-expanded={i === now} onClick={() => pick(i)}>
                <span className="no01">{i + 1}</span>
                <span className="txt01"><b>{s.title}</b>{i === now && <small>卡在哪：{s.stuck}</small>}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="notes01">
          <p className={`fee01 ${show(step, 4)}`}><b>本人注册，本人约考，本人付费</b>官方考试费不在课程里，金额以 Pearson 结账页为准</p>
          <p className={`we01 ${show(step, 5)}`}><b>我们做的</b>解决准入，陪你走完注册、约考、进考场。不代付，也不保证通过。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 18 · plan：一个月的日历 ───────────── */

function PlanSlide() {
  const step = useStep("plan");
  const [day, setDay] = useState(1);
  const [missed, setMissed] = useState<number[]>([]);
  const toneOf = (domain: number) => DOMAINS.find((d) => d.no === domain)?.tone ?? "plain";
  const now = CALENDAR[day - 1];
  const domain = DOMAINS.find((d) => d.no === now.domain);
  const gone = missed.includes(day);
  const toggleMiss = () => setMissed((m) => (m.includes(day) ? m.filter((x) => x !== day) : [...m, day]));
  return (
    <Frame slideId="plan" eyebrow="讲解 · 一个月怎么排" title="30 天，一天一件事" compact>
      <div className="wrap-grid">
        <div className="month">
          <div className="month-days" role="group" aria-label="30 天安排">
            {CALENDAR.map((d, i) => (
              <button key={d.title} type="button" className={`day tone-${toneOf(d.domain)} ${MOCK_DAYS.includes(i + 1) ? "mock" : ""} ${missed.includes(i + 1) ? "missed" : ""} ${day === i + 1 ? "on" : ""}`} aria-pressed={day === i + 1} aria-label={`第 ${i + 1} 天 ${d.title}`} onClick={() => setDay(i + 1)}>{i + 1}</button>
            ))}
          </div>
          <p className="month-now" aria-live="polite"><b>第 {day} 天</b>{now.title}{domain && <small>{domain.zh}</small>}{MOCK_DAYS.includes(day) && <small>空出两个小时</small>}</p>
          <button type="button" className={`ghost-btn ${show(step, 2)}`} aria-pressed={gone} onClick={toggleMiss}>{gone ? "取消，我没落下" : "我落下了这一天"}</button>
        </div>
        <div className="stack">
          <p className={`plan-card01 tone-sunshine ${show(step, 1)}`}><b>第 27 天和第 29 天</b>各空出两个小时，做整套模考</p>
          <p className={`plan-card01 tone-coral ${show(step, 2)}`} aria-live="polite">{gone ? <><b>落下了第 {day} 天</b>别硬补两节，明天照常往下走，周末再回头看它</> : <><b>落下一天怎么办</b>别硬补两节，第二天接着往下走，周末再回头看</>}</p>
          <p className={`plan-card01 tone-mint ${show(step, 3)}`}><b>约考时间</b>第 30 天之后的一两周，别约在第 30 天当天</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 19 · quiz ───────────── */

function QuizSlide() {
  return (
    <Frame slideId="quiz" eyebrow="小测 · 匠人练习题" title="三道英文题，热热身" compact>
      <ExamQuiz practiceId="exam-warmup" items={EXAM_ITEMS} hints={EXAM_HINTS} />
    </Frame>
  );
}

/* ───────────── 20 · wrap：老陈的三件事 ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const recap: [string, ReactNode][] = [
    ["720 不是百分比", "过不过，只看总的量表分"],
    ["时间跟着权重走", "先 Integration，再方案设计"],
    ["账号今天就去办", "公司域名邮箱，本人约考，本人付费"]
  ];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="老陈带走的三件事">
      <div className="wrap-two01">
        <ol className="recap">
          {recap.map(([b, t], i) => <li key={b} className={lift(step, Math.min(i, 1))}><b>{b}</b>{t}</li>)}
        </ol>
        <div className="stack">
          <div className={`official ${show(step, 2)}`}>
            <span>官方原话</span>
            {OFFICIAL_LINKS.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<small>{l.from}</small></a>)}
          </div>
          <p className={`tomorrow ${show(step, 3)}`}><b>明天</b>{narration.summary.next.split(" · ")[1]}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />, <ItemsSlide key="items" />, <ClockSlide key="clock" />, <PaceSlide key="pace" />, <ScaleSlide key="scale" />,
  <ReportSlide key="report" />, <CheckSlide key="check" />, <WeightsSlide key="weights" />, <DomainsASlide key="domainsA" />, <DomainsBSlide key="domainsB" />,
  <BaseSlide key="base" />, <DemoSlide key="demo" />, <IdemSlide key="idem" />, <WeekendSlide key="weekend" />, <SelfScoreSlide key="selfscore" />,
  <PracticeSlide key="practice" />, <RegisterSlide key="register" />, <PathSlide key="path" />, <PlanSlide key="plan" />, <QuizSlide key="quiz" />, <WrapSlide key="wrap" />
];
