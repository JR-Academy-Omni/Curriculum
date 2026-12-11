import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { ASK, type CheckId, type Draft, EMPTY, PRIVACY, PRIVACY_WHY, XIAOFEI, askWith, draftMarkdown, inspectDraft } from "./day";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/** The draft as the reader sees it: the four headings of homepage-draft.md, laid out as a page. */
function DraftDoc({ draft, focus = null, className = "" }: { draft: Draft; focus?: "about" | "things" | "contact" | "privacy" | null; className?: string }) {
  const part = (id: string) => (focus === id ? "on" : focus ? "dim" : "");
  return (
    <article className={`draft-doc ${className}`} aria-label="homepage-draft.md">
      <span className="doc-name">homepage-draft.md</span>
      <h3>我的主页内容草稿</h3>
      <section className={part("about")}><h4>关于我</h4><p>{draft.about || "　"}</p></section>
      <section className={part("things")}>
        <h4>做过的事</h4>
        <ol>{draft.things.map((t, i) => <li key={i}>{t || "　"}</li>)}</ol>
      </section>
      <section className={part("contact")}><h4>联系我</h4><p className="pre">{draft.contact || "　"}</p></section>
      <section className={part("privacy")}>
        <h4>隐私自检</h4>
        <ul className="ticks">{PRIVACY.map((p, i) => <li key={p} className={draft.ticks[i] ? "on" : ""}><span aria-hidden>{draft.ticks[i] ? "✓" : ""}</span>{p}</li>)}</ul>
      </section>
    </article>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();
  }
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "关于我" },
  { text: "做过的事" },
  { text: ".md", code: true },
  { text: "联系我" },
  { text: "隐私自检" },
  { text: "@", code: true }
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
          <div className={`cover-draft float ${step >= 2 ? "lit" : ""}`}>
            <DraftDoc draft={XIAOFEI} />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">写个人主页<br />内容草稿</h1>
        <p className="lead cover-in">先写清楚说什么，明天再搭成网页。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>在课上动手 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 3)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>你自己的真实经历</b>不一定和编程有关</p>
          <p><b>你用的 AI 助手</b>只帮你删空话、改短句子</p>
        </div>
        <div className="cover-result-phone"><DraftDoc draft={XIAOFEI} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：先定内容；三块 + 隐私自检 ───────────── */

