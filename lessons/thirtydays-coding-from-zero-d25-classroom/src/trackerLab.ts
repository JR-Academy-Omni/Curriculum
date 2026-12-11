// Runs the learner's expense tracker (index.html + app.js from the course) inside a sandboxed frame
// and reads what the page shows. Deterministic: the same code and the same typing give the same
// result every time. Nothing in the frame can reach this page, the network or the real browser
// storage: localStorage is a stand-in that only lives for one run (`storage` in, `storage` out).

export type Entry = { date: string; amount: string; category: string; note: string };
export type Step = { do: "add"; entry: Entry } | { do: "delete"; index: number } | { do: "export" };
export type Snapshot = {
  rows: string[];
  total: string;
  summary: string[];
  emptyShown: boolean;
  message: string;
  focused: string | null;
  csv?: string | null;
  bom?: boolean;
  fileName?: string | null;
};
export type Run = { start: Snapshot | null; after: Snapshot[]; errors: string[]; storage: Record<string, string>; timedOut: boolean };

/** test-expenses.md: the six expenses, in order. Total 99.50; Food 44.50, Transport 29.50, Household 25.50. */
export const TEST_EXPENSES: Entry[] = [
  { date: "2026-12-01", amount: "32.00", category: "餐饮", note: "午饭" },
  { date: "2026-12-01", amount: "4.50", category: "交通", note: "公交" },
  { date: "2026-12-02", amount: "18.90", category: "日用", note: "洗衣液" },
  { date: "2026-12-02", amount: "12.50", category: "餐饮", note: "早餐" },
  { date: "2026-12-03", amount: "25.00", category: "交通", note: "打车" },
  { date: "2026-12-03", amount: "6.60", category: "日用", note: "纸巾" }
];

/** The six expenses as they sit in the browser after they were entered (what app.js saves). */
export function savedEntries(key = "expense-entries"): Record<string, string> {
  const entries = TEST_EXPENSES.map((e, i) => ({ id: 1764547200000 + i, date: e.date, amount: Number(e.amount), category: e.category, note: e.note }));
  return { [key]: JSON.stringify(entries) };
}

const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

/** Stand-ins the page needs inside a sandbox: a one-run localStorage, a clock that never repeats, error capture. */
function shim(storage: Record<string, string>) {
  return `<script>(function(){
  var data = ${json(storage)};
  var api = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
    setItem: function (k, v) { data[k] = String(v); },
    removeItem: function (k) { delete data[k]; },
    clear: function () { for (var k in data) delete data[k]; },
    key: function (i) { var keys = Object.keys(data); return i < keys.length ? keys[i] : null; },
    get length() { return Object.keys(data).length; }
  };
  try { Object.defineProperty(window, "localStorage", { value: api, configurable: true }); } catch (e) {}
  window.__store = data;
  window.__errors = [];
  window.addEventListener("error", function (e) { window.__errors.push(e.message || String(e.error)); e.preventDefault(); });
  var clock = 1765000000000; Date.now = function () { return clock++; };
  window.confirm = function () { return true; };
  // A frame that is not on screen never gets real focus; remember what the page asked to focus.
  var focus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function () { window.__lastFocus = this.id || null; return focus.apply(this, arguments); };
})();<\/script>`;
}

const scriptTag = (code: string) => `<script>\n${code.replace(/<\/script/gi, "<\\/script")}\n<\/script>`;

