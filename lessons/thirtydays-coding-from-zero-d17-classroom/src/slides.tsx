import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { prefersStill, useTurn } from "./components/kit";
import { PracticeLab } from "./components/PracticeLab";
import { CodeLines, LiveTracker } from "./components/Tracker";
import { CHECK_ORDER, type CheckId, checkDay } from "./dayCheck";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { AI_REQUEST, FINISHED_JS, INDEX_HTML, STARTER_JS } from "./trackerCode";
import { THREE, add } from "./trackerLab";

const SCROLL = { do: "scroll" as const };
const PLAY = [...THREE.map(add), { do: "add" as const, date: "2026-12-01", amount: "", category: "其他", note: "" }, SCROLL];
const COVER_PLAY = [...THREE.map(add), SCROLL];
/** The request with today's index.html already pasted in, ready to send. */
const REQUEST_WITH_HTML = AI_REQUEST.replace("（把 index.html 贴在这里）", `index.html：\n\n${INDEX_HTML}`);
const REQUEST_SHOWN = AI_REQUEST.replace("\n\n（把 index.html 贴在这里）", "").trim();

/* ───────────── 1 · welcome：深色 3D 封面，中间是真的在跑的记账工具 ───────────── */

const ORBIT = [
  { text: "app.js", code: true },
  { text: "entries", code: true },
  { text: "添加" },
  { text: "push", code: true },
  { text: "记录" },
  { text: "render", code: true }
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
            <LiveTracker html={INDEX_HTML} js={FINISHED_JS} play={COVER_PLAY} zoom={0.62} tilt="right" />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">能新增一条<br />记账记录</h1>
        <p className="lead cover-in">填好金额、分类和备注，点“添加”，这一笔马上出现在下面的列表里。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>index.html</b>今天的材料，表单和列表都写好了</p>
          <p><b>app.js</b>今天唯一要新写的文件，让 AI 来写</p>
          <p><b>AI 助手</b>你平时用的那个就行</p>
        </div>
        <div className="cover-result-phone">
          <LiveTracker html={INDEX_HTML} js={FINISHED_JS} play={COVER_PLAY} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：填表 → 点添加 → push → render，节点轮流抬起 ───────────── */

const FLOW = [
  { verb: "填", title: "填好表单", note: "日期、金额、分类、备注四个格子" },
  { verb: "点", title: "点“添加”", note: "网页收到一次提交，代码从这里开始干活" },
  { verb: "存", title: "push 进 entries", note: "entries 是一个列表（数组），push 就是往末尾再放一笔" },
  { verb: "画", title: "render 重画列表", note: "按 entries 从头到尾画一遍，页面上看到的就是它" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="记一笔账，就是这四步">
      <ol className="flow four">
        {FLOW.map((node, i) => (
          <li key={node.verb} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <strong className="flow-title"><em>{node.verb}</em>{node.title}</strong>
              <p>{node.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <svg className={`flow-line ${show(step, 4)}`} viewBox="0 0 1456 40" aria-hidden>
        <path d="M180 20 H1276" fill="none" strokeWidth="3" strokeDasharray="10 9">{!prefersStill() && <animate attributeName="stroke-dashoffset" from="38" to="0" dur="1.2s" repeatCount="indefinite" />}</path>
        <path d="M1264 10 L1278 20 L1264 30" fill="none" strokeWidth="3" />
      </svg>
      <p className={`flow-foot ${show(step, 0)}`}>报名表、待办清单、留言板，背后都是这个骨架</p>
    </Frame>
  );
}

/* ───────────── 3 · read：提交那一段代码，四处要紧的轮流亮起 ───────────── */

const PICK = [13, 14, 16, 17, 18, 19, 20, 26, 27, 28, 29, 30, 31, 32, 38, 39];
const FOCUS = [
  { lines: [14], title: "event.preventDefault()", note: "表单一提交默认刷新整页，第一行先拦住" },
  { lines: [17, 18, 19, 20], title: "金额空着 → 提示，再 return", note: "return：到此为止，后面不做了" },
  { lines: [26, 27, 28, 29, 30, 31, 32], title: "entries.push({...})", note: "这一笔放进列表，id 用当前毫秒数，不会重复" },
  { lines: [38], title: "render()", note: "按 entries 把列表重新画一遍" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS.length);
  const focus = turn === null ? [] : FOCUS[turn].lines;
  return (
    <Frame slideId="read" eyebrow="讲解" title="提交那一段，四处最要紧" tone="night">
      <div className="read">
        <CodeLines code={FINISHED_JS} pick={PICK} hot={FOCUS.flatMap((f) => f.lines)} focus={focus} label="app.js 第 13–39 行" />
        <ol className="note-cards">
          {FOCUS.map((f, i) => (
            <li key={f.title} className={`note-card ${turn === i ? "on" : ""} ${lift(step, i + 1)}`}>
              <span className="note-lines">第 {f.lines.length > 1 ? `${f.lines[0]}–${f.lines[f.lines.length - 1]}` : f.lines[0]} 行</span>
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
          practiceId="page-flash"
          question={inLang("你点完“添加”，页面闪了一下，刚记的那笔就没了。最可能少了哪一行？", "You click Add, the page flashes and the new entry is gone. Which line is most likely missing?")}
          options={[
            { label: "event.preventDefault()", outcome: "correct" },
            { label: inLang("空金额后面的 return", "The return after the empty-amount check"), outcome: "wrong:return" },
            { label: inLang("最后调用 render()", "The call to render() at the end"), outcome: "wrong:render" }
          ]}
          rightNote="对：少了它，表单一提交就整页刷新"
          retryNote="想一想：是谁让整页刷新了？"
        />
        <div className="check-art rise">
          <div className="flash-art">
            <div className="flash-frame">
              <span className="flash-row filled">2026-12-01 · 餐饮 · 32 · 午饭</span>
              <span className="flash-label">点“添加”前一刻</span>
            </div>
            <span className="flash-arrow" aria-hidden>→</span>
            <div className="flash-frame blank">
              <span className="flash-row">记录：（空）</span>
              <span className="flash-label">闪一下之后</span>
            </div>
          </div>
          <p className="art-caption">页面闪了一下，列表又空了</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → AI 的代码 → 存好 → 真的记三笔 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(FINISHED_JS, step === 1, step >= 2);
  const shown = (step >= 2 ? FINISHED_JS : typed).split("\n");
  const tail = shown.slice(Math.max(0, shown.length - 9)).join("\n");
  const running = step >= 2;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="从一段要求到能记账" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI：要求 + index.html</span></div>
            <p className="chat-text small"><Highlighted text={REQUEST_SHOWN} marks={["先阻止网页刷新", "“先填金额。”", "日期保留"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② app.js</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已存好，和 index.html 同一个文件夹" : "AI 正在回"}</span>
            </div>
            <pre className="editor-code short">{tail}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 2)}`}>
          <span className="task-label">③ 刷新浏览器，真的记几笔</span>
          {running
            ? <LiveTracker html={INDEX_HTML} js={FINISHED_JS} play={step >= 3 ? PLAY : undefined} playKey={step >= 3 ? "go" : "idle"} zoom={0.62} />
            : <div className="browser-placeholder">存好以后刷新，记账工具就在这里跑起来</div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回 app.js，在页面上真的跑，程序替你检查 ───────────── */

const CHECK_TEXT: Record<CheckId, string> = {
  reload: "点“添加”后页面不刷新，刚记的那笔还在",
  count: "连续添加 3 笔，列表里正好 3 行",
  fields: "每行按 日期 · 分类 · 金额 · 备注 排，没有错位",
  empty: "金额空着点“添加”，出现“先填金额。”，列表不多出一条"
};

function PracticeSlide() {
  return (
    <PracticeLab
      practiceId="add-entry"
      title="让 AI 写出你的 app.js"
      steps={["复制 ① 的要求（已带上 index.html），发给你的 AI 助手", "把 AI 回的整段代码贴进 ②，旁边的工具就用它跑起来", "自己填一笔试试，再点「检查」"]}
      order={CHECK_ORDER}
      text={CHECK_TEXT}
      check={checkDay}
      html={INDEX_HTML}
      finished={FINISHED_JS}
      placeholder={STARTER_JS}
      copyLabel="① 要求：复制时自动带上 index.html"
      copyShown={REQUEST_SHOWN}
      copyText={REQUEST_WITH_HTML}
      play={PLAY}
      busyText="正在替你连加三笔……"
      rightText="四条都过了：你的记账工具能记账了"
    />
  );
}

/* ───────────── 7 · verify：三张卡依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="卡住了？先看这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">点添加，整页刷新</span>
          <div className="fix-art code-art"><code>event.preventDefault();</code></div>
          <p><b>submit 第一行加上它</b>表单默认会提交并刷新页面</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">点了没反应</span>
          <div className="fix-art console-art"><span>Cannot read properties of null</span></div>
          <p><b>null 就是“没找到”</b>getElementById 里的 id 和 index.html 对不上，或 app.js 不在同一个文件夹</p>
          <p className={`fix-how ${show(step, 2)}`}>开发者工具：Windows 按 F12，Mac 按 Cmd+Option+I，点 Console</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">每笔都要重选日期</span>
          <div className="fix-art code-art"><code>dateInput.value = lastDate;</code></div>
          <p><b>reset 之后把日期填回去</b>form.reset() 会清空所有格子</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 4)}`}>
        <b>刷新后记录没了</b>今天就是这样：entries 只在这一次打开的页面里。第 19 天让它存进浏览器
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