const BLOCKS = [
  { name: "关于我", size: "2–3 句", say: "你是谁、在做什么、为什么做这个主页", tone: "sky" },
  { name: "做过的事", size: "3 件", say: "每件一句：做了什么、结果是什么", tone: "mint" },
  { name: "联系我", size: "1 个邮箱", say: "最好是专门给主页用的，不放手机号", tone: "sunshine" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先定内容，再做页面">
      <ol className={`order ${show(step, 1)}`}>
        <li className="now"><b>今天</b>写字：页面上说什么</li>
        <li><b>明天起</b>搭页面：放在哪、长什么样</li>
      </ol>
      <div className="blocks">
        {BLOCKS.map((b) => (
          <article key={b.name} className={`block-card wash-${b.tone} ${lift(step, 2, "flip")}`}>
            <span className="block-size">{b.size}</span>
            <strong>{b.name}</strong>
            <p>{b.say}</p>
          </article>
        ))}
        <article className={`block-card privacy ${lift(step, 3, "flip")}`}>
          <span className="block-size">5 条</span>
          <strong>隐私自检</strong>
          <p>主页上了网，谁都能看到，搜索引擎也可能收录</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：小飞的草稿，一块一块看 ───────────── */

const READ_FOCUS = [
  { id: "about" as const, note: "我是谁、在做什么、主页怎么来的：10 秒能看懂" },
  { id: "things" as const, note: "每件一个具体的东西和结果：一张晚饭表，周日 10 分钟定下一周" },
  { id: "things" as const, note: "第 2 件跟编程没关系：工作、学习、生活里的事都算" },
  { id: "contact" as const, note: "一个专门给主页用的邮箱，没有手机号" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, READ_FOCUS.length);
  const focus = turn === null ? null : READ_FOCUS[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="读一读小飞的草稿" tone="night" compact>
      <div className="read-draft">
        <DraftDoc draft={XIAOFEI} focus={focus?.id ?? null} className={turn === 2 ? "second" : ""} />
        <p className={`focus-note ${focus ? "on" : ""}`}>{focus ? focus.note : "三块：关于我、做过的事、联系我，最后隐私自检"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：哪句算做过的事 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="real-thing"
          question={inLang("下面三句，哪一句能写进“做过的事”？", "Which of these can go under Things I have done?")}
          options={[
            { label: inLang("认真负责，学习能力强", "Responsible and a quick learner"), outcome: "wrong:slogan" },
            { label: inLang("热爱编程，追求卓越", "Love coding, strive for excellence"), outcome: "wrong:slogan" },
            { label: inLang("给团队做了一张排班表，大家不用再在群里问谁值班", "I made a rota spreadsheet for the team so nobody has to ask in the group chat who is on shift"), outcome: "correct" }
          ]}
          rightNote="对：有一个具体的东西，也有结果"
          retryNote="想一想：哪一句有具体的东西和结果？"
        />
        <div className="check-art rise">
          <div className="thing-test">
            <span className="task-label">一句“做过的事”要有</span>
            <p><b>一个具体的东西</b>一张表、一次活动、一个数字</p>
            <p><b>一个结果</b>谁用上了、省了什么事</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：一块一块写，请 AI 删空话，逐条打勾 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const at = Math.max(step, 1);
  const draft: Draft = {
    ...EMPTY,
    things: XIAOFEI.things,
    about: at >= 2 ? XIAOFEI.about : "",
    contact: at >= 2 ? XIAOFEI.contact : "",
    ticks: at >= 4 ? XIAOFEI.ticks : EMPTY.ticks,
    truthful: true
  };
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一块一块写，再请 AI 删空话" compact>
      <div className="demo wide">
        <DraftDoc draft={draft} focus={at === 1 ? "things" : at === 2 ? "about" : at >= 4 ? "privacy" : null} className="demo-doc" />
        <div className="stack">
          <ol className="demo-steps">
            <li className={at === 1 ? "on" : "done"}><b>① 先写做过的事</b><span>三件，每件一句：做了什么、结果是什么</span></li>
            <li className={at === 2 ? "on" : at > 2 ? "done" : ""}><b>② 关于我 + 联系我</b><span>两三句；只放一个邮箱</span></li>
            <li className={at === 3 ? "on" : at > 3 ? "done" : ""}><b>③ 发给 AI：只删空话</b><span>不准加我没写过的经历、数字、头衔</span></li>
            <li className={at >= 4 ? "on" : ""}><b>④ 逐句核对，隐私 5 条打勾</b><span>每件事我都真做过吗？</span></li>
          </ol>
          <div className={`ask-card ${show(step, 3)}`}>
            <span className="task-label">发给 AI 的话</span>
            <p>{ASK.split("\n\n")[0]}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上写草稿，程序查隐私 ───────────── */

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "about", text: "关于我 2–3 句：你是谁、在做什么" },
  { id: "things", text: "做过的事 3 件，具体、真做过" },
  { id: "contact", text: "联系我只有一个邮箱" },
  { id: "privacy", text: "隐私 5 条都确认，草稿里没有手机号、证件号、门牌号" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("homepage-draft");
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [result, setResult] = useState<ReturnType<typeof inspectDraft> | null>(null);
  const [copied, setCopied] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (revealed && outcome !== "correct") setDraft(XIAOFEI);
  }, [revealed, outcome]);

  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));
  const setThing = (i: number, value: string) => setDraft((d) => ({ ...d, things: d.things.map((t, j) => (j === i ? value : t)) as Draft["things"] }));
  const tick = (i: number) => setDraft((d) => ({ ...d, ticks: d.ticks.map((t, j) => (j === i ? !t : t)) }));
  const check = () => {
    const next = inspectDraft(draft);
    setResult(next);
    submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const copyAsk = async () => { await copyText(askWith(draft)); setCopied(true); window.setTimeout(() => setCopied(false), 2000); };
  const download = () => {
    const url = URL.createObjectURL(new Blob([draftMarkdown(draft)], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "homepage-draft.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：草稿写好了，隐私也查过了" };
  else if (revealed) note = { tone: "right", text: "这是小飞的草稿，三块齐全，隐私 5 条都打了勾" };
  else if (result?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="就在这一页，写你的主页草稿" compact>
      <div className="practice draft-lab">
        <div className="stack">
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
          <div className="tool-row">
            <button type="button" className="mini-btn" onClick={() => void copyAsk()}>{copied ? "已复制" : "复制给 AI 的话"}</button>
            <button type="button" className="mini-btn" onClick={download}>下载 homepage-draft.md</button>
          </div>
        </div>
        <div className="draft-form">
          <label className="field">
            <span>关于我 <small>2–3 句：你是谁、在做什么、为什么做这个主页</small></span>
            <textarea rows={2} value={draft.about} onChange={(e) => set({ about: e.target.value })} disabled={done} aria-label="关于我" />
          </label>
          <div className="field">
            <span>做过的事 <small>3 件，每件一句：做了什么、结果是什么</small></span>
            {draft.things.map((t, i) => (
              <input key={i} value={t} onChange={(e) => setThing(i, e.target.value)} disabled={done} aria-label={`做过的事 ${i + 1}`}
                placeholder={i === 0 ? "最近半年做出过的、别人用过或看过的东西" : ""} />
            ))}
            <label className="inline-tick"><input type="checkbox" checked={draft.truthful} onChange={(e) => set({ truthful: e.target.checked })} disabled={done} />这 3 件都是我真做过的</label>
          </div>
          <label className="field">
            <span>联系我 <small>只放一个邮箱</small></span>
            <input value={draft.contact} onChange={(e) => set({ contact: e.target.value })} disabled={done} aria-label="联系我" />
          </label>
          <div className="field">
            <span>隐私自检 <small>对着清单，确认没有再打勾</small></span>
            <div className="privacy-ticks">
              {PRIVACY.map((p, i) => (
                <label key={p} title={PRIVACY_WHY[i]}><input type="checkbox" checked={draft.ticks[i]} onChange={() => tick(i)} disabled={done} />{p}</label>
              ))}
            </div>
          </div>
          <div className="check-row">
            <span className="hint">检查会帮你找手机号、证件号、门牌号</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见坑 ───────────── */

const PITFALLS = [
  { tag: "写成了口号", bad: "认真负责、学习能力强、热爱编程", good: "给团队做了一张排班表，大家不用再在群里问谁值班", title: "写一个具体的东西和结果", body: "一张表、一次活动、一个数字" },
  { tag: "放了手机号", bad: "联系我：手机 1xx xxxx xxxx", good: "写信给我：一个专门给主页用的邮箱", title: "只放一个专门的邮箱", body: "邮箱被骚扰还能换，手机号不好换" },
  { tag: "AI 加了戏", bad: "AI 版里多了一个你没有过的头衔", good: "删掉，或改回你的原话", title: "先自己写，AI 只删空话", body: "逐句核对：每件事你都真做过吗" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见坑" tone="night">
      <div className="verify">
        {PITFALLS.map((p, i) => (
          <article key={p.tag} className={`fix-card bad ${lift(step, i + 1, "flip")}`}>
            <span className="fix-tag">{p.tag}</span>
            <div className="fix-art record-compare">
              <p className="weak">{p.bad}</p>
              <p className="strong">{p.good}</p>
            </div>
            <p><b>{p.title}</b>{p.body}</p>
          </article>
        ))}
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
