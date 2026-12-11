import { useEffect, useRef, useState } from "react";

// Running the learner's own page on the slide. The page runs in a sandboxed frame that may run
// scripts but has no access to the deck (opaque origin), exactly like opening the file in a browser.
// Checks are deterministic: a small test script is added after the page's own code, presses the
// page's buttons and posts back what the page shows. Nothing leaves the learner's browser.

const ERROR_TRAP = `<script>window.__labErrors=[];addEventListener("error",function(e){__labErrors.push(String(e.message||e))});</script>`;

/** Puts the error trap before the page's own scripts (right after <head>, or at the very top). */
function withTrap(html: string) {
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (head) => head + ERROR_TRAP) : ERROR_TRAP + html;
}

export type LabRun<T> =
  | { kind: "ran"; value: T; errors: string[] }
  | { kind: "failed"; message: string; errors: string[] }
  | { kind: "timeout" };

/**
 * Loads `html` in a hidden sandboxed frame and, once it has loaded, runs `test` (the body of a
 * function returning a JSON-able value) inside it. Resolves with that value and any script errors.
 */
export function runPage<T>(html: string, test: string, timeoutMs = 3000): Promise<LabRun<T>> {
  return new Promise((resolve) => {
    const token = `lab-${Math.random().toString(36).slice(2)}`;
    const probe = `<script>addEventListener("load",function(){var out;try{out={ok:true,value:(function(){${test}\n})()}}catch(e){out={ok:false,message:String(e&&e.message||e)}}out.errors=window.__labErrors||[];parent.postMessage({lab:"${token}",out:out},"*")});</script>`;
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;left:-9999px;top:0;width:800px;height:600px;border:0;visibility:hidden";
    let timer = 0;
    const finish = (result: LabRun<T>) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(result);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow || event.data?.lab !== token) return;
      const out = event.data.out as { ok: boolean; value?: T; message?: string; errors: string[] };
      finish(out.ok ? { kind: "ran", value: out.value as T, errors: out.errors } : { kind: "failed", message: out.message ?? "", errors: out.errors });
    };
    window.addEventListener("message", onMessage);
    timer = window.setTimeout(() => finish({ kind: "timeout" }), timeoutMs);
    frame.srcdoc = withTrap(html) + probe;
    document.body.appendChild(frame);
  });
}

/**
 * The page as the learner's browser shows it, scripts running, so it can be clicked.
 * `setup` (optional) runs after load, e.g. to fill in 12 and 3 and press 计算 for the picture.
 */
export function LivePage({ html, title, setup, zoom = 1 }: { html: string; title: string; setup?: string; zoom?: number }) {
  const size = `${100 / zoom}%`;
  const doc = setup ? `${html}<script>addEventListener("load",function(){try{${setup}\n}catch(e){}});</script>` : html;
  return (
    <div className="rendered-wrap">
      <iframe key={doc} className="rendered" sandbox="allow-scripts" srcDoc={doc} title={title}
        style={zoom === 1 ? undefined : { width: size, height: size, transform: `scale(${zoom})` }} />
    </div>
  );
}

/** Fills the calculator and presses 计算: used for pictures of the page in a given state. */
export const fillCalculator = (first: string, operator: string, second: string) =>
  `document.getElementById("first").value=${JSON.stringify(first)};document.getElementById("second").value=${JSON.stringify(second)};document.getElementById("operator").value=${JSON.stringify(operator)};document.getElementById("calculate").click();`;

/* ───────────── the calculator test (Day 12, 14, 15) ───────────── */

/** One input to try: first number, operator value (+ - * /), second number. */
export type CalcCase = readonly [first: string, operator: string, second: string];

/** `missing` lists the ids not found; when any is missing the other lists are empty. */
export type CalcReport = { missing: string[]; types: string[]; operators: string[]; results: string[] };

/** Presses 计算 once per case and reads the result line, as a learner would by hand. */
export const calculatorTest = (cases: readonly CalcCase[]) => `
var ids=["first","second","operator","calculate","result"];
var missing=ids.filter(function(id){return !document.getElementById(id)});
if(missing.length)return {missing:missing,types:[],operators:[],results:[]};
var f=document.getElementById("first"),s=document.getElementById("second"),o=document.getElementById("operator"),r=document.getElementById("result"),b=document.getElementById("calculate");
var operators=o.options?[].map.call(o.options,function(x){return x.value}):[];
function run(c){f.value=c[0];s.value=c[2];o.value=c[1];b.click();return (r.textContent||"").replace(/\\s+/g," ").trim()}
return {missing:[],types:[f.getAttribute("type")||"text",s.getAttribute("type")||"text"],operators:operators,results:${JSON.stringify(cases)}.map(run)};`;

/** Runs the calculator test on a page. */
export const testCalculator = (html: string, cases: readonly CalcCase[]) => runPage<CalcReport>(html, calculatorTest(cases));

/* ───────────── a plain code editor with line numbers ───────────── */

export function CodeEditor({ value, onChange, disabled, label, placeholder }: {
  value: string; onChange: (next: string) => void; disabled?: boolean; label: string; placeholder?: string;
}) {
  const gutter = useRef<HTMLDivElement>(null);
  const count = Math.max(1, value.replace(/\n$/, "").split("\n").length);
  return (
    <div className="code-editor">
      <div className="ce-gutter" ref={gutter} aria-hidden>
        {Array.from({ length: count }, (_, i) => <span key={i}>{i + 1}</span>)}
      </div>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} spellCheck={false} wrap="off"
        aria-label={label} placeholder={placeholder} disabled={disabled}
        onScroll={(event) => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }} />
    </div>
  );
}

/** Debounced copy of a value, so a live preview does not reload on every keystroke. */
export function useSettled<T>(value: T, ms = 500): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(value), ms);
    return () => window.clearTimeout(timer);
  }, [value, ms]);
  return settled;
}
