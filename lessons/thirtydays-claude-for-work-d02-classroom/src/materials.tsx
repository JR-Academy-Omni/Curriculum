import type { ReactNode } from "react";

// Today's material, all taken from the Day 2 lesson text: the whiteboard the learner copies onto
// paper, a Claude chat window, and the finished meeting notes (day-02-done.md) as a page.

/* ───────────── the whiteboard (whiteboard-notes.md) ───────────── */

export type WhiteboardMark = "crossed" | "question" | "arrow";

/** The board as written: crossed-out words, two question marks, a circled budget, an arrow. */
export function Whiteboard({ marks = [], size = "normal" }: { marks?: WhiteboardMark[]; size?: "normal" | "small" }) {
  const hot = (mark: WhiteboardMark) => (marks.includes(mark) ? " hot" : "");
  return (
    <div className={`wb ${size}`} role="img" aria-label="筹备会白板：签到、音响、桌数、餐、摄影、预算、入口">
      <p className="wb-title">12/22 筹备会 · 海湾华人商会年会（12/23 周三）</p>
      <p className={`wb-row${hot("crossed")}`}>签到：<s>纸质名单</s> → 扫码！</p>
      <p className={`wb-row${hot("arrow")}`}>音响：声海 下午 4 点进场 <span className="wb-arrow">——→</span> 阿凯确认</p>
      <p className={`wb-row${hot("crossed")}`}>桌数：<s>15</s> 16 桌</p>
      <p className={`wb-row${hot("question")}`}>餐：素食 12 份 <b className="wb-q">？？</b></p>
      <p className="wb-row">摄影：Mia 已联系 <span className="wb-check">✓</span></p>
      <p className="wb-row">预算上限 <span className="wb-circle">$19,000</span></p>
      <p className="wb-row">入口：侧门（B 厅那边）</p>
    </div>
  );
}

/** The whiteboard as a phone photo: a little crooked, with glare. */
export function WhiteboardPhoto({ marks }: { marks?: WhiteboardMark[] }) {
  return (
    <div className="photo">
      <Whiteboard marks={marks} />
      <span className="photo-glare" aria-hidden />
    </div>
  );
}

/* ───────────── a Claude chat window ───────────── */

export function Chat({ children }: { children: ReactNode }) {
  return (
    <figure className="chat-window">
      <div className="chat-top"><span className="chat-dot" aria-hidden />Claude</div>
      <div className="chat-flow">{children}</div>
    </figure>
  );
}

export function Me({ children, photo }: { children: ReactNode; photo?: boolean }) {
  return (
    <div className="msg me">
      {photo && <span className="msg-photo">白板照片</span>}
      <p>{children}</p>
    </div>
  );
}

export function Claude({ children }: { children: ReactNode }) {
  return <div className="msg claude">{children}</div>;
}

/* ───────────── the finished notes (day-02-done.md) ───────────── */

const DECIDED = [
  "签到改成扫码，不用纸质名单",
  "桌数确认 16 桌（白板上原来的 15 已划掉）",
  "预算上限 A$19,000",
  "摄影：Mia 已经联系好",
  "入口走侧门（B 厅那边）"
];
const TODO = [
  ["确认声海音响下午 4 点进场", "阿凯", "12 月 23 日之前"],
  ["准备扫码签到", "白板没写负责人", "12 月 23 日之前"]
];
const TO_CONFIRM = ["素食是不是 12 份：白板上打了两个问号", "扫码签到由谁负责：白板没写"];
const PROBLEMS = [
  "第一次读的时候把桌数读成了 15，没注意 15 被划掉了，追问后改成 16",
  "素食 12 份它一开始写进了“已定”，我把它挪到了待确认",
  "它自己说箭头指向“阿凯确认”，意思是阿凯负责确认音响时间，这条我核对过，对的"
];

/**
 * The notes page. `draft` is Claude's first try (12 vegetarian meals wrongly under 已定), used by
 * the class question; the full page is the finished result the learner ends up with.
 */
export function NotesPaper({ draft = false, compact = false }: { draft?: boolean; compact?: boolean }) {
  return (
    <article className={`notes${compact ? " compact" : ""}`} aria-label="12/22 筹备会纪要">
      <h2>12/22 筹备会纪要<span>海湾华人商会年会，12 月 23 日周三</span></h2>
      <h3 className="mint">已定</h3>
      <ul>
        {DECIDED.map((item) => <li key={item}>{item}</li>)}
        {draft && <li className="slip">素食 12 份 <b>？？</b></li>}
      </ul>
      {!draft && (
        <>
          <h3 className="sky">待办</h3>
          <table>
            <thead><tr><th>事</th><th>谁</th><th>什么时候</th></tr></thead>
            <tbody>{TODO.map(([what, who, when]) => <tr key={what}><td>{what}</td><td>{who}</td><td>{when}</td></tr>)}</tbody>
          </table>
        </>
      )}
      <h3 className="sunshine">待确认</h3>
      <ul>
        {(draft ? TO_CONFIRM.slice(1) : TO_CONFIRM).map((item) => <li key={item}>{item}</li>)}
      </ul>
      {!draft && (
        <>
          <h3 className="coral">Claude 读错或拿不准的地方</h3>
          <ul>{PROBLEMS.map((item) => <li key={item}>{item}</li>)}</ul>
        </>
      )}
    </article>
  );
}
