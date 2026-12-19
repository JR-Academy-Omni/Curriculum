import { type MouseEvent } from "react";

// 3D building blocks for 30 days classroom decks (talk-deck-3d assets/core/kit.tsx, cut down to
// what a classroom page uses). Layout stays in styles.css so the app's phone layout still works.

/** The learner asked the system for less motion: every 3D piece stops on its complete still frame. */
export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mouse position into CSS variables for `.scene > .stage` parallax (values -1 … 1). */
export const parallax = {
  onMouseMove: (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", String(((e.clientX - r.left) / r.width) * 2 - 1));
    e.currentTarget.style.setProperty("--py", String(((e.clientY - r.top) / r.height) * 2 - 1));
  },
  onMouseLeave: (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  }
};
