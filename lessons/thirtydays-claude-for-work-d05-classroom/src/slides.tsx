import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 5 lesson text: the three sources, the four steps, the finished report) ───────────── */

const HEADLINE = "11 月完成 6 场活动，合同额 A$75,500，比 10 月多 A$14,300（+23.4%）；客户平均打分 4.3，主要问题是签到慢，建议买电子签到设备（A$1,850）。";

/** The November sheet: seven events, one of them cancelled (E05 星河读书会, deposit 600 refunded). */
const EVENTS: { id: string; done: boolean }[] = [
  { id: "E01", done: true }, { id: "E02", done: true }, { id: "E03", done: true }, { id: "E04", done: true },
  { id: "E05", done: false }, { id: "E06", done: true }, { id: "E07", done: true }
];

/** The key-number table of the finished report: metric, November, where it comes from. */
const KEY_ROWS: { metric: string; value: string; from: string }[] = [
  { metric: "完成场次", value: "6 场（另有 1 场取消）", from: "活动表，状态“已完成”的 6 行" },
  { metric: "合同额（含 GST）", value: "A$75,500", from: "活动表 E01、E02、E03、E04、E06、E07 相加" },
  { metric: "和 10 月比", value: "+A$14,300（+23.4%）", from: "项目记录 11/28：10 月 A$61,200" },
  { metric: "服务人数", value: "635 人", from: "活动表 6 场已完成的人数相加" },
  { metric: "客户平均打分", value: "4.3 / 5", from: "回访表 6 条：5、4、5、3、4、5" }
];
const CHECKED = [
  "取消的 E05 没算进去：6 场、A$75,500",
  "平均分自己算一遍：26 ÷ 6 ≈ 4.3",
  "增长率：14,300 ÷ 61,200 ≈ 23.4%"
];

/** The four messages the learner sends, in order. */
const ASKS: { pill: string; label: string; text: string }[] = [
  { pill: "① 抽数字", label: "① 只抽数字：把活动表交给它", text: "这是 11 月活动表（从今天的资料复制 sales-nov.csv 全文，贴在这句后面）。先不要写报告，只算这几个数：已完成几场、合同额合计、服务人数合计、取消了几场。每个数写出用了哪几行、怎么算的。注意状态那一列。" },
  { pill: "② 归纳反馈", label: "② 把客户回访交给它，归类并算平均分", text: "这是客户回访（贴上）。请归成两类：客户夸了什么、客户抱怨了什么，每类后面写是哪几场说的。再算平均打分，写出算式。" },
  { pill: "③ 连起来", label: "③ 交项目记录，和前两步连起来", text: "这是阿凯的项目记录（贴上）。结合前面算出的数字和反馈：1）每个问题有没有对应的解决办法或建议；2）11 月比 10 月多了多少，写出算式；3）12 月有什么要老板知道的。" },
  { pill: "④ 成稿", label: "④ 成稿：只用前面算过的数字", text: "请把以上内容写成给林姐的 11 月月报，五块：一句话结论、关键数字（表格：指标、11 月、出处）、客户反馈、问题和建议、12 月预告。只用前面算过、核对过的数字，不要新算。" }
];

function KeyTable() {
  return (
    <table className="key-table">
      <thead><tr><th>指标</th><th>11 月</th><th>出处</th></tr></thead>
      <tbody>{KEY_ROWS.map((r) => <tr key={r.metric}><td>{r.metric}</td><td>{r.value}</td><td>{r.from}</td></tr>)}</tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "抽数字" },
  { text: "归纳反馈" },
  { text: "连起来" },
  { text: "成稿" },
  { text: "每个数有出处" },
  { text: "Prompt Chaining", code: true }
];