/** The page with app.js inlined (and the sandbox stand-ins in front of it). */
export function composePage(html: string, js: string, storage: Record<string, string> = {}, extra = "") {
  const tag = /<script\s+src=["']app\.js["']\s*>\s*<\/script>/i;
  const scripts = `${shim(storage)}\n${scriptTag(js)}${extra}`;
  return tag.test(html) ? html.replace(tag, scripts) : html.replace(/<\/body>/i, `${scripts}\n</body>`);
}

function testScript(token: string, steps: Step[]) {
  return `<script>(async function(){
  var $ = function (id) { return document.getElementById(id); };
  var text = function (el) { return el ? el.textContent.replace(/\\s+/g, " ").trim() : ""; };
  function snap() {
    var list = $("entry-list"), summary = $("summary"), empty = $("empty");
    return {
      rows: list ? Array.prototype.map.call(list.children, function (li) { return text(li.querySelector("span") || li); }) : [],
      total: text($("total")),
      summary: summary ? Array.prototype.map.call(summary.children, text) : [],
      emptyShown: empty ? !empty.hidden : false,
      message: text($("message")),
      focused: window.__lastFocus || (document.activeElement && document.activeElement.id ? document.activeElement.id : null)
    };
  }
  var out = { start: null, after: [] };
  try { out.start = snap(); } catch (e) { __errors.push(String(e)); }
  var steps = ${json(steps)};
  for (var i = 0; i < steps.length; i++) {
    var s = steps[i];
    window.__lastFocus = null;
    try {
      if (s.do === "add") {
        $("date").value = s.entry.date; $("amount").value = s.entry.amount; $("category").value = s.entry.category; $("note").value = s.entry.note;
        $("entry-form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        out.after.push(snap());
      } else if (s.do === "delete") {
        var buttons = $("entry-list").querySelectorAll("button");
        if (buttons[s.index]) buttons[s.index].click();
        out.after.push(snap());
      } else if (s.do === "export") {
        var blob = null, fileName = null;
        URL.createObjectURL = function (b) { blob = b; return "blob:local"; };
        HTMLAnchorElement.prototype.click = function () { fileName = this.download || null; };
        var button = $("export");
        if (button) button.click();
        var shot = snap();
        // Blob.text() drops a leading BOM, so read the bytes to see whether \uFEFF is there.
        var bytes = blob ? new Uint8Array(await blob.arrayBuffer()) : null;
        shot.bom = !!bytes && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf;
        shot.csv = bytes ? new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes).replace(/^\uFEFF/, "") : null;
        shot.fileName = fileName;
        out.after.push(shot);
      }
    } catch (e) { __errors.push(String(e && e.message || e)); out.after.push(snap()); }
  }
  parent.postMessage({ token: ${json(token)}, start: out.start, after: out.after, errors: __errors, storage: __store }, "*");
})();<\/script>`;
}

let counter = 0;

/** Opens the tracker in a hidden sandboxed frame, does `steps`, and returns what the page showed. */
export function runTracker({ html, js, storage = {}, steps = [] }: { html: string; js: string; storage?: Record<string, string>; steps?: Step[] }): Promise<Run> {
  const token = `run-${Date.now()}-${(counter += 1)}`;
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    Object.assign(frame.style, { position: "fixed", left: "-10000px", top: "0", width: "480px", height: "720px", border: "0" });
    let done = false;
    const finish = (run: Run) => {
      if (done) return;
      done = true;
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
      frame.remove();
      resolve(run);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow || event.data?.token !== token) return;
      const { start, after, errors, storage: saved } = event.data as Run & { token: string };
      finish({ start, after, errors, storage: saved, timedOut: false });
    };
    const timer = window.setTimeout(() => finish({ start: null, after: [], errors: [], storage: {}, timedOut: true }), 4000);
    window.addEventListener("message", onMessage);
    frame.srcdoc = composePage(html, js, storage, testScript(token, steps));
    document.body.appendChild(frame);
  });
}

/** Runs the page, then opens it again with what it saved: the same as pressing F5 in the browser. */
export async function runAndRefresh(args: { html: string; js: string; storage?: Record<string, string>; steps?: Step[] }) {
  const first = await runTracker(args);
  const again = await runTracker({ html: args.html, js: args.js, storage: first.storage });
  return { first, again };
}

const lastOf = (run: Run) => run.after[run.after.length - 1] ?? run.start;
export { lastOf };
