import { type ReactNode, useEffect, useRef, useState } from "react";

// Interactive blocks shared by every day of the CCAO-F series (look: cert.css).

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The six exam domains: colour, weight and plain name stay the same on every day of the series. */
export const DOMAINS = [
  { no: 1, weight: 15, short: "交代任务", full: "任务定义与提示", tint: "coral" },
  { no: 2, weight: 20, short: "评估输出", full: "输出评估与质量控制", tint: "sky" },
  { no: 3, weight: 15, short: "选对能力", full: "能力、模型与上下文选择", tint: "mint" },
  { no: 4, weight: 18, short: "设计流程", full: "工作流设计与整合", tint: "sunshine" },
  { no: 5, weight: 15, short: "管好知识", full: "配置与知识管理", tint: "bubblegum" },
  { no: 6, weight: 17, short: "负责任用", full: "负责任使用、数据保护与治理", tint: "sky2" }
] as const;

type Feedback = Record<string, { text: string }>;
const feedbackFor = (practiceId: string): Feedback => {
  for (const section of narration.sections) {
    if ("practice" in section && section.practice?.id === practiceId) return section.practice.feedback as unknown as Feedback;
  }
  return {};
};

/** On a phone the answer can land below the fold; bring it into view. */
function useBringIntoView<T extends HTMLElement>(key: unknown) {
  const ref = useRef<T>(null);
  const { phone } = useLesson();
  useEffect(() => { if (phone) ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [phone, key]);
  return ref;
}

/**
 * 小飞老师's reply to an answer. In the classroom the teacher says it (voice and caption), so the
 * slide only marks right or wrong; opened on its own, the slide shows the same words.
 */
export function TeacherReply({ practiceId, outcome }: { practiceId: string; outcome: PracticeOutcome }) {
  const { isClassroom } = useLesson();
  const ref = useBringIntoView<HTMLParagraphElement>(outcome);
  const feedback = feedbackFor(practiceId);
  const good = outcome === "correct";
  const text = isClassroom ? (good ? "就是这样" : "再想一下，改一改再试") : (feedback[outcome] ?? feedback.other).text;
  return (
    <p ref={ref} className={`teacher-reply ${good ? "good" : "again"}`} role="status">
      <b>{good ? "✓" : "↺"}</b><span>{text}</span>
    </p>
  );
}

/** An exam-style question: English first, as in the exam room, with the Chinese under it. */
export function ExamQuestion({ practiceId, en, zh, options }: {
  practiceId: string; en: string; zh: string; options: { en: string; zh: string; outcome: PracticeOutcome }[];
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [picked, setPicked] = useState<number | null>(null);
  const done = outcome === "correct" || revealed;
  return (
    <div className="exam-q">
      <p className="exam-stem">{en}</p>
      <p className="exam-stem-zh">{zh}</p>
      <div className="exam-options" role="group" aria-label={en}>
        {options.map((option, i) => {
          const state = done && option.outcome === "correct" ? "right" : picked === i && option.outcome !== "correct" ? "wrong" : "";
          return (
            <button key={option.en} type="button" className={`exam-option ${state}`} disabled={done}
              onClick={() => { setPicked(i); submit(option.outcome); }}>
              <b>{"ABCD"[i]}</b><span>{option.en}<small>{option.zh}</small></span>
            </button>
          );
        })}
      </div>
      {outcome && <TeacherReply practiceId={practiceId} outcome={outcome} />}
    </div>
  );
}

/** Three traps as cards that turn over: the thought on the front, what to do on the back. */
export function FlipCards({ slideId, cards }: { slideId: string; cards: { say: string; title: string; fix: string; tint: string }[] }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [flipped, setFlipped] = useState<number[]>([]);
  const toggle = (i: number) => setFlipped((old) => (old.includes(i) ? old.filter((n) => n !== i) : [...old, i]));
  return (
    <div className="flip-row">
      {cards.map((card, i) => {
        // In class the teacher turns each card as they reach it (`reveal on` keeps it in view on a phone); a tap turns it either way.
        const taught = isClassroom && step >= i;
        const on = taught !== flipped.includes(i);
        return (
          <button key={card.say} type="button" className={`flip-card tint-${card.tint}${on ? " turned" : ""}${taught ? " reveal on" : ""}`} aria-pressed={on} onClick={() => toggle(i)}>
            <span className="flip-inner">
              <span className="flip-face front" aria-hidden={on}><i>{i + 1}</i><strong>{card.say}</strong><em>翻开看看</em></span>
              <span className="flip-face back" aria-hidden={!on}><strong>{card.title}</strong><span>{card.fix}</span></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** The last page: three things to keep, tomorrow, and the official video to watch if you like. */
export function Wrap({ title, keeps, next, watch, read, also }: {
  title: string;
  keeps: { big: string; text: string; tint: string }[];
  next: string;
  /** An official video, or on a day without one an official page to read. Both are optional extras. */
  watch?: { title: string; why: string; href: string; length: string };
  read?: { title: string; why: string; href: string; length: string };
  /** A second official page, shown small under the first. */
  also?: { title: string; href: string; length: string };
}) {
  const extra = watch ?? read;
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title={title} tone="night">
      <div className="keep-row">
        {keeps.map((keep, i) => (
          <div key={keep.big} className={`keep tint-${keep.tint} ${show(step, i === 2 ? 1 : 0)}`}>
            <strong>{keep.big}</strong><p>{keep.text}</p>
          </div>
        ))}
      </div>
      <div className={`after-class ${show(step, 2)}`}>
        <div className="tomorrow"><b>明天</b><p>{next}</p></div>
        {extra && (
          <div className="watch-col">
            <a className="watch" href={extra.href} target="_blank" rel="noreferrer">
              <b>{watch ? "推荐观看" : "推荐阅读"} · {extra.length}</b><span>{extra.title}</span><small>{extra.why}</small><i aria-hidden>↗</i>
            </a>
            {also && <a className="watch also" href={also.href} target="_blank" rel="noreferrer"><b>还有一份 · {also.length}</b><span>{also.title}</span><i aria-hidden>↗</i></a>}
          </div>
        )}
      </div>
    </Frame>
  );
}

/**
 * The end-of-lesson quiz, one question at a time. The website's classroom and the app show the same
 * questions on their own end card, so this page is only added when the lesson is opened on its own.
 */
export function QuizPage() {
  const { quiz } = narration.summary;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [zh, setZh] = useState(false);
  const [finished, setFinished] = useState(false);
  const item = quiz[index];
  const chosen = answers[item.id];
  const why = useBringIntoView<HTMLDivElement>(chosen);
  const page = useRef<HTMLDivElement>(null);
  const go = (next: () => void) => { next(); page.current?.closest(".slide-body")?.scrollTo({ top: 0 }); };
  const score = quiz.filter((q) => answers[q.id] === q.answer).length;
  const restart = () => { setAnswers({}); setIndex(0); setFinished(false); };

  let body: ReactNode;
  if (finished) {
    const missed = quiz.filter((q) => answers[q.id] !== q.answer);
    body = (
      <div className="quiz-done">
        <p className="quiz-score"><strong>{score}</strong><span>/ {quiz.length}</span></p>
        <div>
          <h2>{score === quiz.length ? "全对，今天学扎实了" : "这几题回头再看一眼"}</h2>
          {missed.map((q) => <p key={q.id}>{q.explanation}</p>)}
          <button type="button" className="run-btn" onClick={restart}>再做一遍</button>
        </div>
      </div>
    );
  } else {
    body = (
      <div className="quiz" ref={page}>
        <div className="quiz-left">
          <div className="quiz-dots" aria-label={`第 ${index + 1} 题，共 ${quiz.length} 题`}>
            {quiz.map((q, i) => <i key={q.id} className={answers[q.id] ? (answers[q.id] === q.answer ? "ok" : "no") : i === index ? "now" : ""} />)}
            <button type="button" className="zh-toggle" aria-pressed={zh} onClick={() => setZh(!zh)}>{zh ? "只看英文" : "看中文"}</button>
          </div>
          <p className="quiz-stem">{item.question}</p>
          {zh && <p className="quiz-stem-zh">{item.questionZh}</p>}
          {chosen && (
            <div ref={why} className={`quiz-why ${chosen === item.answer ? "good" : "again"}`} role="status">
              <b>{chosen === item.answer ? "对了" : `答案是 ${item.answer.toUpperCase()}`}</b>
              <p>{item.explanation}</p>
              <button type="button" className="run-btn" onClick={() => go(() => (index === quiz.length - 1 ? setFinished(true) : setIndex(index + 1)))}>
                {index === quiz.length - 1 ? "看成绩" : "下一题"}
              </button>
            </div>
          )}
        </div>
        <div className="exam-options" role="group" aria-label="选项">
          {item.options.map((option) => {
            const state = chosen && option.id === item.answer ? "right" : chosen === option.id ? "wrong" : "";
            return (
              <button key={item.id + option.id} type="button" className={`exam-option ${state}`} disabled={Boolean(chosen)}
                onClick={() => setAnswers({ ...answers, [item.id]: option.id })}>
                <b>{option.id.toUpperCase()}</b><span>{option.label}{zh && <small>{option.labelZh}</small>}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  return <Frame slideId="quiz" eyebrow="小测" title={finished ? undefined : "五道题，看看你留住了多少"} compact>{body}</Frame>;
}

/** The quiz page belongs to the deck only when no classroom around it shows the quiz. */
export const withQuiz = (pages: ReactNode[]) =>
  new URLSearchParams(window.location.search).get("mode") === "classroom" ? pages : [...pages, <QuizPage />];
