import { type ReactNode, useEffect, useState } from "react";

import narration from "../../narration/script.json";
import type { PracticeOutcome } from "../classroomBridge";
import { Frame, inLang, usePractice } from "../kit";
import { useLesson } from "../lessonContext";

// Parts every 30 天突破 CCAR-F lesson shares: the teacher's reply, the class question, the
// step-by-step control, the official links and the closing quiz.

type Feedback = Record<string, { text: string }>;
const feedbackOf = (practiceId: string): Feedback => {
  const section = narration.sections.find((item) => "practice" in item && item.practice?.id === practiceId);
  return (section as unknown as { practice: { feedback: Feedback } }).practice.feedback;
};

/**
 * What the teacher says about the learner's answer. The classroom speaks and captions it, so there
 * the page stays quiet; a lesson opened on its own shows the words.
 */
export function Reply({ practiceId, outcome, revealed }: { practiceId: string; outcome: PracticeOutcome | null; revealed?: boolean }) {
  const { isClassroom } = useLesson();
  const key = revealed ? "revealed" : outcome;
  if (!key || isClassroom) return null;
  const all = feedbackOf(practiceId);
  return (
    <div className={`reply ${key === "correct" || key === "revealed" ? "good" : "again"}`} role="status" key={key}>
      <b>小飞老师</b><p>{(all[key] ?? all.other).text}</p>
    </div>
  );
}

/** A class question: big answers to tap; the visual that the question is about sits on the left. */
export function ClassQuestion({ practiceId, question, options, children }: {
  practiceId: string; question: string; options: { label: string; outcome: PracticeOutcome }[]; children?: ReactNode;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [picked, setPicked] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  return (
    <div className="ask">
      <div className="ask-art">{children}</div>
      <div className="ask-side">
        <p className="question">{question}</p>
        <div className="answers" role="group" aria-label={question}>
          {options.map((option, i) => {
            const state = done && option.outcome === "correct" ? "right" : picked === option.label && option.outcome !== "correct" ? "wrong" : "";
            return (
              <button key={option.label} type="button" className={`answer ${state}`} disabled={done}
                onClick={() => { setPicked(option.label); submit(option.outcome); }}>
                <i>{"ABCD"[i]}</i><span>{option.label}</span>
              </button>
            );
          })}
        </div>
        <Reply practiceId={practiceId} outcome={outcome} revealed={revealed} />
      </div>
    </div>
  );
}

/**
 * Where a step-by-step page is. In class it follows the teacher (narration part 1 → step 1 …) and
 * the learner may tap ahead; opened on its own it starts at `start` and the learner taps through.
 */
export function useStage(step: number, last: number, start = 0) {
  const taught = Number.isFinite(step) ? Math.min(Math.max(step, start), last) : start;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return { at, go: (next: number) => setAt(Math.max(0, Math.min(last, next))), next: () => setAt((n) => (n >= last ? start : n + 1)), atEnd: at >= last };
}

export function NextButton({ atEnd, onClick, label = "下一步" }: { atEnd: boolean; onClick: () => void; label?: string }) {
  return <button type="button" className="go-btn" onClick={onClick}>{atEnd ? "从头再看" : label}</button>;
}

/** Official pages worth opening: large rows, link only. `pick` marks the optional video. */
export function OfficialLinks({ links }: { links: { kind: string; title: string; why: string; time: string; url: string; pick?: boolean }[] }) {
  return (
    <div className="links">
      {links.map((link) => (
        <a key={link.url} className={`link-row${link.pick ? " pick" : ""}`} href={link.url} target="_blank" rel="noreferrer">
          <span className="link-kind">{link.kind}</span>
          <span className="link-main"><b>{link.title}</b><em>{link.why}</em></span>
          <span className="link-time">{link.time}</span>
          <span className="link-go" aria-hidden>↗</span>
        </a>
      ))}
    </div>
  );
}

/** The five closing questions, one at a time. English first, like the exam; tap for Chinese. */
function QuizSlide({ onLeave }: { onLeave: () => void }) {
  const quiz = narration.summary.quiz;
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [zh, setZh] = useState(false);
  const item = quiz[at];
  const score = quiz.filter((entry, i) => picks[i] === entry.answer).length;

  if (!item) {
    return (
      <Frame slideId="more" eyebrow="小测" tone="night">
        <div className="quiz-end">
          <p className="quiz-score pop"><b>{score}</b><span>/ {quiz.length}</span></p>
          <div className="quiz-end-side">
            <h1 className="slide-title">{score === quiz.length ? "五道全对，今天稳了" : "错的这几道，回去再看一眼"}</h1>
            <ol className="quiz-marks">
              {quiz.map((entry, i) => (
                <li key={entry.id} className={picks[i] === entry.answer ? "right" : "wrong"}>
                  <button type="button" onClick={() => setAt(i)} aria-label={`第 ${i + 1} 题`}>{i + 1}</button>
                </li>
              ))}
            </ol>
            <p className="quiz-next">明天：{narration.summary.next}</p>
            <button type="button" className="go-btn" onClick={() => { setPicks({}); setAt(0); }}>再做一遍</button>
            <button type="button" className="quiz-back" onClick={onLeave}>回到官方页面那一页</button>
          </div>
        </div>
      </Frame>
    );
  }

  const picked = picks[at];
  return (
    <Frame slideId="more" eyebrow={`小测 · 第 ${at + 1} / ${quiz.length} 题`} tone="night">
      <button type="button" className="quiz-lang" onClick={() => setZh((on) => !on)}>{zh ? "English" : "看中文"}</button>
      <p className="quiz-question" key={item.id}>{zh ? item.questionZh : item.question}</p>
      <div className="answers quiz-answers" role="group" aria-label={item.question}>
        {item.options.map((option, i) => {
          const state = !picked ? "" : option.id === item.answer ? "right" : option.id === picked ? "wrong" : "off";
          return (
            <button key={`${item.id}-${option.id}`} type="button" className={`answer ${state}`} disabled={Boolean(picked)}
              onClick={() => setPicks((all) => ({ ...all, [at]: option.id }))}>
              <i>{"ABCD"[i]}</i><span>{zh ? option.labelZh : option.label}</span>
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={`quiz-why ${picked === item.answer ? "good" : "again"}`} role="status">
          <p><b>{picked === item.answer ? "答对了。" : "不是这个。"}</b>{inLang(item.explanation, item.explanationEn)}</p>
          <button type="button" className="go-btn" onClick={() => setAt(at + 1)}>{at === quiz.length - 1 ? "看结果" : "下一题"}</button>
        </div>
      )}
    </Frame>
  );
}

/**
 * The last page: official pages, then the five questions. The classroom asks them itself after this
 * page, so the button only shows when the lesson is opened on its own.
 */
export function ClosingSlide({ links }: { links: Parameters<typeof OfficialLinks>[0]["links"] }) {
  const { isClassroom } = useLesson();
  const [quiz, setQuiz] = useState(false);
  if (quiz) return <QuizSlide onLeave={() => setQuiz(false)} />;
  return (
    <Frame slideId="more" eyebrow="小结" title="想自己核对，看这里">
      <OfficialLinks links={links} />
      {!isClassroom && <div className="to-quiz"><p>下课前，还有五道小题。</p><button type="button" className="go-btn" onClick={() => setQuiz(true)}>开始小测</button></div>}
    </Frame>
  );
}
