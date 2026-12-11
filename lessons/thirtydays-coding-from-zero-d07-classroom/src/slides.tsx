import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { ASK, CHECK_ORDER, type Check, type Inspection, PAIRS, REFERENCE_HTML, SECTION_IDS, inspectHomepage } from "./day7";
import { CodeView, LEARNER_PHOTO, LivePage, pageDoc } from "./homekit";
import { DAY7_CSS, DAY7_HTML } from "./homepageCode";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

const PAGE = pageDoc(DAY7_HTML, { css: DAY7_CSS });

/* ───────────── 1 · welcome：深色 3D 封面，中间是今天的成品 ───────────── */

const ORBIT = [
  { text: "<section>", code: true },
  { text: "id=\"about\"", code: true },
  { text: "关于我" },
  { text: "href=\"#work\"", code: true },
  { text: "联系我" },
  { text: "style.css", code: true }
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
            <BrowserWindow tab="小飞的个人主页" address="homepage/index.html" tilt="right">
              <LivePage html={PAGE} device={1000} width={618} height={308} title="今天的成品：三块结构的个人主页" />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">搭出三块<br />结构的网页</h1>
        <p className="lead cover-in">把昨天的草稿变成 index.html：名字和导航在上，下面关于我、做过的事、联系我三块，点导航就跳过去。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">准备三样，放进 homepage 文件夹</span>
          <p><b>草稿</b>第 6 天写好的 homepage-draft.md</p>
          <p><b>照片</b>一张你自己的照片，改名 photo.jpg</p>
          <p><b>样式</b>今天下载的 style.css，不用改</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞的个人主页" address="homepage/index.html">
            <LivePage html={PAGE} device={560} width={480} height={236} title="今天的成品：三块结构的个人主页" />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：页头 + 三块，一层层抬起来 ───────────── */

const BLOCKS = [
  { tag: "<header>", name: "页头", text: "小飞", nav: true },
  { tag: "<section id=\"about\">", name: "一块内容", text: "关于我" },
  { tag: "<section id=\"work\">", name: "一块内容", text: "做过的事" },
  { tag: "<section id=\"contact\">", name: "一块内容", text: "联系我" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一个网页，分块来搭">
      <div className="idea-split">
        <ol className="exploded" aria-label="主页拆开的四块">
          {BLOCKS.map((block, i) => (
            <li key={block.tag} className={`layer ${i === 0 ? "layer-head" : ""} ${lift(step, i === 0 ? 1 : 2)}`}>
              <span className="layer-text">{block.text}</span>
              {block.nav && <span className="layer-nav"><i>关于我</i><i>做过的事</i><i>联系我</i></span>}
              {!block.nav && <span className="layer-h2">h2 小标题 + 正文</span>}
              <code className={`layer-tag ${i > 0 ? show(step, 3) : ""}`}>{i === 0 || step >= 3 ? block.tag : "<section>"}</code>
            </li>
          ))}
        </ol>
        <div className="idea-notes">
          <article className={`note-card wash-sky ${lift(step, 1)}`}><b>页头 header</b><p>放你的名字（h1）和一排导航链接（nav）</p></article>
          <article className={`note-card wash-mint ${lift(step, 2)}`}><b>section：一块内容</b><p>每块先放 h2 小标题，再放正文。今天三块</p></article>
          <article className={`note-card wash-sunshine ${lift(step, 3)}`}><b>id：这块的名字</b><p>about、work、contact。导航靠名字找到它</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：导航的 # 对着 section 的 id ───────────── */

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, SECTION_IDS.length);
  const id = turn === null ? null : SECTION_IDS[turn];
  const overlay = id ? `#${id}{outline:5px solid #ffd43b;outline-offset:-5px;border-radius:12px;background:#fff7d1}` : "";
  return (
    <Frame slideId="read" eyebrow="讲解" title="导航的 #，对着 section 的 id" tone="night">
      <div className="read">
        <CodeView code={DAY7_HTML} show={[[10, 17], [19, 19], [26, 26], [34, 34]]} marked={[13, 14, 15]} focus={id ? [...PAIRS[id]] : []} label="index.html 里要紧的几行" className="code-compact" />
        <div className="read-right">
          <BrowserWindow tab="小飞的个人主页" address={id ? `index.html#${id}` : "index.html"} tilt="left">
            <LivePage html={PAGE} device={820} width={668} height={350} anchor={id ?? ""} overlayCss={overlay} title="index.html 在浏览器里的样子" />
          </BrowserWindow>
          <p className={`focus-note ${id ? "on" : ""}`}>{id ? `第 ${PAIRS[id][0]} 行 href="#${id}" → 第 ${PAIRS[id][1]} 行 id="${id}"` : "黄色三行是导航里的三个链接"}</p>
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
          practiceId="nav-case"
          question={inLang("页面够长，点「联系我」还是不跳。右边两行代码，问题出在哪？", "The page is long enough, but clicking Contact still does not jump. What is wrong with the two lines on the right?")}
          options={[
            { label: inLang("# 后面的 Contact 和 id 的 contact 大小写不一样", "Contact after # and the id contact differ in capitals"), outcome: "correct" },
            { label: inLang("section 应该用 class，不该用 id", "The section should use class, not id"), outcome: "wrong:class" },
            { label: inLang("要先写 JavaScript 才能跳", "It needs JavaScript before it can jump"), outcome: "wrong:js" }
          ]}
          rightNote="对：# 后面的字要和 id 一模一样，统一用小写"
          retryNote="把两个词一个字母一个字母地对一下"
        />
        <div className="check-art rise">
          <div className="snippet-card">
            <span className="task-label">nav 里</span>
            <code className="snippet">{"<a href=\"#"}<mark>C</mark>{"ontact\">联系我</a>"}</code>
            <span className="task-label">main 里</span>
            <code className="snippet">{"<section id=\"contact\">"}</code>
          </div>
          <p className="art-caption">点了「联系我」，页面一动不动</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → 粘进编辑器 → 存好 → 打开、点联系我 ───────────── */

const DEMO_ASK = ASK.replace("（把你的草稿贴在这里）", "（后面贴上小飞的草稿：关于我、做过的三件事、邮箱）");

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(DAY7_HTML, step === 1, step >= 2);
  const shown = (step >= 2 ? DAY7_HTML : typed).split("\n");
  const tail = shown.slice(-9).join("\n");
  const opened = step >= 3;
  const jumped = step >= 4;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="从草稿到三块网页" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求</span></div>
            <p className="chat-text small"><Highlighted text={DEMO_ASK} marks={["id 分别是 about、work、contact", "文字一个字都不要改"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② 文本编辑器 · {step >= 2 ? `共 ${DAY7_HTML.split("\n").length - 1} 行` : "正在粘贴"}</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已存为 homepage/index.html" : "未保存"}</span>
            </div>
            <pre className="editor-code short">{tail}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 2)}`}>
          <span className="task-label">③ 双击打开{jumped ? "，点「联系我」" : ""}</span>
          <BrowserWindow tab={opened ? "小飞的个人主页" : "新标签页"} address={opened ? (jumped ? "index.html#contact" : "index.html") : ""}>
            {opened
              ? <LivePage html={PAGE} device={900} width={668} height={440} anchor={jumped ? "contact" : ""} title="老师的主页在浏览器里" />
              : <p className="browser-empty">存好以后双击，就在这里打开</p>}
          </BrowserWindow>
          <ul className="folder-row">
            {["index.html", "style.css", "photo.jpg"].map((name) => <li key={name} className={opened ? "on" : ""}>{name}</li>)}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：程序检查贴回来的 index.html + 自己确认在浏览器里打开 ───────────── */

const CHECKS: { id: Check | "open"; text: string }[] = [
  { id: "sections", text: "三个 section，id 是 about、work、contact，各有 h2 小标题" },
  { id: "nav", text: "导航链接 #about、#work、#contact，和 id 一字不差" },
  { id: "css", text: "head 里用 link 引用了 style.css" },
  { id: "list", text: "做过的事用 ul 列出 3 条" },
  { id: "open", text: "在你的浏览器里打开：有颜色和照片，点「联系我」会跳" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-sections");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Inspection | null>(null);
  const [opened, setOpened] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result?.kind === "html" && result.passed.length === CHECK_ORDER.length;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(REFERENCE_HTML);
    setResult(inspectHomepage(REFERENCE_HTML));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectHomepage(code);
    setResult(next);
    if (next.kind === "not-html") submit("error");
    else if (next.kind === "html") {
      if (next.failed) submit(`wrong:${next.failed}`);
      else if (opened) submit("correct");
    }
  };
  const confirmOpened = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) submit("wrong:open");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: Check | "open") => {
    if (done) return "ticked";
    if (id === "open") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (result?.kind !== "html") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const found = (id: Check | "open") => (id !== "open" && result?.kind === "html" && !revealed ? result.found[id] : "");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "五条都过了：你的主页有了三块骨架" };
  else if (revealed) note = { tone: "right", text: "右边是做好的样子，文字换成你草稿里的" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把 AI 给的整段代码贴进右边的框" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!DOCTYPE 复制到 </html>" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (opened === false) note = { tone: "wrong", text: "按老师说的查文件夹和文件名，好了再点「做到了」" };
  else if (allPassed && !opened) note = { tone: "right", text: "前四条都对了。最后一条在你的浏览器里确认" };

  const preview = code.trim() ? pageDoc(code, { css: DAY7_CSS, photo: LEARNER_PHOTO }) : "";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="做出你的三块主页" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>style.css 和你的照片放进 <code>homepage</code>，照片改名 <code>photo.jpg</code></li>
            <li>复制 ① 的要求，后面贴上你的草稿，发给 AI</li>
            <li>代码存成 <code>homepage/index.html</code>，双击打开</li>
            <li>把代码贴进 ②，点「检查」</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = found(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "open" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirmOpened(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirmOpened(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 要求：最后贴上你的草稿" text={ASK} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回你的 index.html</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <div className="paste-row">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 <!DOCTYPE html> 开始\n到 </html> 结束"} spellCheck={false} aria-label="粘贴你的 index.html 代码" disabled={done} />
              <div className="paste-preview">
                {preview ? <LivePage html={preview} device={720} width={348} height={298} title="你的主页套上今天的 style.css" /> : <span>贴进来后，这里套上 style.css 显示</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种打开不对的样子 ───────────── */

const BROKEN_PHOTO = "data:image/jpeg;base64,AAAA";

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="打开不对？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">黑白一长串字</span>
          <div className="fix-art">
            <LivePage html={pageDoc(DAY7_HTML, { css: "" })} device={900} width={400} height={190} title="没接上 style.css 的样子" />
          </div>
          <p><b>style.css 没接上</b>和 index.html 放同一个文件夹；link 里只写 style.css</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">照片是裂图</span>
          <div className="fix-art">
            <LivePage html={pageDoc(DAY7_HTML, { css: DAY7_CSS, photo: BROKEN_PHOTO })} device={900} width={400} height={190} title="照片名字对不上的样子" />
          </div>
          <p><b>名字差了一点</b>src 和照片真实文件名一模一样；照片是 .png 就写 photo.png</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">点导航不跳</span>
          <div className="fix-art pair">
            <code>href="#<mark>C</mark>ontact"</code>
            <code>id="contact"</code>
          </div>
          <p><b>先把窗口拉矮再点</b>还不跳，就对比 href 和 id 的拼写和大小写</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>最后一步</b>对着草稿读页面上的每句话，不一样就在 index.html 里改字，Ctrl+S（Mac 是 Cmd+S）保存，再刷新浏览器
      </p>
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
