import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { prefersStill, useTurn } from "./components/kit";
import { PracticeLab } from "./components/PracticeLab";
import { CodeLines, LiveTracker, type PlayStep } from "./components/Tracker";
import { CHECK_ORDER, type CheckId, STORAGE_KEY, checkDay, sentenceOk } from "./dayCheck";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show } from "./kit";
import { useStep } from "./lessonContext";
import { AI_REQUEST, FINISHED_JS, INDEX_HTML, STARTER_JS } from "./trackerCode";
import { THREE, add } from "./trackerLab";

const SCROLL = { do: "scroll" as const };
const REFRESH = { do: "refresh" as const };
const DELETE_BUS = { do: "delete" as const, match: "公交" };
const PASTE_NOTE = "（把 app.js 贴在这里）";
const REQUEST_WITH_CODE = AI_REQUEST.replace(PASTE_NOTE, STARTER_JS);
const REQUEST_SHOWN = AI_REQUEST.replace(`\n\n${PASTE_NOTE}`, "").trim();

/** What the finished tracker saves after lunch 32, bus 4.5 and laundry liquid 18.9 (ids are when each was added). */
const SAVED_THREE = {
  [STORAGE_KEY]: JSON.stringify(THREE.map((e, i) => ({ id: i + 1, date: e.date, amount: Number(e.amount), category: e.category, note: e.note })))
};

/* ───────────── 1 · welcome：深色 3D 封面，记过的账刷新后还在 ───────────── */

