import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { ASK, CHECK_ORDER, type Check, type Inspection, inspectCards, withWork } from "./day9";
import { CodeView, LEARNER_PHOTO, LivePage, PhoneFrame, pageDoc } from "./homekit";
import { DAY9_CSS, DAY9_HTML } from "./homepageCode";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

const PAGE = pageDoc(DAY9_HTML, { css: DAY9_CSS });
/** The finished Work section (lines 26–45 of today's index.html). */
const WORK = DAY9_HTML.slice(DAY9_HTML.indexOf("<section id=\"work\">"), DAY9_HTML.indexOf("</section>", DAY9_HTML.indexOf("<section id=\"work\">")) + "</section>".length);

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: ".card", code: true },
  { text: "<article>", code: true },
  { text: "div.cards", code: true },
  { text: "first-page.html", code: true },
  { text: "375", code: true },
  { text: "1440", code: true }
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
            <BrowserWindow tab="小飞的个人主页" address="index.html#work" tilt="right">
              <LivePage html={PAGE} device={1000} width={560} height={330} anchor="work" title="主页上的三张作品卡片" />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">加上 3 张<br />作品卡片</h1>
        <p className="lead cover-in">把“做过的事”从一串列表改成 3 张一样样式的卡片：标题、一句话说明、一个链接位，第 3 张留给记账小工具。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>主页</b>第 8 天的 homepage 文件夹</p>
          <p><b>第一个网页</b>第 5 天的 my-first-page 文件夹</p>
          <p><b>样式</b>今天下载的 style.css</p>
        </div>
        <div className="cover-result-phone">
          <PhoneFrame>
            <LivePage html={PAGE} device={375} width={200} height={300} anchor="work" title="375 宽度下的三张卡片" />
          </PhoneFrame>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一个样式名管三张 ───────────── */

const ONE_CHANGE = ".card{border:3px solid #ff7a66 !important;border-radius:28px !important}";

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一组同样的东西，用一个样式名">
      <div className="split cards-idea">
        <div className={`cards-live ${lift(step, 1)}`}>
          <BrowserWindow tab="小飞的个人主页" address="宽度 1000">
            <LivePage html={PAGE} device={1000} width={760} height={330} anchor="work"
              overlayCss={step >= 3 ? ONE_CHANGE : step >= 2 ? ".card{outline:4px solid #ffd43b;outline-offset:3px}" : ""}
              title="三张卡片共用 card 这一个样式" />
          </BrowserWindow>
          <p className="art-caption">{step >= 3 ? "只改了 .card 这一条：三张一起换了边框和圆角" : "商品、文章、课程，一组同样的东西大多摆成卡片"}</p>
        </div>
        <div className="stack">
          <div className={`snippet-card ${lift(step, 2)}`}>
            <span className="task-label">style.css 里只写一次</span>
            <code className="snippet">{".card {\n  background: #ffffff;\n  "}{step >= 3 ? <mark>border: 3px solid …;</mark> : "border: 1px solid #e5e2d8;"}{"\n  "}{step >= 3 ? <mark>border-radius: 28px;</mark> : "border-radius: 16px;"}{"\n  padding: 16px;\n}"}</code>
          </div>
          <div className={`note-card wash-sunshine ${lift(step, 3)}`}>
            <span className="task-label">改一处</span>
            <p>三张都叫 card，改这一条，三张一起变。</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：div.cards 装三个 article ───────────── */

