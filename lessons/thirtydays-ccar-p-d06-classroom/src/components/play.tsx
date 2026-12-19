import { type ReactNode, useEffect, useRef, useState } from "react";

import { show, usePractice } from "../kit";
import { useLesson } from "../lessonContext";

// Interactive pieces shared by the CCAR-P lessons: cards that turn over and the English warm-up quiz.
// Page frames and the hands-on boards are in board.tsx.

/** A card with two faces. The teacher turns it in class; the learner can always turn it by tapping. */
export function FlipCard({ tone, flipped, front, back }: { tone: string; flipped: boolean; front: ReactNode; back: ReactNode }) {
  const [tapped, setTapped] = useState(false);
  const open = flipped !== tapped;
  return (
    <button type="button" className={`flip-card tone-card-${tone} ${open ? "open" : ""}`} aria-pressed={open} onClick={() => setTapped((v) => !v)}>
      <span className="flip-inner">
        <span className="flip-face flip-front" aria-hidden={open}>{front}</span>
        <span className="flip-face flip-back" aria-hidden={!open}>{back}</span>
      </span>
    </button>
  );
}

export type ExamItem = {
  id: string;
  question: string;
  questionZh: string;
  options: { label: string; labelZh: string }[];
  /** Index of the right option. */
  answer: number;
  explanation: string;
};

const LETTERS = ["A", "B", "C", "D"];

/**
 * Exam-style items, one at a time: English first (the exam's language), Chinese on request.
 * A wrong pick shows what to look at and can be tried again; the last right answer reports `correct`.
 */
export function ExamQuiz({ practiceId, items, hints }: { practiceId: string; items: ExamItem[]; hints: Record<string, string> }) {
  const { revealed, submit } = usePractice(practiceId);
  const [at, setAt] = useState(0);
  const [zh, setZh] = useState(false);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [solved, setSolved] = useState<string[]>([]);
  const item = items[at];
  const pick = picks[item.id];
  const done = revealed || solved.includes(item.id);
  const all = revealed || solved.length === items.length;

  // On the phone the explanation sits under the options: bring it into view after a pick.
  const { phone } = useLesson();
  const side = useRef<HTMLElement>(null);
  useEffect(() => {
    if (phone && pick !== undefined) side.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [phone, pick]);

  const choose = (i: number) => {
    if (done) return;
    setPicks((p) => ({ ...p, [item.id]: i }));
    if (i !== item.answer) { submit(`wrong:${item.id}`); return; }
    const next = [...solved, item.id];
    setSolved(next);
    if (next.length === items.length) submit("correct");
  };

  const goTo = (i: number) => {
    setAt(i);
    if (phone) side.current?.closest(".slide-body")?.scrollTo({ top: 0 });
  };

  return (
    <div className={`quiz${zh ? " with-zh" : ""}`}>
      <div className="quiz-main">
        <div className="quiz-top">
          <div className="quiz-dots" role="group" aria-label="题号">
            {items.map((it, i) => (
              <button key={it.id} type="button" aria-current={i === at} className={`quiz-dot ${i === at ? "now" : ""} ${revealed || solved.includes(it.id) ? "ok" : ""}`} onClick={() => goTo(i)}>{i + 1}</button>
            ))}
          </div>
          <button type="button" className="zh-btn" aria-pressed={zh} onClick={() => setZh((v) => !v)}>{zh ? "收起中文" : "看中文"}</button>
        </div>
        <p className="quiz-q">{item.question}{zh && <span className="quiz-zh">{item.questionZh}</span>}</p>
        <div className="quiz-options" role="group" aria-label={item.question}>
          {item.options.map((option, i) => {
            const state = done && i === item.answer ? "right" : pick === i && i !== item.answer ? "wrong" : "";
            return (
              <button key={option.label} type="button" className={`quiz-option ${state}`} disabled={done} onClick={() => choose(i)}>
                <b>{LETTERS[i]}</b>
                <span>{option.label}{zh && <small>{option.labelZh}</small>}</span>
              </button>
            );
          })}
        </div>
      </div>
      <aside ref={side} className={`quiz-side ${done ? "ok" : pick !== undefined ? "no" : ""}`} aria-live="polite">
        {done ? (
          <>
            <span className="quiz-mark">答案 {LETTERS[item.answer]}</span>
            <p>{item.explanation}</p>
            {at < items.length - 1
              ? <button type="button" className="run-btn" onClick={() => goTo(at + 1)}>下一题</button>
              : <span className={`quiz-end ${show(all ? 1 : 0, 1)}`}>{items.length} 道都看完了</span>}
          </>
        ) : pick !== undefined ? (
          <>
            <span className="quiz-mark">再想想</span>
            <p>{hints[item.id]}</p>
          </>
        ) : (
          <>
            <span className="quiz-big">{at + 1}<small>/ {items.length}</small></span>
            <p>先读最后一句，弄清它问什么，再看四个选项。</p>
          </>
        )}
      </aside>
    </div>
  );
}
