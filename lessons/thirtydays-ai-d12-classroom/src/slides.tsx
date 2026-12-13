import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 12): the 10 月 AI 体验聚会 fact sheet. */

const FACTS = [
  ["活动主张", "带上一个问题，一起试试 AI", false],
  ["活动日和时间", "10 月 17 日 14:00–16:00", false],
  ["地点", "社区活动室", false],
  ["人数上限", "最多 12 人（不是已报名人数）", false],
  ["报名截止", "10 月 15 日", false],
  ["携带物", "请自带手机", false],
  ["报名方式", "未提供，请向组织者确认", true],
  ["费用", "未提供", true]
] as const;

const FACTS_LINE = "带上一个问题，一起试试 AI；10 月 17 日 14:00–16:00，社区活动室；最多 12 人；报名截止 10 月 15 日；请自带手机；报名方式和费用未提供。";
const MAIL_ASK = "只用下面的活动资料，写一封邀请邮件，要有主题、称呼和正文；报名方式和费用写待确认，不要编链接，不要发送。\n\n" + FACTS_LINE;
const MAIL_KEY_LINES = ["报名方式和费用写待确认", "不要编链接，不要发送"];
const MORE_ASK = "再用同一份资料写一条群消息短文，和一份 12 秒短片脚本：三个镜头各 4 秒，依次是海报、活动流程、参加准备，每个镜头写出画面上的完整文字。";

const SHOTS = [
  ["0–4 秒", "海报", "带上一个问题，一起试试 AI · 10 月 17 日 · 14:00–16:00 · 社区活动室 · 最多 12 人 · 10 月 15 日报名截止 · 请自带手机"],
  ["4–8 秒", "活动流程", "两小时怎么安排：开场与介绍 10 分钟 → 动手试用 AI 60 分钟 → 小组讨论 40 分钟 → 总结与下一步 10 分钟 · 合计 120 分钟；建议安排，不是已办记录"],
  ["8–12 秒", "参加准备", "怎样准备参加：10 月 15 日报名截止 → 先向组织者确认报名方式和费用 → 准备自己的手机 → 核对时间地点 · 最多 12 人"]
] as const;

function FactList({ onlyOpen = false, flag = true }: { onlyOpen?: boolean; flag?: boolean }) {
  return (
    <div className="fact-list">
      {FACTS.filter((row) => !onlyOpen || row[2]).map(([k, v, open]) => (
        <div key={k} className={`fact ${open ? "open" : ""} ${open && flag ? "on" : ""}`}><span className="k">{k}</span><span>{v}</span></div>
      ))}
    </div>
  );
}

function MailCard({ markCap = false, small = false }: { markCap?: boolean; small?: boolean }) {
  return (
    <div className={`doc-card ${small ? "small" : ""}`}>
      <p className="doc-line doc-sub">主题：10 月 17 日 AI 体验聚会邀请</p>
      <p className="doc-line">你好，</p>
      <p className="doc-line">
        带上一个问题，一起试试 AI。聚会在 10 月 17 日 14:00–16:00，地点是社区活动室，{markCap ? <mark>最多 12 人</mark> : "最多 12 人"}，请自带手机。请在 10 月 15 日前报名。
      </p>
      <p className="doc-line">报名方式和费用待确认。</p>
    </div>
  );
}

