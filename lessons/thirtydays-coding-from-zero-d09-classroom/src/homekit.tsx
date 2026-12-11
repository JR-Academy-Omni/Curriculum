import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import { asset } from "./kit";

// Pieces for the homepage days (30 天零基础编程 Day 7–11): the learner's homepage folder shown
// as real pages. A page is the course's own index.html with style.css (and script.js) written
// into it, so it renders inside a slide exactly as it does when the learner double-clicks it.

/** The photo the course's page uses (photo.jpg): 小飞老师, the teacher of this classroom. */
export const TEACHER_PHOTO = () => asset("images/photo.jpg");

/** In a learner's own page we cannot see their photo, so photo.jpg shows a plain frame that says so. */
export const LEARNER_PHOTO =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320"><rect width="320" height="320" rx="24" fill="#E8F4FF"/><circle cx="160" cy="128" r="54" fill="#B9DCFF"/><path d="M60 290c12-62 52-92 100-92s88 30 100 92z" fill="#B9DCFF"/><text x="160" y="40" font-family="sans-serif" font-size="26" font-weight="700" fill="#1B5E9E" text-anchor="middle">你的照片</text></svg>'
  );

/**
 * One self-contained page: `<link … href="style.css">` becomes `<style>`, `<script src="script.js">`
 * becomes the script itself, and photo.jpg points at a picture the slide can load.
 */
export function pageDoc(html: string, { css = "", js, photo = TEACHER_PHOTO(), extraCss = "", head = "" }: {
  css?: string; js?: string; photo?: string; extraCss?: string; head?: string;
} = {}): string {
  let doc = html.replace(/<link\b[^>]*href\s*=\s*["']style\.css["'][^>]*>/i, () => `<style>${css}</style>`);
  if (js !== undefined) doc = doc.replace(/<script\b[^>]*src\s*=\s*["']script\.js["'][^>]*>\s*<\/script>/i, () => `<script>${js}</script>`);
  doc = doc.replace(/(["'])photo\.jpg\1/g, `"${photo}"`);
  const style = extraCss ? `<style>${extraCss}</style>` : "";
  if (/<\/head>/i.test(doc)) doc = doc.replace(/<\/head>/i, () => `${style}</head>`);
  else doc = style + doc;
  if (head) doc = /<head[^>]*>/i.test(doc) ? doc.replace(/<head[^>]*>/i, (m) => m + head) : head + doc;
  return doc;
}

/**
 * A page laid out at a real device width (375 = a phone, 1440 = a laptop) and scaled down to fit
 * `width` × `height` on the slide, the way the browser's device mode shows it.
 * `mode`: "static" runs nothing; "inspect" also lets the deck read the laid-out page (no scripts);
 * "scripts" runs the page's own JavaScript in its own sandbox.
 */
export function LivePage({ html, device, width, height, title, mode = "static", anchor, overlayCss, onLoad, frameRef }: {
  html: string; device: number; width: number; height: number; title: string;
  mode?: "static" | "inspect" | "scripts";
  /** Scroll the page to this id (inside the page). */
  anchor?: string;
  /** Extra styles laid over the page (a highlight); changing them does not reload the page. */
  overlayCss?: string;
  onLoad?: (frame: HTMLIFrameElement) => void; frameRef?: (frame: HTMLIFrameElement | null) => void;
}) {
  // Never wider than the space it sits in (a phone-width slide): shrink the whole page, keep its shape.
  const box = useRef<HTMLDivElement | null>(null);
  const [room, setRoom] = useState(width);
  useLayoutEffect(() => {
    const parent = box.current?.parentElement;
    if (!parent) return;
    const fit = () => { const w = parent.clientWidth; setRoom(w > 0 ? Math.min(width, w) : width); };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(parent);
    return () => watch.disconnect();
  }, [width]);
  const shown = { width: room, height: Math.round(height * (room / width)) };
  const scale = shown.width / device;
  const ref = useRef<HTMLIFrameElement | null>(null);
  const steered = anchor !== undefined || overlayCss !== undefined;
  const sandbox = mode === "scripts" ? "allow-scripts" : mode === "inspect" || steered ? "allow-same-origin" : "";
  const steer = () => {
    const doc = ref.current?.contentDocument;
    if (!doc?.body) return;
    let style = doc.getElementById("deck-overlay");
    if (!style) { style = doc.createElement("style"); style.id = "deck-overlay"; doc.head.appendChild(style); }
    style.textContent = overlayCss ?? "";
    // Scroll inside the page only (scrollIntoView would also scroll the slide around it).
    const root = doc.scrollingElement;
    const target = anchor ? doc.getElementById(anchor) : null;
    root?.scrollTo(0, target ? target.getBoundingClientRect().top + root.scrollTop : 0);
  };
  useEffect(() => { if (steered) steer(); });
  const loaded = () => {
    if (steered) steer();
    if (ref.current) onLoad?.(ref.current);
  };
  return (
    <div className="live-page" ref={box} style={shown}>
      <iframe key={html} ref={(frame) => { ref.current = frame; frameRef?.(frame); }}
        className="live-frame" sandbox={sandbox} srcDoc={html} title={title} onLoad={loaded}
        style={{ width: device, height: shown.height / scale, transform: `scale(${scale})` }} />
    </div>
  );
}

/** A phone outline around a 375-wide page. */
export function PhoneFrame({ label = "375", children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`phone-frame ${className}`}>
      <span className="phone-notch" aria-hidden />
      <div className="phone-screen">{children}</div>
      {label && <figcaption className="device-label">{label}</figcaption>}
    </figure>
  );
}

/** Real file lines with their real line numbers. `show` keeps only some ranges; the gaps become "…". */
export function CodeView({ code, show, marked = [], focus = [], label, className = "" }: {
  code: string; show?: [number, number][]; marked?: number[]; focus?: number[]; label?: string; className?: string;
}) {
  const lines = code.replace(/\n$/, "").split("\n");
  const visible = (n: number) => !show || show.some(([a, b]) => n >= a && n <= b);
  const rows: ReactNode[] = [];
  lines.forEach((line, i) => {
    const n = i + 1;
    if (!visible(n)) {
      const later = lines.some((_, j) => j + 1 > n && visible(j + 1));
      if (n > 1 && visible(n - 1) && later) rows.push(<li key={`gap-${n}`} className="gap"><span className="ln">⋮</span><code /></li>);
      return;
    }
    rows.push(
      <li key={n} className={`${marked.includes(n) ? "content" : ""} ${focus.includes(n) ? "focus" : ""}`}>
        <span className="ln">{n}</span><code>{line}</code>
      </li>
    );
  });
  return <ol className={`code-lines ${className}`} aria-label={label}>{rows}</ol>;
}

/** Line numbers (1-based) of the lines in `code` that contain `needle`. */
export const linesWith = (code: string, needle: string) =>
  code.split("\n").flatMap((line, i) => (line.includes(needle) ? [i + 1] : []));
