import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 27): notices A, B and D, watched only for the deadline. */

const RECORD_ASK = "请整理我实际完成的内容和核对记录，我会保存到作品。";

function WatchPanel({ known, alerts, note }: { known: number; alerts: number; note?: { text: string; kind: "idle" | "warn" | "ok" | "bad" } }) {
  return (
    <div className="panel" aria-label="监测状态">
      <span className="panel-title">监测记着的</span>
      <div className="status-row"><b>盯着</b><span className="sn">只看报名截止日</span>{note ? <span className={`pill ${note.kind}`}>{note.text}</span> : <span />}</div>
      <div className="status-row"><b>上次看到</b><span className="sn">报名截止日</span><span className="pill warn">{known} 日</span></div>
      <div className={`status-row ${alerts > 0 ? "is-ok" : ""}`}><b>提醒</b><span className="sn">日期变了才提醒</span><span className={`pill ${alerts > 0 ? "ok" : "idle"}`}>{alerts} 次</span></div>
    </div>
  );
}

function Notices({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <table className="orders compact facts-table">
      <thead><tr><th>这节课准备的公告</th><th>报名截止日</th></tr></thead>
      <tbody>{rows.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
    </table>
  );
}

const NOTICES = [["公告 A", "15 日"], ["公告 B", "16 日"], ["公告 D", "17 日"]] as const;

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">只盯一件事：<br />报名截止日</h1>
          <p className="lead">昨天的计划是到点就跑。今天换成盯着一份通知，截止日变了，才提醒一次。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>只关注截止日的变化监测</strong>
          <Notices rows={NOTICES.slice(0, 2)} />
          <p className="mini-note"><b>15 日 → 16 日：</b>提醒一次，同一版不再提醒。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="监测，就三个动作">
      <div className="steps-col">
        <div className="flow-cards big" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <article className={`flow-card ${show(step, 1)}`}><span className="no">01</span><b>记住上次</b><span>上次看到的截止日，下次才有得比</span></article>
          <article className={`flow-card gate ${show(step, 2)}`}><span className="no">02</span><b>只盯一项</b><span>报名截止日。人数、排版变了，不算</span></article>
          <article className={`flow-card ${show(step, 3)}`}><span className="no">03</span><b>变了才说话</b><span>提醒一次，不要一直响</span></article>
        </div>
        <p className={`callout sky ${show(step, 0)}`}>监测不是每检查一次就提醒一次。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · compare ───────────── */

function CompareSlide() {
  const step = useStep("compare");
  return (
    <Frame slideId="compare" eyebrow="讲解 · 两版公告" title="A 和 B，差一天">
      <div className="steps-col">
        <div className="versions">
          <article className={`version ${show(step, 0)}`}>
            <h3>公告 A</h3>
            <p className="line hot">报名截止日：15 日</p>
            <p className="line quiet">先记下来</p>
          </article>
          <article className={`version new ${show(step, 1)}`}>
            <h3>公告 B</h3>
            <p className="line hot">报名截止日：16 日</p>
            <p className="line quiet">今天只关注这一项</p>
          </article>
        </div>
        <p className={`callout ${show(step, 2)}`}>日期不同，只说明需要核实，不代表活动已经改期。</p>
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
          practiceId="check-again"
          question={inLang("检查 B：15 日变成 16 日，提醒了一次。再检查一遍 B，会再提醒吗？", "Checking B: the 15th became the 16th, and you were reminded once. If you check B again, will it remind you again?")}
          options={[
            { label: inLang("会，再提醒一次。", "Yes, one more reminder."), outcome: "wrong:again" },
            { label: inLang("不会，B 已经提醒过了。", "No, B has already been reminded."), outcome: "correct" },
            { label: inLang("只要看到 16 日就提醒。", "It reminds you whenever it sees the 16th."), outcome: "other" }
          ]}
          rightNote="同一版没有新变化，不再提醒"
          retryNote="想一想：日期有没有新的变化？"
        />
        <WatchPanel known={16} alerts={1} note={{ text: "B 已提醒", kind: "ok" }} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const at = Math.min(step, 2);
  const notes = [
    { text: "检查 B", kind: "warn" as const },
    { text: "没有新变化", kind: "idle" as const },
    { text: "读取失败", kind: "bad" as const }
  ];
  const rows = [
    ["检查 B", "截止日 15 日 → 16 日", "提醒 1 次", "ok", "run"],
    ["再查 B", "同一版，或只改了人数、排版", "不提醒", "idle", ""],
    ["读取失败", "不清空，仍记着上次的 16 日", "仍是 16 日", "bad", "miss"]
  ] as const;
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="三种情况，看监测怎么做">
      <div className="split">
        <div className="steps-col">
          {rows.map((row, i) => (
            <div key={row[0]} className={`clock-row ${row[4]} ${show(step, i)}`}>
              <span className="t" style={{ fontFamily: "var(--jc-font-body)" }}>{row[0]}</span><span>{row[1]}</span><span className={`pill ${row[3]}`}>{row[2]}</span>
            </div>
          ))}
        </div>
        <WatchPanel known={16} alerts={1} note={notes[at]} />
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "read-both", text: "写下 A 的截止日 15 日、B 的 16 日，并说清只监测这一项" },
  { id: "alert-once", text: "检查 B 提醒了一次，再检查 B 没有增加提醒" },
  { id: "baseline", text: "读取失败或暂停时，上次的 16 日还在" },
  { id: "resume", text: "恢复后检查 D，17 日的变化提醒了一次" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("monitor-flow");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>用今天练习材料里的 A、B、D 三版公告做一遍，再让 AI 整理记录。CareerOS 里也能做。</p>
          </div>
          <TaskChecklist practiceId="monitor-flow" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的记录，对照四条看一遍</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="stack">
              <div className="clock-row run"><span className="t" style={{ fontFamily: "var(--jc-font-body)" }}>检查 B</span><span>15 日 → 16 日</span><span className="pill ok">提醒 1 次</span></div>
              <div className="clock-row"><span className="t" style={{ fontFamily: "var(--jc-font-body)" }}>再查 B</span><span>同一版，只改排版</span><span className="pill idle">不提醒</span></div>
              <div className="clock-row miss"><span className="t" style={{ fontFamily: "var(--jc-font-body)" }}>失败 / 暂停</span><span>仍记着 16 日</span><span className="pill bad">不丢</span></div>
              <div className="clock-row run"><span className="t" style={{ fontFamily: "var(--jc-font-body)" }}>恢复后查 D</span><span>17 日的变化</span><span className="pill ok">提醒 1 次</span></div>
            </div>
          ) : (
            <>
              <Notices rows={NOTICES} />
              <CopyBox label="做完以后发给 AI 的话（复制）" text={RECORD_ASK} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 暂停和恢复" title="暂停时不提醒，恢复后才提醒">
      <div className="steps-col">
        <div className="versions">
          <article className={`version ${show(step, 0)}`}>
            <h3>暂停时</h3>
            <p className="line">你看到公告 D，截止日 17 日</p>
            <p className="line hot">不提醒，这一版也没被用掉</p>
          </article>
          <article className={`version new ${show(step, 1)}`}>
            <h3>恢复后</h3>
            <p className="line">再检查一次 D</p>
            <p className="line hot">17 日的变化，提醒一次</p>
          </article>
        </div>
        <p className={`callout ${show(step, 2)}`}>提醒只说日期不一样，需要核实；别直接当成活动改期了。</p>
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
          <p className="transfer">再练一次：只改容量应该没有提醒，再改截止日，应该只提醒一次。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <CompareSlide key="compare" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
