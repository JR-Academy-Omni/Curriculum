// Runs the expense tracker (index.html + an app.js) inside a sandboxed frame and drives it like a
// learner would: fill the form, click Add, click Delete, refresh. Used for the live tracker on the
// slides and for checking the app.js a learner pastes back. Deterministic: no network, no AI.
//
// The frame is `sandbox="allow-scripts"` with no same-origin access, so its code cannot reach this
// page. Browser storage is not available there, so a small stand-in `localStorage` is put in first;
// what the tracker saves is sent up here and handed back when the frame is "refreshed" (rebuilt).

export type Storage = Record<string, string>;

export type Entry = { date: string; amount: string; category: string; note: string };

export type Action =
  | ({ do: "add" } & Entry)
  | { do: "delete"; match: string; nth?: number }
  | { do: "snapshot" }
  /** Scrolls the page to its end, so the list under the form is in view. */
  | { do: "scroll" };

/** What the page shows at one moment. */
export type Snapshot = {
  items: string[];
  buttons: number;
  total: string | null;
  message: string;
  summary: string[];
  emptyShown: boolean | null;
  pageText: string;
  dateKept: string;
};

export type ConsoleLine = { message: string; line: number | null };

export type StepResult =
  | { do: "add"; prevented: boolean }
  | { do: "delete"; found: boolean }
  | { do: "snapshot"; snap: Snapshot }
  | { do: "refresh" }
  | { do: "scroll" };

export type RunReport = { results: StepResult[]; errors: ConsoleLine[]; storage: Storage; timedOut: boolean };

const SCRIPT_TAG = '<script src="app.js"></script>';

/** Lines in the built page before the learner's first line of app.js (for "app.js 第 N 行"). */
const LEAD_LINES = 1;

function shim(seed: Storage | null) {
  return `(function () {
  var store = ${JSON.stringify(seed ?? {})};
  function send(type, data) { parent.postMessage(Object.assign({ trackerLab: true, type: type }, data), "*"); }
  var api = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function (k, v) { store[k] = String(v); send("storage", { storage: store }); },
    removeItem: function (k) { delete store[k]; send("storage", { storage: store }); },
    clear: function () { store = {}; send("storage", { storage: store }); },
    key: function (i) { return Object.keys(store)[i] === undefined ? null : Object.keys(store)[i]; },
    get length() { return Object.keys(store).length; }
  };
  try { Object.defineProperty(window, "localStorage", { value: api, configurable: true }); } catch (e) {}
  window.__trackerLeadLines = __LEAD__;
  window.addEventListener("error", function (e) {
    var line = e.lineno ? e.lineno - window.__trackerLeadLines : null;
    send("error", { message: String(e.message || "Error"), line: line && line > 0 ? line : null });
  });
})();`;
}

/** Drives the page on request and answers with what it shows. */
const HARNESS = `(function () {
  function send(type, data) { parent.postMessage(Object.assign({ trackerLab: true, type: type }, data), "*"); }
  function $(id) { return document.getElementById(id); }
  function itemText(li) { var c = li.cloneNode(true); c.querySelectorAll("button").forEach(function (b) { b.remove(); }); return c.textContent.replace(/\\s+/g, " ").trim(); }
  function snapshot() {
    var list = $("entry-list"), summary = $("summary"), empty = $("empty"), total = $("total"), message = $("message"), date = $("date");
    return {
      items: list ? Array.prototype.map.call(list.querySelectorAll("li"), itemText) : [],
      buttons: list ? list.querySelectorAll("li button").length : 0,
      total: total ? total.textContent.trim() : null,
      message: message ? message.textContent.trim() : "",
      summary: summary ? Array.prototype.map.call(summary.querySelectorAll("li"), function (li) { return li.textContent.replace(/\\s+/g, " ").trim(); }) : [],
      emptyShown: empty ? !(empty.hidden || getComputedStyle(empty).display === "none") : null,
      pageText: document.body ? document.body.innerText : "",
      dateKept: date ? date.value : ""
    };
  }
  // A real browser reloads the page when a form is submitted and nothing stops it. The sandbox
  // blocks that, so the reload is asked for here: what was not saved is gone, as it would be.
  // What was typed, read before the page's own code clears the form (capture runs first).
  // The sandbox (no allow-forms) drops a real form submission before any submit event fires, so
  // a click on the form's submit button (Enter in a field clicks it too) is turned into the same
  // submit event the page's code listens for.
  document.addEventListener("click", function (e) {
    var t = e.target;
    var button = t && t.closest ? t.closest("button, input[type=submit]") : null;
    var form = button && button.form;
    if (!form || (button.type !== "submit")) return;
    e.preventDefault();
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  }, true);
  document.addEventListener("submit", function (e) {
    var amount = $("amount");
    if (!e.__lab) send("submitted", { amount: amount ? amount.value : "" });
  }, true);
  document.addEventListener("submit", function (e) {
    setTimeout(function () { if (!e.defaultPrevented) send("reload", {}); }, 0);
  });
  function set(id, value) { var el = $(id); if (el) { el.value = value; el.dispatchEvent(new Event("input", { bubbles: true })); } }
  function act(a) {
    if (a.do === "snapshot") return { do: "snapshot", snap: snapshot() };
    if (a.do === "scroll") { window.scrollTo(0, document.documentElement.scrollHeight); return { do: "scroll" }; }
    if (a.do === "add") {
      set("date", a.date); set("amount", a.amount); set("category", a.category); set("note", a.note);
      var form = $("entry-form");
      var ev = new Event("submit", { bubbles: true, cancelable: true });
      ev.__lab = true;
      if (form) form.dispatchEvent(ev);
      return { do: "add", prevented: ev.defaultPrevented };
    }
    if (a.do === "delete") {
      var list = $("entry-list");
      var hits = list ? Array.prototype.filter.call(list.querySelectorAll("li"), function (li) { return itemText(li).indexOf(a.match) !== -1; }) : [];
      var li = hits[a.nth || 0];
      var button = li && li.querySelector("button");
      if (button) button.click();
      return { do: "delete", found: !!button };
    }
    return { do: a.do };
  }
  window.addEventListener("message", function (event) {
    var m = event.data;
    if (!m || m.trackerLab !== true || m.type !== "run") return;
    var results = [], i = 0;
    (function next() {
      if (i >= m.actions.length) { send("done", { results: results, runId: m.runId }); return; }
      var a = m.actions[i++];
      try { results.push(act(a)); } catch (err) { results.push({ do: a.do, error: String(err && err.message || err) }); }
      // Each entry's id is Date.now(): leave a few milliseconds so no two entries share one.
      setTimeout(next, a.do === "add" ? 8 : 2);
    })();
  });
  send("ready", {});
})();`;

