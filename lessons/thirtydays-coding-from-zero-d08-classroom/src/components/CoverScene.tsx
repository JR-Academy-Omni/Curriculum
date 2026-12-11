import { type ReactNode, useEffect, useRef } from "react";

import { prefersStill } from "./kit";

// The dark cover (talk-deck-3d CoverScene): stars flying toward you, a perspective floor, and
// cards orbiting the day's result. The globe of the company deck is replaced by the result
// itself, passed in as `children` and placed by styles.css (`.cover-result`).

/** Centre of the orbit on the 1600 × 900 slide: the middle of the cover's right column. */
const CX = 1130;
const CY = 500;

function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    cv.width = 1600;
    cv.height = 900;
    const still = prefersStill();
    const stars = Array.from({ length: 360 }, (_, i) => ({ x: ((i * 7919) % 2000) - 1000, y: ((i * 6151) % 1200) - 600, z: ((i * 4231) % 1000) + 1 }));
    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, 1600, 900);
      for (const s of stars) {
        if (!still) { s.z -= 1.1; if (s.z < 1) s.z = 1000; }
        const k = 420 / s.z, x = CX + s.x * k, y = CY + s.y * k;
        if (x < 0 || x > 1600 || y < 0 || y > 900) continue;
        const near = 1 - s.z / 1000;
        ctx.fillStyle = `rgba(214,226,255,${0.15 + near * 0.75})`;
        ctx.beginPath(); ctx.arc(x, y, 0.6 + near * 1.7, 0, 7); ctx.fill();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="stars" aria-hidden />;
}

/** Labels on a tilted ring around the result: near ones large in front, far ones small behind it. */
function Orbit({ items }: { items: { text: string; code?: boolean }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes = Array.from(ref.current!.children) as HTMLElement[];
    const still = prefersStill();
    let frame = 0, start = 0;
    const draw = (ms: number) => {
      start ||= ms;
      nodes.forEach((el, i) => {
        const a = (still ? 0 : (ms - start) / 7000) + (i / nodes.length) * Math.PI * 2 + 0.5;
        const depth = Math.sin(a); // -1 farthest, 1 nearest
        const x = CX + Math.cos(a) * 370, y = CY + 20 + depth * 250;
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.78 + depth * 0.22})`;
        el.style.zIndex = depth > 0.15 ? "4" : "1";
        el.style.opacity = String(depth > 0 ? 1 : 0.45 + (1 + depth) * 0.4);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw(0);
    if (!still) frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div ref={ref} className="orbit" aria-hidden>
      {items.map((item) => <span key={item.text} className={item.code ? "orbit-chip code" : "orbit-chip"}>{item.text}</span>)}
    </div>
  );
}

export default function CoverScene({ orbit, children }: { orbit: { text: string; code?: boolean }[]; children: ReactNode }) {
  return (
    <div className="cover-scene">
      <div className="aurora" aria-hidden />
      <Stars />
      <div className="floor" aria-hidden><div /></div>
      <Orbit items={orbit} />
      {children}
    </div>
  );
}
