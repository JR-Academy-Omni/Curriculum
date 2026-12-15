import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 4 lesson text: the hall-change email in two voices, the habit table) ───────────── */

/** The default-voice version, as the lesson prints its start; the lesson says it runs to 9 sentences. */
const DEFAULT_EMAIL = [
  "尊敬的陈会长：",
  "您好！希望您一切顺利。",
  "我们谨此通知您，由于酒店 A 厅空调需要进行临时维修，原定于 12 月 23 日举行的年会场地将调整至 B 厅。",
  "对于由此带来的不便，我们深表歉意……"
];
const STOCK = ["尊敬的", "希望您一切顺利", "我们谨此通知您", "深表歉意"];

/** The your-voice version (学阿凯的口吻), word for word from the lesson's finished example. */
const VOICE_EMAIL = [
  "陈会长您好，",
  "先说结论：23 号的年会换到 B 厅，时间、菜单、节目都不变，您那边不用做任何事。",
  "A 厅空调要临时维修，酒店 18 号通知我们的。B 厅比 A 厅大一点，16 桌放得下。客人从侧门进，正门会放指示牌。",
  "想先看看 B 厅的话，21 号下午 3 点到 5 点可以过去，我陪您。",
  "— 阿凯"
];
const VOICE_MARKS = ["先说结论", "您那边不用做任何事", "23 号", "21 号", "— 阿凯"];

/** The habit table: habit, the line in the three old emails, the line in the new email. */
const HABITS: { name: string; sample: string; mine: string }[] = [
  { name: "开头先说结论", sample: "“先说结论：25 号的彩排照常”", mine: "“先说结论：23 号的年会换到 B 厅”" },
  { name: "告诉对方要做什么、不用做什么", sample: "“您只看第二页就行”", mine: "“您那边不用做任何事”" },
  { name: "日期写“几号”，不写全称", sample: "“25 号”“23 号前”", mine: "“23 号”“21 号”" },
  { name: "落款只写名字", sample: "“— 阿凯”", mine: "“— 阿凯”" }
];
const EXTRA_CHANGE = "它加了一句“给您添麻烦了”，阿凯的范文从不道歉式开头，删掉";

/** The four messages the learner sends, in order. */
const ASKS: { pill: string; label: string; text: string }[] = [
  { pill: "① 默认版", label: "① 先发这一段：不给范文，存成默认口吻版", text: "请根据下面的事写一封邮件给陈会长。\n\n（贴上“要写的邮件：年会换厅”）" },
  { pill: "② 总结习惯", label: "② 交三段范文，先别写，让它总结习惯", text: "下面是我写过的三段文字。先别写新邮件，请总结我写东西的习惯：开头怎么写、句子长短、怎么称呼对方、怎么落款、有哪些我从来不写的话。每条习惯都引用一句原文。\n\n（贴上三段范文）" },
  { pill: "③ 重写", label: "③ 习惯引得对，再让它重写那封信", text: "请按你总结的习惯重写给陈会长的那封邮件。事实一个都不能变，只改写法。" },
  { pill: "④ 对比表", label: "④ 最后做对比表", text: "请做一张表，三列：习惯、范文里的例子、新邮件里的例子。只写新邮件里真的用上的习惯。" }
];

function VoiceEmail({ marks }: { marks: boolean }) {
  return (
    <>
      {VOICE_EMAIL.map((line, i) => (
        <p key={line} className={i === VOICE_EMAIL.length - 1 ? "mail-sign" : undefined}>
          <Highlighted text={line} marks={VOICE_MARKS} on={marks} />
        </p>
      ))}
    </>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "默认口吻" },
  { text: "你的口吻" },
  { text: "三段范文" },
  { text: "先总结习惯" },
  { text: "事实不变" },
  { text: "Few-shot", code: true }
];

