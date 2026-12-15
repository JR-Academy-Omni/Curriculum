import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 3 lesson text: files, steps, finished example) ───────────── */

/** The two things the lesson asks for, as the backup person 陈安 finished them (day-03-done.md). */
const TEAM_TEXT = "在大学中国学生会办过两年活动，最大一场 200 人迎新会，负责签到和物料。签到排队 20 分钟，第二年改成按姓氏分 4 个签到台，降到 5 分钟左右。会用 Excel 做预算。在拾光活动负责排供应商、对时间表、跟进客户。";
const TEAM_FULL = `陈安，运营协调。${TEAM_TEXT}`;
/** Each sentence of the website paragraph and which interview answer it comes from. */
const TEAM_SENTENCES: { text: string; from: string }[] = [
  { text: "陈安，运营协调。", from: "回答 1" },
  { text: "在大学中国学生会办过两年活动，最大一场 200 人迎新会，负责签到和物料。", from: "回答 2" },
  { text: "签到排队 20 分钟，第二年改成按姓氏分 4 个签到台，降到 5 分钟左右。", from: "回答 2" },
  { text: "会用 Excel 做预算。", from: "回答 4" },
  { text: "在拾光活动负责排供应商、对时间表、跟进客户。", from: "回答 1" }
];
const SPOKEN_TEXT = "大家好，我是陈安，做运营协调。之前在学生会办过两年活动，最大一场 200 人。我印象最深的是签到：第一年排了 20 分钟队，第二年改成 4 个签到台，降到 5 分钟左右。以后供应商、时间表、客户那些细节的事，可以找我。";

/** The five questions Claude really asked (claude.ai, 2026-12-15) and 陈安's answers from the backup profile. */
const INTERVIEW: { q: string; a: string }[] = [
  { q: "你在拾光活动具体是做什么的？", a: "运营协调：排供应商、对时间表、跟进客户的细节" },
  { q: "能讲一件你经手过、自己觉得做得还不错的具体事情吗？", a: "200 人迎新会，负责签到和物料。签到排了 20 分钟的队，后来改成按姓氏分 4 个签到台，第二年缩到 5 分钟左右" },
  { q: "你是刚加入拾光活动吗？有没有已经参与过的项目？", a: "商科刚毕业。还没有做完的项目，这个我没有，别写" },
  { q: "有没有哪些实际会用、能帮上同事的技能或工具？", a: "会用 Excel 做预算表，会一点 Canva" },
  { q: "你希望整体是什么感觉？", a: "轻松一点，爱好不加" }
];

const BRIEF = [
  "官网“团队”页的一段：中文不超过 120 字，英文不超过 80 个词。",
  "周会上 30 秒的口头版：说出来自然，不像念稿。"
];
const FIRST_ASK = "先别写。请像同事一样先问我 5 个问题，一次只问一个，等我回答完再问下一个。";

/** What the learner pastes into Claude (the brief is pasted inside the first message). */
const BRIEF_FILE = "# 自我介绍要用在哪\n\n拾光活动官网的“团队”页要给你加一段介绍，周二周会上林姐也会请你用 30 秒介绍自己。\n\n要两样东西：\n1. 官网“团队”页的一段：中文不超过 120 字，英文不超过 80 个词。\n2. 周会上 30 秒的口头版：说出来自然，不像念稿。\n\n要求：\n- 只写你真实做过、真实会的事。没做过的不写，也不要“精通”“资深”这种空话。\n- 至少有一件具体的事：做过什么、结果怎样。\n- 最后一句说你在拾光活动主要负责什么，让同事知道什么事可以找你。";
const ASK_1 = `我要写两样自我介绍，要求如下：\n\n${BRIEF_FILE}\n\n${FIRST_ASK}`;
const ASK_2 = "好，请按要求写两样：官网“团队”页一段（中文不超过 120 字），周会 30 秒口头版。只用我刚才回答里说过的事。";
const ASK_3 = "请把这两段里每一句对应到我的哪一句回答。找不到对应的句子，标出来。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "反向提问" },
  { text: "一次只问一个" },
  { text: "句句有出处" },
  { text: "120 字以内" },
  { text: "30 秒口头版" },
  { text: "Reverse Prompting", code: true }
];

