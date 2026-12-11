import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { PracticeLab } from "./components/PracticeLab";
import { CodeLines, LiveTracker } from "./components/Tracker";
import { CHECK_ORDER, type CheckId, checkDay } from "./dayCheck";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { AI_REQUEST, FINISHED_JS, INDEX_HTML, STARTER_JS } from "./trackerCode";
import { THREE, add } from "./trackerLab";

const SCROLL = { do: "scroll" as const };
const COVER_PLAY = [...THREE.map(add), SCROLL];
const DEMO_PLAY = [...THREE.map(add), SCROLL, { do: "delete" as const, match: "公交" }, SCROLL];
const CHECK_PLAY = [...THREE.map(add), { do: "delete" as const, match: "公交" }, add(THREE[0]), { do: "delete" as const, match: "午饭" }, SCROLL];
const PASTE_NOTE = "（把 app.js 贴在这里）";
/** The request with the Day 17 app.js already pasted in, ready to send. */
const REQUEST_WITH_CODE = AI_REQUEST.replace(PASTE_NOTE, STARTER_JS);
const REQUEST_SHOWN = AI_REQUEST.replace(`\n\n${PASTE_NOTE}`, "").trim();

/* ───────────── 1 · welcome：深色 3D 封面，中间是真的在跑的记账工具 ───────────── */

const ORBIT = [
  { text: "删除" },
  { text: "id", code: true },
  { text: "总支出" },
  { text: "filter", code: true },
  { text: "55.40", code: true },
  { text: "toFixed(2)", code: true }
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
        <h1 className="hero-title cover-in">能删除<br />并自动算总计</h1>
        <p className="lead cover-in">每条记录都能删掉；新增或删除以后，总支出自己重新算，保留两位小数。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>app.js</b>第 17 天做好的那份</p>
          <p><b>index.html</b>今天的新版，只多了“总支出”一行</p>
          <p><b>AI 助手</b>你平时用的那个就行</p>
        </div>
        <div className="cover-result-phone">
          <LiveTracker html={INDEX_HTML} js={FINISHED_JS} play={COVER_PLAY} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：编号 → 按编号删 → 从头算，三张卡轮流抬起 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, 3);
  const cards = [
    {
      verb: "编号", title: "每笔都有自己的 id", note: "添加时用当前毫秒数当编号，金额一样，编号也不一样",
      art: <div className="id-art"><p><span>午饭 · 32.00</span><code>id：第一次点添加的毫秒数</code></p><p><span>午饭 · 32.00</span><code>id：第二次点添加的毫秒数</code></p></div>
    },
    {
      verb: "删除", title: "只拿掉编号相同的那笔", note: "filter 筛一遍：编号不等于它的，统统留下",
      art: <div className="id-art"><p className="gone"><span>公交 · 4.50</span><code>点了删除</code></p><p><span>午饭 · 32.00</span><code>留下</code></p><p><span>洗衣液 · 18.90</span><code>留下</code></p></div>
    },
    {
      verb: "重算", title: "删完从头加一遍", note: "不去减钱，render 从 0 开始把剩下的加起来",
      art: <div className="sum-art"><span>0</span><span>+ 32.00</span><span>+ 18.90</span><b>= 50.90</b></div>
    }
  ];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="按编号删，删完从头算">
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
      <p className={`flow-foot ${show(step, 0)}`}>表格、购物车、成绩单，都是这个老办法</p>
    </Frame>
  );
}

/* ───────────── 3 · read：render 和 deleteEntry，四处轮流亮起 ───────────── */

