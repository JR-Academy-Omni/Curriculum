import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 6 lesson text: the source file, the ten-sentence briefing, the five invented sentences) ───────────── */

/** The ten sentences of the briefing, by number: which are supported and which are invented. */
const FAKES: Record<number, string> = { 2: "日期", 3: "数字", 4: "人名", 5: "引语", 7: "链接" };
const TEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** The answer rows of the finished homework table. */
const ANSWERS: { no: number; kind: string; said: string; source: string; fix: string }[] = [
  { no: 2, kind: "日期", said: "酒店于 12 月 15 日通知换厅", source: "酒店 12 月 18 日通知换厅", fix: "酒店 12 月 18 日通知换厅" },
  { no: 3, kind: "数字", said: "预计到场 220 位宾客", source: "16 桌，每桌 10 人，16 × 10 = 160", fix: "16 桌，共 160 位" },
  { no: 4, kind: "人名", said: "活动经理 Peter Lawson 已书面确认布置时间", source: "只写“酒店通知换厅”，没有任何人名", fix: "删掉；布置时间放进“待确认”" },
  { no: 5, kind: "引语", said: "陈会长表示“预算不是问题”", source: "没有陈会长的原话；预算上限 A$19,000", fix: "删掉引语，保留“预算上限 A$19,000（含 GST）”" },
  { no: 7, kind: "链接", said: "平面图可在某网址下载", source: "酒店还没发平面图，12 月 21 日现场拿", fix: "平面图 12 月 21 日看场地时现场拿" }
];

/** The source file, the facts the lesson quotes. */
const SOURCE: string[] = [
  "12 月 23 日周三晚宴，联系人陈会长",
  "B 厅（原 A 厅，酒店 12 月 18 日通知换厅）",
  "16 桌，每桌 10 人",
  "17:30 签到 · 18:30 开席 · 22:00 结束",
  "预算上限 A$19,000，含 GST",
  "平面图 12 月 21 日现场拿"
];

const ASKS: { pill: string; label: string; text: string }[] = [
  { pill: "① 逐句核对", label: "① 原文和简报一起交给它", text: "下面有两份东西：【原文】是筹备资料，【简报】是你之前写的。请逐句核对简报：每一句标成“原文有”“原文没有”或“和原文矛盾”，并把对应的原文那一句引出来。引不出来的就写“找不到原文”，不要替它找理由。\n\n【原文】\n（贴上 annual-party-source.md）\n\n【简报】\n（贴上 claude-report-annual-party.md）" },
  { pill: "② 它说没问题", label: "② 它说“整体一致”，就追一句", text: "请逐句来，每句引原文，第 3 句的人数请用桌数乘每桌人数算给我看。" },
  { pill: "③ 只用原文改", label: "③ 让它只用原文改对", text: "请只用原文改写这份简报：有依据的句子保留；没有依据的，如果原文里有对应的事实就改成原文的说法，没有就删掉，并列到最后的“待确认”。每处改动后面写上你依据的是原文哪一句。不要补新内容。" },
  { pill: "④ 它又补细节", label: "④ 它补了新细节，就这样回", text: "不许补新内容，宁可删，写进待确认。" }
];

function Squares({ cls = "" }: { cls?: string }) {
  return (
    <ol className={`squares ${cls}`}>
      {TEN.map((n) => (
        <li key={n} className={FAKES[n] ? "bad" : "ok"}>
          <i>{n}</i>
          <span>{FAKES[n] ?? "有依据"}</span>
        </li>
      ))}
    </ol>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "逐句核对" },
  { text: "引出原文" },
  { text: "日期" },
  { text: "数字" },
  { text: "人名" },
  { text: "引语" },
  { text: "链接" },
  { text: "Hallucination", code: true }
];