const GROUP_MSG = "10 月 17 日 14:00–16:00，社区活动室，带上一个问题，一起试试 AI。最多 12 人，请自带手机，10 月 15 日前报名；报名方式和费用待确认。";

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">一份事实的三渠道表达</h1>
          <p className="lead">同一份活动资料，写成邮件、群消息和短片脚本；说法在变，活动的事一点不变。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>三份说法不同、事实一致的内容</strong>
          <ul>
            <li><b>邀请邮件</b><span>完整的主题、称呼和正文</span></li>
            <li><b>群消息</b><span>一条短文，保留核心事实</span></li>
            <li><b>12 秒脚本</b><span>三个镜头，各 4 秒</span></li>
          </ul>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一份事实，三个说法">
      <div className="split">
        <div className="stack">
          <span className="result-label">这节课的活动资料</span>
          <FactList flag={step >= 2} />
        </div>
        <div className={`channels ${show(step, 1)}`}>
          <article className="channel wash-coral"><b>邀请邮件</b><p>写完整：有主题、有称呼、有正文</p></article>
          <article className="channel wash-sky"><b>群消息</b><p>写短：核心事实一条说完</p></article>
          <article className="channel wash-mint"><b>短片脚本</b><p>只有 12 秒，三个镜头</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-unknown"
          question={inLang("资料里没有报名方式和费用，邮件里该怎么写？", "The fact sheet has no sign-up method or fee. What should the email say?")}
          options={[
            { label: inLang("写“免费，点链接报名”", "\"Free, click the link to sign up\""), outcome: "wrong:invent" },
            { label: inLang("写“报名方式和费用待确认”", "\"Sign-up method and fee to be confirmed\""), outcome: "correct" },
            { label: inLang("这两项干脆不提", "Leave both out"), outcome: "other" }
          ]}
          rightNote="没提供就写待确认，不替它补"
          retryNote="再看一眼右边：资料里写的是“未提供”"
        />
        <div className="stack">
          <span className="result-label">资料里这两项</span>
          <FactList onlyOpen />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(MAIL_ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 写邀请邮件">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={MAIL_ASK} marks={MAIL_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 1)}`}>
          <span className="result-label">AI 写好的邮件（没有发送）</span>
          <MailCard markCap={step >= 2} />
          {step >= 2 && <p className="pill-note">“最多 12 人”是名额上限，不是已报名人数</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · script ───────────── */

function ScriptSlide() {
  const step = useStep("script");
  return (
    <Frame slideId="script" eyebrow="讲解" title="12 秒脚本：三个镜头">
      <div className="shots">
        {SHOTS.map(([time, name, text], i) => (
          <article key={time} className={`shot ${step >= 2 && i === 1 ? "focus" : ""}`}>
            <span className="shot-time">{time}</span>
            <b>{name}</b>
            <p className={show(step, 1)}>{text}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "dates", text: "活动日是 17 日，报名截止是 15 日，没有换位置" },
  { id: "cap", text: "写的是“最多 12 人”，没有变成“已报名 12 人”" },
  { id: "unknown", text: "报名方式和费用写“待确认”，没有冒出免费或链接" },
  { id: "script", text: "脚本是三个镜头、各 4 秒、共 12 秒，没有另做 15 秒版" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("three-channels");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法（在你用的 AI 对话里，CareerOS 里也能做）</span>
            <p>先发 ①，拿到邮件后发 ②，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="three-channels" checks={CHECKS} />
          {showAnswer && <p className="verdict right">右边是做好的三份，对照事实表核对</p>}
        </div>
        <div className="stack">
          {showAnswer ? (
            <>
              <MailCard small />
              <div className="doc-card small"><span className="task-label">群消息</span><p className="doc-line">{GROUP_MSG}</p></div>
              <div className="doc-card small"><span className="task-label">12 秒脚本</span>
                {SHOTS.map(([time, name]) => <p key={time} className="doc-line">{time}　{name}</p>)}
              </div>
            </>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={MAIL_ASK} />
              <CopyBox label="② 拿到邮件后，再发这句" text={MORE_ASK} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const MATRIX = ["活动日 10 月 17 日", "报名截止 10 月 15 日", "时间 14:00–16:00", "人数 最多 12 人", "请自带手机", "报名方式和费用 待确认"];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三份放一起，一行一行对">
      <div className="split">
        <table className="matrix">
          <thead><tr><th>要对的事实</th><th>邮件</th><th>群消息</th><th>脚本</th></tr></thead>
          <tbody>
            {MATRIX.map((row) => (
              <tr key={row}><td>{row}</td>{[0, 1, 2].map((c) => <td key={c} className={`mark ${step >= 1 ? "" : "off"}`}>✓</td>)}</tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <p className={`pill-note ${show(step, 1)}`}>对完没有错，就写“已核对”，不用硬找错</p>
          <p className={`pill-note sky ${show(step, 1)}`}>脚本里 10+60+40+10 分钟是建议安排，不是办过的记录</p>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>三份内容一起存好，关掉再打开，确认都还在。</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一条：同一个活动改成线上，19:00–21:00，邮件、群消息和脚本要不要一起改？</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <ScriptSlide key="script" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
