import { useMemo, useState } from "react";

import narration from "../narration/script.json";
import { DRAFT_SVG } from "./draftSvg";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, asset, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 3). */

const ASK =
  "下面是一张完整的 SVG 初稿。请只把四个人改成两个人，保留餐桌、食物、画布尺寸、颜色和左侧留白。请返回完整 SVG，不要省略代码，也不要添加脚本、外部图片或文字。\n\n【在这里粘贴完整初稿】";
const ASK_KEY_LINES = ["请只把四个人改成两个人，保留餐桌、食物、画布尺寸、颜色和左侧留白", "请返回完整 SVG，不要省略代码"];

function Cover({ guests, caption }: { guests: 2 | 4; caption?: string }) {
  return (
    <figure className="cover">
      <img src={asset(`images/cover-${guests}.svg`)} alt={guests === 4 ? "初稿：餐桌边四个人，左边留白" : "改后：餐桌边两个人，餐桌、食物和左边留白不变"} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Shows what the learner pasted back as a picture. Rendered through <img>, so nothing in it can run. */
function SvgPreview() {
  const [code, setCode] = useState("");
  const src = useMemo(() => {
    const start = code.indexOf("<svg");
    const end = code.lastIndexOf("</svg>");
    if (start < 0 || end < start) return null;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(code.slice(start, end + 6))}`;
  }, [code]);
  return (
    <div className="preview-box">
      <span className="task-label">③ 把 AI 返回的 SVG 贴进来看图</span>
      <div className="preview-row">
        <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder="从 <svg 开始，到 </svg> 结束" spellCheck={false} aria-label="粘贴 SVG" />
        <div className="preview-pane">{src ? <img src={src} alt="你贴进来的图片" /> : <span>{code.trim() ? "还不是完整的 SVG" : "贴进来后在这里看图"}</span>}</div>
      </div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">改一张聚餐邀请图</h1>
          <p className="lead">说清楚要改哪一处、保留什么，拿到能打开的图，再对照两版检查有没有多改。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>在你自己的 AI 里做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>两版邀请图，只改了人数</strong>
          <div className="cover-pair"><Cover guests={4} caption="初稿 · 四个人" /><Cover guests={2} caption="改后 · 两个人" /></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="改哪里，留什么，都要说">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">要改的</span>
          <p>只改一处：把四个人改成两个人。</p>
        </article>
        <article className={`role wash-mint ${show(step, 2)}`}>
          <span className="role-who">要留的</span>
          <p>餐桌、食物、颜色、画布尺寸，还有左边那块空白。</p>
          <div className="unknowns"><span>只说“再好看一点”：AI 会按它自己的审美改</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look ───────────── */

function LookSlide() {
  const step = useStep("look");
  return (
    <Frame slideId="look" eyebrow="讲解 · 第一步" title="先看清图里有什么">
      <div className="split">
        <Cover guests={4} caption="初稿 · 桌边四个人，左边留白放标题" />
        <div className={show(step, 1)}><Cover guests={2} caption="改后 · 两个人，其余都没动" /></div>
      </div>
      <p className={`data-note ${show(step, 2)}`}>图里画两个人是构图；真来吃饭的，还是那六位。</p>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-request"
          question={inLang("你只想把四个人改成两个人，哪句要求最好？", "You only want two people instead of four. Which request works best?")}
          options={[
            { label: inLang("再好看一点。", "Make it look better."), outcome: "wrong:vague" },
            { label: inLang("把四个人改成两个人，餐桌、食物、颜色和左边留白都不变。", "Change the four people to two. Keep the table, food, colours and the empty left side."), outcome: "correct" },
            { label: inLang("整张图重画，画两个人。", "Redraw the whole picture with two people."), outcome: "other" }
          ]}
          rightNote="改哪里、留什么，都说清楚了"
          retryNote="想一想：这句话有没有说哪些不许动？"
        />
        <Cover guests={4} caption="初稿" />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把初稿交给 AI">
      <div className="split">
        <div className="stack">
          <div className="svg-explain">
            <span className="task-label">SVG 是用文字描述的图片</span>
            <pre className="svg-snippet" lang="en">{DRAFT_SVG.split("\n").slice(0, 5).join("\n")}{"\n…"}</pre>
          </div>
        </div>
        <div className={`chat ${show(step, 1)}`}>
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 2 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 1 ? "caret" : "caret off"} />
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "partial", text: "AI 返回了完整的 SVG，从 <svg 到 </svg>，中间没有省略号" },
  { id: "count", text: "图里是两个人" },
  { id: "changed-more", text: "餐桌、食物、颜色和左边留白都没变" },
  { id: "not-saved", text: "两版都下载了，写下一句改了什么" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("cover-edit");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做 · 在你自己的 AI 里">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>复制 ① 和 ②，一起发给你的 AI；把它返回的 SVG 贴进 ③ 看图，再对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="cover-edit" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的两版，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="cover-pair"><Cover guests={4} caption="初稿" /><Cover guests={2} caption="改后" /></div>
          ) : (
            <>
              <CopyBox label="① 要求" text={ASK.replace("\n\n【在这里粘贴完整初稿】", "")} />
              <div className="clamp"><CopyBox label="② 初稿 SVG（复制全部）" text={DRAFT_SVG} /></div>
              <SvgPreview />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const kept = ["餐桌", "食物", "颜色", "左边留白"];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="对照两版，看有没有多改">
      <div className="split">
        <div className="cover-pair"><Cover guests={4} caption="初稿" /><Cover guests={2} caption="改后" /></div>
        <div className="stack">
          <div className="fixes"><p><b>变了</b>人数：四个 → 两个</p></div>
          <div className={`kept-list ${show(step, 1)}`}>
            {kept.map((item) => <span key={item}>✓ {item}</span>)}
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">标题别画进图里</span>
            <p>让 AI 留白，标题以后用文字加，不然常会出现看不清的字。</p>
          </div>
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：让 AI 把留白挪到右边，两个人、餐桌和食物都不动。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
