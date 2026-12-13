import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 30): the AI 体验聚会 pieces and the new input. */

const ASK =
  "换一份新资料：线上交流最多 16 人，筹备小组 8 人，每人 12 澳元。我先算出来是 8 × 12 = 96 澳元，请用预算工具验证，再保存一份新摘要。原来的活动资料和作品不要改。";
const FOLLOW_UP = "把费用留空试一次，看看会怎样；再填回 12，重新算一遍。";

const PIECES = [
  ["活动介绍页", "把活动资料做成一页介绍"],
  ["筹备预算计算器", "筹备小组 6 人 × 每人 15.00 AUD = 90"],
  ["活动摘要", "把活动资料收成一份摘要"]
] as const;

const SIDE_BY_SIDE = [
  ["人数上限", "12 人", "16 人"],
  ["筹备小组", "6 人", "8 人"],
  ["每人费用", "15.00 AUD", "12 AUD"],
  ["预算", "90", "96.00 AUD"]
] as const;

function SideBySide({ oldOnly = false }: { oldOnly?: boolean }) {
  return (
    <table className="orders compare">
      <thead><tr><th>想知道什么</th><th>原来的活动</th>{!oldOnly && <th>新的这份</th>}</tr></thead>
      <tbody>
        {SIDE_BY_SIDE.map((row) => (
          <tr key={row[0]} className={oldOnly ? "" : "kept"}><td>{row[0]}</td><td>{row[1]}</td>{!oldOnly && <td>{row[2]}</td>}</tr>
        ))}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">三件完整作品与一次新输入复用</h1>
          <p className="lead">回头打开三件做好的作品，再换一份新资料，亲手算一遍、核对一遍。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>三件作品，加一份新摘要</strong>
          <table className="orders compact">
            <tbody>
              {PIECES.map((row) => <tr key={row[0]} className="kept"><td><b>{row[0]}</b></td><td>{row[1]}</td></tr>)}
              <tr className="focus"><td><b>新摘要</b></td><td>最多 16 人，筹备小组 8 人，预算 96.00 AUD</td></tr>
            </tbody>
          </table>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const tones = ["sky", "mint", "sunshine"];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="三件作品，同一份资料">
      <div className="trio">
        {PIECES.map((piece, i) => (
          <article key={piece[0]} className={`role wash-${tones[i]} ${show(step, i)}`}>
            <span className="role-who">{piece[0]}</span>
            <p>{piece[1]}</p>
            <div className="unknowns calm"><span>打开，看完整内容</span></div>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · review ───────────── */

const FOUR = [
  ["做了什么", "这件作品是什么"],
  ["改了哪里", "你动过的地方"],
  ["怎样检查", "你核对过的那一步"],
  ["还需要什么帮助", "还想请人帮的地方"]
] as const;

function ReviewSlide() {
  const step = useStep("review");
  const tones = ["sky", "coral", "mint", "sunshine"];
  return (
    <Frame slideId="review" eyebrow="讲解 · 回看" title="从自己保存的作品里，挑三件">
      <div className="stack">
        <div className="four">
          {FOUR.map((item, i) => (
            <article key={item[0]} className={`goal wash-${tones[i]} ${show(step, 1)}`}>
              <span className="goal-no">0{i + 1}</span>
              <strong>{item[0]}</strong>
              <p>{item[1]}</p>
            </article>
          ))}
        </div>
        <p className={`data-note ${show(step, 2)}`}>写“怎样检查”时，把你核对的那一步写出来，比如回到原文对了哪个数。</p>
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
          practiceId="check-keep"
          question={inLang("换了新资料，原来的 6 × 15 = 90 该怎么处理？", "With the new material, what should you do with the old 6 × 15 = 90?")}
          options={[
            { label: inLang("改成 96，旧的不要了", "Change it to 96 and drop the old one"), outcome: "wrong:overwrite" },
            { label: inLang("原样留着，新的另存一份", "Keep it as it is and save the new one separately"), outcome: "correct" },
            { label: inLang("删掉，免得混在一起", "Delete it so they do not get mixed up"), outcome: "other" }
          ]}
          rightNote="原来的留在原处，新的另存一份"
          retryNote="想一想：把 90 改成 96，原来那份还在吗？"
        />
        <div className="stack">
          <SideBySide oldOnly />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const blank = step >= 2;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="换新资料，再算一遍">
      <div className="split">
        <div className="calc">
          <span className="task-label">筹备预算计算器</span>
          <div className="calc-row"><span>筹备小组</span><b>8 人</b></div>
          <div className="calc-row"><span>每人费用</span><b className={blank ? "empty" : ""}>{blank ? "（留空）" : "12 AUD"}</b></div>
          <div className={`calc-result ${step >= 1 && !blank ? "on" : ""} ${blank ? "alert" : ""}`}>
            {blank ? "出现提示，没有结果" : step >= 1 ? "96.00 AUD" : "—"}
          </div>
        </div>
        <div className="stack">
          <div className="task"><span className="task-label">先预测</span><p>8 × 12 = 96</p></div>
          <div className={`fixes ${show(step, 1)}`}><p><b>验证</b>工具显示 96.00 AUD，和心算一致</p></div>
          <div className={`fixes ${show(step, 2)}`}><p><b>留空</b>出现提示；填回 12，又回到 96.00 AUD</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "predict", text: "先自己算出 96 澳元，再让工具验证" },
  { id: "blank", text: "费用留空时出现提示，填回 12 后又得到 96.00 AUD" },
  { id: "summary", text: "新摘要写明最多 16 人、筹备小组 8 人、预算 96 澳元" },
  { id: "keep", text: "原来的 12 人、6 人、6 × 15 = 90 都没有被改动" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("new-input");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法 · 在你用的 AI 对话里（CareerOS 里也能做）</span>
            <p>先发 ①，再发 ② 试留空，最后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="new-input" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是新旧两份并排的结果，对照看每个数</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">新旧两份并排</span><SideBySide /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到结果后，再发这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="新旧两份，各放各的">
      <div className="split">
        <div className="stack">
          <SideBySide />
        </div>
        <div className="stack">
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>逐项对</b>12 变 16，6 变 8，15 变 12，90 变 96</p>
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>两份都在，没有互相覆盖。存下来，刷新再打开，确认还在。</p>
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
          <p className="next-title">{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReviewSlide key="review" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