const PARTS = [
  { lines: [28, 29, 44], target: ".cards", note: "外面一个 div.cards 管怎么排，里面三个 article.card" },
  { lines: [32], target: ".card:nth-child(1) .card-link", note: "第 1 张：<a> 链接到 first-page.html" },
  { lines: [37], target: ".card:nth-child(2) .card-link", note: "第 2 张没有网址：<span> 只是一行字，点不了" },
  { lines: [42], target: ".card:nth-child(3) .card-link", note: "第 3 张还没上线：先写“第 26 天上线”" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, PARTS.length);
  const part = turn === null ? null : PARTS[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="卡片的骨架：一个 div 装三个 article" tone="night" compact>
      <div className="read read-css read-wide">
        <CodeView code={DAY9_HTML} show={[[26, 45]]} marked={[28, 29, 34, 39]} focus={part ? part.lines : []} label="index.html · 做过的事" className="code-compact code-small" />
        <div className="read-right">
          <BrowserWindow tab="小飞的个人主页" address="宽度 1000">
            <LivePage html={PAGE} device={1000} width={470} height={300} anchor="work"
              overlayCss={part ? `${part.target}{outline:4px solid #ffd43b;outline-offset:3px;border-radius:8px}` : ""}
              title="三张卡片，对应的地方亮起来" />
          </BrowserWindow>
          <p className={`focus-note ${part ? "on" : ""}`}>{part ? part.note : "黄色几行：一个 div.cards 和三个 article.card"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：哪张光秃秃 ───────────── */

const ODD = pageDoc(DAY9_HTML.replace("<article class=\"card\">\n          <h3>全家一周晚饭表", "<article class=\"crad\">\n          <h3>全家一周晚饭表"), { css: DAY9_CSS });

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="odd-card"
          question={inLang("三张卡有一张没边框、间距也不一样。最可能是哪里出了问题？", "One of the three cards has no border and different spacing. What is most likely wrong?")}
          options={[
            { label: inLang("这张卡的 class 拼写", "That card's class spelling"), outcome: "correct" },
            { label: inLang("style.css 坏了", "style.css is broken"), outcome: "wrong:css" },
            { label: inLang("这张卡的字太多", "That card has too much text"), outcome: "wrong:text" }
          ]}
          rightNote="对：class 拼成了 crad，.card 那条规则套不上"
          retryNote="另外两张是好的，问题只在这一张身上"
        />
        <div className="check-art rise">
          <BrowserWindow tab="小飞的个人主页" address="宽度 1000">
            <LivePage html={ODD} device={1000} width={620} height={300} anchor="work" title="中间那张卡没有边框" />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const DEMO_ASK = ASK.replace("（把你的 <section id=\"work\"> 整段贴在这里）", "（后面贴上 <section id=\"work\"> 整段）");

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(WORK, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="列表换成三张卡片" compact>
      <div className="demo">
        <div className="stack">
          <ul className="folder-row tight">
            <li>index.html</li>
            <li>style.css</li>
            <li>photo.jpg</li>
            <li className="on">first-page.html</li>
            <li className="on">cat.jpg</li>
          </ul>
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求</span></div>
            <p className="chat-text small"><Highlighted text={DEMO_ASK} marks={["3 张都用同一个 class"]} on={step >= 1} /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② 替换整个 section id="work"</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已保存" : "AI 正在写"}</span>
            </div>
            <pre className="editor-code short shorter">{(step >= 2 ? WORK : typed).split("\n").slice(-7).join("\n")}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className="demo-right">
          <span className="task-label">③ 保存、刷新</span>
          <div className="device-row">
            <div className={`desk ${lift(step, 2)}`}>
              <BrowserWindow tab="小飞的个人主页" address="宽度 1440">
                <LivePage html={PAGE} device={1440} width={430} height={250} anchor="work" title="1440 宽度下三张卡排成一行" />
              </BrowserWindow>
            </div>
            <div className={lift(step, 3)}>
              <PhoneFrame label="375">
                <LivePage html={PAGE} device={375} width={180} height={360} anchor="work" title="375 宽度下三张卡上下排" />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS: { id: Check | "open"; text: string }[] = [
  { id: "three", text: "一个 div.cards 里正好 3 个 article" },
  { id: "same", text: "3 个 article 的 class 都是 card" },
  { id: "parts", text: "每张都有 h3 标题、p 说明和 card-link 链接位" },
  { id: "links", text: "第 1 张链到 first-page.html，第 3 张写着第 26 天上线" },
  { id: "open", text: "在你电脑上点第 1 张：打开了第一个网页，猫的图片正常" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("project-cards");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Inspection>(null);
  const [checked, setChecked] = useState(false);
  const [opened, setOpened] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const failed = result ? CHECK_ORDER.find((k) => !result.ok[k]) ?? null : null;
  const programOk = Boolean(result) && failed === null;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(WORK);
    setResult(inspectCards(WORK));
    setChecked(true);
  }, [revealed, outcome]);

  const check = () => {
    const found = inspectCards(code);
    setChecked(true);
    setResult(found);
    if (!found) { submit("error"); return; }
    const bad = CHECK_ORDER.find((k) => !found.ok[k]);
    if (bad) submit(`wrong:${bad}`);
    else if (opened) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) submit("wrong:open");
    else if (programOk) submit("correct");
  };

  const stateOf = (id: Check | "open") => {
    if (done) return "ticked";
    if (id === "open") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (!result) return "";
    return result.ok[id] ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "五条都过了：三张卡整整齐齐" };
  else if (revealed) note = { tone: "right", text: "右边是做好的那一块，三张卡用同一个 card" };
  else if (checked && !result) note = { tone: "wrong", text: "没找到卡片。把 section id=\"work\" 那一整块贴进来" };
  else if (failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (opened === false) note = { tone: "wrong", text: "把 first-page.html 和 cat.jpg 放进 homepage，名字不改" };
  else if (programOk && !opened) note = { tone: "right", text: "前四条都对了。在你电脑上点开第 1 张，再确认最后一条" };

  const preview = result ? pageDoc(withWork(result.section), { css: DAY9_CSS, photo: LEARNER_PHOTO }) : "";

  return (
    <Frame slideId="practice" eyebrow="你来做" title="把做过的事换成三张卡片" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>把 <code>first-page.html</code>、<code>cat.jpg</code> 放进 homepage，换上今天的 <code>style.css</code></li>
            <li>复制 ① 的要求，后面贴上你的 <code>{"<section id=\"work\">"}</code>，发给 AI</li>
            <li>用 AI 给的整块替换，保存、刷新</li>
            <li>把这一块贴进 ②，点「检查」</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = item.id !== "open" && result && !done ? result.found[item.id] : "";
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "open" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 要求：最后贴上你的做过的事" text={ASK} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回 section id="work"</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <div className="paste-row devices">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 <section id=\"work\"> 开始\n到它的 </section> 结束"} spellCheck={false} aria-label="粘贴你的 section" disabled={done} />
              <div className="paste-devices">
                {result ? (
                  <>
                    <PhoneFrame label="375">
                      <LivePage html={preview} device={375} width={128} height={236} anchor="work" title="你的卡片在 375 宽度下" />
                    </PhoneFrame>
                    <div className="desk-mini">
                      <span className="device-label">1440</span>
                      <LivePage html={preview} device={1440} width={200} height={150} anchor="work" title="你的卡片在 1440 宽度下" />
                    </div>
                  </>
                ) : <span>点「检查」后，这里用今天的样式在 375 和 1440 下排一遍你的卡片</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const SWALLOWED = pageDoc(DAY9_HTML.replace(/<\/div>\n    <\/section>\n    <section id="contact">[\s\S]*?<\/section>/, "</div>\n    </section>"), { css: DAY9_CSS });

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="卡片不对？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">某一张样子不同</span>
          <div className="fix-art">
            <LivePage html={ODD} device={1000} width={390} height={190} anchor="work" title="中间那张卡没边框" />
          </div>
          <p><b>查它的 class</b>拼成了 crad 或 Card，改回 card</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">第 1 张点不开</span>
          <div className="fix-art">
            <ul className="folder-row">
              <li>index.html</li>
              <li>style.css</li>
              <li>photo.jpg</li>
              <li className="missing">first-page.html</li>
              <li className="missing">cat.jpg</li>
            </ul>
          </div>
          <p><b>文件没复制进 homepage</b>链接写哪个名字，就要有哪个文件</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">后半截不见了</span>
          <div className="fix-art">
            <LivePage html={SWALLOWED} device={1000} width={390} height={190} anchor="work" title="联系我那块跟着被删掉了" />
          </div>
          <p><b>多删了一个 section</b>从 section id="work" 选到它对应的结尾</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>最后</b>设备模式里 375 和 1440 各看一遍，比一比三张卡的高矮、边框、圆角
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
