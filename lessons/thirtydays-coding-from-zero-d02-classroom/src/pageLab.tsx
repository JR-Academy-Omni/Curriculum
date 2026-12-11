import { type ReactNode, useRef } from "react";

import { asset } from "./kit";

// The learner's folder and editor, on the page: code is edited in a plain text box with line
// numbers, and the page is drawn by the browser from that code (components/kit RenderedPage).

/** The pictures in the folder: exact file name (capitals count, as on a web server) → picture. */
export type Folder = Record<string, string>;

export const FOLDER_PICTURES: Folder = {
  "photo.jpg": asset("images/photo.jpg"),
  "cat.jpg": asset("images/cat.jpg")
};

/**
 * Points every `<img src="name">` at the folder's file with exactly that name. A name the folder
 * does not have is left as written, so the frame shows a broken picture, the same as a missing file.
 */
export function inFolder(html: string, folder: Folder): string {
  return html.replace(/(<img\b[^>]*?\bsrc\s*=\s*)(["'])([^"']*)\2/gi, (whole, start: string, quote: string, name: string) =>
    folder[name] ? `${start}${quote}${folder[name]}${quote}` : whole
  );
}

/** One line of code split into code and the `<!-- comment -->` (or CSS `/* comment *\/`) after it. */
function Painted({ line }: { line: string }) {
  const at = line.search(/<!--|\/\*/);
  if (at < 0) return <>{line}</>;
  return <>{line.slice(0, at)}<span className="cmt">{line.slice(at)}</span></>;
}

/** A read-only file with line numbers. `hot` lines are marked, `focus` is the line being talked about. */
export function CodeLines({ code, hot = [], focus = null, from = 1, to, label, className = "" }: {
  code: string; hot?: number[]; focus?: number | null; from?: number; to?: number; label: string; className?: string;
}) {
  const lines = code.replace(/\n$/, "").split("\n");
  const last = to ?? lines.length;
  return (
    <ol className={`code-lines ${className}`} aria-label={label}>
      {lines.slice(from - 1, last).map((line, i) => {
        const n = from + i;
        return (
          <li key={n} className={`${hot.includes(n) ? "content" : ""} ${focus === n ? "focus" : ""}`}>
            <span className="ln">{n}</span><code><Painted line={line} /></code>
          </li>
        );
      })}
    </ol>
  );
}

/** The learner's text editor: a plain text box with line numbers that scroll with it. */
export function CodeEditor({ value, onChange, disabled, label, placeholder, tools }: {
  value: string; onChange: (next: string) => void; disabled?: boolean; label: string; placeholder?: string; tools?: ReactNode;
}) {
  const gutter = useRef<HTMLDivElement>(null);
  const count = Math.max(1, value.replace(/\n$/, "").split("\n").length);
  return (
    <div className="code-editor">
      <div className="ce-bar"><span>{label}</span>{tools}</div>
      <div className="ce-body">
        <div className="ce-gutter" ref={gutter} aria-hidden>
          {Array.from({ length: count }, (_, i) => <span key={i}>{i + 1}</span>)}
        </div>
        <textarea value={value} onChange={(event) => onChange(event.target.value)} spellCheck={false} wrap="off"
          aria-label={label} placeholder={placeholder} disabled={disabled}
          onScroll={(event) => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }} />
      </div>
    </div>
  );
}

/** Copies text (Clipboard API, falling back to a hidden field). */
export async function copyText(text: string) {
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
}
