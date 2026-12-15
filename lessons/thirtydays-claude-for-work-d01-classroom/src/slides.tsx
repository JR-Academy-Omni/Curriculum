import { Fragment, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import {
  FINISHED_NOTE, MADE_UP, MISSED, ONBOARDING_FACTS, PROMPT_FIVE, PROMPT_FOLLOW, PROMPT_ONE, PROMPT_TEMPLATE
} from "./content";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, asset, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (src/content.ts is copied from the lesson text) ───────────── */

/** "**标题**" lines are headings, "- " lines are items: the finished note, drawn as a page. */
function NoteDoc({ text, small, limit }: { text: string; small?: boolean; limit?: number }) {
  const blocks = text.split("\n\n").slice(0, limit);
  return (
    <div className={`note-doc${small ? " small" : ""}`}>
      {blocks.map((block) => {
        const [head, ...items] = block.split("\n");
        return (
          <Fragment key={head}>
            <h4>{head.replace(/\*\*/g, "")}</h4>
            <ul>{items.map((item) => <li key={item}>{item.replace(/^- /, "")}</li>)}</ul>
          </Fragment>
        );
      })}
    </div>
  );
}

/** The five parts of the step 3 request, split out of the message the learner copies. */
const PARTS = PROMPT_FIVE.split("\n\n")[0].split("\n").map((row) => {
  const at = row.indexOf("：");
  return { name: row.slice(0, at), text: row.slice(at + 1) };
});
const PART_CLASS = ["p-role", "p-context", "p-task", "p-limit", "p-format"];
/** Facts as plain bullets for the class-question page (onboarding-facts.md without its title and intro). */
const FACTS = ONBOARDING_FACTS.split("\n").filter((row) => row.startsWith("- ")).map((row) => row.slice(2));

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "角色" }, { text: "背景" }, { text: "任务" }, { text: "限制" }, { text: "格式" }, { text: "待确认" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <NoteDoc text={FINISHED_NOTE} small limit={2} />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="发给小周的入职须知" address="Claude" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">同一件活<br />交代两次</h1>
        <p className="lead cover-in">先一句话，再五要素。看清 Claude 编了什么、漏了什么，以后每次开口都知道先给它什么。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Claude</b>网页版或手机 App，登录你自己的账号</p>
          <p><b>onboarding-facts.md</b>小周入职要知道的事，里面有一条旧消息</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="发给小周的入职须知" address="Claude">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一句话，它靠猜 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解 · 先问一句" title="只问一句，Claude 只能靠猜">
      <div className="ask-line"><span>我发的话</span><p>{PROMPT_ONE}</p></div>
      <div className="gaps">
        <section className={`gap-col made ${lift(step, 1, "flip")}`}>
          <span className="gap-tag">它编了什么<small>资料里一个字都没有</small></span>
          <ul>{MADE_UP.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className={`gap-col miss ${lift(step, 2, "flip")}`}>
          <span className="gap-tag">它漏了什么<small>资料里有，它没写；上班时间、地点、联系人全留了空格</small></span>
          <ul>{MISSED.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <p className={`gap-foot ${show(step, 3)}`}>编了没有的，漏了有的。越<span className="marker">像每家公司都有的规定</span>，越可能是它猜的。</p>
    </Frame>
  );
}

/* ───────────── 3 · steps：五要素 ───────────── */

function StepsSlide() {
  const step = useStep("steps");
  const visibleAt = [1, 1, 2, 2, 3];
  return (
    <Frame slideId="steps" eyebrow="讲解 · 怎么问" title="五要素：把一句话拆成五块">
      <div className="parts">
        {PARTS.map((part, i) => (
          <article key={part.name} className={`part ${PART_CLASS[i]} rise`}>
            <span className="part-no">0{i + 1}</span>
            <h2 className="part-name">{part.name}</h2>
            <p className={show(step, visibleAt[i])}>{part.text}</p>
            {i === 4 && <span className={`part-paste ${show(step, 3)}`}>资料整段贴在后面</span>}
          </article>
        ))}
      </div>
      <div className={`template-strip ${show(step, 4)}`}>
        <b>存成模板</b>
        <span>五个标题各留一句提示，删掉拾光活动的内容；限制那栏留着“资料没写的不要补，列成待确认”</span>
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
          practiceId="smooth-note"
          question={inLang(
            "Claude 交回来的入职须知，读起来很顺，每一条都说得像真的。发给小周之前，你怎么办？",
            "The onboarding note Claude hands back reads smoothly and every item sounds real. What do you do before sending it to Zhou?"
          )}
          options={[
            { label: inLang("读着很顺，直接发给小周", "It reads well, so send it to Zhou as it is"), outcome: "wrong:smooth" },
            { label: inLang("逐条去资料里找原话，找不到的就是它编的", "Look for each item in the material; anything you cannot find was made up"), outcome: "correct" },
            { label: inLang("让它再写得专业一点，重新来一份", "Ask it to sound more professional and write it again"), outcome: "wrong:vague" }
          ]}
          rightNote="对：读着顺不代表是真的，要回资料里找原话"
          retryNote="想一想：写得顺，和写得对，是一回事吗？"
        />
        <div className="doc-card rise">
          <span className="task-label">资料：小周入职要知道的事</span>
          <p>林姐和阿凯这两周在群里零零散散说过的</p>
          <ul>{FACTS.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：五要素发给它，再追问 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typedFive = useTypewriter(PROMPT_FIVE, step === 0, step >= 1, 7);
  const typedFollow = useTypewriter(PROMPT_FOLLOW, step === 2, step >= 3, 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="五要素发出去，再追问一句" compact>
      <div className="demo cols">
        <div className="stack">
          <div className="ask-card">
            <div className="ask-bar">
              <span className="task-label">发给 Claude · 五要素，资料贴在后面</span>
              <span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发出" : "老师正在写"}</span>
            </div>
            <p className="chat-text">{step >= 1 ? PROMPT_FIVE : typedFive}<i className={step === 0 ? "caret" : "caret off"} /></p>
          </div>
          <div className={`ask-card ${show(step, 2)}`}>
            <div className="ask-bar"><span className="task-label">再追问</span></div>
            <p className="chat-text short">{step >= 3 ? PROMPT_FOLLOW : typedFollow}<i className={step === 2 ? "caret" : "caret off"} /></p>
          </div>
        </div>
        <div className="stack">
          <div className={`stack ${show(step, 1)}`}>
            <span className="task-label demo-note-label">它交回来的入职须知</span>
            <NoteDoc text={FINISHED_NOTE} small />
          </div>
          <div className={`reply-card ${show(step, 3)}`}>
            <span className="task-label">它指出的</span>
            <ul>
              <li>周五下午茶：资料里写着 10 月起已经取消</li>
              <li>周会：11 月起从周一改到了周二</li>
              <li>12 月 23 日是周三，本来能在家办公，但当天要去现场</li>
            </ul>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── walk：真实界面，第一次带着做 ───────────── */

type Ring = { no: string; x: number; y: number; w: number; h: number };
type Shot = { src: string; title: string; text: string; alt: string; width: number; rings: Ring[] };

/** Real Claude screenshots (claude.ai, taken 2026-12-15). Rings are percentages of the picture. */
const SHOTS: Shot[] = [
  {
    "src": "images/claude-01-ask.jpg",
    "title": "打开 claude.ai，写一句",
    "text": "① 写在这个框里，② 点橙色按钮发送",
    "alt": "Claude 的输入框，写着“帮我写一份新员工入职须知。”",
    "width": 1400,
    "rings": [
      { "no": "①", "x": 3.1, "y": 11.9, "w": 30.7, "h": 27.1 },
      { "no": "②", "x": 91.8, "y": 59.3, "w": 5.4, "h": 30.5 }
    ]
  },
  {
    "src": "images/claude-02-reply.jpg",
    "title": "看它写了什么",
    "text": "① 方括号是它不知道、等你填的",
    "alt": "Claude 写的新员工入职须知开头，公司名称留着方括号",
    "width": 1400,
    "rings": [
      { "no": "①", "x": 12.6, "y": 44.6, "w": 13.5, "h": 18.9 }
    ]
  },
  {
    "src": "images/claude-03-paste.jpg",
    "title": "把资料贴在后面",
    "text": "① 五要素后面整段贴上，② 一起发",
    "alt": "输入框里贴着小周入职资料的最后几条",
    "width": 1400,
    "rings": [
      { "no": "①", "x": 1.5, "y": 0.9, "w": 70.6, "h": 67.3 },
      { "no": "②", "x": 94.1, "y": 79.5, "w": 4.8, "h": 16.4 }
    ]
  },
  {
    "src": "images/claude-04-copy.jpg",
    "title": "复制，存进作业",
    "text": "① 点复制，贴进 day-01-work.md 保存",
    "alt": "Claude 回答末尾的复制、朗读、重试三个小图标",
    "width": 1200,
    "rings": [
      { "no": "①", "x": 1.8, "y": 42.1, "w": 4.9, "h": 19.8 }
    ]
  }
];

function WalkSlide() {
  const step = useStep("walk");
  const [picked, setPicked] = useState<number | null>(null);
  const spoken = Number.isFinite(step) ? Math.min(step, SHOTS.length - 1) : 0;
  useEffect(() => setPicked(null), [step]);
  const now = picked ?? spoken;
  const shot = SHOTS[now];
  return (
    <Frame slideId="walk" eyebrow="老师操作 · 真实界面" title="第一次用 Claude：从打开到存好" compact>
      <div className="walk">
        <figure className="walk-shot">
          <div className="walk-pic" style={{ maxWidth: shot.width }}>
            <img src={asset(shot.src)} alt={shot.alt} />
            {shot.rings.map((r) => (
              <span key={r.no} className={`walk-ring${r.w < 6 && r.x < 10 ? " tight" : ""}`} style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}><b>{r.no}</b></span>
            ))}
          </div>
        </figure>
        <ol className="walk-steps">
          {SHOTS.map((item, i) => (
            <li key={item.src}>
              <button type="button" className={`walk-step ${i === now ? "on" : ""}`} aria-current={i === now ? "step" : undefined} onClick={() => setPicked(i)}>
                <span className="walk-no">{i + 1}</span>
                <span><b>{item.title}</b>{item.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice：在你自己的 Claude 里做，回来对照四条 ───────────── */

const CHECKS = [
  { id: "made-up", text: "一句话版里，找出至少两样公司没说过的东西" },
  { id: "missed", text: "漏掉的事里，有“周会改到周二”或“没有车位”" },
  { id: "source", text: "须知每一条都有原话，下午茶没当成现在的福利" },
  { id: "quote", text: "Claude 指出的每一句，你都能在资料里找到原文" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("two-asks");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="在你自己的 Claude 里，把同一件活问两次" compact>
      <div className="practice wide">
        <div className="stack">
          <ol className="steps">
            <li>只发一句话，不给资料，看它写什么</li>
            <li>对着资料，记下它编了什么、漏了什么</li>
            <li>发五要素那段，后面贴上资料</li>
            <li>追问：有没有过期或矛盾的消息</li>
            <li>存成模板，作业写进 day-01-work.md</li>
          </ol>
          <TaskChecklist practiceId="two-asks" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的须知，对照四条检查</p>}
        </div>
        {showFinished ? (
          <div className="stack">
            <span className="task-label">做好的样子 · 发给小周的入职须知</span>
            <div className="finished doc-card"><NoteDoc text={FINISHED_NOTE} small /></div>
          </div>
        ) : (
          <div className="practice-copies">
            <CopyBox compact className="tall" label="资料 onboarding-facts.md" text={ONBOARDING_FACTS} />
            <CopyBox compact className="tall" label="② 五要素，资料贴在后面" text={PROMPT_FIVE} />
            <CopyBox compact label="① 只发这一句" text={PROMPT_ONE} />
            <CopyBox compact label="③ 追问" text={PROMPT_FOLLOW} />
            <CopyBox compact className="span" label="④ 存成模板" text={PROMPT_TEMPLATE} />
          </div>
        )}
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个最常见的坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个最常见的坑" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">只看写得顺不顺</span>
          <div className="fix-art line-art">
            <p><span>读起来</span><b>很顺</b></p>
            <p><span>对过资料</span><b className="weak">没有</b></p>
          </div>
          <p><b>没对照资料</b>读着顺不代表是真的。逐条在资料里找原话，找不到的都算编的</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">限制太虚</span>
          <div className="fix-art quote-art">
            <p className="weak">限制：写得专业一点</p>
            <p className="good">限制：只用资料里写了的事，没写的列待确认</p>
          </div>
          <p><b>限制要能检查</b>只用资料里的事、没写的列待确认，这种写法才管用</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">过期的也写进去</span>
          <div className="fix-art line-art">
            <p><span>周五下午茶</span><b className="weak">写成了福利</b></p>
            <p><span>资料里写着</span><b>10 月起已取消</b></p>
          </div>
          <p><b>限制里加一句</b>发现过期或矛盾的消息，单独指出来，再让它检查一遍</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>核对时先看</b>日期和钱，错了最麻烦；再看像每家公司都有的规定，多半是它猜的
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

const TRANSFER = "挑你这周真要写的一件东西（通知、邮件、说明都行），先一句话问一次，再按五要素问一次，把两个结果并排放着看。";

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
          <p className="transfer">再练一次：{TRANSFER}</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <StepsSlide key="steps" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <WalkSlide key="walk" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
