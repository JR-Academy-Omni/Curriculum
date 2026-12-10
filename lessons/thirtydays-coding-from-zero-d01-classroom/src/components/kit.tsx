import { type MouseEvent, type ReactNode, useEffect, useState } from "react";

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

/**
 * Which of `count` cards is lifted. In class it follows the teacher (`step` 1 → card 0 …); opened
 * on its own (`step` = ∞) the cards take turns every 2.6 s, or all stay flat under reduced motion.
 */
export function useTurn(step: number, count: number): number | null {
  const review = !Number.isFinite(step);
  const [auto, setAuto] = useState(0);
  useEffect(() => {
    if (!review || prefersStill()) return;
    const id = window.setInterval(() => setAuto((a) => (a + 1) % count), 2600);
    return () => window.clearInterval(id);
  }, [review, count]);
  if (review) return prefersStill() ? null : auto;
  return step >= 1 && step <= count ? step - 1 : null;
}

/**
 * A browser window: tab with the page title, address bar with the file name, and the page.
 * `tilt` gives it the 3D product-shot angle (`.shot`); flat by default so the page stays readable.
 */
export function BrowserWindow({ tab, address, tilt, className = "", children }: {
  tab: ReactNode; address: string; tilt?: "left" | "right"; className?: string; children: ReactNode;
}) {
  return (
    <figure className={`browser ${tilt ? `shot ${tilt === "left" ? "left" : ""}` : ""} ${className}`}>
      <div className="browser-top">
        <span className="browser-dots" aria-hidden><i /><i /><i /></span>
        <span className="browser-tab">{tab}</span>
      </div>
      <div className="browser-address">
        <svg viewBox="0 0 16 20" aria-hidden><path d="M2 1h8l4 4v14H2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M10 1v4h4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        {address}
      </div>
      <div className="browser-page">{children}</div>
    </figure>
  );
}

/**
 * A real page rendered from HTML. `sandbox` with no permissions: nothing in it can run.
 * `zoom` is the browser's zoom (the page laid out smaller, then scaled up) so a plain page reads on a slide.
 */
export function RenderedPage({ html, title, zoom = 1 }: { html: string; title: string; zoom?: number }) {
  const size = `${100 / zoom}%`;
  return (
    <div className="rendered-wrap">
      {/* key: rebuild the frame when the code changes; fast srcDoc updates can leave the old page up. */}
      <iframe key={html} className="rendered" sandbox="" srcDoc={html} title={title}
        style={zoom === 1 ? undefined : { width: size, height: size, transform: `scale(${zoom})` }} />
    </div>
  );
}
