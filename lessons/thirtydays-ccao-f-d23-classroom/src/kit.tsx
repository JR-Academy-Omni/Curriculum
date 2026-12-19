import { type ReactNode, useState } from "react";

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
/** A 3D entrance tied to the narration: hidden until segment `at`, then rises / flips / pops in. */
export const lift = (step: number, at: number, motion: "rise" | "flip" | "pop" = "rise") => (step >= at ? motion : "pending");

/** Copies through the Clipboard API when allowed, otherwise by selecting a hidden field. */
export function CopyButton({ text, label = "复制", disabled }: { text: string; label?: string; disabled?: boolean }) {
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
  return <button type="button" className="copy-btn" disabled={disabled} onClick={() => void copy()}>{copied ? "已复制" : label}</button>;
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
