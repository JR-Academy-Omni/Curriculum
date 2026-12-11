import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { FileWindow, LivePage, MdDoc, TEST_ENTRIES, showList, trackerDoc } from "./components/live";
import { MAT_WRAP_UP_CHECKS, PROMPT_STEP5, REFERENCE, STARTER, TRACKER_HTML, TRACKER_JS } from "./course";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { type WrapCheck, type WrapInspection, inspectWrapUp } from "./wrapup";

const ADDRESS = "你的用户名.github.io/expense-tracker/";
/** Fill the form like a person would (date, amount, category, note) and press 添加, then show the list. */
const addEntry = (date: string, amount: string, category: string, note: string) =>
  `document.getElementById("date").value = ${JSON.stringify(date)};
document.getElementById("amount").value = ${JSON.stringify(amount)};
document.getElementById("category").value = ${JSON.stringify(category)};
document.getElementById("note").value = ${JSON.stringify(note)};
document.getElementById("entry-form").requestSubmit();
${showList}`;
const [FIRST, SECOND, THIRD] = TEST_ENTRIES;
/** Demo: two entries already there, the third added by hand. */
const TRACKER_ADD = trackerDoc(TRACKER_HTML, TRACKER_JS, { seed: [FIRST, SECOND], after: addEntry(THIRD.date, String(THIRD.amount), THIRD.category, THIRD.note) });
/** The same tracker opened again: what the browser kept is read back. */
const TRACKER_REFRESHED = trackerDoc(TRACKER_HTML, TRACKER_JS, { seed: [FIRST, SECOND, { ...THIRD, id: 4 }], after: showList });
/** Day 22's problem, typed into today's tracker. */
const TRACKER_YUAN = trackerDoc(TRACKER_HTML, TRACKER_JS, { seed: [], after: addEntry(FIRST.date, "12.5元", FIRST.category, FIRST.note) });

