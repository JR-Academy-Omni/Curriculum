import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 9 lesson text: the internal notes, the three finished versions) ───────────── */

const NOTES = {
  money: "钱：餐 A$9,800、场地 A$2,600、音响 A$1,400、摄影 A$800，合计 A$14,600。预算上限 A$19,000，还剩 A$4,400",
  discount: "换厅这事酒店没提折扣，我觉得可以去争取场地费减免。要不要争取，得林姐定",
  hall: "B 厅，16 桌，每桌 10 人，共 160 位。入口走侧门，正门有指示牌",
  visit: "陈会长 12/21 15:00–17:00 可以来看 B 厅，阿凯陪同"
};
const CANT_SEE = ["预算上限和已用金额", "对酒店的抱怨", "争取减免的想法", "对他本人的评价"];

const FOR_LIN: { label?: string; text: string }[] = [
  { text: "林姐，年会（12/23）筹备基本到位，有一件事要你定。" },
  { label: "要你定", text: "酒店 12/18 才通知换厅（A 厅空调维修），没提折扣。要不要向酒店争取 B 厅场地费减免？场地费 A$2,600。我觉得可以争取，等你定。" },
  { label: "钱", text: "餐、场地、音响、摄影合计 A$14,600，预算上限 A$19,000，还剩 A$4,400。" },
  { label: "风险", text: "素食约 12 份，商会还没书面确认，最迟 12/21 要回复，不然餐厅来不及备。" },
  { label: "其他都顺", text: "B 厅 16 桌 160 位；声海 16:00 进场；摄影 Mia 已确认；陈会长 12/21 15:00–17:00 来看场地。" }
];
const FOR_CHEN = [
  "陈会长您好，",
  "12 月 23 日年会的场地有一处调整：由 A 厅换到 B 厅（A 厅空调临时要维修，酒店 12 月 18 日通知了我们）。B 厅放得下 16 桌，时间、菜单、节目都不变。",
  "对客人有一处变化：入口改走侧门，酒店会在正门放指示牌。",
  "想先看 B 厅的话，12 月 21 日下午 3 点到 5 点可以，阿凯陪您。",
  "另外想麻烦您：素食份数目前按约 12 份，请在 21 日前回复确认，餐厅才来得及备。"
];
const FOR_KAI = [
  "12/21 15:00–17:00 陪陈会长看 B 厅，顺便现场拿酒店的平面图（他们还没发）",
  "12/23 当天 14:00 先到场盯布置；声海 16:00 进场，你确认",
  "入口走侧门，正门指示牌要酒店放，到场先看有没有",
  "17:30 开始签到，陈会长很在意签到快不快，提前看一眼队伍",
  "素食约 12 份，12/21 前要商会回复，我去催",
  "场地费要不要争取减免，林姐定了我再告诉你"
];

const SEARCH_TERMS = ["19,000", "14,600", "4,400", "拖", "减免"];
const FACTS = ["12/23", "B 厅", "16 桌", "16:00", "17:30"];

const FIRST_ASK = "请把下面的内部笔记改写成给老板林姐的进展。她一分钟内要看完：先说结论，再单独列出“要她决定的事”，再说钱和风险。不超过 200 字，用我给的数字，不要新增任何信息。\n\n（贴上 annual-party-internal-update.md）";
const SECOND_ASK = "请用下面的换厅信息和内部笔记，写一封给陈会长的简短邮件，他是客户。他只关心：活动有没有变化、对客人有什么影响、他要不要做什么。请不要写任何公司内部的钱、成本、对酒店的看法，也不要提我们内部的决定。先说结论，不超过 150 字。\n\n（贴上 venue-change-brief.md 和 annual-party-internal-update.md）";
const THIRD_ASK = "请把内部笔记改写成给同事阿凯的任务清单。他是项目经理，要的是：他要做什么、几点、在哪、和谁。每条一行，不要写钱的细账，加一句他需要特别留意的事。";
const FOURTH_ASK = "请检查给陈会长的那封信：有没有出现这几类内部信息：预算上限或已用金额、对酒店的抱怨、争取减免的想法、对陈会长的评价。再对比三个版本里的日期、桌数、时间是否一致，不一致的地方列出来。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "给老板" }, { text: "给客户" }, { text: "给同事" }, { text: "不能看到" }, { text: "同一份事实" }, { text: "自己搜一遍" }];

