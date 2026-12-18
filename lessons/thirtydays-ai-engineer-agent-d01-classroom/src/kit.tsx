import { type ReactNode, useEffect, useState } from "react";

// Building blocks every AI 课堂 lesson slide uses: the frame, staged reveal, copy box, exercise state.

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { useLesson } from "./lessonContext";

/** The site language the classroom opened this lesson in (`?lang=`); a lesson opened on its own is Chinese. */
export const LANG: "zh" | "en" = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "zh";
/** Picks the text for the learner's language. */
export const inLang = (zh: string, en: string) => (LANG === "en" ? en : zh);

export const DAY_LABEL = narration.lesson.split(" · ")[0];

export const asset = (path: string) => new URL(path, window.location.href).href;

/**
 * One slide. `night` is the dark 3D page (cover, code, checks): white logo, light text.
 * `backdrop` sits behind the content (the cover's stars, floor and orbit). `compact` puts the
 * title on the eyebrow's row for pages that need the height (demo, practice).
 */
export function Frame({ slideId, eyebrow, title, tone = "canvas", compact, backdrop, children }: {
  slideId: string; eyebrow: string; title?: string; tone?: "canvas" | "night"; compact?: boolean; backdrop?: ReactNode; children: ReactNode;
}) {
  const night = tone === "night";
  return (
    <main className={`slide tone-${tone}${compact ? " compact" : ""}`} data-deck-page data-slide={slideId} data-night={night || undefined}>
      {backdrop}
      <header className="slide-head">
        <img className="brand-logo" src={asset(night ? "brand/logo-zh-white.png" : "brand/logo-zh-full.svg")} alt="匠人学院" />
        <span className="course-chip">{narration.course} · {DAY_LABEL}</span>
      </header>
      <section className="slide-body">
        <div className="slide-heading">
          <span className="eyebrow">{eyebrow}</span>
          {title && <h1 className="slide-title">{title}</h1>}
        </div>
        {children}
      </section>
    </main>
  );
}

export const show = (step: number, at: number) => (step >= at ? "reveal on" : "reveal");
/**
 * A 3D entrance tied to the narration: hidden until segment `at`, then rises / flips / pops in.
 * Keeps `reveal on` so the app's phone layout still scrolls the part just taught into view.
 */
export const lift = (step: number, at: number, motion: "rise" | "flip" | "pop" = "rise") => (step >= at ? `reveal on ${motion}` : "reveal pending");

export function Highlighted({ text, marks, on }: { text: string; marks: string[]; on: boolean }) {
  if (!on) return <>{text}</>;
  const pattern = new RegExp(`(${marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return <>{text.split(pattern).map((part, i) => (marks.includes(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>))}</>;
}

/** Copies through the Clipboard API when allowed, otherwise by selecting a hidden field. */
/** `preview` is shown instead of `text` when the text itself is for pasting, not reading; `code` sets commands and code in the code font. */
export function CopyBox({ label, text, preview, code, compact }: { label: string; text: string; preview?: string; code?: boolean; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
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
  return (
    <div className={`copy-box${compact ? " compact" : ""}`}>
      <div className="copy-head">
        <span className="task-label">{label}</span>
        <button type="button" className="copy-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制"}</button>
      </div>
      <p className={`copy-text${code ? " code" : ""}`}>{preview ?? text}</p>
    </div>
  );
}

/* ───────────── exercise state shared by the question and the task ───────────── */

export function usePractice(practiceId: string) {
  const { practiceCommand, reportPractice } = useLesson();
  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState<PracticeOutcome | null>(null);
  const revealed = practiceCommand?.practiceId === practiceId && practiceCommand.state === "revealed";
  const submit = (next: PracticeOutcome) => {
    const nextAttempt = attempt + 1;
    setAttempt(nextAttempt);
    setOutcome(next);
    reportPractice(practiceId, next, nextAttempt);
  };
  return { attempt, outcome, revealed, submit };
}

/** Types `text` out while `active`; `perTick` characters every 45 ms (long code types faster). */
export function useTypewriter(text: string, active: boolean, instant: boolean, perTick = 2) {
  const [count, setCount] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) { setCount(text.length); return; }
    if (!active) { setCount(0); return; }
    setCount(0);
    const timer = window.setInterval(() => setCount((n) => (n >= text.length ? n : n + perTick)), 45);
    return () => window.clearInterval(timer);
  }, [active, instant, text, perTick]);
  return text.slice(0, count);
}


/**
 * A `task` exercise: the learner works in their own AI tool, then ticks each check. Every check
 * ticked reports `correct`; "没做到" on one reports `wrong:<id>` so the teacher plays that fix.
 */
export function TaskChecklist({ practiceId, checks }: { practiceId: string; checks: readonly { id: string; text: string }[] }) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [ticked, setTicked] = useState<string[]>([]);
  const [missed, setMissed] = useState<string | null>(null);
  const passed = outcome === "correct";
  const done = passed || revealed;

  const tick = (id: string) => {
    if (done) return;
    const next = ticked.includes(id) ? ticked.filter((item) => item !== id) : [...ticked, id];
    setTicked(next);
    if (missed === id) setMissed(null);
    if (next.length === checks.length) submit("correct");
  };
  const notYet = (id: string) => {
    if (done) return;
    setTicked((previous) => previous.filter((item) => item !== id));
    setMissed(id);
    submit(`wrong:${id}`);
  };

  return (
    <>
      <ul className="checklist" aria-label="检查">
        {checks.map((item) => {
          const isTicked = done || ticked.includes(item.id);
          return (
            <li key={item.id} className={`${isTicked ? "ticked" : ""} ${missed === item.id ? "missed" : ""}`}>
              <button type="button" className="tick" aria-pressed={isTicked} disabled={done} onClick={() => tick(item.id)}>
                {isTicked ? "✓" : ""}
              </button>
              <span>{item.text}</span>
              {!isTicked && <button type="button" className="not-yet" onClick={() => notYet(item.id)}>没做到</button>}
            </li>
          );
        })}
      </ul>
      {missed && !done && <p className="verdict wrong">按老师说的让 AI 改一次，改好了再打勾</p>}
      {passed && <p className="verdict right">都做到了，这一份可以用了</p>}
    </>
  );
}

/** A class question: three or four choices, the teacher replies per outcome. */
export function ChoiceQuestion({ practiceId, question, options, rightNote, retryNote }: {
  practiceId: string;
  question: string;
  options: { label: string; outcome: PracticeOutcome }[];
  rightNote: string;
  retryNote: string;
}) {
  const { outcome, revealed, submit, attempt } = usePractice(practiceId);
  const [picked, setPicked] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  return (
    <div className="stack">
      <p className="question">{question}</p>
      <div className="choices vertical" role="group" aria-label={question}>
        {options.map((option) => {
          const state = done && option.outcome === "correct" ? "right" : picked === option.label ? (option.outcome === "correct" ? "right" : "wrong") : "";
          return (
            <button key={option.label} type="button" className={`choice ${state}`} disabled={done}
              onClick={() => { setPicked(option.label); submit(option.outcome); }}>
              {option.label}
            </button>
          );
        })}
      </div>
      {attempt > 0 && !done && <p className="verdict wrong">{retryNote}</p>}
      {done && <p className="verdict right">{rightNote}</p>}
    </div>
  );
}
