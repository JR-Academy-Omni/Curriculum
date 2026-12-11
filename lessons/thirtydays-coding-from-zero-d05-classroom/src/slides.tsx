import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, RenderedPage, useTurn } from "./components/kit";
import {
  BREAK_LABEL, BROKEN, type BreakId, type CheckId, CONSOLE_LINE, EMPTY_ROW, LINE, REFERENCE_ROWS, type Row, TWO_AT_ONCE,
  breaksIn, inspect, missingPicture, recordMarkdown, rowIsClear, styledFirstPage
} from "./day";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { CodeEditor, CodeLines, FOLDER_PICTURES, inFolder } from "./pageLab";

const pic = (html: string) => inFolder(html, FOLDER_PICTURES);
const BREAKS: BreakId[] = ["h1", "color", "image"];
const lineOf = (code: string, n: number) => code.split("\n")[n - 1].trim();

/** Chrome's Console with the one red line it prints for a missing picture. */
function ConsoleStrip({ file }: { file: string | null }) {
  return (
    <div className="console" aria-label="开发者工具 Console">
      <span className="console-tab">Console</span>
      {file ? (
        <p className="console-error"><span aria-hidden>✕</span>{CONSOLE_LINE}<em>{file}:1</em></p>
      ) : (
        <p className="console-empty">没有报错</p>
      )}
    </div>
  );
}

/* ───────────── 1 · welcome：坏了的样子、修好的样子 ───────────── */

const ORBIT = [
  { text: "</h1>", code: true },
  { text: "colr", code: true },
  { text: "备份" },
  { text: "ct.jpg", code: true },
  { text: "F12", code: true },
  { text: "Console", code: true }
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
          <div className={`cover-before ${step >= 2 ? "lit" : ""}`}>
            <span className="cover-tag bad">删了一个 &lt;/h1&gt;</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="left">
              <RenderedPage html={pic(BROKEN.h1)} title="少了结束标签的网页" zoom={0.6} />
            </BrowserWindow>
          </div>
          <div className={`cover-result float ${step >= 2 ? "lit" : ""}`}>
            <span className="cover-tag after">修好了</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="right">
              <RenderedPage html={pic(styledFirstPage)} title="修好的网页" zoom={0.62} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">故意改坏<br />3 处再修好</h1>
        <p className="lead cover-in">见过一种坏法，下次就认得出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>在课上动手 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 3)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>第 4 天的网页</b>加好样式的 index.html 和两张照片</p>
          <p><b>今天不用 AI</b>自己改坏，自己修</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={pic(BROKEN.h1)} title="少了结束标签的网页" zoom={0.62} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：先备份，一次只坏一处 ───────────── */

function FolderCard({ name, files, tone, note }: { name: string; files: string[]; tone: string; note: string }) {
  return (
    <div className={`folder-card ${tone}`}>
      <strong>{name}</strong>
      <ul>{files.map((file) => <li key={file}>{file}</li>)}</ul>
      <span>{note}</span>
    </div>
  );
}

const RHYTHM = ["改坏一处", "保存刷新", "看清楚", "写下来", "修好", "下一处"];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先备份，一次只坏一处">
      <div className="folders">
        <div className={lift(step, 1, "flip")}>
          <FolderCard name="my-first-page" files={["index.html", "photo.jpg", "cat.jpg"]} tone="work" note="今天只改这一个" />
        </div>
        <span className={`copy-arrow ${show(step, 1)}`}>复制整个文件夹 →</span>
        <div className={lift(step, 1, "flip")}>
          <FolderCard name="my-first-page-day4" files={["index.html", "photo.jpg", "cat.jpg"]} tone="safe" note="备份，不动它" />
        </div>
        <div className={`only-html ${lift(step, 2)}`}>
          <span className="cover-tag bad inline">只复制 index.html</span>
          <BrowserWindow tab="小飞" address="my-first-page-day4/index.html">
            <RenderedPage html={styledFirstPage} title="照片没复制过来的备份" zoom={0.42} />
          </BrowserWindow>
          <p>备份里的照片成了裂图</p>
        </div>
      </div>
      <ol className={`rhythm ${show(step, 3)}`}>
        {RHYTHM.map((word, i) => <li key={word}><span>{word}</span>{i < RHYTHM.length - 1 && <i aria-hidden>→</i>}</li>)}
      </ol>
    </Frame>
  );
}

/* ───────────── 3 · read：三行改前、改后 ───────────── */

