import { useMemo, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCard, TeacherReply, WrapBody, useSaved } from "./components/cert";
import CoverScene from "./components/CoverScene";
import { DOMAINS, LIVED, READ, STATES, TOPIC_COUNT, type Mark, weakest } from "./content";
import { DAY_LABEL, Frame, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The part the teacher is on, or the one the learner tapped. Opened on its own, it starts at the first. */
function useFollow(step: number, last: number): [number, (n: number) => void] {
  const { isClassroom } = useLesson();
  const spoken = !isClassroom ? 0 : Math.max(0, Math.min(last, step));
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  return [tap && tap.step === step ? tap.at : spoken, (at) => setTap({ at, step })];
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "拆 agent" }, { text: "评估门禁" }, { text: "三条告警" }, { text: "事故复盘" }, { text: "红队演练" }, { text: "降级阶梯" }];
const PLAN = [
  { days: "1–3", text: "看清考试，办好报名" },
  { days: "4–27", text: "八个域，一个一个过" },
  { days: "28–30", text: "评审、模考、冲刺" }
];

function NightPhone() {
  return (
    <div className="lock" aria-label="凌晨两点的手机告警">
      <span className="lock-time">02:13</span>
      <div className="lock-card hot"><b>工单助手告警</b><span>429 错误 0.3% → 4%</span></div>
      <div className="lock-card"><b>本月账单</b><span>比上个月翻了一倍</span></div>
      <div className="lock-card"><b>质量抽检</b><span>回复悄悄变短了</span></div>
      <span className="lock-ask">谁来查？</span>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow={`${DAY_LABEL} · 约 ${narration.durationMin} 分钟`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-phone float ${step >= 1 ? "lit" : ""}`}><NightPhone /></div></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">这张证考的<br />是上线以后</h1>
        <p className="lead cover-in">Claude Certified Developer – Professional</p>
        <ol className={`plan ${lift(step, 2)}`}>
          {PLAN.map((item, i) => <li key={item.days} className={`plan-${i}`}><b>{item.days}<small>天</small></b><span>{item.text}</span></li>)}
        </ol>
        <p className={`cover-line ${show(step, 3)}`}>三十天，攒出一本你自己的<strong>上线后运行手册</strong></p>
        <div className="cover-phone-flat"><NightPhone /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：F 和 P ───────────── */

const VERSUS = [
  { tab: "主轴", f: "把应用做出来", fs: "Messages API、工具、提示词、Claude Code", p: "把应用运行好", ps: "可靠性、可观测性、评估门禁、成本、护栏" },
  { tab: "评估", f: "会设计一套评估", fs: "知道该测什么、怎么测", p: "评估拦得住坏发布", ps: "评审模型对着人工标注校准过" },
  { tab: "安全", f: "知道注入是什么", fs: "密钥别写死在代码里", p: "护栏一层一层搭", ps: "做红队演练，每个 agent 都有身份和审计" },
  { tab: "Claude Code", f: "会用、会配", fs: "自己一个人用得顺手", p: "带一队 agent", ps: "没人盯着也跑得稳，全组织统一配置" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const [at, pick] = useFollow(step, VERSUS.length - 1);
  const row = VERSUS[at];
  return (
    <Frame slideId="idea" eyebrow="两级认证" title="F 问你会不会做，P 问你扛不扛得住">
      <div className="tabs" role="group" aria-label="对比哪一项">
        {VERSUS.map((item, i) => <button key={item.tab} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{item.tab}</button>)}
      </div>
      <div className="versus">
        <section className="vs-f" key={`f${at}`}><span className="vs-tag">Foundations</span><strong>{row.f}</strong><p>{row.fs}</p></section>
        <section className="vs-p" key={`p${at}`}><span className="vs-tag">Professional</span><strong>{row.p}</strong><p>{row.ps}</p></section>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · who ───────────── */

function WhoSlide() {
  const step = useStep("who");
  return (
    <Frame slideId="who" eyebrow="谁适合考" title="我够格考吗？翻开这三张">
      <div className="turns three">
        <FlipCard tone="sky" taught={step >= 1} front={<strong>要先考 <br />F 吗？</strong>} back={<><strong>不强制</strong><span>但 F 的范围是已知前提，题目会直接用。第 3 天带你补</span></>} />
        <FlipCard tone="sunshine" taught={step >= 2} front={<strong>什么经验<br />才算数？</strong>} back={<><strong>上过线的 agent</strong><span>至少一个，会用工具，跑在生产环境。聊天机器人和摘要器不算</span></>} />
        <FlipCard tone="mint" taught={step >= 3} front={<strong>证书<br />管多久？</strong>} back={<><strong>12 个月</strong><span>到期前做一次免费、不监考的评估就能续。过期要全价重考</span></>} />
      </div>
      <p className={`foot-line ${show(step, 4)}`}>考试费由你本人在 <span className="marker">Pearson 结账时</span>付，不在这 30 天课程里</p>
    </Frame>
  );
}

/* ───────────── 4 · steps：70 道题的墙 ───────────── */

const FACTS = [
  { big: "120", unit: "分钟", text: "线上监考，或去 Pearson 考场" },
  { big: "单选 + 多选", unit: "", text: "每道都写明要选几个" },
  { big: "英文 / 日文", unit: "", text: "没有中文版，从今天起读英文题" }
];

function StepsSlide() {
  const step = useStep("steps");
  const [opened, setOpened] = useState<number[]>([]);
  const last = opened[opened.length - 1];
  return (
    <Frame slideId="steps" eyebrow="考试长什么样" title="70 道题，有 10 道不计分，还不告诉你" tone="night">
      <div className="wall-page">
        <div>
          <div className="wall" role="group" aria-label="70 道题">
            {Array.from({ length: 70 }, (_, i) => (
              <button key={i} type="button" className={opened.includes(i) ? "open" : ""} aria-label={`第 ${i + 1} 题`} onClick={() => setOpened((list) => [...list.filter((n) => n !== i), i])}>{opened.includes(i) ? "?" : i + 1}</button>
            ))}
          </div>
          <p className="wall-say" role="status">{last === undefined ? "点几块试试：哪 10 道不计分？" : `第 ${last + 1} 题计分吗？没有标记，看不出来。所以每道都认真做`}</p>
        </div>
        <ul className="wall-facts">
          {FACTS.map((fact, i) => <li key={fact.big} className={show(step, i === 2 ? 3 : 2)}><strong>{fact.big}{fact.unit && <small>{fact.unit}</small>}</strong><span>{fact.text}</span></li>)}
        </ul>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · score ───────────── */

function ScoreSlide() {
  const step = useStep("score");
  const [score, setScore] = useState(640);
  const pass = score >= 720;
  const at = (n: number) => `${((n - 100) / 900) * 100}%`;
  return (
    <Frame slideId="score" eyebrow="怎么算过" title="720 不是 72%">
      <div className={`meter ${pass ? "pass" : ""}`}>
        <p className="meter-now"><b>{score}</b><span>{pass ? "通过" : "还没过线"}</span></p>
        <div className="meter-track">
          <i className="meter-fill" style={{ width: at(score) }} />
          <i className="meter-line" style={{ left: at(720) }}><em>720</em></i>
          <input type="range" min={100} max={1000} step={5} value={score} aria-label="总量表分" onChange={(e) => setScore(Number(e.target.value))} />
        </div>
        <div className="meter-ends"><span>100</span><span>拖一拖：从 100 到 1000 的量表</span><span>1000</span></div>
      </div>
      <div className="score-notes">
        <p className={show(step, 1)}><strong>对着一条固定的线</strong>专家研究定出来的，不跟别人比。官方没公布怎么换算成答对几题</p>
        <p className={show(step, 2)}><strong>各域百分比像体检报告</strong>告诉你哪里弱，不决定过没过。通过只看总分</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="考考你" title="同事慌了，你怎么回他？" compact>
      <div className="check-page">
        <ExamQuestion practiceId="score-report"
          en="A colleague passed CCDV-P with a scaled score of 735. The score report shows only 48% correct for one domain. What should you tell them?"
          zh="同事以量表分 735 通过了 CCDV-P，成绩单上有一个域只答对 48%。你该怎么跟他说？"
          options={[
            { en: "The result is invalid, because every domain must reach 72%.", zh: "成绩无效，每个域都要到 72%。", outcome: "wrong:every-domain" },
            { en: "Domain percentages are diagnostic only; the total scaled score decides the pass.", zh: "各域百分比只作诊断，过不过看总量表分。", outcome: "correct" },
            { en: "Retake just that domain within 14 days to keep the certificate.", zh: "14 天内只重考这一个域，才能保住证书。", outcome: "wrong:one-domain" },
            { en: "The unscored questions were all in that domain, so the result will be corrected later.", zh: "不计分的题都在那个域，之后会更正成绩。", outcome: "wrong:unscored" }
          ]} />
        <aside className="report" aria-label="同事的成绩单">
          <span>总量表分</span><strong>735</strong><em>PASS</em>
          <div><span>其中一个域</span><b>48%</b><i><u /></i></div>
        </aside>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · demo：时间 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const [minutes, setMinutes] = useState(5);
  const eaten = (minutes * 60) / (7200 / 70);
  return (
    <Frame slideId="demo" eyebrow="老师算笔账" title="一道题卡 5 分钟，赔进去三道">
      <div className="time-page">
        <div className="sums">
          <p><span>120 分钟 ÷ 70 题</span><strong>1 分 43 秒</strong><small>平均每题</small></p>
          <p className={show(step, 2)}><span>每题 90 秒 × 70 题</span><strong>105 分钟</strong><small>还剩 15 分钟回头看标记题</small></p>
        </div>
        <div className={`eat ${show(step, 1)}`}>
          <p className="eat-now">卡住 <b>{minutes}</b> 分钟</p>
          <input type="range" min={1} max={10} value={minutes} aria-label="卡在一道题上的分钟数" onChange={(e) => setMinutes(Number(e.target.value))} />
          <div className="eat-cards" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => <i key={i}><u style={{ height: `${Math.max(0, Math.min(1, eaten - i)) * 100}%` }} /><em>Q</em></i>)}
          </div>
          <p className="eat-say">够平均做 <b>{eaten.toFixed(1)}</b> 道题</p>
        </div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>读两遍没头绪：<span className="marker">先选一个，做标记，往后走</span></p>
    </Frame>
  );
}

/* ───────────── 8 · read：第一眼 ───────────── */

const LOOKS = [
  { key: "ask", name: "它问什么", say: "问的是第一步做什么，不是怎么彻底修好" },
  { key: "pick", name: "选几个", say: "写得明明白白：选一个" },
  { key: "clue", name: "线索在哪", say: "最近的变更、指标、反馈，根因就藏在这几处" }
] as const;
const STEM: { text: string; key?: (typeof LOOKS)[number]["key"] }[] = [
  { text: "It is " }, { text: "day two of a canary release", key: "clue" }, { text: ". The ticket assistant's " }, { text: "429 error rate has risen from 0.3% to 4%", key: "clue" },
  { text: ", and reviewers report that its " }, { text: "replies are getting shorter", key: "clue" }, { text: ". What should the on-call engineer " }, { text: "do first", key: "ask" }, { text: "? " }, { text: "(Select one.)", key: "pick" }
];

function ReadSlide() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? Math.min(step, 3) - 1 : -1;
  const look = LOOKS[at];
  return (
    <Frame slideId="read" eyebrow="读题第一眼" title="先别看选项，先找三样东西">
      <p className={`stem ${look ? `look-${look.key}` : ""}`} lang="en">{STEM.map((part) => <span key={part.text} className={part.key ? `k-${part.key}` : undefined}>{part.text}</span>)}</p>
      <div className="looks" role="group" aria-label="三样东西">
        {LOOKS.map((item, i) => <button key={item.key} type="button" className={`look-btn b-${item.key} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}><b>{i + 1}</b>{item.name}</button>)}
      </div>
      <p className="look-say" role="status">{look ? look.say : "点上面三个按钮，看看它们藏在题干的哪里"}</p>
    </Frame>
  );
}