function TeamPage() {
  return (
    <div className="team-page">
      <div className="team-name"><b>陈安</b><span>运营协调</span></div>
      <p className="team-text">{TEAM_TEXT}</p>
      <p className="team-count">{[...TEAM_FULL.replace(/\s/g, "")].length} 字，每一句都来自她的回答</p>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <TeamPage />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="拾光活动 · 团队" address="shiguang-events / team" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">让 Claude<br />先采访你</h1>
        <p className="lead cover-in">它一次问一个，你说真事，再写官网介绍和 30 秒口头版。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>你自己的真实经历</b>没有合适的，就用备用人物陈安</p>
          <p><b>别发给它</b>身份证号、住址、电话</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="拾光活动 · 团队" address="shiguang-events / team">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：直接写 vs 先采访 ───────────── */

const LOOP = ["它问你一个问题", "你答一件真做过的事", "它顺着你的话追问", "问完，才动笔"];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="写自己之前，先让 Claude 问你">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">直接让它写</span>
          <div className="bubble you"><span className="who">你</span>帮我写自我介绍</div>
          <p className="duo-gap">它手里什么都没有，只能猜</p>
          <div className="bubble claude"><span className="who">Claude</span>经验丰富、认真负责……</div>
          <p className="duo-note">空话：换谁的名字都能用</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">先让它采访你</span>
          <ol className="loop">
            {LOOP.map((item, i) => <li key={item}><i>{i + 1}</i>{item}</li>)}
          </ol>
          <p className={`duo-note ${show(step, 2)}`}>用的都是你的真事，写出来才像你</p>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 3)}`}>
        <b>反向提问 Reverse Prompting</b>
        <span>写简历、项目总结、申请，同样管用</span>
        <span className="use-chips"><span>简历</span><span>项目总结</span><span>申请</span></span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：先把要求交代清楚 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="先把要求交代清楚" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">自我介绍要用在哪</span>
          <p>拾光活动官网的“团队”页要给你加一段介绍，周二周会上林姐也会请你用 30 秒介绍自己。</p>
          <ol className={show(step, 0)}>
            {BRIEF.map((item) => <li key={item}>{item}</li>)}
          </ol>
          <ul className={`rules ${show(step, 1)}`}>
            <li>只写你真做过、真会的事，不要“精通”“资深”这种空话</li>
            <li>至少有一件具体的事：做过什么、结果怎样</li>
            <li>最后一句说你主要负责什么，让同事知道什么事可以找你</li>
          </ul>
        </article>
        <div className={`msg-card ${lift(step, 2, "flip")}`}>
          <span className="task-label">你发出去的第一条消息</span>
          <span className="msg-slot">把这份要求贴在这里</span>
          <p><Highlighted text={FIRST_ASK} marks={["先别写", "一次只问一个"]} on={step >= 2} /></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="one-by-one"
          question={inLang(
            "你发的是“先问我 5 个问题”。Claude 一口气列出了 10 个，等你全部回答。最可能漏了哪句？",
            "You sent “Ask me 5 questions first.” Claude listed 10 at once and waited for all the answers. What did your message most likely leave out?"
          )}
          options={[
            { label: inLang("没有把“自我介绍要用在哪”贴上", "It did not include “Where your introduction will be used”"), outcome: "wrong:no-brief" },
            { label: inLang("没说“一次只问一个”", "It never said “one question at a time”"), outcome: "correct" },
            { label: inLang("没说中文不超过 120 个字", "It never said “120 characters at most”"), outcome: "wrong:no-limit" }
          ]}
          rightNote="对：没说一次只问一个，它就想一口气问完"
          retryNote="想一想：哪句话管着它一次问几个？"
        />
        <div className="chat-art rise">
          <div className="bubble you"><span className="who">你发出去的</span>（要求贴在这里）先别写，请先问我 5 个问题。</div>
          <div className="bubble claude">
            <span className="who">Claude 的回复</span>
            <ul className="ten" aria-label="一口气列出的 10 个问题">
              {Array.from({ length: 10 }, (_, i) => <li key={i}><span>{i + 1}.</span><i /></li>)}
            </ul>
          </div>
          <p className="art-caption">它把 10 个问题一口气抛出来，等你一次答完</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：陈安被采访 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  // The question and answer pairs that appear in each spoken part.
  const shows = [0, 1, 2, 3, 3];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="陈安被 Claude 采访" compact>
      <div className="qa">
        <div className="qa-first">
          <span className="tag">第一条消息</span>
          <div className="bubble you"><span className="who">你（扮演陈安）</span>贴上要求，再加：<mark>先别写</mark>……<mark>一次只问一个</mark></div>
        </div>
        {INTERVIEW.map((row, i) => (
          <div key={row.q} className={`qa-row ${stage >= shows[i] ? "" : "pending"}`}>
            <div className="bubble ask"><span className="who">Claude 问 · {i + 1}</span>{row.q}</div>
            <div className={`bubble ans ${i === 0 ? lift(stage, 1) : ""}`}>
              <span className="who">陈安答</span>
              {i === 1 ? <Highlighted text={row.a} marks={["20 分钟", "5 分钟左右"]} on /> : row.a}
            </div>
          </div>
        ))}
        <p className={`qa-ready ${show(stage, 3)}`}>五个问完，它就直接开写了</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己做，对照四条 ───────────── */

const CHECKS = [
  { id: "one", text: "它没有一口气把 5 个问题全抛出来，也没有直接开写" },
  { id: "concrete", text: "你的回答里至少有一件具体的事：做了什么、结果怎样" },
  { id: "length", text: "官网那段不超过 120 字，口头版读出来大约 30 秒" },
  { id: "source", text: "你没说过的话（多给的功劳、夸奖、自己算的数字），都标出来或改掉了" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("interview-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="让 Claude 先采访你" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在你自己的 Claude 里，按 ①②③ 的顺序发</li>
            <li>回答时说具体的事和结果；没有的，就直说没有</li>
            <li>没有合适经历，就用备用人物陈安照资料答</li>
          </ol>
          <TaskChecklist practiceId="interview-check" checks={CHECKS} />
          <p className="save-tip">别发身份证号、住址、电话。作业里记下你删改了哪里。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是陈安做好的两段，每一句都能在她的回答里找到出处</p>
              <div className="paper"><h3>官网“团队”页</h3><p>{TEAM_FULL}</p></div>
              <div className="paper"><h3>周会 30 秒口头版</h3><p>{SPOKEN_TEXT}</p></div>
            </div>
          ) : (
            <>
              <div className="copy-box-wrap"><CopyBox label="① 先发这一段（要求已经放在里面）" text={ASK_1} compact /></div>
              <CopyBox label="② 它问完 5 个还没写，就发这一段" text={ASK_2} compact />
              <CopyBox label="③ 写好以后，发这一段逐句找出处" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：句句有出处，吹的话拿掉 ───────────── */

const CUTS = [
  { tag: "多给的功劳", was: "陈安设了 4 个签到台", fix: "她没说是自己想的，", how: "改回“后来改成 4 个签到台”" },
  { tag: "悄悄加的词", was: "平时用 Excel 做预算表", fix: "她只说会用，", how: "改成“会用”" },
  { tag: "变了样的结果", was: "五分钟左右就签完了", fix: "她说的是排队时间，", how: "改回“排队缩到 5 分钟左右”" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="每一句，都要找得到出处" tone="night" compact>
      <div className="src-row">
        <div className="src-left">
          <article className={`sentence-card ${lift(step, 0)}`}>
            <h3>官网“团队”页（陈安做好的版本）</h3>
            <p>
              {TEAM_SENTENCES.map((item) => (
                <span key={item.text} className="sent">{item.text}<span className="src">{item.from}</span></span>
              ))}
            </p>
          </article>
          <article className={`sentence-card plain ${lift(step, 0)}`}>
            <h3>周会 30 秒口头版</h3>
            <p>{SPOKEN_TEXT}</p>
          </article>
        </div>
        <div className="cut-col">
          {CUTS.map((cut, i) => (
            <article key={cut.tag} className={`cut-card ${lift(step, i === 0 ? 1 : 2, "flip")}`}>
              <span className="cut-tag">{cut.tag}</span>
              <span className="cut-was"><s>{cut.was}</s></span>
              <p className="cut-fix">{cut.fix}<b>{cut.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 3)}`}>
        <b>敢不敢说</b>最终版里每一句，你都敢当着同事的面说才存；作业里记下删了哪句、为什么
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
          <p className="carry"><b>下次直接用：</b>写简历里的一段经历或年终总结，先发一句“写之前先问我 5 个问题，一次问一个”</p>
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
