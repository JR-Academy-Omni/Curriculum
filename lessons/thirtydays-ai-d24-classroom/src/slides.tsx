import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 24): the activity facts shared by Day 11–20. */

const MATERIAL =
  "活动：AI 体验聚会\n日期：2026-10-17\n开始：14:00\n结束：16:00\n宣传地点：社区活动室\n活动容量上限：12人（不是报名人数）\n筹备小组：6人（不是活动总容量）\n场地预订：待确认，未提供回执\n筹备费用：每人15.00 AUD，不是票价或报价\n携带物：自带手机\n报名截止：2026-10-15\n报名方式与活动费用：待确认";
const ASK_SHORT =
  "请读取活动资料，起草一份筹备笔记，再检查预算：6 人 × 每人 15.00 AUD 应该是 90 AUD。\n我会把草稿里的预算故意改成 99，请证明检查会失败，失败时不要保存。\n改回 90、重新检查并经我同意后再保存，保存后读回来逐字比较。场地预订和活动费用仍是待确认，请原样保留。";
const ASK_KEY_LINES = ["请证明检查会失败，失败时不要保存", "保存后读回来逐字比较"];

const FACTS = [
  ["活动容量上限", "12 人（不是报名人数）"],
  ["筹备小组", "6 人（不是活动总容量）"],
  ["筹备费用", "每人 15.00 AUD，不是票价"],
  ["场地预订", "待确认，未提供回执"],
  ["报名方式与活动费用", "待确认"]
] as const;

