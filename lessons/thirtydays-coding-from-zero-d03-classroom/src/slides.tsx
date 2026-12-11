import { useEffect, useMemo, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, RenderedPage, useTurn } from "./components/kit";
import { type CheckId, type Inspection, NO_HTTPS_LINE, STAGES, THREE_EDITS, commentedFirstPage, editedFirstPage, inspectEdits } from "./day";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { CodeEditor, CodeLines, FOLDER_PICTURES, type Folder, inFolder } from "./pageLab";

const BEFORE = inFolder(commentedFirstPage, FOLDER_PICTURES);
const AFTER = inFolder(editedFirstPage, FOLDER_PICTURES);

/** Chrome's own page for a link that points at a file that is not there. */
function FileNotFound({ small }: { small?: boolean }) {
  return (
    <div className={`not-found ${small ? "small" : ""}`}>
      <strong>无法访问您的文件</strong>
      <p>该文件可能已被移至别处、修改或删除。</p>
      <code>ERR_FILE_NOT_FOUND</code>
    </div>
  );
}

/* ───────────── 1 · welcome：改前、改后两个网页 ───────────── */

const ORBIT = [
  { text: "第 8 行" },
  { text: "cat.jpg", code: true },
  { text: "第 10 行" },
  { text: "https://", code: true },
  { text: "第 11 行" },
  { text: "Ctrl+Z", code: true }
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
          <div className={`cover-before ${step >= 1 ? "lit" : ""}`}>
            <span className="cover-tag">改前</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="left">
              <RenderedPage html={BEFORE} title="改前的网页" zoom={0.95} />
            </BrowserWindow>
          </div>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <span className="cover-tag after">改后</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="right">
              <RenderedPage html={AFTER} title="改后的网页" zoom={1.1} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">不用 AI<br />自己改 3 处</h1>
        <p className="lead cover-in">标题、照片、链接，改一处就保存刷新。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>在课上动手 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>第 2 天的文件</b>带注释的 index.html 和 photo.jpg</p>
          <p><b>再来一张照片</b>起个英文小写的名字，比如 cat.jpg</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={AFTER} title="改后的网页" zoom={1.1} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三张卡对应三行 + 一次一处的节奏 ───────────── */

const RHYTHM = ["改一处", "保存", "刷新", "看对了", "再改下一处"];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, THREE_EDITS.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="改哪一处，先找到哪一行">
      <ol className="flow">
        {THREE_EDITS.map((edit, i) => (
          <li key={edit.line} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card short ${lifted === i ? "up" : ""}`}>
              <span className="flow-tag">第 {edit.line} 行 · {edit.what}</span>
              <CodeLines code={commentedFirstPage.split("\n")[edit.line - 1].split(" <!--")[0].trim()} from={1} label={`第 ${edit.line} 行现在的样子`} className="one-line" />
              <p>{edit.short}</p>
            </div>
          </li>
        ))}
      </ol>
      <ol className={`rhythm ${show(step, 4)}`} aria-label="今天的节奏">
        {RHYTHM.map((item, i) => <li key={item}><span>{item}</span>{i < RHYTHM.length - 1 && <i aria-hidden>→</i>}</li>)}
      </ol>
    </Frame>
  );
}

/* ───────────── 3 · read：三行改前 / 改后 ───────────── */

/** The words that changed on each of the three lines. */
const OLD_MARKS = [["小飞"], ["photo.jpg", "小飞的照片"], ['HTML">我在看的 HTML 入门资料']];
const NEW_MARKS = [["你好，我是小飞"], ["cat.jpg", "我家的猫"], ['CSS">下一步要学的 CSS 资料']];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, THREE_EDITS.length);
  const before = commentedFirstPage.split("\n");
  const after = editedFirstPage.split("\n");
  return (
    <Frame slideId="read" eyebrow="讲解" title="三行改前、改后" tone="night">
      <div className="diff-rows">
        {THREE_EDITS.map((edit, i) => (
          <div key={edit.line} className={`diff-row ${turn === i ? "on" : ""} ${lift(step, i + 1, "rise")}`}>
            <span className="diff-no">第 {edit.line} 行</span>
            <code className="diff-old"><b>改前</b><Highlighted text={before[edit.line - 1].trim()} marks={OLD_MARKS[i]} on /></code>
            <code className="diff-new"><b>改后</b><Highlighted text={after[edit.line - 1].trim()} marks={NEW_MARKS[i]} on /></code>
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
          practiceId="no-https"
          question={inLang("链接改成右边这样，一点，浏览器说找不到文件。为什么？", "You changed the link as shown on the right. Clicking it says the file cannot be found. Why?")}
          options={[
            { label: inLang("MDN 网站关门了", "The MDN site is down"), outcome: "wrong:site" },
            { label: inLang("网址前面漏了 https://", "The address is missing https:// at the front"), outcome: "correct" },
            { label: inLang("链接文字写了中文", "The link text is in Chinese"), outcome: "wrong:text" }
          ]}
          rightNote="对：没有 https://，浏览器去你的文件夹里找文件了"
          retryNote="想一想：网址的开头，是不是少了点什么？"
        />
        <div className="check-art rise">
          <code className="code-card">{NO_HTTPS_LINE}</code>
          <BrowserWindow tab="developer.mozilla.org" address="my-first-page/developer.mozilla.org/zh-CN/docs/Web/CSS" tilt="right">
            <FileNotFound />
          </BrowserWindow>
          <p className="art-caption">点了链接以后，看到的是这样</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：第 8、10、11 行依次改，右边跟着变 ───────────── */

const DEMO_FOCUS = [8, 10, 11];

function DemoSlide() {
  const step = useStep("demo");
  const shownStage = Math.min(Math.max(step, 0), 3);
  const compare = step >= 4;
  const focus = step >= 1 && step <= 3 ? DEMO_FOCUS[step - 1] : null;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一处一处改，改完就刷新" compact>
      <div className="demo wide">
        <div className="editor">
          <div className="editor-bar">
            <span>index.html · 第 7–13 行</span>
            <span className={`run-pill ${shownStage > 0 ? "on" : ""}`}>{shownStage > 0 ? `已改 ${shownStage} 处，已保存` : "还没改"}</span>
          </div>
          <CodeLines code={STAGES[shownStage]} from={7} to={13} hot={DEMO_FOCUS.slice(0, shownStage)} focus={focus} label="老师正在改的 index.html" className="in-editor wrap-lines" />
        </div>
        <div className="demo-right">
          {compare ? (
            <div className="compare">
              <div><span className="task-label">改前</span><BrowserWindow tab="小飞" address="index.html"><RenderedPage html={BEFORE} title="改前" zoom={0.45} /></BrowserWindow></div>
              <div><span className="task-label">改后</span><BrowserWindow tab="小飞" address="index.html"><RenderedPage html={AFTER} title="改后" zoom={0.45} /></BrowserWindow></div>
            </div>
          ) : (
            <>
              <span className="task-label">刷新浏览器</span>
              <BrowserWindow tab="小飞" address="index.html">
                <RenderedPage html={inFolder(STAGES[shownStage], FOLDER_PICTURES)} title="老师改到这一步的网页" zoom={1.15} />
              </BrowserWindow>
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上亲手改三处，程序检查 ───────────── */

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "heading", text: "第 8 行：标题换成一句招呼" },
  { id: "image", text: "第 10 行：换成新照片，不是裂图" },
  { id: "link", text: "第 11 行：链接打开 MDN 的 CSS 页面" },
  { id: "comments", text: "改过的那一行，注释也改对了" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-edits");
  const [code, setCode] = useState(commentedFirstPage);
  const [result, setResult] = useState<Inspection | null>(null);
  const [mine, setMine] = useState<{ name: string; url: string } | null>(null);
  const [before, setBefore] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(editedFirstPage);
    setBefore(false);
  }, [revealed, outcome]);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine.url); }, [mine]);

  const folder: Folder = useMemo(() => ({ ...FOLDER_PICTURES, ...(mine ? { [mine.name]: mine.url } : {}) }), [mine]);
  const check = () => {
    const next = inspectEdits(code, Object.keys(folder));
    setResult(next);
    if (next.kind === "not-html") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : result?.kind !== "html" ? "" : result.passed.includes(id) ? "ticked" : "missed");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "三处都改好了，是你亲手改的" };
  else if (revealed) note = { tone: "right", text: "编辑器里是改好的文件，看第 8、10、11 行" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "编辑器里不像网页代码了，按 Ctrl+Z（Mac 按 Cmd+Z）退回去" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="就在这一页，亲手改 3 处" compact>
      <div className="practice lab">
        <div className="stack">
          <span className="task-label">day03-three-edits.txt</span>
          <ol className="edits">
            {THREE_EDITS.map((edit) => <li key={edit.line}><b>第 {edit.line} 行 {edit.what}</b>{edit.how}</li>)}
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
            <span className="task-label">my-first-page 文件夹</span>
            <span className="file-chip doc">index.html</span>
            {Object.entries(folder).map(([name, url]) => <span key={name} className="file-chip"><img src={url} alt="" />{name}</span>)}
            <label className="pick-btn">放进我的照片
              <input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setMine({ name: file.name, url: URL.createObjectURL(file) }); }} />
            </label>
          </div>
          <div className="lab-row">
            <CodeEditor value={code} onChange={setCode} disabled={done} label="index.html"
              tools={<button type="button" className={`mini-btn ${before ? "" : "ghost"}`} onClick={() => setBefore((b) => !b)}>{before ? "看改后" : "看改前"}</button>} />
            <div className="live">
              <BrowserWindow tab={before ? "改前" : "小飞"} address="index.html">
                <RenderedPage html={inFolder(before ? commentedFirstPage : code, folder)} title={before ? "改前的网页" : "你改的网页"} />
              </BrowserWindow>
            </div>
          </div>
          <div className="check-row">
            <span className="hint">改了就会重画右边的网页，像保存后刷新一样</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种不对的样子 ───────────── */

const CAPITALS = inFolder(editedFirstPage.replace('src="cat.jpg"', 'src="cat.JPG"'), FOLDER_PICTURES);

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="改完不对？先查这三样" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">新照片是裂图</span>
          <div className="fix-art">
            <BrowserWindow tab="小飞" address="index.html">
              <RenderedPage html={CAPITALS} title="src 写成 cat.JPG 的页面" zoom={0.75} />
            </BrowserWindow>
          </div>
          <p><b>名字差了大小写</b>src 写 cat.JPG，文件叫 cat.jpg：在网上是两个文件，统一用小写</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">链接打不开</span>
          <div className="fix-art">
            <BrowserWindow tab="developer.mozilla.org" address="my-first-page/developer.mozilla.org/…">
              <FileNotFound small />
            </BrowserWindow>
          </div>
          <p><b>网址漏了 https://</b>去别的网站，网址从 https:// 开始写</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">后面一片乱</span>
          <div className="fix-art keys"><kbd>Ctrl+Z</kbd><span>或</span><kbd>Cmd+Z</kbd></div>
          <p><b>多删了一个引号或尖括号</b>先撤销退回去，只选中要改的那几个字再改</p>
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