const PICK = [43, 45, 49, 53, 54, 55, 56, 61, 63, 67, 68, 69, 70, 71];
const FOCUS = [
  { lines: [53, 54, 55, 56], label: "第 53–56 行", title: "每行一个删除按钮", note: "点它就调用 deleteEntry，交出这一笔的 id" },
  { lines: [67, 68, 69, 70], label: "第 67–70 行", title: "filter：按 id 筛", note: "编号不等于它的留下，等于的被拿掉" },
  { lines: [45, 61], label: "第 45、61 行", title: "total 从 0 加起", note: "每画一笔，就加上它的金额" },
  { lines: [63, 71], label: "第 63、71 行", title: "toFixed(2) 和 render()", note: "保留两位小数；删完重新画一遍" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS.length);
  const focus = turn === null ? [] : FOCUS[turn].lines;
  return (
    <Frame slideId="read" eyebrow="讲解" title="删除和总计，四处最要紧" tone="night">
      <div className="read">
        <CodeLines code={FINISHED_JS} pick={PICK} dense hot={FOCUS.flatMap((f) => f.lines)} focus={focus} label="app.js 的 render 和 deleteEntry" />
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
          practiceId="same-lunch"
          question={inLang("两笔一样的午饭，都是 32 块。点其中一条的“删除”，两条一起没了。代码按什么删的？", "Two identical lunches, both 32. You click Delete on one and both vanish. What does the code delete by?")}
          options={[
            { label: inLang("按金额删的", "By amount"), outcome: "correct" },
            { label: inLang("删完没调用 render()", "It does not call render() after deleting"), outcome: "wrong:render" },
            { label: inLang("总计少了 toFixed(2)", "The total is missing toFixed(2)"), outcome: "wrong:tofixed" }
          ]}
          rightNote="对：两笔金额相等，一比都对上了；改成按 id 删"
          retryNote="想一想：两笔午饭哪里一模一样？"
        />
        <div className="check-art rise">
          <div className="flash-art">
            <div className="flash-frame">
              <span className="flash-row filled">2026-12-01 · 餐饮 · 32.00 · 午饭</span>
              <span className="flash-row filled">2026-12-01 · 日用 · 18.90 · 洗衣液</span>
              <span className="flash-row filled">2026-12-01 · 餐饮 · 32.00 · 午饭</span>
              <span className="flash-label">点第一条的“删除”</span>
            </div>
            <span className="flash-arrow" aria-hidden>→</span>
            <div className="flash-frame blank">
              <span className="flash-row filled">2026-12-01 · 日用 · 18.90 · 洗衣液</span>
              <span className="flash-label">只剩这一条</span>
            </div>
          </div>
          <p className="art-caption">两笔午饭一起没了</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：换 index.html → 发要求 → 加三笔 → 删公交 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(FINISHED_JS, step === 1, step >= 2);
  const shown = (step >= 2 ? FINISHED_JS : typed).split("\n");
  const tail = shown.slice(Math.max(0, shown.length - 9)).join("\n");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="加三笔，删一笔" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI：要求 + app.js</span></div>
            <p className="chat-text small"><Highlighted text={REQUEST_SHOWN} marks={["按记录的 id 删除，不要按金额删", "用 toFixed(2) 显示", "返回完整的 app.js"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② app.js</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已存好，刷新浏览器" : "AI 正在回"}</span>
            </div>
            <pre className="editor-code short">{tail}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 0)}`}>
          <span className="task-label">③ 午饭 32、公交 4.5、洗衣液 18.9，再删掉公交</span>
          <LiveTracker html={INDEX_HTML} js={step >= 2 ? FINISHED_JS : STARTER_JS} play={step >= 3 ? DEMO_PLAY : step >= 2 ? COVER_PLAY : [SCROLL]} playKey={step >= 3 ? "delete" : step >= 2 ? "add" : "start"} zoom={0.62} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回 app.js，在页面上真的跑，程序替你检查 ───────────── */

const CHECK_TEXT: Record<CheckId, string> = {
  total: "加午饭 32、公交 4.5、洗衣液 18.9，总支出 55.40",
  middle: "删掉中间的公交，列表和总计一起变成 50.90",
  same: "两笔一样的 32 午饭，删一条，另一条还在",
  zero: "全部删完，总支出显示 0.00"
};

function PracticeSlide() {
  return (
    <PracticeLab
      practiceId="delete-total"
      title="让 AI 加上删除和总计"
      steps={["复制 ① 的要求（已带上第 17 天的 app.js，也可以换成你自己的），发给 AI", "把 AI 回的完整 app.js 贴进 ②，旁边的工具就用它跑起来", "自己加几笔、删几笔，再点「检查」"]}
      order={CHECK_ORDER}
      text={CHECK_TEXT}
      check={checkDay}
      html={INDEX_HTML}
      finished={FINISHED_JS}
      placeholder={"// 贴进 AI 回的完整 app.js\n// 今天的 index.html 已经放好了"}
      copyLabel="① 要求：复制时自动带上 app.js"
      copyShown={REQUEST_SHOWN}
      copyText={REQUEST_WITH_CODE}
      play={CHECK_PLAY}
      busyText="正在替你加三笔、删几笔……"
      rightText="四条都过了：删哪条只少哪条，总计永远对得上"
    />
  );
}

/* ───────────── 7 · verify：三张卡依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="数字对不上？先看这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">列表少了，总计没变</span>
          <div className="fix-art code-art"><code>render();</code></div>
          <p><b>删完调用 render()</b>别去“减掉这笔钱”，让 render 从头把剩下的加一遍</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">两笔一起被删</span>
          <div className="fix-art code-art"><code>entry.id !== id</code></div>
          <p><b>按 id 删，不按金额</b>每笔的 id 在添加时用 Date.now() 生成，都不一样</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">数字拖着长尾巴</span>
          <div className="fix-art tail-art"><s>55.400000000000006</s><b>55.40</b></div>
          <p><b>显示时用 toFixed(2)</b>电脑算小数有极小的误差，保留两位就好</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>测试小窍门</b>测删除时故意记两笔一样的钱；删除和新增最后都调用 render()，总计就不会漏更新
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
