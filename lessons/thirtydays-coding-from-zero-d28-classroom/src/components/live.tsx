import { type ReactNode, useEffect, useRef } from "react";

// The course's real pages running on the slide. The expense tracker (index.html + app.js from the
// lesson) runs inside a sandboxed frame: scripts and the form may run, nothing else (no cookies, no storage of
// this site, no pop-ups). Two browser pieces the frame does not have are stood in for here:
// - localStorage: an in-memory copy, seeded with the entries the lesson uses, so the tool starts
//   with records and nothing is kept after the slide closes;
// - confirm(): a sandboxed frame cannot open the browser's own dialog, so the same question is
//   drawn inside the page with 取消 / 确定, and 确定 repeats the click that asked. The answer is
//   also posted to the slide ({ jrTracker: "cancel" | "ok" }) so a practice can see it was tried.

export type Entry = { id: number; date: string; amount: number; category: string; note: string };

/** The first entries of the course's test data (test-expenses.md, Day 20 onward). */
export const TEST_ENTRIES: Entry[] = [
  { id: 1, date: "2026-12-01", amount: 32, category: "餐饮", note: "午饭" },
  { id: 2, date: "2026-12-01", amount: 4.5, category: "交通", note: "公交" },
  { id: 3, date: "2026-12-02", amount: 18.9, category: "日用", note: "洗衣液" }
];

const prelude = (seed: Entry[]) => `(function () {
  var store = { "expense-entries": ${JSON.stringify(JSON.stringify(seed))} };
  var memory = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function (k, v) { store[k] = String(v); },
    removeItem: function (k) { delete store[k]; },
    clear: function () { store = {}; }
  };
  try { Object.defineProperty(window, "localStorage", { value: memory, configurable: true }); } catch (e) {}
  var allowNext = false, lastClick = null;
  document.addEventListener("click", function (e) { lastClick = e.target; }, true);
  window.confirm = function (text) {
    if (allowNext) { allowNext = false; return true; }
    var target = lastClick;
    var shade = document.createElement("div");
    shade.setAttribute("style", "position:fixed;inset:0;background:rgba(20,18,30,.28);display:flex;align-items:flex-start;justify-content:center;padding-top:18px;z-index:9;font-family:system-ui,'PingFang SC','Microsoft YaHei',sans-serif");
    shade.innerHTML = '<div style="width:340px;background:#fff;border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.28);padding:18px 20px 14px;color:#1f2430">'
      + '<div style="font-size:13px;color:#667085;margin-bottom:6px">此网页显示</div>'
      + '<div style="font-size:16px;margin-bottom:16px"></div>'
      + '<div style="display:flex;justify-content:flex-end;gap:8px">'
      + '<button data-a="no" style="font:inherit;padding:6px 16px;border-radius:999px;border:1px solid #c9ced8;background:#fff;color:#1f2430;cursor:pointer">取消</button>'
      + '<button data-a="yes" style="font:inherit;padding:6px 16px;border-radius:999px;border:0;background:#1a5fd0;color:#fff;cursor:pointer">确定</button>'
      + '</div></div>';
    shade.querySelector("div div:nth-child(2)").textContent = text;
    shade.addEventListener("click", function (e) {
      var a = e.target.getAttribute && e.target.getAttribute("data-a");
      if (!a) return;
      e.stopPropagation();
      shade.remove();
      parent.postMessage({ jrTracker: a === "yes" ? "ok" : "cancel" }, "*");
      if (a === "yes" && target) { allowNext = true; target.click(); }
    });
    document.body.appendChild(shade);
    return false;
  };
})();`;

/** The tracker page as one document: index.html with app.js written in, plus an optional script run after it. */
export function trackerDoc(html: string, js: string, { seed = TEST_ENTRIES, after = "" }: { seed?: Entry[]; after?: string } = {}) {
  const scripts = `<script>${prelude(seed)}</script>\n  <script>${js}</script>${after ? `\n  <script>${after}</script>` : ""}`;
  return html.replace('<script src="app.js"></script>', () => scripts);
}