function MailPage() {
  return (
    <div className="mail-page">
      <p className="mail-to"><span>收件人</span>陈会长</p>
      <VoiceEmail marks={false} />
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <MailPage />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="年会换厅 · 你的口吻" address="给陈会长的邮件" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">让 Claude<br />学会你的口吻</h1>
        <p className="lead cover-in">给它看你写过的字，让它先说出你的习惯，再写那封信。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>三段你写过的短文字</b>邮件、工作消息都行；没有就用“三段旧邮件”</p>
          <p><b>先删掉</b>范文里的人名和敏感信息</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="年会换厅 · 你的口吻" address="给陈会长的邮件">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：默认口吻 vs 给它看你写的 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="默认的口吻，一看就是 AI 写的">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">不给范文，直接写</span>
          <div className="mail-card">
            {DEFAULT_EMAIL.map((line) => <p key={line}><Highlighted text={line} marks={STOCK} on={step >= 0} /></p>)}
            <p className="mail-more">（共 9 句）</p>
          </div>
          <p className="duo-note">礼貌、完整，可没个性</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">给它看你写的</span>
          <div className="way">
            <h3>Few-shot</h3>
            <p>给它看几段你写过的文字</p>
          </div>
          <div className="way">
            <h3>Styles</h3>
            <p>在 Claude 里存一个样式，以后直接选</p>
            <small>新建样式：输入框下方的样式菜单</small>
          </div>
          <p className="duo-note">找不到样式菜单，就用 Few-shot，效果相近</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：四步，先总结习惯 ───────────── */

const FOUR = [
  { t: "默认版", d: "不给范文，让它先写；存下来对比" },
  { t: "总结习惯", d: "交三段范文，先别写，让它说出习惯" },
  { t: "重写", d: "按习惯重写，事实一个都不能变" },
  { t: "对比表", d: "每个习惯，各找一个例子" }
];

function ReadSlide() {
  const step = useStep("read");
  const at = [0, 0, 2, 2];
  return (
    <Frame slideId="read" eyebrow="讲解" title="先让它说出习惯，再写" tone="night">
      <ol className="four">
        {FOUR.map((item, i) => (
          <li key={item.t} className={`four-step ${lift(step, at[i], "flip")}`}>
            <i>{i + 1}</i>
            <h3>{item.t}</h3>
            <p>{item.d}</p>
          </li>
        ))}
      </ol>
      <div className={`habit-row ${show(step, 1)}`}>
        <article className="paper habit-paper">
          <span className="paper-head">它总结出的习惯，要能在原文里指出来</span>
          <p className="habit bad"><b>语气友好</b><span>原文里指不出来，太空</span></p>
          <p className="habit good"><b>开头先说结论</b><span>原文：“先说结论：25 号的彩排照常”</span></p>
        </article>
        <div className="msg-card">
          <span className="task-label">太空时，追问它</span>
          <p>请给出具体做法和原文例子。</p>
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>交出去之前</b>范文里的人名、金额先删掉，不影响它学口吻
      </p>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="vague-habits"
          question={inLang(
            "Claude 总结你的写作习惯，只列了三个词：简洁、专业、有亲和力。下一步怎么做？",
            "Claude summarises your writing habits with just three words: concise, professional, approachable. What do you do next?"
          )}
          options={[
            { label: inLang("就按这三个词，让它重写那封信", "Use these three words and have it rewrite the email"), outcome: "wrong:rewrite-now" },
            { label: inLang("追问：请给出具体做法和原文例子", "Ask: give the specific practice and an example from my text"), outcome: "correct" },
            { label: inLang("把三段范文删掉，重新发一遍", "Delete the three samples and send them again"), outcome: "wrong:resend" }
          ]}
          rightNote="对：每条习惯带上原文例子，你才能核对"
          retryNote="想一想：这三个词，你能在范文里指出哪一句？"
        />
        <div className="chat-art rise">
          <div className="bubble you"><span className="who">你发出去的</span>（三段范文）先别写新邮件，请总结我写东西的习惯。</div>
          <div className="bubble claude">
            <span className="who">Claude 的回复</span>
            <p className="habit-words"><b>简洁</b><b>专业</b><b>有亲和力</b></p>
          </div>
          <p className="art-caption">它只列了三个词</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：默认版 → 习惯 → 阿凯的口吻 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="三段旧邮件，学阿凯的口吻" compact>
      <div className="demo3">
        <section className="mail-card default">
          <span className="mail-tag coral">不给范文：默认口吻版</span>
          {DEFAULT_EMAIL.map((line) => <p key={line}>{line}</p>)}
          <p className="mail-more">（共 9 句）</p>
        </section>
        <section className={`habits ${show(stage, 1)}`}>
          <span className="mail-tag sky">它总结的习惯，每条引一句原文</span>
          {HABITS.map((h, i) => (
            <article key={h.name} className="habit-card">
              <b><i>{i + 1}</i>{h.name}</b>
              <span>{h.sample}</span>
            </article>
          ))}
        </section>
        <section className={`mail-card voice ${show(stage, 2)}`}>
          <span className="mail-tag mint">按习惯重写：你的口吻版</span>
          <VoiceEmail marks={stage >= 2} />
        </section>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己做，对照四条 ───────────── */

const CHECKS = [
  { id: "facts", text: "两版的事实完全一样：日期、换厅、侧门、看场地的时间" },
  { id: "habits", text: "它总结的每条习惯，都引了一句你范文里的原话" },
  { id: "table", text: "对比表里至少三个习惯，每个在新邮件里都找得到对应的句子" },
  { id: "final", text: "你改掉了一处“不像你”的地方并记下来，改完愿意直接发" }
] as const;

function HabitTable() {
  return (
    <table className="habit-table">
      <thead><tr><th>习惯</th><th>范文里的例子</th><th>新邮件里的例子</th></tr></thead>
      <tbody>{HABITS.map((h) => <tr key={h.name}><td>{h.name}</td><td>{h.sample}</td><td>{h.mine}</td></tr>)}</tbody>
    </table>
  );
}

function PracticeSlide() {
  const { revealed, outcome } = usePractice("voice-check");
  const [pick, setPick] = useState(0);
  const showFinished = revealed && outcome !== "correct";
  const ask = ASKS[pick];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="教 Claude 写你的口吻" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在你自己的 Claude 里，按 ①②③④ 的顺序发</li>
            <li>范文用你自己的三段；没有，就用“三段旧邮件”（学阿凯）</li>
            <li>范文里的人名、金额先删掉</li>
          </ol>
          <TaskChecklist practiceId="voice-check" checks={CHECKS} />
          <p className="save-tip">作业里记下“我还改了什么”。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是阿凯做好的一份：口吻版和习惯表</p>
              <div className="paper"><h3>我的口吻版</h3><div className="mail-flat"><VoiceEmail marks={false} /></div></div>
              <div className="paper"><h3>它学到的习惯</h3><HabitTable /></div>
            </div>
          ) : (
            <>
              <div className="pills" role="tablist" aria-label="四段要发的话">
                {ASKS.map((item, i) => (
                  <button key={item.pill} type="button" role="tab" aria-selected={pick === i} className={`pill ${pick === i ? "on" : ""}`} onClick={() => setPick(i)}>{item.pill}</button>
                ))}
              </div>
              <CopyBox label={ask.label} text={ask.text} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：对比表，三个常见的坑 ───────────── */

const PITFALLS = [
  { tag: "没先总结习惯", was: "给了范文就让它改写", fix: "它学了什么你不知道，", how: "先让它说出习惯，每条引原文" },
  { tag: "改了事实", was: "为了像你，它改了事实", fix: "事实一变，就没法比口吻，", how: "说清“事实一个都不能变”" },
  { tag: "范文里有名字和金额", was: "客户名、金额留在范文里", fix: "不影响它学口吻，", how: "交出去之前先删掉" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="对比表：每个习惯都找得到" tone="night" compact>
      <div className="src-row">
        <div className="src-left">
          <article className={`sentence-card ${lift(step, 0)}`}>
            <h3>它学到的习惯（阿凯这一份）</h3>
            <HabitTable />
          </article>
          <article className={`sentence-card plain ${lift(step, 2)}`}>
            <h3>我还改了什么</h3>
            <p>{EXTRA_CHANGE}</p>
          </article>
        </div>
        <div className="cut-col">
          {PITFALLS.map((item, i) => (
            <article key={item.tag} className={`cut-card ${lift(step, i === 0 ? 1 : 2, "flip")}`}>
              <span className="cut-tag">{item.tag}</span>
              <span className="cut-was"><s>{item.was}</s></span>
              <p className="cut-fix">{item.fix}<b>{item.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 3)}`}>
        <b>最后</b>自己读出声，别扭的地方直接改；挑不出毛病，就看开头和结尾
      </p>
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
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
          <p className="carry"><b>这周就用：</b>把今天的样式或三段范文存好，写下一封工作邮件时直接用上，看还要改几处</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
