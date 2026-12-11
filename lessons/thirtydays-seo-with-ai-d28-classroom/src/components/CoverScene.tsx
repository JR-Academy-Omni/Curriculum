import { useEffect, useRef } from "react";

import { prefersStill } from "./depth";

// The dark cover from talk-deck-3d (assets/core/CoverScene.tsx): aurora, stars flying toward the viewer,
// a perspective grid floor, and cards orbiting the day's result. The globe is replaced by the result card.

/** Where the result card sits on the 1600 × 900 slide; the star field flies out from here. */
const CX = 1150, CY = 470;

/** Stars flying toward the viewer (2D canvas). Draws only while its slide is on screen. */
function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    cv.width = 1600; cv.height = 900;
    const still = prefersStill();
    const stars = Array.from({ length: 360 }, (_, i) => ({ x: ((i * 7919) % 2000) - 1000, y: ((i * 6151) % 1200) - 600, z: ((i * 4231) % 1000) + 1 }));
    let frame = 0;
    const draw = () => {
      if (cv.offsetParent !== null || still) {
        ctx.clearRect(0, 0, 1600, 900);
        for (const s of stars) {
          if (!still) { s.z -= 1.1; if (s.z < 1) s.z = 1000; }
          const k = 420 / s.z, x = CX + s.x * k, y = CY + s.y * k;
          if (x < 0 || x > 1600 || y < 0 || y > 900) continue;
          const near = 1 - s.z / 1000;
          ctx.fillStyle = `rgba(214,226,255,${0.15 + near * 0.75})`;
          ctx.beginPath(); ctx.arc(x, y, 0.6 + near * 1.7, 0, 7); ctx.fill();
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="stars" aria-hidden />;
}

/** The slide-wide backdrop of the cover: put it in Frame's `backdrop`. */
export function CoverBackdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="aurora" />
      <Stars />
      <div className="floor"><div /></div>
    </div>
  );
}

/**
 * Chips orbiting the result on a tilted ellipse: near ones larger and in front, far ones smaller and
 * behind the card. `rx`/`ry` are in the stage's own pixels; the stage is the chips' positioned parent.
 */
export function Orbit({ items, cx, cy, rx = 280, ry = 150 }: { items: readonly string[]; cx: number; cy: number; rx?: number; ry?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes = Array.from(ref.current!.children) as HTMLElement[];
    const still = prefersStill();
    let frame = 0, start = 0;
    const draw = (ms: number) => {
      start ||= ms;
      nodes.forEach((el, i) => {
        const a = (still ? 0 : (ms - start) / 7000) + (i / nodes.length) * Math.PI * 2 + 0.9;
        const depth = Math.sin(a); // -1 farthest, 1 nearest
        const x = cx + Math.cos(a) * rx, y = cy + depth * ry;
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.78 + depth * 0.22})`;
        el.style.zIndex = depth > 0 ? "4" : "1";
        el.style.opacity = String(depth > 0 ? 1 : 0.55 + (1 + depth) * 0.35);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw(0);
    if (!still) frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [cx, cy, rx, ry]);
  return (
    <div ref={ref} className="orbit" aria-hidden>
      {items.map((item) => <span key={item} className="orbit-chip">{item}</span>)}
    </div>
  );
}