function FactsTable() {
  return (
    <table className="orders compact facts-table">
      <thead><tr><th>这节课准备的活动资料</th><th>写的是</th></tr></thead>
      <tbody>{FACTS.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
    </table>
  );
}

const STEPS = ["读资料", "起草", "检查", "确认", "保存", "读回"] as const;
const STEP_NOTE = ["看原文", "写第一版", "对照事实和算式", "你点头同意", "写进笔记", "再打开核对"] as const;

function Flow({ gate, bad, small }: { gate?: boolean; bad?: boolean; small?: boolean }) {
  return (
    <div className={`flow ${small ? "small" : ""}`}>
      {STEPS.map((name, i) => {
        const cls = name === "检查" ? (bad ? "bad" : gate ? "gate" : "") : bad && i > 2 ? "off" : "";
        return (
          <span key={name} style={{ display: "contents" }}>
            {i > 0 && <span className="flow-arrow">→</span>}
            <span className={`flow-step ${cls}`}>{name}</span>
          </span>
        );
      })}
    </div>
  );
}

function StatusPanel({ failed = true }: { failed?: boolean }) {
  return (
    <div className="panel" aria-label="流程状态">
      <span className="panel-title">AI 回报的流程状态</span>
      <div className="status-row"><b>读取</b><span className="sn">活动资料</span><span className="pill ok">完成</span></div>
      <div className="status-row"><b>草稿</b><span className="sn">预算写的是 99</span><span className="pill ok">已起草</span></div>
      <div className={`status-row ${failed ? "is-bad" : ""}`}><b>检查</b><span className="sn">6 × 15.00 = 90，对不上 99</span><span className="pill bad">失败</span></div>
      <div className="status-row"><b>保存</b><span className="sn">错的草稿不进笔记</span><span className="pill idle">用不了</span></div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">给流程加<br />一道检查关</h1>
          <p className="lead">昨天的摘要笔记做完整了。今天让错的内容过不了关：检查没通过，就不让保存。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>检查不通过就阻止保存的流程</strong>
          <Flow small bad />
          <p className="mini-note"><b>预算写成 99：</b>检查失败，保存用不了，错的内容进不了笔记。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="流程里最要紧的一步：检查">
      <div className="steps-col">
        <div className={`flow-cards ${show(step, 0)}`}>
          {STEPS.map((name, i) => (
            <article key={name} className={`flow-card ${name === "检查" && step >= 1 ? "gate" : ""}`}>
              <span className="no">0{i + 1}</span><b>{name}</b><span>{STEP_NOTE[i]}</span>
            </article>
          ))}
        </div>
        <p className={`callout sky ${show(step, 2)}`}>检查没通过 → 回到草稿，不能直接保存</p>
        <p className={`callout coral ${show(step, 3)}`}>把检查删掉，流程就永远不会失败；它也永远查不出错。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · rule ───────────── */

function RuleSlide() {
  const step = useStep("rule");
  return (
    <Frame slideId="rule" eyebrow="讲解 · 一个例子" title="预算写成 99，要被拦下来">
      <div className="split">
        <div className="stack">
          <table className="orders compact">
            <thead><tr><th>活动资料</th><th>写的是</th></tr></thead>
            <tbody>
              <tr className={step >= 0 ? "" : "faded-row"}><td>活动容量上限</td><td>12 人</td></tr>
              <tr className={show(step, 0)}><td>筹备小组</td><td>6 人</td></tr>
              <tr className={show(step, 1)}><td>筹备费用</td><td>每人 15.00 AUD</td></tr>
            </tbody>
          </table>
          <p className={`sum-line ${show(step, 1)}`}>6 × 15.00 = <span className="good">90 AUD</span></p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <div className="panel">
            <span className="panel-title">草稿里的预算</span>
            <p className="sum-line"><span className="struck">99 AUD</span><span className="pill bad">对不上 90</span></p>
          </div>
          <div className={`stack ${show(step, 3)}`}>
            <p className="callout coral">检查：失败</p>
            <button type="button" className="btn-mock" disabled>保存（用不了）</button>
          </div>
        </div>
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
          practiceId="check-gate"
          question={inLang("检查失败了：草稿里预算写 99，而 6 × 15.00 = 90。下一步怎么办？", "The check failed: the draft says 99 but 6 × 15.00 = 90. What next?")}
          options={[
            { label: inLang("先保存，回头再改。", "Save it now and fix it later."), outcome: "wrong:save" },
            { label: inLang("回到草稿改正，再重新检查。", "Go back to the draft, fix it and check again."), outcome: "correct" },
            { label: inLang("把检查这一步删掉。", "Delete the check step."), outcome: "wrong:delete" }
          ]}
          rightNote="检查没通过，保存就不能发生"
          retryNote="想一想：检查失败，是要放行，还是要拦住？"
        />
        <StatusPanel />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK_SHORT, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="把要求交给 AI">
      <div className="split">
        <div className="stack">
          <div className="chat">
            <div className="editor-bar"><span>你用的 AI 对话</span><span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已发送" : step === 1 ? "老师正在写" : "等待"}</span></div>
            <p className="chat-text pre">
              {step >= 2 ? <Highlighted text={ASK_SHORT} marks={ASK_KEY_LINES} on /> : typed}
              <i className={step === 1 ? "caret" : "caret off"} />
            </p>
          </div>
        </div>
        <div className="stack">
          <div className={show(step, 2)}><StatusPanel /></div>
          <p className={`callout ${show(step, 3)}`}>只有“已保存”三个字不算数，要有失败记录和读回的全文。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "block", text: "预算改成 99 后，检查显示失败，保存用不了" },
  { id: "not-saved", text: "错的草稿没有进笔记区，笔记里没有 99" },
  { id: "recheck", text: "改回 90 之后，重新检查、重新同意，才保存" },
  { id: "readback", text: "保存后读回的全文，与原文和算式一致，待确认的项还在" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("gate-flow");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框），把右边的要求和资料发给 AI。先试 99，再改回 90。</p>
          </div>
          <TaskChecklist practiceId="gate-flow" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的成果，对照四条看一遍</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="stack">
              <StatusPanel />
              <p className="callout mint">改回 90 并重新同意后，笔记才保存，读回全文一致。</p>
            </div>
          ) : (
            <>
              <FactsTable />
              <div className="clamp"><CopyBox label="要发给 AI 的全部内容（复制）" text={`${ASK_SHORT}\n\n${MATERIAL}`} /></div>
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
    <Frame slideId="verify" eyebrow="讲解 · 两个边界" title="改过就重新来，这道关只管这份资料">
      <div className="split">
        <div className="stack">
          <div className="panel">
            <span className="panel-title">草稿只要改过</span>
            <div className="flow small">
              <span className="flow-step">改草稿</span><span className="flow-arrow">→</span>
              <span className="flow-step gate">重新检查</span><span className="flow-arrow">→</span>
              <span className="flow-step gate">重新同意</span><span className="flow-arrow">→</span>
              <span className="flow-step">保存</span>
            </div>
          </div>
          <p className={`callout coral ${show(step, 0)}`}>上一次的同意，不能带过来。</p>
        </div>
        <div className="stack">
          <article className={`role wash-sky ${show(step, 1)}`}>
            <span className="role-who">这道关管什么</span>
            <p>只管这份资料的固定格式，比如预算和算式对不对。</p>
          </article>
          <article className={`role wash-sunshine ${show(step, 2)}`}>
            <span className="role-who">你自己的改写</span>
            <p>它不是万能审核员，自己改过的内容要自己再看一遍。</p>
          </article>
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
          <p className="transfer">再练一次：把预算再改成 99，看它被拦住，再改回 90，重新检查、重新同意并读回。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <RuleSlide key="rule" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