/* ───────────── 9 · practice：25 个考点 ───────────── */

type Marks = Record<string, Mark>;
/** The two rows the teacher filled while explaining. */
const TEACHER: Marks = { "2.1": "lived", "7.2": "read" };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("self-check");
  const { isClassroom } = useLesson();
  const [marks, setMarks] = useSaved<Marks>("ccdv-p:self-check", {});
  const [why, setWhy] = useSaved<string>("ccdv-p:self-check-why", "");
  const [open, setOpen] = useState(0);
  const [result, setResult] = useState(false);
  const [proved, setProved] = useState(false);
  const count = Object.keys(marks).length;
  const lived = Object.values(marks).filter((mark) => mark === "lived").length;
  const weak = useMemo(() => weakest(marks), [marks]);
  const filled = (d: (typeof DOMAINS)[number]) => d.topics.filter((topic) => marks[topic.id]).length;

  const set = (id: string, mark: Mark) => {
    const next = { ...marks, [id]: mark };
    setMarks(next);
    const domain = DOMAINS[open];
    if (!marks[id] && domain.topics.every((topic) => next[topic.id])) {
      const todo = DOMAINS.findIndex((d) => d.topics.some((topic) => !next[topic.id]));
      if (todo >= 0) window.setTimeout(() => setOpen(todo), 450);
    }
  };
  const finish = () => {
    if (count === TOPIC_COUNT) { setResult(true); return; }
    setOpen(DOMAINS.findIndex((d) => filled(d) < d.topics.length));
    submit("wrong:blank");
  };

  if (revealed && outcome !== "correct") {
    return (
      <Frame slideId="practice" eyebrow="你来做" title="老师填好的两行" compact>
        <div className="filled">
          {DOMAINS.flatMap((d) => d.topics).filter((topic) => TEACHER[topic.id]).map((topic) => (
            <article key={topic.id}><p><strong>{topic.zh}</strong><span lang="en">{topic.en}</span></p><b className={`mark-${TEACHER[topic.id]}`}>{STATES.find((s) => s.id === TEACHER[topic.id])!.label}</b>
              <em>{topic.id === "2.1" ? LIVED : READ}</em></article>
          ))}
        </div>
      </Frame>
    );
  }
  if (result) {
    const copy = [`CCDV-P 25 个考点自评`, ...DOMAINS.flatMap((d, i) => [`\n域 ${i + 1} ${d.zh}`, ...d.topics.map((t) => `- ${t.en}（${t.zh}）：${STATES.find((s) => s.id === marks[t.id])!.label}`)]), `\n最弱的两个域：${weak.map((d) => d.zh).join("、")}`, `为什么弱：${why}`].join("\n");
    const ready = (lived === 0 || proved) && why.trim().length > 0;
    return (
      <Frame slideId="practice" eyebrow="你来做" title="后面 29 天，先往这两个域使劲" compact>
        <div className="weak-page">
          <div className="weak">
            {weak.map((d) => <article key={d.zh}><small>域 {DOMAINS.indexOf(d) + 1} · 占 {d.weight}%</small><strong>{d.zh}</strong><span>没接触过 {d.topics.filter((t) => marks[t.id] === "new").length} 条，读过没做过 {d.topics.filter((t) => marks[t.id] === "read").length} 条</span></article>)}
          </div>
          <div className="weak-ask">
            {lived > 0 && (
              <div className="prove"><p>标了“线上做过”的 {lived} 条，说得出是哪个系统、哪一次吗？</p>
                <div><button type="button" className={`ghost-btn ${proved ? "on" : ""}`} aria-pressed={proved} onClick={() => setProved(true)}>都说得出</button>
                  <button type="button" className="ghost-btn" disabled={outcome === "correct"} onClick={() => { setProved(false); setResult(false); setOpen(DOMAINS.findIndex((d) => d.topics.some((t) => marks[t.id] === "lived"))); submit("wrong:proof"); }}>有说不出的，回去改</button></div></div>
            )}
            <label className="why"><span>写一句：为什么我觉得它弱？</span><input value={why} maxLength={80} placeholder="比如：告警都是别人配的，我没写过规则" onChange={(e) => setWhy(e.target.value)} /></label>
            {outcome === "correct"
              ? <div className="done-row"><CopyButton text={copy} label="复制我的自评表" /><button type="button" className="ghost-btn" onClick={() => setResult(false)}>回去看看表</button></div>
              : <div className="done-row"><button type="button" className="big-btn" disabled={!ready} onClick={() => submit("correct")}>就是这两个，存好</button><button type="button" className="ghost-btn" onClick={() => setResult(false)}>回去改表</button></div>}
            <TeacherReply practiceId="self-check" outcome={outcome === "correct" ? outcome : null} />
          </div>
        </div>
      </Frame>
    );
  }
  const domain = DOMAINS[open];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="25 个考点，老老实实点一遍" compact>
      <div className="board">
        <nav className="board-nav" aria-label="八个域">
          {DOMAINS.map((d, i) => (
            <button key={d.zh} type="button" className={`${i === open ? "on" : ""} ${filled(d) === d.topics.length ? "full" : ""}`} aria-current={i === open ? "step" : undefined} onClick={() => setOpen(i)}>
              <b>{filled(d) === d.topics.length ? "✓" : i + 1}</b><span>{d.zh}</span><small>{filled(d)}/{d.topics.length}</small>
            </button>
          ))}
        </nav>
        <section className="board-main" key={open}>
          {domain.topics.map((topic) => (
            <article key={topic.id} className={marks[topic.id] ? `is-${marks[topic.id]}` : ""}>
              <p><strong>{topic.zh}</strong><span lang="en">{topic.en}</span></p>
              <div role="group" aria-label={topic.zh}>
                {STATES.map((state) => <button key={state.id} type="button" className={`m-${state.id} ${marks[topic.id] === state.id ? "on" : ""}`} aria-pressed={marks[topic.id] === state.id} onClick={() => set(topic.id, state.id)}>{state.label}</button>)}
              </div>
            </article>
          ))}
        </section>
      </div>
      <div className="board-foot">
        {!isClassroom && (outcome === "wrong:proof" || (outcome === "wrong:blank" && count < TOPIC_COUNT)) ? <TeacherReply practiceId="self-check" outcome={outcome} /> : <div className="board-bar"><i style={{ width: `${(count / TOPIC_COUNT) * 100}%` }} /></div>}<span>{count} / {TOPIC_COUNT}</span>
        <button type="button" className="big-btn" onClick={finish}>圈出我最弱的两个域</button>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="这四句话，听着都挺有道理" tone="night">
      <div className="turns four">
        <FlipCard tone="coral" taught={step >= 0} front={<strong>“720 分，我得对 72%”</strong>} back={<><strong>别算了</strong><span>官方没公布换算。把每个域练扎实才有用</span></>} />
        <FlipCard tone="sky" taught={step >= 1} front={<strong>“文档我读过，算做过”</strong>} back={<><strong>拿得出来吗</strong><span>配置、日志、告警规则，有一样才算线上做过</span></>} />
        <FlipCard tone="sunshine" taught={step >= 2} front={<strong>“先考下 F，再考 P”</strong>} back={<><strong>不用等</strong><span>官方没有强制前置。F 的内容第 3 天补</span></>} />
        <FlipCard tone="mint" taught={step >= 3} front={<strong>“难题跳过，反正不计分”</strong>} back={<><strong>你分不出来</strong><span>跳掉的可能正好计分。先选、标记、往后走</span></>} />
      </div>
    </Frame>
  );
}

/* ───────────── 11 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="今天就带走这三句">
      <WrapBody taught={step >= 1} links={[
        { kind: "官方页面", title: "认证常见问题", note: "看看官方怎么介绍这几张证", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
        { kind: "推荐观看", title: "Building the future of agentic infrastructure", note: "Anthropic 官方 YouTube，16 分钟，有空再看", url: "https://www.youtube.com/watch?v=ksfm6jeTg3Q" }
      ]} />
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />, <IdeaSlide key="idea" />, <WhoSlide key="who" />, <StepsSlide key="steps" />, <ScoreSlide key="score" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <ReadSlide key="read" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