const ORBIT = [
  { text: "localStorage", code: true },
  { text: "刷新" },
  { text: "expense-entries", code: true },
  { text: "JSON", code: true },
  { text: "还在" },
  { text: "saveEntries()", code: true }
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
          <div className={`cover-result tall float ${step >= 1 ? "lit" : ""}`}>
            <LiveTracker html={INDEX_HTML} js={FINISHED_JS} storage={SAVED_THREE} play={[SCROLL]} zoom={0.62} tilt="right" address="expense-tracker/index.html · 刚刷新" />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">刷新页面后<br />数据还在</h1>
        <p className="lead cover-in">把记录存进浏览器的 local storage（本地存储）：刷新、关掉再打开，记过的账都还在。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>app.js</b>第 18 天做好的那份；index.html 不用改</p>
          <p><b>浏览器</b>先用 Chrome 或 Edge</p>
          <p><b>AI 助手</b>你平时用的那个就行</p>
        </div>
        <div className="cover-result-phone">
          <LiveTracker html={INDEX_HTML} js={FINISHED_JS} storage={SAVED_THREE} play={[SCROLL]} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：存 → 刷新 → 读，三张卡轮流抬起 ───────────── */

function Drawer({ empty }: { empty?: boolean }) {
  return (
    <div className="drawer-art" aria-hidden>
      <span className="drawer-label">local storage</span>
      <p><b>expense-entries</b><code>{empty ? "（还没存）" : '[{"amount":32,"note":"午饭"…'}</code></p>
    </div>
  );
}

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step >= 1 ? step : 0, 3);
  const cards = [
    { verb: "存", title: "新增、删除后存一次", note: "把整个列表变成一串文字，放进名字叫 expense-entries 的格子", art: <Drawer /> },
    { verb: "刷新", title: "页面重新打开", note: "页面里的列表清空了，抽屉里那串文字还在", art: <div className="refresh-art"><span>F5</span><Drawer /></div> },
    { verb: "读", title: "打开时先读出来", note: "拿出那串文字，变回列表，再画到页面上", art: <div className="sum-art"><span>[ 午饭 32 ]</span><span>[ 公交 4.5 ]</span><span>[ 洗衣液 18.9 ]</span></div> }
  ];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="存进浏览器，打开时读出来">
      <ol className="flow">
        {cards.map((card, i) => (
          <li key={card.verb} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div className="flow-art">{card.art}</div>
              <strong className="flow-title"><em>{card.verb}</em>{card.title}</strong>
              <p>{card.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <svg className={`flow-line ${show(step, 3)}`} viewBox="0 0 1456 40" aria-hidden>
        <path d="M240 20 H1216" fill="none" strokeWidth="3" strokeDasharray="10 9">{!prefersStill() && <animate attributeName="stroke-dashoffset" from="38" to="0" dur="1.2s" repeatCount="indefinite" />}</path>
        <path d="M1204 10 L1218 20 L1204 30" fill="none" strokeWidth="3" />
      </svg>
      <p className={`flow-foot ${show(step, 4)}`}>只在这台电脑的这个浏览器里，不上传；换个浏览器，就是另一个空抽屉</p>
    </Frame>
  );
}

/* ───────────── 3 · read：名字、读、存、两处调用 ───────────── */

const PICK = [2, 5, 37, 75, 80, 81, 82, 83, 84, 85, 86, 89, 90];
const FOCUS = [
  { lines: [2], label: "第 2 行", title: "名字：expense-entries", note: "存和读用同一个名字，差一个字母就找不到" },
  { lines: [5, 80, 81, 82, 83, 84, 85, 86], label: "第 5、80–86 行", title: "loadEntries()", note: "一打开就读；存过就用 JSON.parse 变回列表" },
  { lines: [89, 90], label: "第 89–91 行", title: "saveEntries()", note: "JSON.stringify 变成文字，setItem 放进去" },
  { lines: [37, 75], label: "第 37、75 行", title: "两处都要存", note: "新增之后存一次，删除之后也存一次" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS.length);
  const focus = turn === null ? [] : FOCUS[turn].lines;
  return (
    <Frame slideId="read" eyebrow="讲解" title="读和存，四处最要紧" tone="night">
      <div className="read">
        <CodeLines code={FINISHED_JS} pick={PICK} hot={FOCUS.flatMap((f) => f.lines)} focus={focus} label="app.js 里读和存的几行" />
        <ol className="note-cards">
          {FOCUS.map((f, i) => (
            <li key={f.title} className={`note-card ${turn === i ? "on" : ""} ${lift(step, i + 1)}`}>
              <span className="note-lines">{f.label}</span>
              <code>{f.title}</code>
              <p>{f.note}</p>
            </li>
          ))}
        </ol>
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
          practiceId="came-back"
          question={inLang("记了 3 笔，删掉 1 笔。刷新以后，删掉的那笔又回来了。最可能哪里漏了？", "You record 3 entries and delete 1. After a refresh the deleted one is back. What was most likely missed?")}
          options={[
            { label: inLang("删除之后没调用 saveEntries()", "saveEntries() is not called after the delete"), outcome: "correct" },
            { label: inLang("存的名字写错了", "The saved name is misspelled"), outcome: "wrong:key" },
            { label: inLang("浏览器不支持本地存储", "The browser does not support local storage"), outcome: "wrong:browser" }
          ]}
          rightNote="对：删除只改了页面里的列表，没存回去"
          retryNote="想一想：删除之后，有没有把新的列表存回去？"
        />
        <div className="check-art rise">
          <div className="flash-art">
            <div className="flash-frame">
              <span className="flash-row filled">午饭 · 32.00</span>
              <span className="flash-row filled">洗衣液 · 18.90</span>
              <span className="flash-label">删掉公交以后</span>
            </div>
            <span className="flash-arrow" aria-hidden>→</span>
            <div className="flash-frame blank">
              <span className="flash-row filled">午饭 · 32.00</span>
              <span className="flash-row filled">公交 · 4.50</span>
              <span className="flash-row filled">洗衣液 · 18.90</span>
              <span className="flash-label">按一下刷新</span>
            </div>
          </div>
          <p className="art-caption">公交又回来了</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：记三笔 → 刷新 → 删一笔再刷新 → 看抽屉 ───────────── */

const DEMO_STEPS: Record<number, PlayStep[]> = {
  1: [...THREE.map(add), SCROLL],
  2: [...THREE.map(add), REFRESH, SCROLL],
  3: [...THREE.map(add), REFRESH, DELETE_BUS, REFRESH, SCROLL]
};

function DemoSlide() {
  const step = useStep("demo");
  const at = Number.isFinite(step) ? Math.min(step, 3) : 3;
  const notes = ["存好 app.js", "记三笔：55.40", "刷新：三笔都在", "删公交再刷新：50.90"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="记三笔，刷新看看" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI：要求 + app.js</span></div>
            <p className="chat-text small"><Highlighted text={REQUEST_SHOWN} marks={["存的名字叫 expense-entries", "新增和删除之后都要调用 saveEntries"]} on /></p>
          </div>
          <ol className="demo-timeline">
            {notes.map((note, i) => <li key={note} className={i <= at ? (i === at ? "now" : "done") : ""}>{note}</li>)}
          </ol>
        </div>
        <div className="demo-right">
          <span className="task-label">② 右边是真的在跑；下面是 Application 里看到的抽屉</span>
          <LiveTracker html={INDEX_HTML} js={FINISHED_JS} play={DEMO_STEPS[at] ?? [SCROLL]} playKey={`step-${at}`} zoom={0.62} showStorage />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回 app.js，真的刷新，程序替你检查；再写一句话 ───────────── */

const CHECK_TEXT: Record<CheckId, string> = {
  kept: "记午饭 32、公交 4.5、洗衣液 18.9 后刷新，3 笔和 55.40 都在",
  key: "存在 local storage 里，名字叫 expense-entries",
  deleted: "删掉公交再刷新，剩 2 笔、50.90，删掉的没回来"
};

function PracticeSlide() {
  const [sentence, setSentence] = useState("");
  const ok = sentenceOk(sentence);
  return (
    <PracticeLab
      practiceId="keep-entries"
      title="让你的记账工具有记性"
      steps={["复制 ① 的要求（带上了第 18 天的 app.js），发给 AI，把回的完整 app.js 贴进 ②", "在旁边的工具里记几笔，点「刷新页面」试试，再点「检查」"]}
      order={CHECK_ORDER}
      text={CHECK_TEXT}
      check={checkDay}
      html={INDEX_HTML}
      finished={FINISHED_JS}
      placeholder={"// 贴进 AI 回的完整 app.js\n// index.html 不用改，已经放好了"}
      copyLabel="① 要求：复制时自动带上 app.js"
      copyShown={REQUEST_SHOWN}
      copyText={REQUEST_WITH_CODE}
      play={[...THREE.map(add), REFRESH, DELETE_BUS, REFRESH, SCROLL]}
      busyText="正在替你记三笔、刷新、删一笔、再刷新……"
      rightText="都过了：刷新不丢，删掉的也不回来"
      refreshable
      showStorage
      extraId="where"
      extraOk={ok}
      extra={
        <label className={`sentence-box ${sentence ? (ok ? "ticked" : "missed") : ""}`}>
          <span>最后一条：用一句话写下，这些数据存在哪，什么时候会看不到</span>
          <textarea value={sentence} onChange={(event) => setSentence(event.target.value)} rows={2} placeholder="比如：只存在……" aria-label="这些数据存在哪" />
        </label>
      }
    />
  );
}

/* ───────────── 7 · verify：三张卡依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="刷新不对？先看这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">删掉的又回来了</span>
          <div className="fix-art code-art"><code>saveEntries();</code></div>
          <p><b>改了 entries 就存一次</b>今天是新增和删除两处，一处都不能少</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">刷新后全空 + toFixed 红字</span>
          <div className="fix-art console-art"><span>localStorage.removeItem("expense-entries")</span></div>
          <p><b>多半存进了坏数据</b>比如金额写成 12.5元。在 Console 里运行上面这句，刷新重记，记下当时输了什么</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">以为别人也能看到</span>
          <div className="fix-art keys"><kbd>这台电脑</kbd><span>+</span><kbd>这个浏览器</kbd></div>
          <p><b>只在你自己的浏览器里</b>别人打开同一个文件，看到的是他自己浏览器里的</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 4)}`}>
        <b>先用 Chrome 或 Edge</b>双击打开的本地文件刷新后数据没了，就换 Chrome 或 Edge 打开同一个文件；第 26 天放到网上后，用网址打开都能存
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
