import { type ReactNode, useEffect, useState } from "react";

// Building blocks shared by every CCDV-F day: the exam-style question, flip cards, the end-of-lesson
// quiz and the official links. Copied into each day like kit.tsx; change one, change them all.

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { Frame, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

type FeedbackMap = Record<string, { text: string }>;

/** What the teacher says for an outcome. On its own (no classroom, no voice) the page shows these words. */
export function teacherReply(practiceId: string, outcome: string): string {
  const section = narration.sections.find((s) => "practice" in s && s.practice?.id === practiceId);
  const feedback = (section as { practice?: { feedback: FeedbackMap } } | undefined)?.practice?.feedback;
  return (feedback?.[outcome] ?? feedback?.other)?.text ?? "";
}

/**
 * Something the learner opens by clicking. In class the teacher also opens it when the narration gets
 * there; on its own the page waits for the click, so there is still something to find.
 */
export function useOpened(slideId: string) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [opened, setOpened] = useState<string[]>([]);
  return {
    step,
    isOpen: (id: string, at: number) => opened.includes(id) || (isClassroom && step >= at),
    open: (id: string) => setOpened((list) => (list.includes(id) ? list : [...list, id])),
    toggle: (id: string) => setOpened((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  };
}

/** A selected tab that follows the teacher in class until the learner picks one. */
export function useFollow(slideId: string, count: number, offset = 0) {
  const step = useStep(slideId);
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const spoken = Number.isFinite(step) ? Math.max(0, Math.min(step - offset, count - 1)) : 0;
  return { now: picked ?? spoken, pick: setPicked, step };
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();
  }
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className="big-btn" onClick={() => { void copyText(text); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }}>
      {copied ? "已复制" : label}
    </button>
  );
}

/* ───────────── class question: English as in the exam, Chinese one click away ───────────── */

export type ExamOption = { en: string; zh: string; outcome: PracticeOutcome };

export function ExamQuestion({ practiceId, en, zh, options }: { practiceId: string; en: string; zh: string; options: ExamOption[] }) {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [picked, setPicked] = useState<number | null>(null);
  const [chinese, setChinese] = useState(false);
  const done = outcome === "correct" || revealed;
  return (
    <div className="exam">
      <div className="exam-stem">
        <p>{chinese ? zh : en}</p>
        <button type="button" className="lang-btn" aria-pressed={chinese} onClick={() => setChinese((v) => !v)}>{chinese ? "English" : "看中文"}</button>
      </div>
      <div className="exam-options" role="group" aria-label={en}>
        {options.map((option, i) => {
          const right = option.outcome === "correct";
          const state = done && right ? "right" : picked === i ? (right ? "right" : "wrong") : "";
          return (
            <button key={option.en} type="button" className={`exam-option ${state}`} disabled={done}
              onClick={() => { setPicked(i); submit(option.outcome); }}>
              <b>{"ABCD"[i]}</b><span>{chinese ? option.zh : option.en}</span>
            </button>
          );
        })}
      </div>
      {(outcome || revealed) && (
        <p className={`reply ${done ? "right" : "wrong"}`} role="status">
          {isClassroom
            ? (outcome === "correct" ? "选对了。另外几项错在哪，也说说看" : revealed ? "看一下标出来的这一项" : "这一项不对，再读一遍题目")
            : teacherReply(practiceId, revealed && !outcome ? "revealed" : outcome!)}
        </p>
      )}
    </div>
  );
}

/* ───────────── flip cards: what people say → what is true ───────────── */

export type Flip = { id: string; front: string; back: ReactNode; more: string };

