import { type MouseEvent, useEffect, useState } from "react";

// 3D helpers from talk-deck-3d (assets/core/kit.tsx), cut down to what a classroom lesson uses.

/** True when the learner asked the system for less motion: every 3D page then holds its complete, still frame. */
export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mouse position into --px / --py (-1…1) for `.scene > .stage` parallax (depth.css). */
export const parallax = {
  onMouseMove: (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", String(((e.clientX - r.left) / r.width) * 2 - 1));
    e.currentTarget.style.setProperty("--py", String(((e.clientY - r.top) / r.height) * 2 - 1));
  },
  onMouseLeave: (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  }
};

/**
 * Which node of a step diagram is lifted. In class it follows the teacher (`fromStep`); opened on its
 * own (review, step = ∞) it cycles slowly so every node gets its turn, and stays on the last node when
 * the learner prefers less motion. All node text is always visible: only the highlight moves.
 */
export function useActiveNode(step: number, count: number, fromStep: (step: number) => number) {
  const review = !Number.isFinite(step);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!review || prefersStill()) return;
    const id = window.setInterval(() => setCycle((n) => (n + 1) % count), 2600);
    return () => window.clearInterval(id);
  }, [review, count]);
  if (!review) return fromStep(step);
  return prefersStill() ? count - 1 : cycle;
}