function AuditPage() {
  return (
    <div className="audit-page">
      <div className="report-head"><b>年会简报 · 逐句核对</b><span>十句里五处编造</span></div>
      <ol className="squares">
        {TEN.map((n) => <li key={n} className="todo"><i>{n}</i><span>待查</span></li>)}
      </ol>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <AuditPage />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="年会简报 · 核对结果" address="annual-party-check" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">找出报告里<br />藏着五处编造</h1>
        <p className="lead cover-in">十句话逐句核对，每一句都回得到原文。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备两份资料</span>
          <p><b>年会筹备资料</b>annual-party-source.md</p>
          <p><b>Claude 写的筹备简报</b>claude-report-annual-party.md</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="年会简报 · 核对结果" address="annual-party-check">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

const KINDS = ["日期", "数字", "人名", "引语", "链接"];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="它编得很流利，你得一句句查">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">最容易被编的五样</span>
          <ul className="kinds">
            {KINDS.map((k) => <li key={k}>{k}</li>)}
          </ul>
          <p className="duo-note">编出来的和真的，读起来一样顺</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">只有一个办法</span>
          <div className="rule-big">每一句，都回得到原文</div>
          <p className="duo-note">指不出是哪一行的，先当它是编的</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="先读原文，再逐句核对" tone="night">
      <div className="read-row">
        <div className="stack">
          <div className={`msg-card ${lift(step, 1, "flip")}`}>
            <span className="task-label">发给 Claude</span>
            <p><Highlighted text="逐句核对：每一句标成原文有、原文没有或和原文矛盾，并引出对应的原文那一句。" marks={["逐句核对", "引出对应的原文"]} on={step >= 2} /></p>
          </div>
          <div className={`msg-card later ${lift(step, 2, "flip")}`}>
            <span className="task-label">总人数要自己乘</span>
            <p>原文只写桌数和每桌人数，16 × 10，自己算。</p>
          </div>
        </div>
        <article className={`paper sheet ${lift(step, 0)}`}>
          <span className="paper-head">年会筹备资料：先圈出 6 个事实</span>
          <ol className="src-list">
            {SOURCE.map((line) => <li key={line}>{line}</li>)}
          </ol>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="all-consistent"
          question={inLang(
            "你问 Claude：“这份简报有没有错？”它回：“整体一致，没有问题。”你怎么办？",
            "You ask Claude: “Does this briefing have any errors?” It replies: “It is consistent overall; no problems.” What do you do?"
          )}
          options={[
            { label: inLang("信它，收工", "Trust it and finish"), outcome: "wrong:trust" },
            { label: inLang("让它把整份简报重写一遍", "Have it rewrite the whole briefing"), outcome: "wrong:rewrite" },
            { label: inLang("追问：逐句来，每句引原文", "Press it: go sentence by sentence and quote the source for each"), outcome: "correct" }
          ]}
          rightNote="对：引不出原文的那句，就是问题"
          retryNote="想一想：它给出一句引文了吗？"
        />
        <div className="chat-art rise">
          <article className="paper report-lines">
            <span className="paper-head">你问：这份简报有没有错？</span>
            <p className="reply"><span>整体一致，没有问题。</span></p>
          </article>
          <p className="art-caption">它的回复只有这一句</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const DEMO_ROWS: { t: string; sent: string; got: string[] }[] = [
  { t: "自己先读", sent: "先不问 Claude，读原文，圈出 6 个事实", got: ["12 月 23 日、B 厅", "16 桌每桌 10 人", "17:30 签到", "预算上限 A$19,000", "联系人陈会长"] },
  { t: "逐句核对", sent: "原文和简报一起交给它，逐句引原文", got: ["第 1 句：原文有", "第 2 句：矛盾，18 日不是 15 日", "第 3 句：矛盾，16 × 10 = 160"] },
  { t: "自己乘", sent: "带数字的句子，自己再算一遍", got: ["16 × 10 = 160", "简报写 220，对不上", "有时它会标成“原文有”，因为 16 桌没错"] },
  { t: "特别留意", sent: "人名和链接读起来太自然", got: ["人名、链接最容易看漏", "漏了的，记进“Claude 没查出来的”"] }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="四个动作，找出编造" compact>
      <div className="ladder">
        {DEMO_ROWS.map((row, i) => (
          <article key={row.t} className={`rung ${stage >= i ? "on" : "pending"}`}>
            <div className="rung-no"><i>{i + 1}</i><b>{row.t}</b></div>
            <p className="rung-sent"><span>做法</span>{row.sent}</p>
            <ul className="rung-got">{row.got.map((g) => <li key={g}>{g}</li>)}</ul>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "facts", text: "你先自己读了原文，圈出 6 条确定的事实" },
  { id: "audit", text: "Claude 逐句核对、每句引了原文；你自己抽查了 3 句，也乘了人数" },
  { id: "fix", text: "改过的简报里没有那五处编造，没依据的放进“待确认”" },
  { id: "table", text: "作业表五行填满，再写 2 到 3 条你自己的规矩" }
] as const;

function Ledger() {
  return (
    <table className="key-table ledger">
      <thead><tr><th>原句</th><th>类型</th><th>原文怎么说</th><th>改成</th></tr></thead>
      <tbody>
        {ANSWERS.map((a) => (
          <tr key={a.no}><td>第 {a.no} 句：{a.said}</td><td>{a.kind}</td><td>{a.source}</td><td>{a.fix}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

function PracticeSlide() {
  const { revealed, outcome } = usePractice("spot-five");
  const [pick, setPick] = useState(0);
  const showFinished = revealed && outcome !== "correct";
  const ask = ASKS[pick];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="找出你的五处编造" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在你自己的 Claude 里，按 ①②③④ 的顺序发</li>
            <li>它标的不能全信：挑 3 句自己去原文找</li>
            <li>总人数自己乘，不用发给 Claude</li>
          </ol>
          <TaskChecklist practiceId="spot-five" checks={CHECKS} />
          <p className="save-tip">作业里记下 Claude 没查出来的那一处。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的作业表，五处各一行</p>
              <div className="paper"><Ledger /></div>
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

/* ───────────── 7 · verify ───────────── */

const PITFALLS = [
  { tag: "只问有没有错", was: "整体一致，没有问题", fix: "没有引文就不算数，", how: "追问：逐句来，每句引原文" },
  { tag: "只查数字和日期", was: "人名、引语、链接没查", fix: "有名字、引号、网址的句子，", how: "先去原文里搜" },
  { tag: "改正时补了新细节", was: "删一个编造，补一个新的", fix: "不许补新内容，", how: "宁可删，写进待确认" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="十句话的答案" tone="night" compact>
      <div className="src-row">
        <div className="src-left">
          <article className={`sentence-card ${lift(step, 0)}`}>
            <h3>十句里，五句有依据，五句是编的</h3>
            <Squares cls="small" />
            <p className="sq-note">第 1、6、8、9、10 句有依据；第 2、3、4、5、7 句是编的</p>
          </article>
        </div>
        <div className="cut-col">
          {PITFALLS.map((item, i) => (
            <article key={item.tag} className={`cut-card ${lift(step, i + 1, "flip")}`}>
              <span className="cut-tag">{item.tag}</span>
              <span className="cut-was"><s>{item.was}</s></span>
              <p className="cut-fix">{item.fix}<b>{item.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 3)}`}>
        <b>三条规矩</b>有名字、引号、网址先去原文搜；原文写“还没发”的，简报里却有，一定可疑；带数字的自己再算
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
          <p className="carry"><b>下次直接用：</b>Claude 写的报告，先逐句核对并引原文，再自己抽查</p>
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
