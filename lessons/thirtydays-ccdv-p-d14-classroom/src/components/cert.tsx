import { type ReactNode, type RefObject, useLayoutEffect, useRef, useState } from "react";

// Interactive pieces shared by the 30 天突破 CCDV-P lessons: the English exam question with a Chinese
// switch, cards that turn over with the teacher (or on a tap), the teacher's reply when the deck is
// opened on its own, and the end-of-lesson quiz for that same case.

import narration from "../../narration/script.json";
import type { PracticeOutcome } from "../classroomBridge";
import { LANG, usePractice } from "../kit";
import { useLesson } from "../lessonContext";

type Feedback = Record<string, { text: string } | undefined>;
const feedbackOf = (practiceId: string): Feedback => {
  const section = narration.sections.find((item) => "practice" in item && item.practice?.id === practiceId);
  return (section && "practice" in section ? section.practice?.feedback : undefined) ?? {} as Feedback;
};

/** In the classroom the shell speaks the reply; opened on its own, the deck writes it out. */
export function TeacherReply({ practiceId, outcome }: { practiceId: string; outcome: PracticeOutcome | null }) {
  const { isClassroom } = useLesson();
  const line = outcome ? feedbackOf(practiceId)[outcome] : undefined;
  if (isClassroom || !line) return null;
  return <p className={`reply ${outcome === "correct" ? "good" : ""}`} role="status"><b>小飞老师</b>{line.text}</p>;
}

/** A card that turns over: with the teacher's line in class, and whenever the learner taps it. */
export function FlipCard({ tone, front, back, taught, className = "" }: {
  tone: string; front: ReactNode; back: ReactNode; taught: boolean; className?: string;
}) {
  const { isClassroom } = useLesson();
  const [tapped, setTapped] = useState<boolean | null>(null);
  const open = tapped ?? (isClassroom && taught);
  return (
    <button type="button" className={`turn t-${tone} ${open ? "open" : ""} ${className}`} aria-pressed={open} onClick={() => setTapped(!open)}>
      <span className="turn-in">
        <span className="turn-face turn-front" aria-hidden={open}>{front}<i className="turn-hint">点一下翻开</i></span>
        <span className="turn-face turn-back" aria-hidden={!open}>{back}</span>
      </span>
    </button>
  );
}

/** Long questions with the Chinese open: shrink the block one notch at a time until the last line is on the slide. */
function useFit(...deps: unknown[]): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  const { phone } = useLesson();
  useLayoutEffect(() => {
    const el = ref.current;
    const body = el?.closest(".slide-body");
    if (!el || !body || phone) return;
    for (const size of [1, 0.94, 0.88, 0.82, 0.76, 0.7]) {
      el.style.setProperty("zoom", String(size));
      const last = el.lastElementChild;
      if (!last || last.getBoundingClientRect().bottom <= body.getBoundingClientRect().bottom) break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone, ...deps]);
  return ref;
}

export type ExamOption = { en: string; zh: string; outcome: PracticeOutcome };

/** An exam-style class question: English first, the Chinese only when asked for. */
export function ExamQuestion({ practiceId, en, zh, options }: { practiceId: string; en: ReactNode; zh: string; options: ExamOption[] }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [picked, setPicked] = useState<number | null>(null);
  const [chinese, setChinese] = useState(false);
  const done = outcome === "correct" || revealed;
  const fit = useFit(chinese, outcome, revealed);
  return (
    <div ref={fit} className={chinese ? "exam with-zh" : "exam"}>
      <div className="exam-stem">
        <p className="exam-en" lang="en">{en}</p>
        {chinese && <p className="exam-zh">{zh}</p>}
        {LANG === "zh" && (
          <button type="button" className="zh-switch" aria-pressed={chinese} onClick={() => setChinese((on) => !on)}>{chinese ? "收起中文" : "看中文"}</button>
        )}
      </div>
      <div className="exam-options" role="group" aria-label="选项">
        {options.map((option, i) => {
          const right = option.outcome === "correct";
          const state = done && right ? "right" : picked === i ? (right ? "right" : "wrong") : "";
          return (
            <button key={option.en} type="button" className={`exam-option choice ${state}`} disabled={done} onClick={() => { setPicked(i); submit(option.outcome); }}>
              <b>{"ABCD"[i]}</b>
              <span><span lang="en">{option.en}</span>{chinese && <small>{option.zh}</small>}</span>
            </button>
          );
        })}
      </div>
      <TeacherReply practiceId={practiceId} outcome={outcome} />
    </div>
  );
}

