import { useEffect, useState } from "react";

import { type Run, type Step, composePage, runAndRefresh, runTracker } from "./trackerLab";

/**
 * The real expense tracker on a slide: the course's index.html and app.js running in a sandboxed
 * frame (forms and scripts only, a localStorage that lives as long as the frame). The learner can
 * type and click in it like in their own browser. `script` runs after app.js (e.g. to type a value).
 */
export function LiveTracker({ html, js, storage = {}, script = "", title, zoom = 1 }: {
  html: string; js: string; storage?: Record<string, string>; script?: string; title: string; zoom?: number;
}) {
  const size = `${100 / zoom}%`;
  const extra = script ? `<script>(function(){ try { ${script} } catch (e) {} })();<\/script>` : "";
  const page = composePage(html, js, storage, extra);
  return (
    <div className="rendered-wrap">
      <iframe key={page} className="rendered" sandbox="allow-scripts allow-forms" srcDoc={page} title={title}
        style={zoom === 1 ? undefined : { width: size, height: size, transform: `scale(${zoom})` }} />
    </div>
  );
}

/** Types an amount and clicks Add inside a LiveTracker (`script`). */
export const typeAndAdd = (amount: string, note = "午饭", category = "餐饮", date = "2026-12-03") =>
  `var f = document.getElementById("entry-form"); document.getElementById("date").value = ${JSON.stringify(date)};` +
  ` document.getElementById("amount").value = ${JSON.stringify(amount)}; document.getElementById("category").value = ${JSON.stringify(category)};` +
  ` document.getElementById("note").value = ${JSON.stringify(note)}; f.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));`;

/** Scrolls a LiveTracker to the entry list (after the page has drawn). */
export const showList = "setTimeout(function () { var l = document.getElementById(\"entry-list\"); if (l && l.previousElementSibling) l.previousElementSibling.scrollIntoView({ block: \"start\" }); }, 400);";

/** Runs the tracker once when the slide mounts (demo and check pages show the real result). */
export function useTrackerRun(args: { html: string; js: string; storage?: Record<string, string>; steps?: Step[] }) {
  const [run, setRun] = useState<Run | null>(null);
  const key = JSON.stringify(args);
  useEffect(() => {
    let live = true;
    void runTracker(args).then((result) => { if (live) setRun(result); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return run;
}

/** Same, then opens the page again with what it saved (pressing F5). */
export function useTrackerRefresh(args: { html: string; js: string; storage?: Record<string, string>; steps?: Step[] }) {
  const [result, setResult] = useState<{ first: Run; again: Run } | null>(null);
  const key = JSON.stringify(args);
  useEffect(() => {
    let live = true;
    void runAndRefresh(args).then((r) => { if (live) setResult(r); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return result;
}

/** Numbered code lines; `marks` maps a 1-based line number to a class (add / del / focus / content). */
export function CodeLines({ code, marks = {}, from = 1, to, label }: {
  code: string; marks?: Record<number, string>; from?: number; to?: number; label: string;
}) {
  const lines = code.split("\n");
  const end = to ?? lines.length;
  return (
    <ol className="code-lines" aria-label={label}>
      {lines.slice(from - 1, end).map((line, i) => {
        const n = from + i;
        return (
          <li key={n} className={marks[n] ?? ""}>
            <span className="ln">{n}</span><code>{line || " "}</code>
          </li>
        );
      })}
    </ol>
  );
}