/** The page the frame shows: the day's index.html with app.js written in, plus the stand-in storage. */
export function buildPage(html: string, js: string, storage: Storage | null): string {
  const safe = js.replace(/<\/script/gi, "<\\/script");
  const head = `<script>${shim(storage)}</script>`;
  // app.js starts on its own line so error line numbers can be turned back into app.js lines.
  const scripts = `<script>\n${safe}\n</script><script>${HARNESS}</script>`;
  const withHead = html.replace("<head>", `<head>${head}`);
  const page = withHead.includes(SCRIPT_TAG) ? withHead.replace(SCRIPT_TAG, scripts) : withHead.replace("</body>", `${scripts}</body>`);
  const before = page.slice(0, page.indexOf(`<script>\n${safe}`)).split("\n").length;
  return page.replace("__LEAD__", String(before + LEAD_LINES - 1));
}

type Segment = Action[];

/**
 * Runs a scenario in a hidden frame. `"refresh"` rebuilds the page with what it saved, like the
 * learner pressing F5. Resolves with every step's result, every error and the final storage.
 */
export function runScenario(html: string, js: string, steps: (Action | "refresh")[], storage: Storage | null = null): Promise<RunReport> {
  const segments: Segment[] = [[]];
  for (const step of steps) {
    if (step === "refresh") segments.push([]);
    else segments[segments.length - 1].push(step);
  }
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;left:-9999px;top:0;width:560px;height:800px;border:0;visibility:hidden";
    const report: RunReport = { results: [], errors: [], storage: { ...(storage ?? {}) }, timedOut: false };
    let index = 0;
    let finished = false;
    let timer = 0;
    const finish = (timedOut = false) => {
      if (finished) return;
      finished = true;
      report.timedOut = timedOut;
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(report);
    };
    const arm = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => finish(true), 4000);
    };
    const load = () => {
      arm();
      frame.srcdoc = buildPage(html, js, report.storage);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow) return;
      const m = event.data;
      if (!m || m.trackerLab !== true) return;
      if (m.type === "error") report.errors.push({ message: m.message, line: m.line });
      if (m.type === "storage") report.storage = { ...m.storage };
      if (m.type === "ready") {
        arm();
        frame.contentWindow?.postMessage({ trackerLab: true, type: "run", actions: segments[index], runId: index }, "*");
      }
      if (m.type === "done") {
        report.results.push(...m.results);
        index += 1;
        if (index >= segments.length) finish();
        else {
          report.results.push({ do: "refresh" });
          load();
        }
      }
    };
    window.addEventListener("message", onMessage);
    document.body.appendChild(frame);
    load();
  });
}

export const snapshots = (report: RunReport) =>
  report.results.filter((r): r is { do: "snapshot"; snap: Snapshot } => r.do === "snapshot").map((r) => r.snap);

/** The six practice expenses (test-expenses.md), in order. */
export const TEST_EXPENSES: Entry[] = [
  { date: "2026-12-01", amount: "32.00", category: "餐饮", note: "午饭" },
  { date: "2026-12-01", amount: "4.50", category: "交通", note: "公交" },
  { date: "2026-12-02", amount: "18.90", category: "日用", note: "洗衣液" },
  { date: "2026-12-02", amount: "12.50", category: "餐饮", note: "早餐" },
  { date: "2026-12-03", amount: "25.00", category: "交通", note: "打车" },
  { date: "2026-12-03", amount: "6.60", category: "日用", note: "纸巾" }
];

/** The three entries the lessons use on Day 17–19: lunch 32, bus 4.5, laundry liquid 18.9. */
export const THREE: Entry[] = [
  { date: "2026-12-01", amount: "32", category: "餐饮", note: "午饭" },
  { date: "2026-12-01", amount: "4.5", category: "交通", note: "公交" },
  { date: "2026-12-01", amount: "18.9", category: "日用", note: "洗衣液" }
];

export const add = (entry: Entry): Action => ({ do: "add", ...entry });
