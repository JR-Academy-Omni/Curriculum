import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { AI_SUGGESTED, EFFECTS, HTML20, HUNKS, HUNK_ORDER, JS22, JS23, type Effect, type HunkId, type Trial, compose, reviewMarkdown, totalOfSix, tryVersion } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { savedEntries } from "./trackerLab";
import { CodeLines, LiveTracker, showList, typeAndAdd } from "./trackerView";

/* ───────────── shared: one change as the compare view shows it ───────────── */

function Hunk({ id, focus, compact }: { id: HunkId; focus?: boolean; compact?: boolean }) {
  const h = HUNKS.find((x) => x.id === id)!;
  return (
    <div className={`hunk ${focus ? "focus" : ""} ${compact ? "compact" : ""}`}>
      <div className="hunk-head"><b>第 {h.no} 处</b><span>{h.where}</span></div>
      {h.before !== null && <pre className="hunk-line del"><span>−</span>{h.before.trim()}</pre>}
      <pre className="hunk-line add"><span>+</span>{h.after.trim()}</pre>
    </div>
  );
}

function useAsync<T>(make: () => Promise<T>, key: string) {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    let live = true;
    void make().then((v) => { if (live) setValue(v); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return value;
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "STORAGE_KEY", code: true },
  { text: "toFixed(2)", code: true },
  { text: "Math.round", code: true },
  { text: "focus()", code: true },
  { text: "留 / 撤回" },
  { text: "撤回" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <div className="compare-window shot">
              <div className="compare-bar"><span>app.js</span><span>↔</span><span>app-ai-suggested.js</span></div>
              <div className="compare-body">{HUNK_ORDER.map((id) => <Hunk key={id} id={id} compact />)}</div>
            </div>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">对比 AI 改动<br />并拒绝一处</h1>
        <p className="lead cover-in">AI “优化”了你的 app.js，改了三处。逐处试一遍，留下有用的，撤回惹祸的。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>逐处决定 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用的三样</span>
          <p><b>app.js</b>第 22 天修好的版本</p>
          <p><b>app-ai-suggested.js</b>AI 交回的“优化”版</p>
          <p><b>test-expenses.md</b>6 笔测试数据，总支出 99.50</p>
        </div>
        <div className="cover-result-phone">
          <div className="compare-window">
            <div className="compare-bar"><span>app.js</span><span>↔</span><span>app-ai-suggested.js</span></div>
            <div className="compare-body">{HUNK_ORDER.map((id) => <Hunk key={id} id={id} compact />)}</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三步，轮流抬起 ───────────── */

const FLOW = [
  { verb: "存", title: "存成新文件", note: "AI 交回的整份代码存成 app-ai-suggested.js，你的 app.js 不动；动手前先把文件夹备份成 expense-tracker-day22" },
  { verb: "比", title: "逐行对比，数清几处", note: "红色是删掉的行，绿色是新加的行。别只信 AI 自己说改了什么" },
  { verb: "试", title: "每处单独试，只搬要的", note: "在页面上试过再决定：有用的留下，没要求又惹祸的撤回" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step + 1, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="AI 交回整份代码，先对比，再接受">
      <ol className="flow">
        {FLOW.map((node, i) => (
          <li key={node.verb} className={lift(step, i, "flip")}>
            <div className={`flow-card short ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <strong className="flow-title"><em>{node.verb}</em>{node.title}</strong>
              <p>{node.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={`file-strip ${show(step, 3)}`}>你只让它“优化一下”，它顺手改了三处。<span className="marker">每一处都问：这是我要求的吗？试了以后页面变好还是变坏？</span></p>
    </Frame>
  );
}

/* ───────────── 3 · read：对比窗口，三处依次亮起 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step + 1, 3);
  return (
    <Frame slideId="read" eyebrow="讲解" title="对比窗口：红色删掉，绿色新加" tone="night">
      <div className="read-diff">
        <div className="compare-window flat">
          <div className="compare-bar"><span>app.js（你的）</span><span>↔</span><span>app-ai-suggested.js（AI 的）</span><b className="count">3 处不同</b></div>
          <div className="compare-body">
            {HUNK_ORDER.map((id, i) => <div key={id} className={show(step, i)}><Hunk id={id} focus={turn === i} /></div>)}
          </div>
        </div>
        <div className={`how-compare ${show(step, 3)}`}>
          <span className="task-label">在 VS Code 里打开对比</span>
          <ol>
            <li>左边文件列表里右键 <code>app.js</code>，选「选择以进行比较」（Select for Compare）</li>
            <li>再右键 <code>app-ai-suggested.js</code>，选「与已选项目进行比较」（Compare with Selected）</li>
          </ol>
          <p>没有 VS Code：请 AI 按“第几行、改前、改后”把每一处列出来，再用 Ctrl+F（Mac 按 Cmd+F）搜 STORAGE_KEY 和 toFixed 核一遍。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="key-rename"
          question={inLang("存储名从 expense-entries 改成 expenses 以后，刷新页面，以前记的 6 笔会怎样？", "The storage name changes from expense-entries to expenses. After a refresh, what happens to the 6 earlier entries?")}
          options={[
            { label: inLang("什么都不变，只是名字换了", "Nothing changes; only the name is different"), outcome: "wrong:same" },
            { label: inLang("看起来全不见了，列表是空的", "They all seem gone; the list is empty"), outcome: "correct" },
            { label: inLang("页面报错，打不开", "The page shows an error and will not open"), outcome: "wrong:crash" }
          ]}
          rightNote="对：记录还在 expense-entries 下面，新代码去 expenses 里找"
          retryNote="想一想：记录存在哪个名字下面，新代码去哪找？"
        />
        <div className="check-art rise">
          <div className="drawers">
            <div className="drawer"><code>expense-entries</code><span>浏览器里存着 6 笔</span></div>
            <div className="drawer empty"><code>expenses</code><span>新代码来这里找</span></div>
          </div>
          <p className="art-caption">同一个浏览器，两个名字</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：两个版本并排打开，结果是真的跑出来的 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const mine = useAsync(() => tryVersion(JS22), "mine");
  const theirs = useAsync(() => tryVersion(AI_SUGGESTED), "theirs");
  const sixTheirs = useAsync(() => totalOfSix(AI_SUGGESTED, "expenses"), "six");
  const add = typeAndAdd("32.00", "午饭", "餐饮", "2026-12-04");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把 AI 的版本拿来试一遍" compact>
      <div className="demo-pair">
        <div className={`pair-col ${lift(step, 0)}`}>
          <span className="task-label">我的 app.js（改名 app-mine.js 留着）</span>
          <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
            <LiveTracker html={HTML20} js={JS22} storage={savedEntries()} script={showList} title="第 22 天的版本：6 笔都在" zoom={0.62} />
          </BrowserWindow>
        </div>
        <div className={`pair-col ${lift(step, 1)}`}>
          <span className="task-label">换成 AI 的版本，打开同一个页面{step >= 2 ? "，记一笔" : ""}</span>
          <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
            <LiveTracker html={HTML20} js={AI_SUGGESTED} storage={savedEntries()} script={step >= 2 ? `${add} ${showList}` : showList} title="AI 的版本：以前的记录一笔都没有" zoom={0.62} />
          </BrowserWindow>
        </div>
      </div>
      <div className={`effects ${show(step, 3)}`}>
        <article className="effect good"><b>第 1 处 · focus()</b><span>{theirs ? (theirs.cursorBack ? "记完一笔，光标回到金额框" : "光标没回到金额框") : "正在试…"}</span></article>
        <article className="effect bad"><b>第 2 处 · 改存储名</b><span>{mine && theirs ? `以前的 ${mine.earlier} 笔 → 打开后只剩 ${theirs.earlier} 笔` : "正在试…"}</span></article>
        <article className="effect bad"><b>第 3 处 · Math.round</b><span>{sixTheirs !== null && mine ? `同样 6 笔，总支出 ${mine.startTotal} → ${sixTheirs}` : "正在试…"}</span></article>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：逐处选留 / 撤回，拼出 app.js 真的打开试 ───────────── */

type Choice = "keep" | "undo" | null;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("keep-or-undo");
  const [choice, setChoice] = useState<Record<HunkId, Choice>>({ focus: null, key: null, round: null });
  const [reasons, setReasons] = useState<Partial<Record<HunkId, Effect>>>({});
  const [trial, setTrial] = useState<Trial | null>(null);
  const [running, setRunning] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setChoice({ focus: "keep", key: "undo", round: "undo" });
    setReasons({ key: "gone", round: "cents" });
    void tryVersion(JS23).then(setTrial);
  }, [revealed, outcome]);

  const keep = { focus: choice.focus === "keep", key: choice.key === "keep", round: choice.round === "keep" };
  const run = async () => {
    const unanswered = HUNK_ORDER.some((id) => choice[id] === null || (choice[id] === "undo" && !reasons[id]));
    if (unanswered) { setTrial(null); submit("other"); return; }
    setRunning(true);
    const next = await tryVersion(compose(keep));
    setTrial(next);
    setRunning(false);
    if (keep.key) submit("wrong:key");
    else if (keep.round) submit("wrong:round");
    else if (!keep.focus) submit("wrong:focus");
    else if (reasons.key !== "gone" || reasons.round !== "cents") submit("wrong:reason");
    else submit("correct");
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "留一处、撤两处，理由都是试出来的" };
  else if (revealed) note = { tone: "right", text: "答案：第 1 处留下，第 2、3 处撤回" };
  else if (outcome === "other") note = { tone: "wrong", text: "三处都要选；撤回的，再选一个理由" };
  else if (outcome === "wrong:reason") note = { tone: "wrong", text: "撤回得对，理由对不上：写你试出来的那个后果" };
  else if (outcome === "wrong:focus") note = { tone: "wrong", text: "光标那一行帮了忙，可以留下它" };
  else if (outcome?.startsWith("wrong:")) note = { tone: "wrong", text: "看上面的结果：有一处惹祸的还留着" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="逐处决定：留下，还是撤回" compact>
      <div className="practice keep-undo">
        <div className="stack">
          {HUNKS.map((h) => (
            <div key={h.id} className={`decide ${choice[h.id] ?? ""}`}>
              <Hunk id={h.id} compact />
              <div className="decide-row">
                <button type="button" className={`pick ${choice[h.id] === "keep" ? "on" : ""}`} disabled={done} onClick={() => setChoice({ ...choice, [h.id]: "keep" })}>留下</button>
                <button type="button" className={`pick undo ${choice[h.id] === "undo" ? "on" : ""}`} disabled={done} onClick={() => setChoice({ ...choice, [h.id]: "undo" })}>撤回</button>
                {choice[h.id] === "undo" && (
                  <select className="reason" value={reasons[h.id] ?? ""} disabled={done} aria-label={`第 ${h.no} 处撤回的理由`}
                    onChange={(event) => setReasons({ ...reasons, [h.id]: event.target.value as Effect })}>
                    <option value="" disabled>理由：你试出来的后果</option>
                    {EFFECTS.map((e) => <option key={e.id} value={e.id}>{e.text}</option>)}
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="stack">
          <ol className="steps">
            <li>三处各选「留下」或「撤回」</li>
            <li>撤回的，选一个你在演示里看到的后果</li>
            <li>点下面的按钮：按你的选择拼出 app.js，打开试一遍</li>
          </ol>
          <button type="button" className="run-btn wide" onClick={() => void run()} disabled={done || running}>{running ? "正在打开…" : "拼出 app.js，打开试一下"}</button>
          <ul className="checklist" aria-label="试出来的结果">
            <li className={trial ? (trial.earlier === 6 ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (trial.earlier === 6 ? "✓" : "!") : ""}</span><span>以前记的 6 笔{trial && <em className="found">打开后显示 {trial.earlier} 笔</em>}</span></li>
            <li className={trial ? (trial.startTotal === "99.50" ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (trial.startTotal === "99.50" ? "✓" : "!") : ""}</span><span>总支出两位小数{trial && <em className="found">显示 {trial.startTotal || "（空）"}</em>}</span></li>
            <li className={trial ? (trial.cursorBack ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (trial.cursorBack ? "✓" : "!") : ""}</span><span>记完一笔光标回到金额框{trial && <em className="found">{trial.cursorBack ? "回到了金额框" : "没有回到金额框"}</em>}</span></li>
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          {done && <div className="copy-clamp"><CopyBox label="你的 ai-review.md（可以复制保存）" text={reviewMarkdown(keep, reasons)} /></div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：最后的 app.js 真的跑一遍 + 三个坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const final = useAsync(() => tryVersion(JS23), "final");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="最后的 app.js：只多了一行" tone="night">
      <div className="verify-23">
        <div className="stack">
          <div className={lift(step, 0)}>
            <CodeLines code={JS23} from={40} to={46} marks={{ 45: "add" }} label="第 23 天 app.js 第 40 到 46 行" />
          </div>
          <div className={`final-facts ${show(step, 1)}`}>
            <span><code>STORAGE_KEY = "expense-entries"</code></span>
            <span><code>total.toFixed(2)</code></span>
            <b>{final ? `打开：以前 ${final.earlier} 笔都在，总支出 ${final.startTotal}；记一笔后光标${final.cursorBack ? "回到金额框" : "没回来"}` : "正在打开…"}</b>
          </div>
        </div>
        <div className="pits">
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">整份粘贴覆盖</span><p>前一天修好的东西可能被悄悄盖掉。先存新文件，只搬要的那几行</p></article>
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">看着专业就全收</span><p>改存储名只是一行，用户以前记的账就全“消失”了</p></article>
          <article className={`fix-card again ${lift(step, 3, "flip")}`}><span className="fix-tag">只信 AI 列的清单</span><p>它自己列的也会漏。对比窗口，或 Ctrl+F 搜 STORAGE_KEY、toFixed</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