function ThreeMini() {
  return (
    <div className="three-mini">
      <div><b className="who-chip coral">林姐</b><span>结论在前，要你定：是否争取场地费减免</span></div>
      <div><b className="who-chip sky">陈会长</b><span>场地由 A 厅换到 B 厅，时间、菜单、节目都不变</span></div>
      <div><b className="who-chip mint">阿凯</b><span>12/23 当天 14:00 先到场盯布置</span></div>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <ThreeMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="年会筹备进展 · 三个版本" address="annual-party-three-versions.md" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一件事，<br />写给三个人</h1>
        <p className="lead cover-in">老板、客户、同事各看各的，客户版里不能漏出内部的话。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>两份资料</b>年会筹备进展（内部笔记）、换厅邮件要点</p>
          <p><b>先想好</b>哪句话给谁看</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="年会筹备进展 · 三个版本" address="annual-party-three-versions.md">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三个读者 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="同一件事，三个人要的不一样">
      <div className="readers">
        <article className={`reader coral ${lift(step, 0, "flip")}`}>
          <span className="who-chip coral">林姐 · 老板</span>
          <h3>结论，和要我定的事</h3>
          <p className="want">结论、钱、要她定的事、风险</p>
          <p className="not"><small>不需要</small>每个小步骤</p>
        </article>
        <article className={`reader sky ${lift(step, 1, "flip")}`}>
          <span className="who-chip sky">陈会长 · 客户</span>
          <h3>跟我有什么关系</h3>
          <p className="want">活动有没有变化，他要不要做什么</p>
          <p className="not"><small>不需要</small>公司内部的钱和分工</p>
        </article>
        <article className={`reader mint ${lift(step, 2, "flip")}`}>
          <span className="who-chip mint">阿凯 · 同事</span>
          <h3>我今天干什么</h3>
          <p className="want">他要做什么、几点、在哪</p>
          <p className="not"><small>不需要</small>钱的细账</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · hide：改写前，先列“不能看到” ───────────── */

function HideSlide() {
  const step = useStep("hide");
  return (
    <Frame slideId="hide" eyebrow="讲解" title="改写前，先列“不能看到”" tone="night">
      <div className="hide-row">
        <ul className="note-lines paper">
          <li className={`lock ${step >= 2 ? "on" : ""}`}><span className="tag">不给客户</span>{NOTES.money}</li>
          <li className={`lock ${step >= 2 ? "on" : ""}`}><span className="tag">不给客户</span>{NOTES.discount}</li>
          <li>{NOTES.hall}</li>
          <li>{NOTES.visit}</li>
        </ul>
        <div className={`cant ${show(step, 1)}`}>
          <p className="cant-title">陈会长不能看到</p>
          {CANT_SEE.map((item, i) => <div key={item} className="cant-card"><i>{i + 1}</i>{item}</div>)}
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
          practiceId="not-for-client"
          question={inLang(
            "笔记里有三句。哪一句不能写进给陈会长的邮件？",
            "The notes have three lines. Which one must not go into the email to Chen?"
          )}
          options={[
            { label: inLang("入口改走侧门，正门有指示牌", "The entrance is now the side door, with a sign at the front"), outcome: "wrong:entrance" },
            { label: inLang("酒店 12/18 才通知，太拖了", "The hotel only told us on 12/18, far too late"), outcome: "correct" },
            { label: inLang("12/21 15:00–17:00 可以来看 B 厅", "He can see Hall B on 12/21, 15:00–17:00"), outcome: "wrong:visit" }
          ]}
          rightNote="对：对酒店的抱怨，客户用不上"
          retryNote="想一想：哪一句是内部的埋怨？"
        />
        <div className="three-lines rise">
          <article className="paper"><span className="paper-head">笔记里的一句</span><p>入口走侧门，正门有指示牌</p></article>
          <article className="paper"><span className="paper-head">笔记里的一句</span><p>12/18 酒店才通知换厅，太拖了，下次合同里要写明提前多久通知</p></article>
          <article className="paper"><span className="paper-head">笔记里的一句</span><p>陈会长 12/21 15:00–17:00 可以来看 B 厅</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：三个版本 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="三个版本，各说各的" compact>
      <div className="docs">
        <article className={`doc ${lift(step, 0, "flip")}`}>
          <span className="who-chip coral">给林姐</span>
          {FOR_LIN.map((row) => <p key={row.text}>{row.label && <b>{row.label}：</b>}{row.text}</p>)}
        </article>
        <article className={`doc ${lift(step, 1, "flip")}`}>
          <span className="who-chip sky">给陈会长</span>
          {FOR_CHEN.map((row) => <p key={row}>{row}</p>)}
        </article>
        <article className={`doc ${lift(step, 2, "flip")}`}>
          <span className="who-chip mint">给阿凯</span>
          <p>阿凯，年会这几件事交给你：</p>
          <ul>{FOR_KAI.map((row) => <li key={row}>{row}</li>)}</ul>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · search：写完，自己搜 ───────────── */

function SearchSlide() {
  const step = useStep("search");
  return (
    <Frame slideId="search" eyebrow="老师演示" title="写完，自己搜一遍">
      <div className="srch">
        <article className={`srch-card ${lift(step, 0, "flip")}`}>
          <h3>在客户版里搜</h3>
          <div className="srch-rows">
            {SEARCH_TERMS.map((term) => <div key={term} className={/\d/.test(term) ? "" : "zh"}>{term}<span>0 处</span></div>)}
          </div>
        </article>
        <article className={`srch-card ${lift(step, 1, "flip")}`}>
          <h3>三个版本，同一份事实</h3>
          <div className="facts-chips">{FACTS.map((fact) => <span key={fact}>{fact}</span>)}</div>
          <p>日期、桌数、时间，三个版本里都一致</p>
        </article>
        <p className={`cut-line ${show(step, 1)}`}>第一次的客户版里有一句 <s>酒店通知得比较晚</s><b>删掉：对客户没有意义，还像在埋怨</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "table", text: "三个读者的表填完了，陈会长那一行写到预算、对酒店的抱怨、争取减免的想法" },
  { id: "kinds", text: "三个版本各说各的：老板版有结论和“要你定”，客户版先说变化，同事版每条有时间" },
  { id: "clean", text: "客户版你自己搜过 19,000、14,600、4,400、拖、减免，一个都没有" },
  { id: "same", text: "三个版本里日期、桌数、时间一致" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("three-readers");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把一份进展写给三个人" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先不问 Claude，自己填表：三个读者最关心、不需要、不能看到什么</li>
            <li>在你自己的 Claude 里依次发 ①②③，三个版本各写一次</li>
            <li>发 ④ 让它查客户版，再自己搜一遍</li>
          </ol>
          <TaskChecklist practiceId="three-readers" checks={CHECKS} />
          <p className="save-tip">两份资料就在课文页。作业里存好三个版本和你的核对。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是写好的三个版本，客户版里没有内部的话</p>
              <div className="paper"><h3>给林姐</h3>{FOR_LIN.map((row) => <p key={row.text}>{row.label && <b>{row.label}：</b>}{row.text}</p>)}</div>
              <div className="paper"><h3>给陈会长</h3><p>{FOR_CHEN.slice(1).join("")}</p></div>
              <div className="paper"><h3>给阿凯</h3><p>{FOR_KAI.join("；")}</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 写给林姐（再贴上内部笔记）" text={FIRST_ASK} compact />
              <CopyBox label="② 写给陈会长（再贴上两份资料）" text={SECOND_ASK} compact />
              <CopyBox label="③ 写给阿凯" text={THIRD_ASK} compact />
              <CopyBox label="④ 查客户版，对三个版本" text={FOURTH_ASK} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify：三个坑 ───────────── */

const PITFALLS = [
  { bad: "三个版本只是把同一段话换了语气", fix: "读者不同，内容也要不同" },
  { bad: "客户版里留了钱或抱怨", fix: "先列“不能看到”，写完自己搜，别只信 Claude 说“没有”" },
  { bad: "每个版本的日期、桌数略有不同", fix: "对着同一份事实核对，改完再核对一遍" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个坑，别踩" tone="night" compact>
      <div className="mk-row">
        <div className="mk-col">
          {PITFALLS.map((item, i) => (
            <article key={item.bad} className={`mk ${lift(step, i, "flip")}`}>
              <i>{i + 1}</i>
              <h3>{item.bad}</h3>
              <p>{item.fix}</p>
            </article>
          ))}
        </div>
        <article className={`paper big lin-card facts-card ${lift(step, 2)}`}>
          <span className="paper-head">同一份事实</span>
          <div className="facts-chips">{FACTS.map((fact) => <span key={fact}>{fact}</span>)}</div>
          <span className="lin-foot">三个版本都对着它，改完核对一遍</span>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · wrap ───────────── */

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
          <p className="carry"><b>下次直接用：</b>要把一件事告诉两三类人，先在纸上各写一行：他最关心什么，哪些话不能让他看到，再让 Claude 写</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <HideSlide key="hide" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <SearchSlide key="search" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
