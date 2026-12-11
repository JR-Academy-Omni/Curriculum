import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { ASK, CHECK_ORDER, type Check, DESKTOP, PHONE, RULE_LINES, looksLikeCss, measureDesktop, measurePhone, missingRules } from "./day8";
import { CodeView, LivePage, PhoneFrame, pageDoc } from "./homekit";
import { DAY7_CSS, DAY8_CSS, DAY8_HTML } from "./homepageCode";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

const BEFORE = pageDoc(DAY8_HTML, { css: DAY7_CSS });
const AFTER = pageDoc(DAY8_HTML, { css: DAY8_CSS });
/** The part of style.css that Day 8 adds (lines 43–64 of the finished file). */
const ADDED = DAY8_CSS.slice(DAY7_CSS.length).replace(/^\n/, "");

/* ───────────── 1 · welcome：同一个主页，两种宽度 ───────────── */

const ORBIT = [
  { text: "375", code: true },
  { text: "1440", code: true },
  { text: "@media", code: true },
  { text: "max-width", code: true },
  { text: "设备模式" },
  { text: "viewport", code: true }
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
          <div className={`cover-result cover-devices float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="小飞的个人主页" address="宽度 1440" tilt="right">
              <LivePage html={AFTER} device={DESKTOP} width={518} height={268} title="电脑宽度 1440 下的主页" />
            </BrowserWindow>
            <PhoneFrame className="cover-phone">
              <LivePage html={AFTER} device={PHONE} width={168} height={318} title="手机宽度 375 下的主页" />
            </PhoneFrame>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">手机和电脑<br />宽度都不乱</h1>
        <p className="lead cover-in">用浏览器的设备模式看主页在 375 和 1440 两种宽度下的样子，改样式，让两种都不重叠、不用左右拖。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>文件夹</b>第 7 天的 homepage：index.html、style.css、photo.jpg</p>
          <p><b>浏览器</b>Chrome 或 Edge</p>
        </div>
        <div className="cover-result-phone">
          <PhoneFrame>
            <LivePage html={AFTER} device={PHONE} width={200} height={300} title="手机宽度 375 下的主页" />
          </PhoneFrame>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三步打开设备模式，右边是昨天的页面在 375 下 ───────────── */

const OPEN_STEPS = [
  { title: "打开开发者工具", keys: [["F12"], ["Cmd", "Option", "I"]], note: "浏览器自带的检查网页的工具" },
  { title: "切到设备模式", keys: [["Ctrl", "Shift", "M"], ["Cmd", "Shift", "M"]], note: "没反应：先点一下页面再按，或点左上角手机和平板图标" },
  { title: "宽度填 375", keys: [["375"]], note: "看手机；之后再填 1440 看电脑" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, OPEN_STEPS.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="设备模式：把浏览器变成手机宽">
      <div className="device-idea">
        <ol className="key-steps">
          {OPEN_STEPS.map((item, i) => (
            <li key={item.title} className={`key-step ${lift(step, i + 1, "flip")} ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div>
                <strong>{item.title}</strong>
                <span className="key-row">
                  {item.keys.map((combo, k) => (
                    <span key={k} className="key-combo">
                      {k === 1 && <em>Mac</em>}
                      {combo.map((key) => <kbd key={key}>{key}</kbd>)}
                    </span>
                  ))}
                </span>
                <p>{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={`idea-phone ${lift(step, 3)}`}>
          <PhoneFrame label="375 · 昨天的样子">
            <LivePage html={BEFORE} device={PHONE} width={300} height={520} title="第 7 天的主页在 375 宽度下" />
          </PhoneFrame>
          <p className="art-caption">照片和文字挤在一行，文字成了窄窄一条</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：末尾三段规则，右边手机里对应的地方亮起来 ───────────── */

const RULES = ["main", "photo", "media"] as const;
const RULE_TARGET: Record<(typeof RULES)[number], string> = { main: "main", photo: ".photo", media: ".about" };
const RULE_NOTE: Record<(typeof RULES)[number], string> = {
  main: "main：最宽 760 像素，左右居中",
  photo: ".photo：图片不比所在区域宽",
  media: "窄于 600 像素：照片和文字上下排"
};

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, RULES.length);
  const rule = turn === null ? null : RULES[turn];
  const range = rule ? RULE_LINES[rule] : null;
  const focus = range ? Array.from({ length: range[1] - range[0] + 1 }, (_, i) => range[0] + i) : [];
  const overlay = rule ? `${RULE_TARGET[rule]}{outline:4px solid #ffd43b;outline-offset:2px;border-radius:8px}` : "";
  return (
    <Frame slideId="read" eyebrow="讲解" title="只在末尾加三段规则" tone="night" compact>
      <div className="read read-css">
        <CodeView code={DAY8_CSS} show={[[44, 48], [50, 52], [54, 64]]} marked={[45, 50, 55]} focus={focus} label="style.css 末尾新加的三段" className="code-compact code-small" />
        <div className="read-right">
          <p className="viewport-chip"><span>head 里先要有</span><code>{"<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"}</code></p>
          <div className="read-phone">
            <PhoneFrame label="375">
              <LivePage html={AFTER} device={PHONE} width={260} height={440} overlayCss={overlay} title="加了三段规则后，375 宽度下的主页" />
            </PhoneFrame>
            <p className={`focus-note ${rule ? "on" : ""}`}>{rule ? RULE_NOTE[rule] : "左边黄色三行，是三段规则的开头"}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

const FIXED_WIDTH = pageDoc(DAY8_HTML, { css: `${DAY7_CSS}\nmain {\n  width: 1200px;\n}\n` });

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="fixed-width"
          question={inLang("375 宽度下页面能左右拖，style.css 里有 main { width: 1200px; }。怎么改？", "At 375 the page scrolls sideways, and style.css has main { width: 1200px; }. How do you fix it?")}
          options={[
            { label: inLang("改成 max-width: 1200px（最多这么宽）", "Change it to max-width: 1200px (no wider than)"), outcome: "correct" },
            { label: inLang("把 1200 改成 375", "Change 1200 to 375"), outcome: "wrong:narrow" },
            { label: inLang("删掉 head 里 viewport 那一行", "Delete the viewport line in head"), outcome: "wrong:viewport" }
          ]}
          rightNote="对：max-width 是最多这么宽，屏幕窄了它跟着变窄"
          retryNote="想一想“必须这么宽”和“最多这么宽”"
        />
        <div className="check-art check-row rise">
          <div className="snippet-card">
            <span className="task-label">style.css 里</span>
            <code className="snippet">{"main {\n  "}<mark>width: 1200px;</mark>{"\n}"}</code>
          </div>
          <PhoneFrame label="375">
            <LivePage html={FIXED_WIDTH} device={PHONE} width={230} height={400} title="写死 1200 像素宽，375 下的样子" />
          </PhoneFrame>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → 末尾三段 → 375 → 1440 ───────────── */

const DEMO_ASK = ASK.replace("（把你的 style.css 贴在这里）", "（后面贴上第 7 天的 style.css）");

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ADDED, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 只在末尾加规则" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求</span></div>
            <p className="chat-text small"><Highlighted text={DEMO_ASK} marks={["请只在文件末尾加样式，不要改已有的规则"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② style.css 末尾新加的</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已保存" : "AI 正在写"}</span>
            </div>
            <pre className="editor-code short">{(step >= 2 ? ADDED : typed).split("\n").slice(-11).join("\n")}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className="demo-right">
          <span className="task-label">③ 刷新，在设备模式里看</span>
          <div className="device-row">
            <div className={lift(step, 3)}>
              <PhoneFrame label="375">
                <LivePage html={AFTER} device={PHONE} width={200} height={380} title="375 宽度下的主页" />
              </PhoneFrame>
            </div>
            <div className={`desk ${lift(step, 4)}`}>
              <BrowserWindow tab="小飞的个人主页" address="宽度 1440">
                <LivePage html={AFTER} device={DESKTOP} width={420} height={250} title="1440 宽度下的主页" />
              </BrowserWindow>
            </div>
          </div>
          <ul className={`folder-row ${show(step, 4)}`}>
            <li className="on">phone-375.png</li>
            <li className="on">desktop-1440.png</li>
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回 style.css，在 375 和 1440 下真的排一遍 ───────────── */

const CHECKS: { id: Check | "shots"; text: string }[] = [
  { id: "keep", text: "原来的规则都还在：body、header、nav a、.about、.photo" },
  { id: "scroll", text: "375 宽：没有左右拖动条" },
  { id: "stack", text: "375 宽：照片在上、文字在下" },
  { id: "center", text: "1440 宽：内容在中间，最宽 760 像素" },
  { id: "shots", text: "两张截图存好了：phone-375.png、desktop-1440.png" }
];

type Measured = { passed: Check[]; failed: Check | null; found: Record<Check, string> };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("two-widths");
  const [code, setCode] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const [result, setResult] = useState<Measured | null>(null);
  const [notCss, setNotCss] = useState(false);
  const [shots, setShots] = useState<boolean | null>(null);
  const frames = useRef<{ phone?: Document; desk?: Document; key?: string }>({});
  const done = outcome === "correct" || revealed;
  const allPassed = result?.passed.length === CHECK_ORDER.length;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(DAY8_CSS);
    setChecked(DAY8_CSS);
  }, [revealed, outcome]);

  const phoneHtml = checked ? pageDoc(DAY8_HTML, { css: checked }) : "";
  const deskHtml = phoneHtml;

  // Both pages laid out: read the boxes once per checked style.css.
  const evaluate = () => {
    const { phone, desk, key } = frames.current;
    if (!phone || !desk || key === checked || checked === null) return;
    frames.current.key = checked;
    const missing = missingRules(checked);
    const p = measurePhone(phone);
    const d = measureDesktop(desk);
    const ok: Record<Check, boolean> = { keep: missing.length === 0, scroll: p.scrollOk, stack: p.stacked, center: d.centred };
    const found: Record<Check, string> = {
      keep: missing.length ? `少了：${missing.join("、")}` : "五条都在",
      scroll: `375 宽时页面宽 ${p.pageWidth} 像素`,
      stack: p.stacked ? "照片在上" : "照片和文字在同一行",
      center: `main 宽 ${d.mainWidth} 像素${d.centred ? "，居中" : ""}`
    };
    const passed = CHECK_ORDER.filter((k) => ok[k]);
    const failed = CHECK_ORDER.find((k) => !ok[k]) ?? null;
    setResult({ passed, failed, found });
    if (revealed) return;
    if (failed) submit(`wrong:${failed}`);
    else if (shots) submit("correct");
  };

  const check = () => {
    if (!looksLikeCss(code)) { setNotCss(true); setResult(null); submit("error"); return; }
    setNotCss(false);
    frames.current = {};
    setResult(null);
    setChecked(code);
  };
  const confirmShots = (yes: boolean) => {
    if (done) return;
    setShots(yes);
    if (!yes) submit("wrong:shots");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: Check | "shots") => {
    if (done && (id === "shots" || !result || result.passed.includes(id))) return "ticked";
    if (id === "shots") return shots === true ? "ticked" : shots === false ? "missed" : "";
    if (!result) return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "五条都过了：手机和电脑宽度都不乱" };
  else if (revealed) note = { tone: "right", text: "右边是做好的 style.css 排出来的样子" };
  else if (notCss) note = { tone: "wrong", text: "这段不像 CSS，从第一行 body { 复制到最后一个 }" };
  else if (result?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (shots === false) note = { tone: "wrong", text: "375 和 1440 各截一张，存好再点「做到了」" };
  else if (allPassed && !shots) note = { tone: "right", text: "前四条都对了。截好两张图再确认最后一条" };
  else if (checked && !result) note = { tone: "right", text: "正在按 375 和 1440 排版……" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="让你的主页两种宽度都不乱" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>复制 ① 的要求，后面贴上你的 <code>style.css</code>，发给 AI</li>
            <li>用 AI 给的整份替换 <code>style.css</code>，保存、刷新</li>
            <li>把新的 <code>style.css</code> 贴进 ②，点「检查」</li>
            <li>在设备模式里 375、1440 各截一张图</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = item.id !== "shots" && result && !revealed ? result.found[item.id] : "";
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "shots" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirmShots(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirmShots(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 要求：最后贴上你的 style.css" text={ASK} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回新的 style.css</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <div className="paste-row devices">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 body { 开始\n到最后一个 } 结束"} spellCheck={false} aria-label="粘贴你的 style.css" disabled={done} />
              <div className="paste-devices">
                {checked !== null ? (
                  <>
                    <PhoneFrame label="375">
                      <LivePage html={phoneHtml} device={PHONE} width={128} height={236} mode="inspect" title="你的样式在 375 宽度下"
                        onLoad={(frame) => { frames.current.phone = frame.contentDocument ?? undefined; evaluate(); }} />
                    </PhoneFrame>
                    <div className="desk-mini">
                      <span className="device-label">1440</span>
                      <LivePage html={deskHtml} device={DESKTOP} width={200} height={150} mode="inspect" title="你的样式在 1440 宽度下"
                        onLoad={(frame) => { frames.current.desk = frame.contentDocument ?? undefined; evaluate(); }} />
                    </div>
                  </>
                ) : <span>点「检查」后，这里用今天的 index.html 在 375 和 1440 下排一遍</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种毛病，三个真实的样子 ───────────── */

const NO_SEMICOLON = pageDoc(DAY8_HTML, { css: DAY8_CSS.replace("  max-width: 760px;\n  margin: 0 auto;", "  max-width: 760px\n  margin: 0 auto;") });

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="截图前，对一对这三种毛病" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">375 下能左右拖</span>
          <div className="fix-art">
            <PhoneFrame label="">
              <LivePage html={FIXED_WIDTH} device={PHONE} width={110} height={150} title="写死宽度，375 下内容出了屏幕" />
            </PhoneFrame>
          </div>
          <p><b>哪里写死了宽度</b>搜 width，把 width: 1200px 改成 max-width</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">真手机上整页很小</span>
          <div className="fix-art pair">
            <code className="small-code">{"<head>"}</code>
            <code className="small-code missing">{"<meta name=\"viewport\" …>"}</code>
          </div>
          <p><b>head 里少了 viewport</b>放在 meta charset 的下一行</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">1440 下内容贴左边</span>
          <div className="fix-art">
            <LivePage html={NO_SEMICOLON} device={DESKTOP} width={390} height={190} title="main 规则少了分号，内容没居中" />
          </div>
          <p><b>main 规则没生效</b>这里是 max-width: 760px 后面漏了分号</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>每次改完样式</b>保存、刷新，切到 375 看一遍，再看 1440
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
