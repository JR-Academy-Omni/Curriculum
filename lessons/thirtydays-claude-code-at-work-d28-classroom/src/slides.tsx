import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { content as C } from "./content";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material comes from ./content (jr-ai-learning 30 天入门 Claude Code, same day). */

function OutcomeList({ rows = C.outcome }: { rows?: readonly (readonly [string, string])[] }) {
  return (
    <ul>
      {rows.map(([label, text]) => <li key={label}><b>{label}</b><span>{text}</span></li>)}
    </ul>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title cc-hero">{C.hero}</h1>
          <p className="lead">{C.lead}</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card cc-outcome" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>{C.outcomeTitle}</strong>
          <OutcomeList />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const { idea } = C;
  const tones = ["sky", "mint", "sunshine"];
  const after = idea.start + (idea.vs ? 2 : idea.cards.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title={idea.title}>
      {idea.vs ? (
        <div className="vs cc-vs">
          {([["bad", idea.vs.bad], ["good", idea.vs.good]] as const).map(([kind, card], i) => (
            <article key={kind} className={`vs-card ${kind} ${show(step, idea.start + i)}`}>
              <span className="vs-label">{card[0]}</span>
              <p>{card[1]}</p>
              <span className="vs-why">{card[2]}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className={`roles cc-cards n${idea.cards.length}`}>
          {idea.cards.map((card, i) => (
            <article key={card[0]} className={`role wash-${tones[i % 3]} ${show(step, idea.start + i)}`}>
              <span className="role-who">{card[0]}</span>
              <p>{card[1]}</p>
              {card[2] && <div className="eg">{card[2]}</div>}
            </article>
          ))}
        </div>
      )}
      {idea.note && <p className={`data-note cc-note ${show(step, after)}`}>{idea.note}</p>}
    </Frame>
  );
}

/* ───────────── 3 · steps ───────────── */

function StepsSlide() {
  const step = useStep("steps");
  const { steps } = C;
  return (
    <Frame slideId="steps" eyebrow="讲解 · 怎么做" title={steps.title}>
      <ol className="rules cc-steps">
        {steps.items.map((item, i) => (
          <li key={item} className={`rule ${i <= step ? "reveal on" : "reveal"}`}>
            <span className="rule-no">{i + 1}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      {steps.note && <p className={`calc cc-calc ${show(step, steps.items.length)}`}>{steps.note}</p>}
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { check } = C;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId={check.id}
          question={inLang(check.q[0], check.q[1])}
          options={check.options.map((option) => ({ label: inLang(option[0], option[1]), outcome: option[2] as PracticeOutcome }))}
          rightNote={check.right}
          retryNote={check.retry}
        />
        <div className="doc cc-side">
          <span className="doc-tag">{check.sideLabel}</span>
          {check.side.map((line) => <p key={line} className="cc-side-line">{line}</p>)}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { demo } = C;
  const typed = useTypewriter(demo.ask, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师示范" title={demo.title}>
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 Claude</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre cc-ask">
            {step >= 1 ? <Highlighted text={demo.ask} marks={[...demo.mark]} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">{demo.resultLabel}</span>
          <div className="doc">
            <span className="doc-tag b">{demo.tag}</span>
            <p className="doc-text pre-line cc-result">{demo.result}</p>
          </div>
          <p className="draft-check">{demo.check}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

function PracticeSlide() {
  const { practice } = C;
  const { revealed, outcome } = usePractice(practice.id);
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法 · 在 Claude Code 里（CareerOS 里也能做）</span>
            <p className="cc-how">{practice.how}</p>
          </div>
          <TaskChecklist practiceId={practice.id} checks={practice.checks} />
          {showFinished && <p className="verdict right">右边是做好的样子，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="outcome-card cc-outcome"><span className="task-label">做好的样子</span><OutcomeList rows={practice.done} /></div>
          ) : (
            practice.copies.map(([label, text]) => <CopyBox key={label} label={label} text={text} />)
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const { verify } = C;
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title={verify.title}>
      <div className="split">
        <div className="tests">
          {verify.rows.map((row, i) => (
            <div key={row[0]} className={`test-row ${show(step, i + 1)}`}>
              <b>{row[0]}</b>
              <div><p className="req">{row[1]}</p><p className="want">{row[2]}</p></div>
            </div>
          ))}
        </div>
        <div className="stack">
          <p className={`calc ask ${show(step, verify.rows.length + 1)}`}>{verify.fix}</p>
          <div className={`save-card ${show(step, verify.rows.length + 2)}`}>
            <span className="task-label">{verify.save[0]}</span>
            <p>{verify.save[1]}</p>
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
          <p className="transfer">再练一次：{C.wrap.transfer}</p>
          <p className="next-title">{C.wrap.last ? narration.summary.next : `明天：${narration.summary.next}`}</p>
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
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