function ReportPage() {
  return (
    <div className="report-page">
      <div className="report-head"><b>拾光活动 11 月月报</b><span>给林姐</span></div>
      <p className="report-lead">{HEADLINE}</p>
      <ul className="report-stats">
        <li><b>6 场</b>完成</li>
        <li><b>A$75,500</b>合同额</li>
        <li><b>4.3</b>客户平均打分</li>
      </ul>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <ReportPage />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="拾光活动 · 11 月月报" address="november-report" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">三份资料<br />拼出一份月报</h1>
        <p className="lead cover-in">分四步做，每个数字都说得出来自哪里。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备三份资料</span>
          <p><b>11 月活动表</b>sales-nov.csv</p>
          <p><b>客户回访</b>client-feedback-nov.md</p>
          <p><b>阿凯的项目记录</b>project-log-nov.md</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="拾光活动 · 11 月月报" address="november-report">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一次丢三份 vs 拆成四步 ───────────── */

const CHAIN = [
  { t: "抽数字", from: "活动表" },
  { t: "归纳反馈", from: "客户回访" },
  { t: "连起来", from: "项目记录 + 前两步" },
  { t: "成稿", from: "只用算过的数字" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一次说完，数字最容易出错">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">三份一起丢，说“写月报”</span>
          <div className="funnel">
            <span>活动表</span><span>客户回访</span><span>项目记录</span>
          </div>
          <div className="funnel-arrow" aria-hidden>▼</div>
          <div className="report-guess">
            <p>合同额 <i>？</i>　场次 <i>？</i>　平均分 <i>？</i></p>
          </div>
          <p className="duo-note">错了，你也查不出错在哪</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">拆成四步（Prompt Chaining）</span>
          <ol className="chain">
            {CHAIN.map((item, i) => (
              <li key={item.t}><i>{i + 1}</i><b>{item.t}</b><small>{item.from}</small></li>
            ))}
          </ol>
          <p className="duo-note">每一步的结果，你都能核对</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：只抽数字，先看状态那一列 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="第一步：只抽数字" tone="night">
      <div className="read-row">
        <div className="stack">
          <div className={`msg-card ${lift(step, 0, "flip")}`}>
            <span className="task-label">发给 Claude</span>
            <p><Highlighted text="先不要写报告，只算几个数，每个数写出用了哪几行、怎么算的。注意状态那一列。" marks={["只算几个数", "注意状态那一列"]} on={step >= 1} /></p>
          </div>
          <div className={`msg-card later ${lift(step, 2, "flip")}`}>
            <span className="task-label">第四步成稿时</span>
            <p>只用前面算过的数字。冒出新数字，问：这个数是哪一步算的？没来源就删。</p>
          </div>
        </div>
        <article className={`paper sheet ${lift(step, 1)}`}>
          <span className="paper-head">11 月活动表：状态那一列</span>
          <table className="sheet-table">
            <thead><tr><th>编号</th><th>状态</th><th>算进去吗</th></tr></thead>
            <tbody>
              {EVENTS.map((e) => (
                <tr key={e.id} className={e.done ? "" : "cancelled"}>
                  <td>{e.id}</td><td>{e.done ? "已完成" : "已取消"}</td><td>{e.done ? "算" : "不算"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sheet-sum"><b>6 场</b><b>A$75,500</b><b>635 人</b></p>
          <p className="sheet-warn">看到 7 场或 A$77,900，就是把取消的也算进去了</p>
        </article>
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
          practiceId="new-number"
          question={inLang(
            "第四步成稿里，最后一行是前三步里没算过的数字。你怎么办？",
            "In the step-four report, the last line is a number that none of the first three steps calculated. What do you do?"
          )}
          options={[
            { label: inLang("看着合理，留着", "It looks reasonable; keep it"), outcome: "wrong:keep" },
            { label: inLang("问它：这个数是哪一步算的？", "Ask it: which step did this number come from?"), outcome: "correct" },
            { label: inLang("让它把整份月报重写一遍", "Have it rewrite the whole report"), outcome: "wrong:rewrite" }
          ]}
          rightNote="对：有来源就留，没来源就删"
          retryNote="想一想：前三步算过这个数吗？"
        />
        <div className="chat-art rise">
          <article className="paper report-lines">
            <span className="paper-head">第四步，Claude 的成稿</span>
            <p><span>合同额 A$75,500</span><em>第 1 步</em></p>
            <p><span>客户平均打分 4.3</span><em>第 2 步</em></p>
            <p><span>比 10 月多 +23.4%</span><em>第 3 步</em></p>
            <p className="odd"><span>一个数字</span><em>前三步里没算过</em></p>
          </article>
          <p className="art-caption">最后一行，它自己冒出来的</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：四步，每步一个结果 ───────────── */

const DEMO_ROWS: { t: string; sent: string; got: string[] }[] = [
  { t: "抽数字", sent: "只算这几个数，写出用了哪几行；注意状态那一列", got: ["已完成 6 场", "合同额 A$75,500", "服务人数 635", "取消 1 场，E05 没算"] },
  { t: "归纳反馈", sent: "归成夸了什么、抱怨什么，写明是哪几场；算平均分", got: ["好评：灯光、菜、主持（E01、E03、E07）", "问题：签到慢（E01、E06）、音响（E04）", "平均分 26 ÷ 6 ≈ 4.3"] },
  { t: "连起来", sent: "每个问题有没有办法？比 10 月多多少？12 月要老板知道什么？", got: ["签到慢 → 电子签到 A$1,850", "音响 → 换了声海音响", "环比 +A$14,300（+23.4%）", "12 月 5 场 A$48,000，20 日撞期要 2 名临时工"] },
  { t: "成稿", sent: "写成给林姐的五块；只用前面算过的数字", got: ["一句话结论", "关键数字（带出处）", "客户反馈", "问题和建议", "12 月预告"] }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="四步做出 11 月月报" compact>
      <div className="ladder">
        {DEMO_ROWS.map((row, i) => (
          <article key={row.t} className={`rung ${stage >= i ? "on" : "pending"}`}>
            <div className="rung-no"><i>{i + 1}</i><b>{row.t}</b></div>
            <p className="rung-sent"><span>发给它</span>{row.sent}</p>
            <ul className="rung-got">{row.got.map((g) => <li key={g}>{g}</li>)}</ul>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "cancel", text: "第一步没把取消的 E05 算进去：6 场、A$75,500、635 人" },
  { id: "feedback", text: "第二步分了好评和问题，平均分有算式，问题写明是哪几场" },
  { id: "report", text: "月报五块齐全，第一句话就能看懂；表里每个数字都有出处" },
  { id: "verify", text: "合同额、平均分、增长率，你自己算过，都对得上" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("chain-check");
  const [pick, setPick] = useState(0);
  const showFinished = revealed && outcome !== "correct";
  const ask = ASKS[pick];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="四步做出你的月报" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在你自己的 Claude 里，按 ①②③④ 的顺序发，一段一段来</li>
            <li>资料：从今天的资料复制，整段贴进去</li>
            <li>最后三个数，自己算，不用发给 Claude</li>
          </ol>
          <TaskChecklist practiceId="chain-check" checks={CHECKS} />
          <p className="save-tip">作业里记下你核对过的三处。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的月报，每个数字都有出处</p>
              <div className="paper"><h3>一句话结论</h3><p>{HEADLINE}</p></div>
              <div className="paper"><h3>关键数字</h3><KeyTable /></div>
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

/* ───────────── 7 · verify：每个数字回得到出处 ───────────── */

const PITFALLS = [
  { tag: "三份一起丢", was: "一句话要月报", fix: "查不出错在哪，", how: "拆成四步，每步核对" },
  { tag: "取消的也算了", was: "7 场、A$77,900", fix: "状态是已取消的不算，", how: "6 场、A$75,500" },
  { tag: "冒出新数字", was: "成稿里有没算过的数", fix: "只用算过的，", how: "逐个问：哪一步算的？" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="每个数字，都回得到出处" tone="night" compact>
      <div className="src-row">
        <div className="src-left">
          <article className={`sentence-card ${lift(step, 0)}`}>
            <h3>做好的月报：关键数字</h3>
            <KeyTable />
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
        <b>最后</b>亲手算三个数：合同额；平均分 26 ÷ 6 ≈ 4.3；增长率 14,300 ÷ 61,200 ≈ 23.4%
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
          <p className="carry"><b>下次直接用：</b>几份资料拼一份汇报时，先抽数字、再归纳、最后成稿，成稿后核对出处</p>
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
