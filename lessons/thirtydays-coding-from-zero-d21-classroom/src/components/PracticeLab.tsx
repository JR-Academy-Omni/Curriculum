import { type ReactNode, useEffect, useRef, useState } from "react";

import { CopyBox, Frame, usePractice } from "../kit";
import type { ConsoleLine } from "../trackerLab";
import { LiveTracker, type PlayStep } from "./Tracker";

/** What a day's program check returns: which checks pass, the first one that does not, or an error. */
export type LabResult<Id extends string> =
  | { kind: "empty" }
  | { kind: "not-js" }
  | { kind: "ran"; passed: Id[]; failed: Id | "error" | null; errors: ConsoleLine[] };

function useDebounced<T>(value: T, ms: number) {
  const [out, setOut] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setOut(value), ms);
    return () => window.clearTimeout(id);
  }, [value, ms]);
  return out;
}

export function saveFile(name: string, text: string, type = "text/javascript") {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/**
 * The "你来做" page of the tracker days: copy the request, paste the app.js the AI wrote back,
 * watch it run in a real tracker next to it, then 检查 runs the lesson's steps on it and lights
 * the checks. Reports `correct`, `wrong:<first failing check>`, or `error` to the classroom.
 * `extra` adds one more check the learner does on the page (it must call `onExtra`).
 */
export function PracticeLab<Id extends string>({
  practiceId, title, steps, order, text, check, html, finished, placeholder, copyLabel, copyShown, copyText, play,
  busyText, rightText, refreshable, showStorage, extra, extraOk, extraId = "extra"
}: {
  practiceId: string;
  title: string;
  steps: ReactNode[];
  order: Id[];
  text: Record<Id, string>;
  check: (code: string) => Promise<LabResult<Id>>;
  html: string;
  finished: string;
  placeholder: string;
  copyLabel: string;
  copyShown: string;
  copyText: string;
  play: PlayStep[];
  busyText: string;
  rightText: string;
  refreshable?: boolean;
  showStorage?: boolean;
  /** One more check on the page, e.g. a sentence to write; `extraOk` is whether it passes. */
  extra?: ReactNode;
  extraOk?: boolean;
  /** Reported as `wrong:<extraId>` when the code passes but the extra check does not. */
  extraId?: string;
}) {
  const { outcome, revealed, submit } = usePractice(practiceId);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<LabResult<Id> | null>(null);
  const [busy, setBusy] = useState(false);
  const [replay, setReplay] = useState(0);
  const checking = useRef(false);
  const done = outcome === "correct" || revealed;
  const preview = useDebounced(code, 600);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(finished);
    void check(finished).then(setResult);
  }, [revealed, outcome, finished, check]);

  const run = async () => {
    if (checking.current) return;
    checking.current = true;
    setBusy(true);
    const next = await check(code);
    setResult(next);
    setBusy(false);
    setReplay((n) => n + 1);
    checking.current = false;
    if (next.kind === "not-js") submit("error");
    else if (next.kind === "ran") {
      if (next.failed === "error") submit("error");
      else if (next.failed) submit(`wrong:${next.failed}`);
      else if (extra !== undefined && !extraOk) submit(`wrong:${extraId}`);
      else submit("correct");
    }
  };

  const stateOf = (id: Id) => {
    if (done) return "ticked";
    if (result?.kind !== "ran") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: rightText };
  else if (revealed) note = { tone: "right", text: "右边换上了做好的 app.js，可以直接在里面试" };
  else if (busy) note = null;
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把 AI 回的整段代码贴进右边的框" };
  else if (result?.kind === "not-js") note = { tone: "wrong", text: "贴进来的是网页代码。要贴的是 app.js，那段 JavaScript" };
  else if (result?.kind === "ran" && result.failed === "error") note = { tone: "wrong", text: `代码报错：${result.errors[0]?.message ?? "跑不起来"}` };
  else if (result?.kind === "ran" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，让 AI 改好再贴回来" };
  else if (result?.kind === "ran" && extra !== undefined && !extraOk) note = { tone: "wrong", text: "代码都过了，还差最后一条，写好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title={title} compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">{steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
          <ul className="checklist" aria-label="检查">
            {order.map((id) => {
              const state = stateOf(id);
              return (
                <li key={id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{text[id]}</span>
                </li>
              );
            })}
          </ul>
          {extra}
          {busy && <p className="verdict pending-note">{busyText}</p>}
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          {done && <button type="button" className="save-btn" onClick={() => saveFile("app.js", code || finished)}>把这份 app.js 存到电脑</button>}
        </div>
        <div className="stack">
          <CopyBox label={copyLabel} text={copyShown} copyText={copyText} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回 AI 写的 app.js</span>
              <button type="button" className="run-btn" onClick={() => void run()} disabled={done || busy}>检查</button>
            </div>
            <div className="paste-row">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder={placeholder} spellCheck={false} aria-label="粘贴你的 app.js" disabled={done} />
              <div className="paste-live">
                {preview.trim()
                  ? <LiveTracker html={html} js={preview} zoom={0.7} address="index.html" play={replay ? play : undefined} playKey={replay} refreshable={refreshable} showStorage={showStorage} />
                  : <span>贴进来后，这里就是你的记账工具</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
