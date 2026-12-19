import { type CSSProperties, useState } from "react";

// Day 1 · 考试地图. One page per narration section, in the same order.

import { DOMAINS, ExamQuestion, FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import CoverScene from "./components/CoverScene";
import { parallax } from "./components/kit";
import { CopyButton, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 1 · 封面 ───────────── */

function ExamTicket() {
  return (
    <div className="ticket">
      <p className="ticket-code">CCAO-F</p>
      <div className="ticket-facts">
        <span><strong>70</strong>道题</span>
        <span><strong>120</strong>分钟</span>
        <span><strong>720</strong>分及格</span>
      </div>
      <p className="ticket-foot">不考写代码，考工作里的判断</p>
    </div>
  );
}

function Welcome() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="Day 1" tone="night" backdrop={
      <CoverScene orbit={DOMAINS.map((d) => ({ text: d.short }))}>
        <div className="cover-result"><ExamTicket /></div>
      </CoverScene>
    }>
      <div className="cover-copy" {...parallax}>
        <h1 className="hero-title cover-in">考试地图</h1>
        <p className="lead">先看清它考什么，<br />今天就把报名启动</p>
        <ul className={`haul ${show(step, 2)}`}>
          <li><b>1</b>六个域的自评表</li>
          <li><b>2</b>日历上的目标日期</li>
          <li><b>3</b>发给匠人的开通消息</li>
        </ul>
        <div className="cover-result-phone"><ExamTicket /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · 六个域 ───────────── */

const PLAIN = [
  { what: "把需求说清楚：要什么、给谁看、有什么限制。", ask: "拿回来的全是套话，第一步该补什么？" },
  { what: "答案到手以后，判断它靠不靠谱，先查哪里。", ask: "读着很顺的一段话，你凭什么敢用？" },
  { what: "普通对话、Project、研究功能，挑对的那个来用。", ask: "这件事该开新对话，还是放进 Project？" },
  { what: "哪一步交给 Claude，哪一步必须留给人。", ask: "检查点该放在第几步？" },
  { what: "资料怎么放，说明怎么写，答歪了怎么查。", ask: "资料越堆越多，先清理什么？" },
  { what: "哪些数据能给它，哪些事不该让它做决定。", ask: "这份名单，能不能直接贴进去？" }
];

function DomainMap() {
  const step = useStep("map");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const [pair, setPair] = useState(false);
  const taught = isClassroom && picked === null ? ({ 1: 1, 2: 0 } as Record<number, number>)[step] ?? null : null;
  const duo = pair || (isClassroom && picked === null && step === 3);
  const selected = picked ?? taught ?? 1;
  const lit = (i: number) => (duo ? i === 1 || i === 5 : i === selected);
  const domain = DOMAINS[selected];
  return (
    <Frame slideId="map" eyebrow="六个域" title="柱子越高，占分越多" tone="night">
      <div className="map">
        <div className="bars" role="group" aria-label="六个域的权重">
          {DOMAINS.map((d, i) => (
            <button key={d.no} type="button" className={`bar tint-${d.tint}${lit(i) ? " lit" : ""}`} aria-pressed={lit(i)}
              style={{ "--w": d.weight } as CSSProperties} onClick={() => { setPair(false); setPicked(i); }}>
              <strong>{d.weight}<small>%</small></strong>
              <span className="column"><i /></span>
              <em>域 {d.no}<br />{d.short}</em>
            </button>
          ))}
        </div>
        <div className="map-side" aria-live="polite">
          {duo ? (
            <>
              <p className="map-big">37%</p>
              <h2>评估输出 + 负责任用</h2>
              <p>写提示所在的域 1 只有 15%。这门考试更在意：Claude 答完之后，你做了什么。</p>
            </>
          ) : (
            <>
              <p className="map-big">{domain.weight}%</p>
              <h2>{domain.full}</h2>
              <p>{PLAIN[selected].what}</p>
              <p className="map-ask">{PLAIN[selected].ask}</p>
            </>
          )}
          <button type="button" className="run-btn" onClick={() => { setPicked(selected); setPair(!duo); }}>{duo ? "一个一个看" : "把域 2 和域 6 加起来"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 720 ───────────── */

const CLAIMS = [
  { say: "答对 72% 就能过", truth: false, why: "没有这个换算。720 在 100–1000 的量表上。" },
  { say: "有一个域太弱，整场就不过", truth: false, why: "过没过只看总分，弱的那块别的可以补。" },
  { say: "有 10 道题不计分，但不告诉你是哪 10 道", truth: true, why: "所以别猜，每一题都认真做。" }
];

function Claim({ say, truth, why }: (typeof CLAIMS)[number]) {
  const [guess, setGuess] = useState<boolean | null>(null);
  const right = guess === truth;
  return (
    <li className={guess === null ? "" : truth ? "is-true" : "is-false"}>
      <strong>{say}</strong>
      {guess === null ? (
        <div><button type="button" onClick={() => setGuess(true)}>真的</button><button type="button" onClick={() => setGuess(false)}>是误会</button></div>
      ) : (
        <p role="status"><b>{right ? "你说对了" : truth ? "这句是真的" : "这是误会"}</b>{why}</p>
      )}
    </li>
  );
}

function Score() {
  const step = useStep("score");
  return (
    <Frame slideId="score" eyebrow="分数怎么看" title="720 是量表分，不是答对 72%">
      <div className="score">
        <div className="score-dots">
          <div className="dots" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} />)}</div>
          <p><b>70 题，120 分钟</b>{step >= 1 && <span>其中 10 题不计分，长得一模一样</span>}</p>
        </div>
        <div className={`scale ${show(step, 2)}`}>
          <p className="scale-num">720</p>
          <div className="scale-rail"><i /><span className="lo">100</span><span className="hi">1000</span></div>
        </div>
      </div>
      <ul className={`claims ${show(step, 4)}`}>{CLAIMS.map((claim) => <Claim key={claim.say} {...claim} />)}</ul>
    </Frame>
  );
}

/* ───────────── 4 · 报名这道门 ───────────── */

const MAILS = [
  { label: "Gmail", ok: false }, { label: "QQ 邮箱", ok: false }, { label: "163 邮箱", ok: false }, { label: "Outlook", ok: false },
  { label: "伙伴组织的公司域名邮箱", ok: true }
];
const ROUTE = [
  { who: "你 · 今天", what: "发消息给匠人", at: 3 },
  { who: "匠人", what: "准备能用的公司域名邮箱，需要时间", at: 3 },
  { who: "你本人", what: "点 Register，去 Pearson 约考场或线上监考", at: 4 },
  { who: "你本人", what: "自己结账，金额看结账页", at: 4 }
];

function Register() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [mail, setMail] = useState<number | null>(null);
  const shown = mail ?? (isClassroom && step >= 3 ? 4 : isClassroom && step >= 1 ? 0 : null);
  const open = shown !== null && MAILS[shown].ok;
  return (
    <Frame slideId="register" eyebrow="报名" title="这道门，只认公司域名邮箱" tone="night">
      <div className="gate-row">
        <div className={`gate${open ? " open" : ""}${shown !== null && !open ? " shut" : ""}`}>
          <div className="gate-inside"><strong>Register</strong><span>可以报名了</span></div>
          <div className="gate-leaf left" /><div className="gate-leaf right" />
          <p className="gate-name">Partner Academy</p>
        </div>
        <div className="mails">
          <h2>拿哪个邮箱去敲门？</h2>
          <div className="mail-list" role="group" aria-label="邮箱类型">
            {MAILS.map((m, i) => <button key={m.label} type="button" aria-pressed={shown === i} className={shown === i ? (m.ok ? "ok" : "no") : ""} onClick={() => setMail(i)}>{m.label}</button>)}
          </div>
          <p className="mail-say" role="status">{shown === null ? "点一个试试。" : open ? "门开了。域名挂在 Claude 伙伴网络的组织上，它就认你。" : "进不去。不是网不好，也不是你点错了，个人邮箱就是注册不了。"}</p>
        </div>
      </div>
      <ol className="stairs">
        {ROUTE.map((r) => <li key={r.what} className={`${r.who === "匠人" ? "by-jr" : "by-me"} ${show(step, r.at)}`}><b>{r.who}</b><span>{r.what}</span></li>)}
      </ol>
      <p className={`validity ${show(step, 5)}`}>证书有效 <b>12 个月</b>，到期前可以免费做一次不监考的续证评估</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

function Check() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="小周想错在哪儿？" compact>
      <div className="ask">
        <blockquote className="says"><i aria-hidden>“</i>720 分嘛，<br />我答对七成多<br />就够了。<footer>你的同事 · 小周</footer></blockquote>
        <ExamQuestion practiceId="scaled-score"
          en="What is wrong with his reasoning?" zh="他的想法，错在哪里？"
          options={[
            { en: "He reads a scaled score as a percentage of correct answers.", zh: "他把量表分，当成了答对的百分比。", outcome: "correct" },
            { en: "He forgets that every domain must reach 72%.", zh: "他忘了每个域都得到 72%。", outcome: "wrong:domain" },
            { en: "He ignores how well the other candidates do.", zh: "他没考虑别的考生考得怎么样。", outcome: "wrong:curve" },
            { en: "He forgets to add the unscored questions back.", zh: "他忘了把不计分的题加回来。", outcome: "wrong:unscored" }
          ]} />
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 演示 ───────────── */

const DEMO_PROMPT = "我打算考 Claude 认证 Associate。我在运营岗，平时每天用 Claude 写活动文案，但很少核对数字，也没配过 Project。请帮我排一个备考的重点顺序。";
const REPLY = [
  { text: "先补“评估输出”。你很少核对数字，这是最大的风险。", domain: 1, ok: true, verdict: "站得住。域 2 占 20%，最高，又正好是他的弱项。" },
  { text: "再补 Project 的配置。你没有配过，需要动手练几次。", domain: 4, ok: true, verdict: "站得住。域 5 占 15%，没做过的，就得补。" },
  { text: "合规和数据保护放到最后，考前浏览一遍就可以。", domain: 5, ok: false, verdict: "这条要改。域 6 占 17%，比域 5 还高，往前挪。" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const line = picked ?? (isClassroom && step >= 3 && Number.isFinite(step) ? 2 : null);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="它说得很顺，那我先核一遍" compact>
      <div className="demo1">
        <div className="talk">
          <p className="me">{DEMO_PROMPT}</p>
          <div className={`claude ${show(step, 1)}`}>
            <b>Claude</b>
            <p>按你的情况，我建议这样安排：</p>
            {REPLY.map((r, i) => (
              <button key={r.text} type="button" aria-pressed={line === i} className={line === i ? (r.ok ? "ok" : "fix") : ""} onClick={() => setPicked(i)}>
                <i>{i + 1}</i><span>{r.text}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={`ruler ${show(step, 2)}`}>
          <h2>拿权重表来对</h2>
          {DOMAINS.map((d, i) => (
            <div key={d.no} className={`rule tint-${d.tint}${line !== null && REPLY[line].domain === i ? " hit" : ""}`} style={{ "--w": d.weight } as CSSProperties}>
              <span>{d.short}</span><i><u /></i><b>{d.weight}%</b>
            </div>
          ))}
          <p className={`ruling ${line === null ? "" : REPLY[line].ok ? "ok" : "fix"}`} role="status">{line === null ? "点左边 Claude 的每一句，看它站不站得住。" : REPLY[line].verdict}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 你来做 ───────────── */

const MESSAGE = "你好，我在学 30 天突破 CCAO-F。请为我准备报名要用的公司域名邮箱和账号，需要我提供什么，告诉我就行。";
const DAY = 24 * 60 * 60 * 1000;
const daysUntil = (value: string) => Math.round((new Date(`${value}T00:00:00`).getTime() - new Date(new Date().toDateString()).getTime()) / DAY);

function Practice() {
  const { outcome, revealed, submit } = usePractice("start-plan");
  const [scores, setScores] = useState<(number | null)[]>(DOMAINS.map(() => null));
  const [date, setDate] = useState("");
  const [sent, setSent] = useState(false);
  const [changed, setChanged] = useState(false);
  const days = date ? daysUntil(date) : null;
  const rated = scores.every((s) => s !== null);
  const done = outcome === "correct" || revealed;
  const low = rated ? Math.min(...(scores as number[])) : null;
  const weakest = low === null ? [] : DOMAINS.filter((_, i) => scores[i] === low);
  const table = [`我的 CCAO-F 自评${date ? `（目标日期 ${date}）` : ""}`, ...DOMAINS.map((d, i) => `域 ${d.no} ${d.full} ${d.weight}%：${scores[i] ?? "-"} 分`)].join("\n");
  const finish = () => {
    setChanged(false);
    if (!rated || days === null || !sent) submit("other");
    else if (scores.every((s) => (s ?? 0) >= 4)) submit("wrong:high");
    else if (days < 14) submit("wrong:date");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="打分、定日子、发消息" compact>
      <div className="do1">
        <div className="rate">
          {DOMAINS.map((d, i) => (
            <div key={d.no} className={`rate-row tint-${d.tint}`}>
              <span><b>{d.short}</b>{d.weight}%</span>
              <div role="group" aria-label={`${d.full}，打几分`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" className={(scores[i] ?? 0) >= n ? "on" : ""} aria-pressed={scores[i] === n} aria-label={`${n} 分`} disabled={done}
                    onClick={() => { setChanged(true); setScores(scores.map((s, j) => (j === i ? n : s))); }}>{n}</button>
                ))}
              </div>
            </div>
          ))}
          <p className="rate-key"><span>1 · 基本没碰过</span><span>5 · 能给同事讲</span></p>
        </div>
        <div className="plan">
          <label className="when"><b>目标日期</b>
            <input type="date" value={date} disabled={done} onChange={(e) => { setChanged(true); setDate(e.target.value); }} />
            <span>{days === null ? "每天 1–2 小时，大约 2–4 周" : days < 0 ? "这天已经过去了" : `还有 ${days} 天`}</span>
          </label>
          <div className="msg"><p>{MESSAGE}</p><CopyButton text={MESSAGE} label="复制消息" /></div>
          <button type="button" className={`sent${sent ? " on" : ""}`} aria-pressed={sent} disabled={done} onClick={() => { setChanged(true); setSent(!sent); }}><i>{sent ? "✓" : ""}</i>消息已经发给匠人</button>
          {done && weakest.length > 0 && <p className="weakest">先补：{weakest.map((d) => d.short).join("、")}</p>}
          <div className="do-actions">
            {!done && <button type="button" className="run-btn" onClick={finish}>做完了</button>}
            <CopyButton text={table} label="复制自评表" disabled={!rated} />
          </div>
          {outcome && !changed && <TeacherReply practiceId="start-plan" outcome={outcome} />}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8、9 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个坑，翻开看看" tone="night">
    <FlipCards slideId="pitfalls" cards={[
      { say: "用个人邮箱，多试几次总行吧", title: "别试了，去要一个能用的", fix: "Gmail、QQ、163、Outlook 都注册不了。找匠人要公司域名邮箱。", tint: "coral" },
      { say: "今天发消息，今天就能登录", title: "要时间，所以今天就启动", fix: "消息先发出去，课照常往下学，两件事一起走。", tint: "sunshine" },
      { say: "我天天用，全打五分", title: "会用，不等于会判断", fix: "问自己一句：它写错了，我说得出先查哪里吗？说不出，就别打高分。", tint: "sky" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="今天带走三句话"
    keeps={[
      { big: "20%", text: "占分最高的是评估输出，不是写提示", tint: "sky" },
      { big: "720", text: "是量表分，不是答对 72%", tint: "sunshine" },
      { big: "今天", text: "就启动报名，认的是公司域名邮箱", tint: "coral" }
    ]}
    next="一个结构完整的 prompt 长什么样。先想好一句你这周真发过的话。"
    watch={{ title: "Lesson 2B: The 4D Framework", why: "四个天天会见到的词，先混个脸熟。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=W4Ua6XFfX9w", length: "5 分 20 秒" }} />
);

export const slides = withQuiz([<Welcome />, <DomainMap />, <Score />, <Register />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />]);
