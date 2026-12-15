import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Buttons on a slide that open a full-window panel: real-screen walkthroughs and reference tables
// are too dense for a scaled slide. Closing the panel comes straight back to the same slide.

const asset = (path: string) => new URL(path, window.location.href).href;

export type ShotItem = { src: string; title: string; text: string };

/** Step-by-step screenshots of the real screen; the learner clicks through them. */
export function Shots({ items }: { items: ShotItem[] }) {
  const [at, setAt] = useState(0);
  const shot = items[at]!;
  return (
    <div className="shots">
      <ol className="shots-steps">
        {items.map((item, i) => (
          <li key={item.title}>
            <button type="button" aria-current={i === at} onClick={() => setAt(i)}>{i + 1}. {item.title}</button>
          </li>
        ))}
      </ol>
      <figure className="shots-view">
        <figcaption><b>第 {at + 1} 步</b>{shot.text}</figcaption>
        <img src={asset(shot.src)} alt={shot.title} />
      </figure>
      <div className="shots-nav">
        <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)}>上一步</button>
        <button type="button" disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>下一步</button>
      </div>
    </div>
  );
}

export function RefText({ title, lines }: { title?: string; lines: string[] }) {
  return (
    <div className="ref-text">
      {title && <strong>{title}</strong>}
      {lines.map((line) => <p key={line}>{line}</p>)}
    </div>
  );
}

export function PanelButton({ label, title, primary, children }: { label: string; title: string; primary?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const back = openRef.current;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); back?.focus(); };
  }, [open]);
  return (
    <>
      <button ref={openRef} type="button" className={`panel-btn ${primary ? "primary" : ""}`} onClick={() => setOpen(true)}>{label}</button>
      {open && createPortal(
        <div className="panel-overlay" role="dialog" aria-modal="true" aria-label={title}>
          <div className="panel-bar">
            <strong>{title}</strong>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}>回到课件</button>
          </div>
          <div className="panel-body"><div className="panel-inner">{children}</div></div>
        </div>,
        document.body
      )}
    </>
  );
}
