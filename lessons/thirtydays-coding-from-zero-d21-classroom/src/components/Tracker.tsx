import { Fragment, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

import { type Action, type ConsoleLine, type Storage, buildPage } from "../trackerLab";
import { BrowserWindow } from "./kit";

/**
 * The expense tracker running for real in a browser window on the slide: the learner can type,
 * click Add and Delete. `play` drives it on its own (the demo); `onRefresh` style F5 rebuilds the
 * page with what it saved. `consoleOpen` shows the red lines the page threw, like the browser's
 * Console; `showStorage` shows what local storage holds, like the Application panel.
 */
/** A scripted run for the live tracker: the usual actions, plus "refresh" (F5 with what was saved). */
export type PlayStep = Action | { do: "refresh" };

export function LiveTracker({
  html, js, storage, onStorage, play, playKey, refreshable, consoleOpen, showStorage, onErrors, onSubmitted, zoom = 1, tilt, address = "expense-tracker/index.html", footer
}: {
  html: string;
  js: string;
  storage?: Storage | null;
  onStorage?: (next: Storage) => void;
  play?: PlayStep[];
  playKey?: string | number;
  refreshable?: boolean;
  consoleOpen?: boolean;
  showStorage?: boolean;
  onErrors?: (lines: ConsoleLine[]) => void;
  /** Every Add the learner clicks, with the amount exactly as typed. */
  onSubmitted?: (amount: string) => void;
  zoom?: number;
  tilt?: "left" | "right";
  address?: string;
  footer?: ReactNode;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [saved, setSaved] = useState<Storage>(() => ({ ...(storage ?? {}) }));
  const savedRef = useRef(saved);
  const [build, setBuild] = useState(0);
  const [page, setPage] = useState(() => buildPage(html, js, storage ?? {}));
  const [errors, setErrors] = useState<ConsoleLine[]>([]);
  const playRef = useRef(play);
  playRef.current = play;
  /** The scripted run, cut at each "refresh"; `segRef` is the part to send when the page is ready. */
  const segments = (steps: PlayStep[] | undefined) => {
    const out: Action[][] = [[]];
    for (const step of steps ?? []) {
      if (step.do === "refresh") out.push([]);
      else out[out.length - 1].push(step);
    }
    return steps?.length ? out : [];
  };
  const segRef = useRef(0);

  const rebuild = useCallback((store: Storage) => {
    setErrors([]);
    onErrors?.([]);
    setPage(buildPage(html, js, store));
    setBuild((b) => b + 1);
  }, [html, js, onErrors]);

  // New code or a new starting storage: start over from that.
  useEffect(() => {
    const start = { ...(storage ?? {}) };
    savedRef.current = start;
    segRef.current = 0;
    setSaved(start);
    rebuild(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [html, js, JSON.stringify(storage ?? {}), playKey]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      const m = event.data;
      if (!m || m.trackerLab !== true) return;
      if (m.type === "storage") {
        savedRef.current = { ...m.storage };
        setSaved(savedRef.current);
        onStorage?.(savedRef.current);
      }
      if (m.type === "error") {
        setErrors((list) => {
          const next = [...list, { message: m.message, line: m.line }];
          onErrors?.(next);
          return next;
        });
      }
      if (m.type === "reload") rebuild(savedRef.current);
      if (m.type === "submitted") onSubmitted?.(String(m.amount ?? ""));
      if (m.type === "ready") {
        const parts = segments(playRef.current);
        if (segRef.current < parts.length) {
          frameRef.current?.contentWindow?.postMessage({ trackerLab: true, type: "run", actions: parts[segRef.current], runId: "play" }, "*");
        }
      }
      if (m.type === "done" && m.runId === "play") {
        segRef.current += 1;
        if (segRef.current < segments(playRef.current).length) rebuild(savedRef.current);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onStorage, onErrors, onSubmitted, rebuild]);

  const size = `${100 / zoom}%`;
  const stored = Object.entries(saved);
  return (
    <div className="live-tracker">
      <BrowserWindow tab="记账小工具" address={address} tilt={tilt}>
        <div className="rendered-wrap">
          <iframe key={build} ref={frameRef} className="rendered" sandbox="allow-scripts" srcDoc={page} title="记账小工具，可以直接在这里填写和点击"
            style={zoom === 1 ? undefined : { width: size, height: size, transform: `scale(${zoom})` }} />
        </div>
      </BrowserWindow>
      {(refreshable || consoleOpen || showStorage || footer) && (
        <div className="tracker-tools">
          {refreshable && <button type="button" className="refresh-btn" onClick={() => rebuild(savedRef.current)}>刷新页面（F5）</button>}
          {footer}
        </div>
      )}
      {showStorage && (
        <div className="storage-panel" aria-label="浏览器本地存储">
          <span className="panel-label">Local storage</span>
          {stored.length ? stored.map(([key, value]) => (
            <p key={key}><b>{key}</b><code>{value}</code></p>
          )) : <p className="panel-empty">还没有存任何东西</p>}
        </div>
      )}
      {consoleOpen && (
        <div className="console-panel" aria-label="Console">
          <span className="panel-label">Console</span>
          {errors.length ? errors.map((line, i) => (
            <p key={i} className="console-error">{line.message}{line.line ? <em>app.js:{line.line}</em> : null}</p>
          )) : <p className="panel-empty">没有红字</p>}
        </div>
      )}
    </div>
  );
}

/**
 * Code as numbered lines; `focus` lines are highlighted, `hot` lines are the ones that matter today.
 * `pick` shows only those line numbers, with a "⋯" row where lines are left out.
 */
export function CodeLines({ code, hot = [], focus = [], pick, label, dense }: { code: string; hot?: number[]; focus?: number[]; pick?: number[]; label: string; dense?: boolean }) {
  const all = code.split("\n");
  const numbers = pick ?? all.map((_, i) => i + 1);
  return (
    <ol className={`code-lines${dense ? " dense" : ""}`} aria-label={label}>
      {numbers.map((n, i) => (
        <Fragment key={n}>{i > 0 && n - numbers[i - 1] > 1 && <li key={`gap-${n}`} className="gap" aria-hidden><span className="ln" /><code>⋯</code></li>}
          <li className={`${hot.includes(n) ? "content" : ""} ${focus.includes(n) ? "focus" : ""}`}>
            <span className="ln">{n}</span><code>{all[n - 1] || " "}</code>
          </li></Fragment>
      ))}
    </ol>
  );
}

/** Lines `from`…`to` (1-based, inclusive) of a file. */
export const linesOf = (code: string, from: number, to: number) => code.split("\n").slice(from - 1, to).join("\n");