/** The reference cut into its sections, keyed by heading. */
const SECTIONS = REFERENCE.split(/\n(?=## )/).slice(1);
const sectionStarting = (heading: string) => SECTIONS.find((s) => s.startsWith(`## ${heading}`))!;
const CHECK_ITEMS = MAT_WRAP_UP_CHECKS.split("\n").filter((l) => /^\d\. /.test(l)).map((l) => l.slice(3));
const COVER_RECORD = [sectionStarting("两个网址").split("\n\n两个都在")[0], sectionStarting("亲手修好的问题")].join("\n\n");
const FIX_22 = sectionStarting("亲手修好的问题").split("\n").find((l) => l.startsWith("3. "))!.slice(3).split("。")[0] + "。";

/* ───────────── 1 · welcome：深色 3D 封面，中间是结课记录 ───────────── */

const ORBIT = [
  { text: "github.io", code: true },
  { text: "第 22 天" },
  { text: "wrap-up.md", code: true },
  { text: "AI 做了什么" },
  { text: "https://", code: true },
  { text: "下一步" }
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
            <FileWindow name="wrap-up.md" tilt="right">
              <MdDoc text={COVER_RECORD} className="small" />
            </FileWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">结课展示<br />2 个网址 + 记录</h1>
        <p className="lead cover-in">一页结课记录：两个能打开的网址、亲手修好的问题、AI 和你各做了什么、下一步。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>网址</b>个人主页和记账小工具</p>
          <p><b>记录</b>前 29 天的改坏、问题、版本和试用记录</p>
        </div>
        <div className="cover-result-phone">
          <FileWindow name="wrap-up.md">
            <MdDoc text={COVER_RECORD} className="small" />
          </FileWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：看的人逐条对的 5 条，不打总分 ───────────── */

const STEP_OF_ITEM = [1, 1, 2, 2, 3];
const ITEM_TONES = ["sky", "sky", "mint", "mint", "sunshine"];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="看的人会逐条对这 5 条">
      <div className="judge">
        <ol className="judge-wall">
          {CHECK_ITEMS.map((item, i) => {
            const [head, ...rest] = item.split("：");
            const now = step === STEP_OF_ITEM[i];
            return (
              <li key={head} className={lift(step, 0, "flip")}>
                <div className={`judge-card wash-${ITEM_TONES[i]} ${now ? "up" : ""}`}>
                  <span className="flow-no">{i + 1}</span>
                  <strong>{head}</strong>
                  <p>{rest.join("：")}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className={`no-score ${lift(step, 3)}`}>
          <b>不打总分</b>
          <span className="verdict-chip ok">符合</span>
          <span className="verdict-chip fix">需要修改</span>
          <span className="verdict-chip thin">依据不足</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：小飞的结课记录，一节一节读 ───────────── */

const READ_PARTS = [
  { heading: "两个网址", label: "两个网址" },
  { heading: "亲手修好的问题", label: "亲手修好的问题" },
  { heading: "AI 做了什么", label: "AI 和我" },
  { heading: "下一步", label: "下一步" }
];

function ReadSlide() {
  const step = useStep("read");
  const review = !Number.isFinite(step);
  const at = review ? 0 : Math.min(step, READ_PARTS.length - 1);
  const part = sectionStarting(READ_PARTS[at].heading);
  return (
    <Frame slideId="read" eyebrow="讲解" title="一页记录长什么样" tone="night">
      <div className="read3">
        <ol className="part-tabs">
          {READ_PARTS.map((p, i) => (
            <li key={p.heading} className={i === at ? "on" : i < at ? "done" : ""}>
              <span className="flow-no">{i + 1}</span>{p.label}
            </li>
          ))}
        </ol>
        <FileWindow name="wrap-up.md" tilt="left" className="record-file">
          <MdDoc key={at} text={part} className="rise" mark={(line) => /^\d\. 第 2[12]/.test(line) || /https:\/\//.test(line) || line.startsWith("- 我拒绝过")} />
        </FileWindow>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 + 第 22 天的问题在今天的小工具里 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="fix-line"
          question={inLang("这三条修好的问题，哪一条写得够具体？", "Which of these fixed-problem lines is concrete enough?")}
          options={[
            { label: inLang("学会了调试。", "Learned how to debug."), outcome: "wrong:vague" },
            { label: inLang(`第 21–22 天 · ${FIX_22.split(" · ").slice(1).join(" · ")}`, "Days 21–22: typing 12.5元 turned the total into NaN; I added parseAmount so anything that is not a number above 0 is stopped."), outcome: "correct" },
            { label: inLang("遇到了一些 bug，后来都修好了。", "Ran into some bugs and fixed them all."), outcome: "wrong:bugs" }
          ]}
          rightNote="对：第几天、看到了什么、改了哪里，三样都有"
          retryNote="找那条有第几天、有具体现象的"
        />
        <div className="check-art rise">
          <BrowserWindow tab="记账小工具" address={ADDRESS} tilt="right">
            <LivePage doc={TRACKER_YUAN} title="今天的记账小工具：填 12.5元 记成 12.50" zoom={0.85} />
          </BrowserWindow>
          <p className="art-caption">修好以后：填“12.5元”，记成 12.50</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：手机上记一笔 → 刷新还在 → 填两节 → 请 AI 逐条对 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const review = !Number.isFinite(step);
  const refreshed = review || step >= 1;
  const filled = [sectionStarting("两个网址").split("\n\n两个都在")[0], sectionStarting("亲手修好的问题")].join("\n\n");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先打开，再动笔" compact>
      <div className="demo">
        <div className="stack">
          <div className={lift(step, 2)}>
            <FileWindow name="wrap-up.md" className="demo-file">
              <MdDoc text={filled} className="small" mark={(line) => /https:\/\//.test(line)} />
            </FileWindow>
          </div>
          <div className={show(step, 3)}>
            <CopyBox label="③ 发给 AI：逐条对，不编内容、不打总分" text={PROMPT_STEP5} />
          </div>
        </div>
        <div className="demo-right phone-col">
          <span className="task-label">{refreshed ? "② 刷新以后：洗衣液那一笔还在" : "① 在手机上打开，记一笔"}</span>
          <div className="phone-shell">
            <BrowserWindow tab="记账小工具" address={ADDRESS}>
              <LivePage doc={refreshed ? TRACKER_REFRESHED : TRACKER_ADD} title={refreshed ? "刷新后的记账小工具" : "记了一笔的记账小工具"} />
            </BrowserWindow>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：填 wrap-up.md → 程序核对 → 手机上确认 ───────────── */

const CHECKS: { id: WrapCheck | "live"; text: string }[] = [
  { id: "urls", text: "两个网址都是 https 开头、能发给别人的地址" },
  { id: "fixes", text: "至少 3 个亲手修好的问题：第几天、现象、改法" },
  { id: "roles", text: "分开写了 AI 做的、你做的、你拒绝过的一处" },
  { id: "next", text: "下一步写了能做的小事" },
  { id: "live", text: "两个网址在手机上都打开过，刷新后那一笔还在" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("wrap-up");
  const [record, setRecord] = useState(STARTER);
  const [result, setResult] = useState<WrapInspection | null>(null);
  const [live, setLive] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const recordOk = result?.kind === "record" && !result.failed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setRecord(REFERENCE);
  }, [revealed, outcome]);

  useEffect(() => {
    if (!done && recordOk && live === true) submit("correct");
  }, [recordOk, live]);

  const check = () => {
    const next = inspectWrapUp(record);
    setResult(next);
    if (next.kind === "empty") submit("error");
    else if (next.failed) submit(`wrong:${next.failed}`);
  };
  const confirmLive = (yes: boolean) => {
    if (done) return;
    setLive(yes);
    if (!yes) submit("wrong:live");
  };

  const stateOf = (id: WrapCheck | "live") => {
    if (done) return "ticked";
    if (id === "live") return live === true ? "ticked" : live === false ? "missed" : "";
    if (result?.kind !== "record") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "五条都过了：这一页以后介绍自己时可以直接拿出来" };
  else if (revealed) note = { tone: "right", text: "右边是小飞的结课记录，网址换成你自己的用户名" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把两个网址填进第一节" };
  else if (result?.kind === "record" && result.failed) note = { tone: "wrong", text: result.hint };
  else if (live === false) note = { tone: "wrong", text: "打不开就看仓库 Settings → Pages 还开着没有" };
  else if (recordOk && live !== true) note = { tone: "right", text: "记录对了。在手机上把两个网址各打开一次，再点「打开过」" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="写你的结课记录" compact>
      <div className="practice">
        <div className="stack">
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "live" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirmLive(true)}>打开过</button>
                      <button type="button" className="not-yet" onClick={() => confirmLive(false)}>打不开</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <CopyBox label="① 写完发给 AI：逐条对，不替你编" text={PROMPT_STEP5} />
        </div>
        <div className="paste-box notes-box">
          <div className="paste-head">
            <span className="task-label">② 你的 wrap-up.md</span>
            <span className="head-btns">
              <CopyButton text={record} />
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </span>
          </div>
          <textarea className="notes-area" value={record} onChange={(event) => setRecord(event.target.value)} spellCheck={false} aria-label="结课记录" disabled={done} />
        </div>
      </div>
    </Frame>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return <button type="button" className="ghost-btn" onClick={copy}>{copied ? "已复制" : "复制整份"}</button>;
}

/* ───────────── 7 · verify：三个常见的错 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的错" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">只放截图</span>
          <div className="fix-art said"><span className="kept">https://…github.io/…</span></div>
          <p><b>网址必须有</b>截图可以放，网址要在手机上点过</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">写得很空</span>
          <div className="fix-art said"><s>“学会了调试”</s></div>
          <p><b>第几天、看到了什么、改了哪里</b>比如第 22 天，12.5元 让总支出变成 NaN</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">全算成自己的</span>
          <div className="fix-art said"><s>“全部是我做的”</s></div>
          <p><b>分开写</b>你定的规则和拒绝过的改动，才是你的</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>AI 说依据不足</b>你确实做过，就把那条记录、截图或网址补进来；补的都得是真发生过的事
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap：系列结束 ───────────── */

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
        <div className={`next-card ${lift(step, 2)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">{narration.summary.next}</p>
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
