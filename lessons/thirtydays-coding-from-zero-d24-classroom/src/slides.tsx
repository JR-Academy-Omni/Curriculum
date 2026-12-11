import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { GIT_COMMANDS, LOG, type Line, SESSION, VERSIONS, WHO, checkLog, type LogCheck } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { TEST_EXPENSES } from "./trackerLab";
import { LiveTracker, showList } from "./trackerView";

/* ───────────── shared: a terminal window ───────────── */

function Terminal({ lines, className = "", title = "终端 · expense-tracker" }: { lines: Line[]; className?: string; title?: string }) {
  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-bar"><i /><i /><i /><span>{title}</span></div>
      <div className="terminal-body">
        {lines.map((line, i) => (
          <p key={i} className={`term-line ${line.kind}`}>{line.kind === "cmd" && <span className="prompt">$ </span>}{line.text}</p>
        ))}
      </div>
    </div>
  );
}

const logLines = (rows: string[]): Line[] => [{ kind: "cmd", text: "git log --oneline" }, ...rows.map((text) => ({ kind: "out" as const, text }))];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "git init", code: true },
  { text: "git add", code: true },
  { text: "git commit", code: true },
  { text: "git log", code: true },
  { text: "Commits" },
  { text: "存档" }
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
            <Terminal className="shot" lines={logLines(LOG)} />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">用 git 存下<br />5 个版本</h1>
        <p className="lead cover-in">每一版一句人话，写清这一版多了什么。以后改坏了，随时能看回去。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>贴记录检查 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用的</span>
          <p><b>第 17–22 天的文件</b>你每天留的备份，或今天的材料</p>
          <p><b>git</b>电脑上装了 git，或者只用 GitHub 网页</p>
          <p><b>git-commands.txt</b>两条路的命令和步骤</p>
        </div>
        <div className="cover-result-phone"><Terminal lines={logLines(LOG)} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：版本时间线 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const tones = ["coral", "sky", "mint", "sunshine", "bubblegum", "sky"];
  const visible = (no: number) => (no <= 2 ? 0 : no <= 5 ? 1 : 2);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一版一版存，每版一句人话">
      <ol className="timeline">
        {VERSIONS.map((v, i) => (
          <li key={v.no} className={lift(step, visible(v.no), "flip")}>
            <div className={`version-card wash-${tones[i]} ${v.no === 6 ? "now" : ""}`}>
              <span className="version-no">第 {v.no} 版</span>
              <span className="version-day">第 {v.day} 天</span>
              <strong>{v.added}</strong>
              <span className="version-files">放进：{v.files}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className={`rules ${show(step, 3)}`}>
        <p><b>只放这一天变了的文件</b>第 19 天只改了 app.js，就只放 app.js</p>
        <p><b>说明写这一版多了什么</b>一句人话；fix、update、123 不算</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：A / B 两条路 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="两条路，选一条" tone="night">
      <div className="paths">
        <div className={`path-card ${lift(step, 0)}`}>
          <span className="path-tag">A · 电脑上用 git</span>
          <p className="path-when">git --version 显示版本号，就走这条</p>
          <ol className={`cmd-list ${step >= 1 ? "on" : ""}`}>
            {GIT_COMMANDS.map((c) => <li key={c.cmd}><code>{c.cmd}</code><span>{c.note}</span></li>)}
          </ol>
        </div>
        <div className={`path-card ${lift(step, 2)}`}>
          <span className="path-tag b">B · 只用 GitHub 网页</span>
          <p className="path-when">不想安装，登录 github.com 就行</p>
          <ol className="web-steps">
            <li>右上角加号 → New repository，名字 expense-tracker，选 Public</li>
            <li>Add file → Upload files，拖进两个文件</li>
            <li>Commit changes 上方写说明，点 Commit changes，就是一版</li>
            <li>看历史：仓库首页右侧的 Commits</li>
          </ol>
        </div>
      </div>
      <p className={`file-strip night ${show(step, 3)}`}>动手前先备份：把现在的文件夹复制一份，叫 <b>expense-tracker-now</b></p>
    </Frame>
  );
}

/* ───────────── 4 · check：哪句说明写得好 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="good-message"
          question={inLang("第 18 天那一版，哪一句说明写得好？", "For the Day 18 version, which message is good?")}
          options={[
            { label: "fix", outcome: "wrong:fix" },
            { label: "123", outcome: "wrong:number" },
            { label: inLang("能删除每一笔，自动算总支出", "Delete any entry, total updates automatically"), outcome: "correct" }
          ]}
          rightNote="对：一周后再看，一眼知道这一版多了什么"
          retryNote="想一想：一周后的你，读哪一句能知道这一版做了什么？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
            <LiveTracker html={VERSIONS[1].html} js={VERSIONS[1].js} storage={{}} script={`${TEST_SCRIPT} ${showList}`} title="第 18 天的页面" zoom={0.6} />
          </BrowserWindow>
          <p className="art-caption">第 18 天的页面：每一笔都有删除按钮，下面是总支出</p>
        </div>
      </div>
    </Frame>
  );
}

/** Adds three of the test expenses inside a LiveTracker, so a version's page shows what it can do. */
const TEST_SCRIPT = TEST_EXPENSES.slice(0, 3).map((e) =>
  `document.getElementById("date") && (document.getElementById("date").value = ${JSON.stringify(e.date)}); document.getElementById("amount").value = ${JSON.stringify(e.amount)}; document.getElementById("category").value = ${JSON.stringify(e.category)}; document.getElementById("note").value = ${JSON.stringify(e.note)}; document.getElementById("entry-form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));`
).join(" ");

/* ───────────── 5 · demo：终端一段段出来 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const shown = SESSION.slice(0, Math.min(step + 1, SESSION.length)).flat();
  const turn = Math.min(step, SESSION.length - 1);
  const notes = [
    { title: "开始管这个文件夹", text: "git init 只做一次。cd 先进 expense-tracker，别在桌面上 init" },
    { title: "存下第 1 版", text: "add 放进这一版，commit 带说明存下；git 回一行，前面是它给的编号" },
    { title: "第 19 天只换了 app.js", text: "所以它说 1 file changed。每一版只放这一天变了的文件" },
    { title: "nothing to commit", text: "文件没变就没东西可存：多半新文件没放进来，或没改名成 app.js" }
  ];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一版一版存" compact>
      <div className="demo-term">
        <Terminal className="tall" lines={shown} />
        <div className="stack">
          {notes.map((n, i) => (
            <article key={n.title} className={`demo-note ${show(step, i)} ${turn === i ? "now" : ""}`}><b>{n.title}</b><p>{n.text}</p></article>
          ))}
          <div className={`who ${show(step, 3)}`}>
            <span className="task-label">如果 git 说不知道你是谁</span>
            <pre>{WHO.join("\n")}</pre>
            <p>在这个文件夹里运行（不加 --global）：<code>git config user.name "你的名字"</code> 和 <code>git config user.email "你的邮箱"</code>，再 commit 一次。</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴 git log，逐条看 ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("my-log");
  const [text, setText] = useState("");
  const [result, setResult] = useState<LogCheck | null>(null);
  const reference = LOG.join("\n");
  const shownResult = revealed && outcome !== "correct" ? checkLog(reference) : result;

  const check = () => {
    if (!text.trim()) { setResult(null); submit("other"); return; }
    const next = checkLog(text);
    setResult(next);
    if (!next.enough) submit("wrong:count");
    else if (next.vague) submit("wrong:vague");
    else if (next.same) submit("wrong:same");
    else submit("correct");
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: `${result?.rows.length ?? 0} 版，每句都说清了这一版多了什么` };
  else if (revealed) note = { tone: "right", text: "参考：6 行，最新的在最上面" };
  else if (outcome === "other") note = { tone: "wrong", text: "框里还是空的：运行 git log --oneline，整段贴进来" };
  else if (outcome === "wrong:count") note = { tone: "wrong", text: `只有 ${result?.rows.length ?? 0} 条，至少要 5 条` };
  else if (outcome === "wrong:vague") note = { tone: "wrong", text: "标红的说明太空了：写这一版多了什么" };
  else if (outcome === "wrong:same") note = { tone: "wrong", text: "标黄的两条一模一样，看不出区别" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="存好版本，贴进来查" compact>
      <div className="practice log-practice">
        <div className="stack">
          <ol className="todo">
            {VERSIONS.map((v) => (
              <li key={v.no}><b>第 {v.no} 版</b><span>第 {v.day} 天 · {v.files}</span><em>{v.added}</em></li>
            ))}
          </ol>
        </div>
        <div className="stack">
          <label className="field-label" htmlFor="my-log">贴进 git log --oneline 的结果（走 GitHub：Commits 上的说明，一行一条）</label>
          <textarea id="my-log" className="code-area short" spellCheck={false} value={revealed && outcome !== "correct" ? reference : text}
            placeholder={"013cc81 第 23 天：记完一笔光标回到金额框\n02012dc 修好……"}
            onChange={(event) => setText(event.target.value)} />
          <button type="button" className="run-btn wide" onClick={check} disabled={outcome === "correct" || revealed}>逐条检查</button>
          {shownResult && outcome !== "correct" && !revealed && (
            <ul className="log-rows" aria-label="逐条检查结果">
              {shownResult.rows.map((row, i) => (
                <li key={i} className={row.problem ?? "ok"}>
                  <code>{row.id ?? "·"}</code><span>{row.message}</span>
                  <em>{row.problem === "vague" ? "太空了" : row.problem === "same" ? "重复" : "✓"}</em>
                </li>
              ))}
            </ul>
          )}
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          {(outcome === "correct" || revealed) && <div className="copy-clamp"><CopyBox label="存进 git-log.txt" text={`# 我的版本记录（git log --oneline，最新的在最上面）\n\n${revealed && outcome !== "correct" ? reference : text.trim()}`} /></div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：点一行，看那一版的页面 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const [picked, setPicked] = useState(0);
  const newestFirst = [...VERSIONS].reverse();
  const version = VERSIONS[picked];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="存好了，就能看回去" tone="night">
      <div className="verify-24">
        <div className={`stack ${lift(step, 0)}`}>
          <div className="terminal">
            <div className="terminal-bar"><i /><i /><i /><span>git log --oneline · 点一行看那一版</span></div>
            <div className="terminal-body">
              {newestFirst.map((v) => (
                <button key={v.no} type="button" className={`log-line ${picked === v.no - 1 ? "on" : ""}`} onClick={() => setPicked(v.no - 1)}>
                  <code>{v.id}</code><span>{v.message}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="log-hint">最新的在最上面。前面那串是 git 自动生成的编号，你的会不一样。</p>
        </div>
        <div className={`stack ${lift(step, 1)}`}>
          <span className="task-label on-night">第 {version.no} 版 · 第 {version.day} 天的页面</span>
          <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
            <LiveTracker key={version.no} html={version.html} js={version.js} storage={{}} script={`${TEST_SCRIPT} ${showList}`} title={`第 ${version.no} 版的页面`} zoom={0.58} />
          </BrowserWindow>
        </div>
        <div className="pits-row">
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">说明全是 fix、123</span><p>一周后自己都分不清。写这一版多了什么</p></article>
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">在桌面上 git init</span><p>先 cd 进 expense-tracker。不确定在哪：Mac 运行 pwd，Windows 运行 cd</p></article>
          <article className={`fix-card again ${lift(step, 3, "flip")}`}><span className="fix-tag">忘了放回现在的代码</span><p>把 expense-tracker-now 的文件放回来再存一版，最后一版必须是你在用的</p></article>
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