/** The five-question quiz. The classroom shows its own after the lesson; this one is for the deck opened on its own. */
export function LessonQuiz({ onClose }: { onClose: () => void }) {
  const quiz = narration.summary.quiz;
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [chinese, setChinese] = useState(false);
  const fit = useFit(at, picks, chinese);
  if (at >= quiz.length) {
    const right = quiz.filter((item, i) => picks[i] === item.answer).length;
    return (
      <div className="quiz quiz-end">
        <p className="quiz-score"><b>{right}</b><span>/ {quiz.length}</span></p>
        <p className="quiz-say">{right === quiz.length ? "全对，今天这节课你是真听进去了。" : "错的那几道别急着背答案，回到那一页再看一眼，比多做十道题管用。"}</p>
        <div className="quiz-row">
          <button type="button" className="big-btn" onClick={() => { setPicks({}); setAt(0); }}>再做一遍</button>
          <button type="button" className="ghost-btn" onClick={onClose}>回到小结</button>
        </div>
      </div>
    );
  }
  const item = quiz[at];
  const pick = picks[at];
  return (
    <div ref={fit} className="quiz">
      <div className="quiz-top">
        <span className="quiz-count">第 {at + 1} 题，共 {quiz.length} 题</span>
        <button type="button" className="zh-switch" aria-pressed={chinese} onClick={() => setChinese((on) => !on)}>{chinese ? "收起中文" : "看中文"}</button>
      </div>
      <p className="quiz-q" lang="en">{item.question}</p>
      {chinese && <p className="exam-zh">{item.questionZh}</p>}
      <div className="quiz-options">
        {item.options.map((option) => {
          const state = !pick ? "" : option.id === item.answer ? "right" : option.id === pick ? "wrong" : "";
          return (
            <button key={option.id} type="button" className={`exam-option choice ${state}`} disabled={Boolean(pick)} onClick={() => setPicks({ ...picks, [at]: option.id })}>
              <b>{option.id.toUpperCase()}</b><span><span lang="en">{option.label}</span>{chinese && <small>{option.labelZh}</small>}</span>
            </button>
          );
        })}
      </div>
      {pick && (
        <div className="quiz-after">
          <p className={`reply ${pick === item.answer ? "good" : ""}`} role="status"><b>{pick === item.answer ? "答对了" : "差一点"}</b>{item.explanation}</p>
          <button type="button" className="big-btn" onClick={() => setAt(at + 1)}>{at === quiz.length - 1 ? "看结果" : "下一题"}</button>
        </div>
      )}
    </div>
  );
}

/** Copies text; the classroom's frame may refuse the Clipboard API, so a hidden field is the second way. */
export function CopyButton({ text, label, className = "big-btn" }: { text: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return <button type="button" className={className} onClick={() => void copy()}>{copied ? "已复制" : label}</button>;
}

/** Keeps the learner's own table on this device between visits. */
export function useSaved<T>(key: string, initial: T): [T, (next: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial; // private browsing: the table lives for this visit only
    }
  });
  const save = (next: T) => {
    setValue(next);
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch { /* same as above */ }
  };
  return [value, save];
}

/** Takeaways, tomorrow, links, and (outside the classroom) the way into the quiz. */
export function WrapBody({ taught, links }: { taught: boolean; links: { kind: string; title: string; note: string; url: string }[] }) {
  const { isClassroom } = useLesson();
  const [quiz, setQuiz] = useState(false);
  if (quiz) return <LessonQuiz onClose={() => setQuiz(false)} />;
  return (
    <div className="wrap-page">
      <ol className="takes">
        {narration.summary.takeaways.map((item, i) => {
          const [head, ...rest] = item.split("：");
          return <li key={item} className="rise"><b>{i + 1}</b><p><strong>{rest.length ? head : item}</strong>{rest.length > 0 && <span>{rest.join("：")}</span>}</p></li>;
        })}
      </ol>
      <div className={`wrap-foot ${taught ? "" : "waiting"}`}>
        <div className="wrap-next"><span>明天</span><strong>{narration.summary.next.replace(/^Day \d+ · /, "")}</strong>
          {!isClassroom && <button type="button" className="big-btn" onClick={() => setQuiz(true)}>做 5 道小测</button>}
        </div>
        <ul className="wrap-links">
          {links.map((link) => (
            <li key={link.url}>
              <div><span>{link.kind}</span><a href={link.url} target="_blank" rel="noopener noreferrer">{link.title}</a><small>{link.note}</small></div>
              <CopyButton className="ghost-btn" text={link.url} label="复制链接" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