export function FlipCards({ slideId, cards }: { slideId: string; cards: Flip[] }) {
  const { isOpen, toggle } = useOpened(slideId);
  return (
    <div className="flips">
      {cards.map((card, i) => {
        // The teacher turns card N while talking about it (segment N+1).
        const open = isOpen(card.id, i);
        return (
          <button key={card.id} type="button" className={`flip-card f${i} ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(card.id)}>
            <span className="flip-face front"><span className="flip-quote" aria-hidden>“</span><b>{card.front}</b><i>翻过来</i></span>
            <span className="flip-face back"><b>{card.back}</b><span>{card.more}</span></span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── wrap: takeaways → five questions → official links ───────────── */

type Link = { name: string; from: string; note: string; url: string };

/** The classroom runs the quiz itself after the last page; opened on its own, the page runs it. */
export function WrapSlide({ big, links, title = "今天带走三句话" }: { big: string[]; links: Link[]; title?: string }) {
  const step = useStep("wrap");
  const { isClassroom } = useLesson();
  const [view, setView] = useState<"wrap" | "quiz">("wrap");
  if (view === "quiz") return <QuizPage onBack={() => setView("wrap")} />;
  return (
    <Frame slideId="wrap" eyebrow="小结" title={title} compact>
      <div className="wrap-grid">
        <ol className="take">
          {narration.summary.takeaways.map((item, i) => (
            <li key={item} className={`take-row t${i} ${step >= i ? "rise" : "pending"}`}><b>{big[i]}</b><span>{item}</span></li>
          ))}
        </ol>
        <div className="wrap-side">
          <div className="quiz-call">
            <b>5 道小题</b>
            <span>{isClassroom ? "听完就开始" : "做完马上看对错和原因"}</span>
            {!isClassroom && <button type="button" className="big-btn" onClick={() => setView("quiz")}>开始小测</button>}
          </div>
          <div className="links">
            <h2>课后推荐看</h2>
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer"><b>{link.name}</b><span>{link.from} · {link.note}</span></a>
            ))}
          </div>
        </div>
      </div>
      <p className="tomorrow">明天：{narration.summary.next.replace(/^Day \d+ · /, "")}</p>
    </Frame>
  );
}

function QuizPage({ onBack }: { onBack: () => void }) {
  const quiz = narration.summary.quiz;
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [chinese, setChinese] = useState(false);

  if (at >= quiz.length) {
    const score = quiz.filter((q) => answers[q.id] === q.answer).length;
    return (
      <Frame slideId="wrap" eyebrow="小测" title="做完了" compact tone="night">
        <div className="quiz-result">
          <p className="quiz-score"><b>{score}</b> / {quiz.length}</p>
          <p className="quiz-word">{score === quiz.length ? "全对。今天的内容你已经拿稳了。" : "错的题点一下，回去再看一遍为什么。"}</p>
          <div className="quiz-dots">
            {quiz.map((q, i) => (
              <button key={q.id} type="button" className={answers[q.id] === q.answer ? "ok" : "no"} onClick={() => setAt(i)} aria-label={`第 ${i + 1} 题`}>{i + 1}</button>
            ))}
          </div>
          <div className="row">
            <button type="button" className="big-btn" onClick={() => { setAnswers({}); setAt(0); }}>再做一遍</button>
            <button type="button" className="big-btn ghost" onClick={onBack}>回到小结</button>
          </div>
        </div>
      </Frame>
    );
  }

  const q = quiz[at];
  const picked = answers[q.id];
  return (
    <Frame slideId="wrap" eyebrow={`小测 ${at + 1} / ${quiz.length}`} compact>
      <div className="exam quiz">
        <div className="exam-stem">
          <p>{chinese ? q.questionZh : q.question}</p>
          <button type="button" className="lang-btn" aria-pressed={chinese} onClick={() => setChinese((v) => !v)}>{chinese ? "English" : "看中文"}</button>
        </div>
        <div className="exam-options">
          {q.options.map((o, i) => (
            <button key={o.id} type="button" disabled={Boolean(picked)}
              className={`exam-option ${picked ? (o.id === q.answer ? "right" : o.id === picked ? "wrong" : "dim") : ""}`}
              onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}>
              <b>{"ABCD"[i]}</b><span>{chinese ? o.labelZh : o.label}</span>
            </button>
          ))}
        </div>
        {picked && (
          <div className="quiz-foot">
            <p className={`reply ${picked === q.answer ? "right" : "wrong"}`} role="status">{q.explanation}</p>
            <button type="button" className="big-btn" onClick={() => setAt(at + 1)}>{at === quiz.length - 1 ? "看结果" : "下一题"}</button>
          </div>
        )}
      </div>
    </Frame>
  );
}