const ROWS: { id: BreakId; mark: [string, string] }[] = [
  { id: "h1", mark: ["</h1>", "你好，我是小飞"] },
  { id: "color", mark: ["color", "colr"] },
  { id: "image", mark: ["cat.jpg", "ct.jpg"] }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, ROWS.length);
  return (
    <Frame slideId="read" eyebrow="讲解" title="今天要动的三行" tone="night">
      <div className="diff-rows">
        {ROWS.map((row, i) => (
          <div key={row.id} className={`diff-row ${turn === i ? "on" : ""} ${lift(step, i + 1)}`}>
            <span className="diff-no">第 {LINE[row.id]} 行</span>
            <code className="diff-old"><b>原来</b><Highlighted text={lineOf(styledFirstPage, LINE[row.id])} marks={[row.mark[0]]} on /></code>
            <code className="diff-new bad"><b>改坏以后</b><Highlighted text={lineOf(BROKEN[row.id], LINE[row.id])} marks={row.id === "h1" ? [] : [row.mark[1]]} on /></code>
          </div>
        ))}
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
          practiceId="which-break"
          question={inLang("标题下面的介绍、照片、链接，全变成了又大又绿的标题字。坏在哪？", "Everything below the heading turned into big green heading text. What broke?")}
          options={[
            { label: inLang("标题少了 </h1>", "The heading has no </h1>"), outcome: "correct" },
            { label: inLang("color 拼成了 colr", "color was spelled colr"), outcome: "wrong:color" },
            { label: inLang("图片名写错了", "The picture name is wrong"), outcome: "wrong:image" }
          ]}
          rightNote="对：标题没结束，后面全被当成标题"
          retryNote="想一想：一整片字都变了，是谁没有结束？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="小飞" address="index.html" tilt="right">
            <RenderedPage html={pic(BROKEN.h1)} title="一片字变成标题的网页" zoom={0.6} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：三种坏法，依次看 ───────────── */

const DEMO = [
  { id: "h1" as BreakId, saw: "下面全变成又大又绿的标题字" },
  { id: "color" as BreakId, saw: "标题从深绿变回深灰蓝，别的都没变" },
  { id: "image" as BreakId, saw: "照片成了裂图，旁边是 alt 里的“我家的猫”" }
];

function DemoSlide() {
  const step = useStep("demo");
  const at = Math.min(Math.max(step, 1), 4);
  const shown = DEMO[Math.min(at, 3) - 1];
  const code = BROKEN[shown.id];
  const consoleOpen = at >= 4;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一处一处改坏，看清再修" compact>
      <div className="demo wide">
        <div className="stack">
          <ol className="demo-steps">
            {DEMO.map((item, i) => (
              <li key={item.id} className={`${i + 1 === Math.min(at, 3) ? "on" : ""} ${i + 1 < Math.min(at, 3) ? "done" : ""}`}>
                <b>第 {LINE[item.id]} 行 · {BREAK_LABEL[item.id]}</b>
                <span>{item.saw}</span>
              </li>
            ))}
          </ol>
          <div className="editor">
            <div className="editor-bar">
              <span>index.html · 第 {LINE[shown.id]} 行</span>
              <span className="run-pill on">已保存，刷新</span>
            </div>
            <CodeLines code={code} from={LINE[shown.id] - 2} to={LINE[shown.id] + 2} hot={[LINE[shown.id]]} focus={LINE[shown.id]} label="改坏的那一行" className="in-editor wrap-lines short" />
          </div>
        </div>
        <div className="demo-right">
          <span className="task-label">刷新以后</span>
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={pic(code)} title="改坏以后的网页" zoom={0.6} />
          </BrowserWindow>
          <div className={show(step, 4)}>
            <span className="task-label">F12（Mac：Cmd+Option+I）→ Console，再刷新</span>
            <ConsoleStrip file={consoleOpen ? "ct.jpg" : null} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：备份、改坏、记录、修好，页面自己认出坏法 ───────────── */

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "backup", text: "动手前先备份了整个文件夹" },
  { id: "breaks", text: "三种坏法都看过，一次只坏一处" },
  { id: "record", text: "记录 3 行：第几行、怎么坏、怎么修、下次查哪" },
  { id: "restore", text: "修完和备份一模一样" }
];
const COLUMNS: { key: keyof Row; head: string; hint: string }[] = [
  { key: "what", head: "我改了什么（第几行）", hint: "第 27 行：删掉 </h1>" },
  { key: "how", head: "页面怎么坏了", hint: "亲眼看到的样子" },
  { key: "fix", head: "我怎么修好的", hint: "" },
  { key: "next", head: "下次先查哪里", hint: "" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("break-and-fix");
  const [code, setCode] = useState(styledFirstPage);
  const [backup, setBackup] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[]>([EMPTY_ROW, EMPTY_ROW, EMPTY_ROW]);
  const [seenAlone, setSeenAlone] = useState<BreakId[]>([]);
  const sawMany = useRef(false);
  const [devtools, setDevtools] = useState(false);
  const [viewBackup, setViewBackup] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof inspect> | null>(null);
  const done = outcome === "correct" || revealed;
  const now = breaksIn(code);

  useEffect(() => {
    if (now.length === 1 && !seenAlone.includes(now[0])) setSeenAlone((seen) => [...seen, now[0]]);
    if (now.length > 1) sawMany.current = true;
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setBackup(styledFirstPage);
    setCode(styledFirstPage);
    setSeenAlone(BREAKS);
    setRows(REFERENCE_ROWS);
  }, [revealed, outcome]);

  const setCell = (i: number, key: keyof Row, value: string) => setRows((all) => all.map((row, j) => (j === i ? { ...row, [key]: value } : row)));
  const check = () => {
    const next = inspect({ backup, seenAlone, sawMany: sawMany.current, rows, code });
    setResult(next);
    submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([recordMarkdown(rows, !!backup)], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "break-and-fix.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：三种坏法你都认得了" };
  else if (revealed) note = { tone: "right", text: "表里是参考记录，页面和备份一模一样" };
  else if (result?.failed) note = { tone: "wrong", text: "红色那条按老师说的补，补好再点检查" };
  const showing = viewBackup && backup ? backup : code;

  return (
    <Frame slideId="practice" eyebrow="你来做" title="就在这一页，改坏 3 处再修好" compact>
      <div className="practice lab">
        <div className="stack">
          <ol className="steps">
            <li>点「备份整个文件夹」</li>
            <li>一次只改坏一处：删 <code>&lt;/h1&gt;</code>、<code>colr</code>、<code>ct.jpg</code></li>
            <li>看右边怎么坏，记进表里，再修好</li>
            <li>三处做完，点「检查」</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <div className="folder">
            <span className="file-chip">my-first-page</span>
            {backup ? <span className="file-chip safe">my-first-page-day4</span> : (
              <button type="button" className="pick-btn" onClick={() => setBackup(code)} disabled={done}>备份整个文件夹</button>
            )}
            <span className="seen" aria-label="见过的坏法">
              {BREAKS.map((id) => <i key={id} className={`${seenAlone.includes(id) ? "on" : ""} ${now.includes(id) ? "now" : ""}`}>{BREAK_LABEL[id]}</i>)}
            </span>
          </div>
          <div className="lab-row short">
            <CodeEditor value={code} onChange={setCode} disabled={done} label="my-first-page/index.html" />
            <div className="live">
              <BrowserWindow tab={viewBackup && backup ? "备份" : "小飞"} address={viewBackup && backup ? "my-first-page-day4/index.html" : "my-first-page/index.html"}>
                <RenderedPage html={pic(showing)} title={viewBackup ? "备份的网页" : "你的网页"} zoom={0.42} />
              </BrowserWindow>
              {devtools && <ConsoleStrip file={missingPicture(showing)} />}
              <span className="live-tools">
                <button type="button" className={`mini-btn ${devtools ? "" : "ghost"}`} onClick={() => setDevtools((d) => !d)}>F12 控制台</button>
                {backup && <button type="button" className={`mini-btn ${viewBackup ? "" : "ghost"}`} onClick={() => setViewBackup((v) => !v)}>{viewBackup ? "看我的" : "和备份对比"}</button>}
              </span>
            </div>
          </div>
          <table className="record">
            <thead><tr><th>#</th>{COLUMNS.map((col) => <th key={col.key}>{col.head}</th>)}</tr></thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={result && !done && !rowIsClear(row) ? "missed" : ""}>
                  <td>{i + 1}</td>
                  {COLUMNS.map((col) => (
                    <td key={col.key}>
                      <input value={row[col.key]} onChange={(event) => setCell(i, col.key, event.target.value)} disabled={done}
                        placeholder={i === 0 ? col.hint : ""} aria-label={`第 ${i + 1} 行 · ${col.head}`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="check-row">
            <button type="button" className="mini-btn" onClick={download}>下载 break-and-fix.md</button>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见坑" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">一次坏了两处</span>
          <div className="fix-art">
            <BrowserWindow tab="小飞" address="index.html">
              <RenderedPage html={pic(TWO_AT_ONCE)} title="两处一起坏的网页" zoom={0.42} />
            </BrowserWindow>
          </div>
          <p><b>分不清是谁惹的</b>一次只改一处：看清、记下、修好，再动下一处</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">没备份</span>
          <div className="fix-art folders-mini">
            <FolderCard name="my-first-page" files={["index.html", "photo.jpg", "cat.jpg"]} tone="work" note="只有这一份" />
          </div>
          <p><b>修不回来</b>动手前复制整个文件夹；修不回来就从备份拿回 index.html</p>
        </article>
        <article className={`fix-card bad ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">记录太空</span>
          <div className="fix-art record-compare">
            <p className="weak">第 18 行：页面坏了</p>
            <p className="strong">第 18 行 colr：标题从深绿变回深灰蓝，其他都正常</p>
          </div>
          <p><b>写亲眼看到的</b>哪部分变大了、哪种颜色没了、哪里出现裂图</p>
        </article>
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
