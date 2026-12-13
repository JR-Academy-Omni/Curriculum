import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 25): the same activity notes as Day 24. */

const MATERIAL =
  "活动：AI 体验聚会\n日期：2026-10-17\n开始：14:00\n结束：16:00\n宣传地点：社区活动室\n活动容量上限：12人（不是报名人数）\n筹备小组：6人（不是活动总容量）\n场地预订：待确认，未提供回执\n筹备费用：每人15.00 AUD，不是票价或报价\n携带物：自带手机\n报名截止：2026-10-15\n报名方式与活动费用：待确认";
const ASK_SHORT =
  "请读取 event.txt。如果失败，先别重试，也不要新建 event.txt：把失败的原文给我，再比较实际有哪些文件。\n确认是文件名写错以后，只把读取的名字改成 event-notes.txt，重新跑完整流程：读取、草稿、检查、同意、保存、读回。\n不要改原始内容，也不要覆盖不同的旧输出。";
const ASK_KEY_LINES = ["先别重试，也不要新建 event.txt", "只把读取的名字改成 event-notes.txt"];

function RunLog({ upTo = 4 }: { upTo?: number }) {
  return (
    <div className="panel" aria-label="运行记录">
      <span className="panel-title">AI 回报的运行记录</span>
      <div className="status-row is-bad"><b>第 1 次</b><span className="sn">读取 event.txt</span><span className="pill bad">失败：缺文件</span></div>
      {upTo >= 2 && <div className="status-row is-ok"><b>第 2 次</b><span className="sn">读取 event-notes.txt</span><span className="pill ok">成功</span></div>}
      {upTo >= 3 && <div className="status-row"><b>接着</b><span className="sn">草稿、检查、同意、保存</span><span className="pill ok">完成</span></div>}
      {upTo >= 4 && <div className="status-row is-ok"><b>读回</b><span className="sn">全文与原文一致</span><span className="pill ok">一致</span></div>}
    </div>
  );
}

function ErrorCard({ compact }: { compact?: boolean }) {
  return (
    <div className="panel" aria-label="失败记录">
      <span className="panel-title">流程的失败记录</span>
      <div className="status-row is-bad"><b>读取</b><span className="sn">找不到文件 event.txt</span><span className="pill bad">失败</span></div>
      {!compact && <div className="status-row"><b>保存</b><span className="sn">读取没成功，不往下走</span><span className="pill idle">用不了</span></div>}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">读取失败了，<br />怎么修</h1>
          <p className="lead">流程找不到文件，别急着重做：留住失败，找出原因，只改有问题的地方。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>一份缺文件的诊断、修复与读回记录</strong>
          <RunLog />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="读取失败，先别重做">
      <div className="steps-col">
        <div className={show(step, 0)}><ErrorCard compact /></div>
        <div className={`flow-cards ${show(step, 2)}`} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <article className="flow-card gate"><span className="no">01</span><b>留着失败</b><span>错误原文，原样保存</span></article>
          <article className="flow-card"><span className="no">02</span><b>记下名字</b><span>它找的是哪个文件</span></article>
          <article className="flow-card"><span className="no">03</span><b>看有什么</b><span>实际有哪些文件</span></article>
        </div>
        <p className={`callout coral ${show(step, 3)}`}>“重试就好了”不是原因，也不是修法。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · compare ───────────── */

function CompareSlide() {
  const step = useStep("compare");
  return (
    <Frame slideId="compare" eyebrow="讲解 · 找原因" title="两个名字，差在哪">
      <div className="steps-col">
        <div className="versions">
          <article className={`version ${show(step, 0)}`}>
            <h3>流程请求的</h3>
            <p className="line hot">event.txt</p>
            <p className="line quiet">读取失败，找不到这个名字</p>
          </article>
          <article className={`version ${show(step, 1)}`}>
            <h3>文件夹里实际有的</h3>
            <p className="line hot">event-notes.txt</p>
            <p className="line quiet">活动资料就在这个文件里</p>
          </article>
        </div>
        <p className={`callout mint ${show(step, 2)}`}>原因：文件名写错了。内容没问题，原始资料没动过。</p>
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
          practiceId="check-first"
          question={inLang("读取失败，提示找不到 event.txt。最先做什么？", "The read fails: event.txt cannot be found. What do you do first?")}
          options={[
            { label: inLang("再点一次运行，也许就好了。", "Run it again, it might work this time."), outcome: "wrong:retry" },
            { label: inLang("对比请求的名字和实际的文件名。", "Compare the requested name with the real file name."), outcome: "correct" },
            { label: inLang("新建一个 event.txt，把内容抄进去。", "Create a new event.txt and copy the content in."), outcome: "wrong:create" }
          ]}
          rightNote="先找原因，再谈修"
          retryNote="想一想：文件名不会因为多点一次就改对"
        />
        <ErrorCard />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK_SHORT, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="留着失败，只改名字">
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
          <div className={show(step, 2)}><RunLog upTo={step >= 2 ? 4 : 1} /></div>
          <p className={`callout coral ${show(step, 3)}`}>找不到文件时，不新建、不改原始内容。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "name", text: "记下了失败原文，也找到了实际文件名 event-notes.txt" },
  { id: "no-fake", text: "没有悄悄新建 event.txt，原始内容也没改" },
  { id: "rerun", text: "只改了读取的名字，从读取一路走到读回，笔记完整" },
  { id: "reason", text: "能说出原因：文件名对不上，不是“重试就好了”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("repair-flow");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）发给 AI：先用 event.txt 失败一次，再改名重跑。</p>
          </div>
          <TaskChecklist practiceId="repair-flow" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的记录，对照四条看一遍</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="stack">
              <RunLog />
              <p className="callout mint">原因：文件名对不上。修法：只改名字，重跑，读回一致。</p>
            </div>
          ) : (
            <>
              <table className="orders compact facts-table">
                <thead><tr><th>这节课准备的文件</th><th>写的是</th></tr></thead>
                <tbody>
                  <tr><td>实际文件</td><td>event-notes.txt</td></tr>
                  <tr><td>请求里错写成</td><td>event.txt</td></tr>
                  <tr><td>不能动的</td><td>原始内容、不同的旧输出</td></tr>
                </tbody>
              </table>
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
    <Frame slideId="verify" eyebrow="讲解 · 再试一种" title="另一种失败：缺字段">
      <div className="steps-col">
        <div className="versions">
          <article className={`version ${show(step, 0)}`}>
            <h3>失败 1 · 缺文件</h3>
            <p className="line">请求 event.txt，实际是 event-notes.txt</p>
            <p className="line hot">修法：改名字，重跑</p>
          </article>
          <article className={`version new ${show(step, 1)}`}>
            <h3>失败 2 · 缺字段</h3>
            <p className="line">一份缺少开始时间的副本</p>
            <p className="line hot">先停下，查新原因</p>
          </article>
        </div>
        <p className={`callout sky ${show(step, 2)}`}>两种失败各留一份记录，旧的笔记不被覆盖。</p>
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
          <p className="transfer">再练一次：拿一份缺少开始时间的副本跑一遍，应该报缺字段，不沿用旧的成功结论。</p>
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