/** Fills the amount and note and clicks 添加, the way a tester would, then scrolls to the message under the form. */
export const typeEntry = (amount: string, note: string) =>
  `document.getElementById("amount").value = ${JSON.stringify(amount)};
document.getElementById("note").value = ${JSON.stringify(note)};
document.getElementById("entry-form").requestSubmit();
document.getElementById("message").scrollIntoView({ block: "end" });`;

/** Scrolls the page so the entry list is at the top. */
export const showList = `(function () {
  var toList = function () { document.getElementById("entry-list").previousElementSibling.scrollIntoView({ block: "start" }); };
  toList();
  window.addEventListener("load", function () { setTimeout(toList, 50); });
})();`;

/** Clicks 删除 on the n-th entry (0-based). */
export const clickDelete = (n: number) => `document.querySelectorAll("#entry-list button")[${n}].click();`;

/**
 * A page that runs. `key` rebuilds the frame when the document changes. `zoom` lays the page out
 * smaller and scales it up, like the browser's zoom, so a narrow page reads on a slide.
 */
export function LivePage({ doc, title, zoom = 1, onTracker }: { doc: string; title: string; zoom?: number; onTracker?: (answer: "cancel" | "ok") => void }) {
  const size = `${100 / zoom}%`;
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!onTracker) return;
    const listen = (event: MessageEvent) => {
      // Only this frame's own page; the classroom's messages and other frames are ignored.
      if (event.source !== frame.current?.contentWindow) return;
      const answer = (event.data as { jrTracker?: unknown } | null)?.jrTracker;
      if (answer === "cancel" || answer === "ok") onTracker(answer);
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, [onTracker]);
  return (
    <div className="rendered-wrap">
      <iframe ref={frame} key={doc} className="rendered" sandbox="allow-scripts allow-forms" srcDoc={doc} title={title}
        style={zoom === 1 ? undefined : { width: size, height: size, transform: `scale(${zoom})` }} />
    </div>
  );
}

/**
 * A Markdown file from the lesson, shown the way it reads (headings, lists, quotes), not as raw
 * marks. Only the few shapes the course's .md files use.
 */
export function MdDoc({ text, className = "", mark }: { text: string; className?: string; mark?: (line: string) => boolean }) {
  const blocks: ReactNode[] = [];
  text.split("\n").forEach((raw, i) => {
    const line = raw.trimEnd();
    if (!line.trim()) return;
    const hot = mark?.(line) ? " hot" : "";
    let m: RegExpExecArray | null;
    if ((m = /^# (.*)$/.exec(line))) blocks.push(<h3 key={i} className={`md-h1${hot}`}>{m[1]}</h3>);
    else if ((m = /^## (.*)$/.exec(line))) blocks.push(<h4 key={i} className={`md-h2${hot}`}>{m[1]}</h4>);
    else if ((m = /^> (.*)$/.exec(line))) blocks.push(<blockquote key={i} className={`md-quote${hot}`}>{m[1]}</blockquote>);
    else if ((m = /^- (.*)$/.exec(line))) blocks.push(<p key={i} className={`md-li${hot}`}><span aria-hidden>•</span>{m[1]}</p>);
    else if ((m = /^(\d+)\. (.*)$/.exec(line))) blocks.push(<p key={i} className={`md-li${hot}`}><span>{m[1]}.</span>{m[2]}</p>);
    else blocks.push(<p key={i} className={`md-p${hot}`}>{line}</p>);
  });
  return <div className={`md-doc ${className}`}>{blocks}</div>;
}

/** A file open in a plain window: the file name on top, the content below. */
export function FileWindow({ name, tilt, className = "", children }: { name: string; tilt?: "left" | "right"; className?: string; children: ReactNode }) {
  return (
    <figure className={`file-window ${tilt ? `shot ${tilt === "left" ? "left" : ""}` : ""} ${className}`}>
      <div className="file-top">
        <span className="browser-dots" aria-hidden><i /><i /><i /></span>
        <span className="file-name-tab">{name}</span>
      </div>
      <div className="file-body">{children}</div>
    </figure>
  );
}
