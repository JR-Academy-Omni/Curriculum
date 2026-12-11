import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 30 (series seo-with-ai, day seo-final-pack).
 * Source: jr-ai-learning plans/seo-with-ai.json Day 30 and the lesson text seo-with-ai-days-6.ts
 * (goal, 5 steps, the finished pack index, mistakes). The practice rows follow the conflicts the lesson
 * names in step 3 (11-20 written as 11-22, http vs https, guide-1's CTR) and the learner checks them
 * against the original records on the page.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

const FILES = [
  { name: "health-card.md", what: "网站健康卡", day: "Day 5", tone: "coral" },
  { name: "keyword-map.md", what: "关键词地图", day: "Day 9–10", tone: "sky" },
  { name: "page-changes.md", what: "改过的页面", day: "Day 11–15", tone: "mint" },
  { name: "squeaky-disc-brakes.html", what: "新文章 + 线上链接", day: "Day 16–20、24", tone: "sunshine" },
  { name: "monthly-report.md", what: "月报和下月清单", day: "Day 26–29", tone: "sky" },
  { name: "mistakes-this-month.md", what: "本月我犯过的错", day: "全程", tone: "mint" }
] as const;

/** The pack's index: the cover and the wrap. */
function PackCard() {
  return (
    <div className="pack">
      <span className="pack-title">corner-bike-seo-pack-2026-12</span>
      <ul className="pack-files">
        {FILES.map((f) => (
          <li key={f.name}><span className="mono" lang="en">{f.name}</span><small>{f.what}</small></li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 最后一天" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in">30 天的成品<br /><span className="shine">收进一个文件夹</span></h1>
          <p className="lead cover-in">收的过程也是最后一次检查：网址对不对，日期前后对不对，有没有没核对过的草稿混在里面。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手对 8 行</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>老板、客户、面试官打开就能看懂</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["健康卡", "关键词地图", "改动记录", "新文章", "月报", "犯过的错"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <PackCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (six file cards fan out of the folder) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解 · 第 1–2 步" title="收的过程，就是最后一次检查">
      <div className="file-fan">
        {FILES.map((f, i) => (
          <article key={f.name} className={`file-card wash-${f.tone} flip3d${at(step, 0)}`} style={{ transitionDelay: step === 0 ? `${i * 110}ms` : undefined }}>
            <span className="file-day">{f.day}</span>
            <strong>{f.what}</strong>
            <span className="mono file-name" lang="en">{f.name}</span>
          </article>
        ))}
      </div>
      <div className="three-asks">
        <span className={`ask-chip bad${at(step, 1)}`}>✗ final2 · 新版 · 复制</span>
        {["打得开吗", "顶部有日期和网址吗", "是核对过的版本吗"].map((t, i) => (
          <span key={t} className={`ask-chip${at(step, 2)}`} style={{ transitionDelay: step === 2 ? `${i * 120}ms` : undefined }}>{t}</span>
        ))}
        <span className={`ask-chip warn${at(step, 3)}`}>缺了：回去补，补不出写“未完成”</span>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read (the consistency table, three facts light up) ───────────── */

const FACTS = [
  { what: "新文章发布", files: ["squeaky-disc-brakes", "monthly-report", "目录页"], value: "2026-11-20" },
  { what: "网址", files: ["health-card", "keyword-map", "monthly-report"], value: "https://www.example.com/" },
  { what: "guide-1 点击率", files: ["monthly-report", "目录页"], value: "0.9% → 1.5%（前后各 14 天）" }
] as const;

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 第 3 步" title="同一件事，所有文件写得一样" tone="night">
      <div className="fact-stack">
        <div className="fact-row head"><span>同一件事</span><span>出现在</span><span>每个文件里都写成</span></div>
        {FACTS.map((f) => (
          <div key={f.what} className={`fact-row${step >= 1 ? " lit" : ""}`}>
            <strong>{f.what}</strong>
            <span className="file-tags">{f.files.map((n) => <i key={n} lang="en">{n}</i>)}</span>
            <span className="fact-value">{f.value}</span>
          </div>
        ))}
      </div>
      <div className="who-decides">
        <p className={`who ai${step >= 0 ? " on" : ""}`}><b>AI</b>列表，标出不一样的地方</p>
        <p className={`who you${at(step, 2)}`}><b>你</b>回原始记录判断哪个对：对比表、网址检查、改动日志</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-useful-change"
          question={inLang("哪一句能写成“这 30 天最有用的一处改动”？", "Which line works as the most useful change of these 30 days?")}
          options={[
            { label: inLang("整体都提升了", "Everything improved across the site"), outcome: "wrong:vague" },
            { label: inLang("图片压小了，网站快了很多", "The images are smaller, so the site is much faster"), outcome: "wrong:nonumber" },
            { label: inLang("guide-1 点击率从 0.9% 到 1.5%，改动已经见效", "guide-1's CTR went from 0.9% to 1.5%, so the change has worked"), outcome: "wrong:claim" },
            { label: inLang("guide-1 改了图片、速答段和常见问题，点击率 0.9% 到 1.5%，只是好转迹象，12 月 18 日再看", "guide-1: images, quick answer and FAQ; CTR 0.9% to 1.5%, a sign only, checked again on 12-18"), outcome: "correct" }
          ]}
          rightNote="一个页面、一组数字，还写明哪天再看"
          retryNote="找有具体页面、有数字、又没把效果说死的那句"
        />
        <div className="fact-card">
          <span className="task-label">guide-1.html</span>
          <dl>
            <dt>3 个月曝光</dt><dd className="mono">9870</dd>
            <dt>3 个月点击率</dt><dd className="mono">1.0%</dd>
            <dt>14 天对比</dt><dd className="mono">0.9% → 1.5%</dd>
            <dt>再看</dt><dd className="mono">12-18 · 1-15</dd>
          </dl>
          <p className="fact-src">曝光最多、点击率最低的页面（pages.csv、compare-14-days.csv）</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (five nodes, the folder name types itself) ───────────── */

const STEPS = [
  { no: 1, head: "建文件夹", body: "名字带网站和日期", out: "五件套齐全" },
  { no: 2, head: "汇改动", body: "页面、改前、改后、上线日期", out: "page-changes.md" },
  { no: 3, head: "对一致", body: "网址、日期、数字列成表", out: "不一致的已标出" },
  { no: 4, head: "看新文章", body: "打开线上链接，看状态和内链", out: "状态 200，两条内链" },
  { no: 5, head: "写最后两样", body: "犯过的错 + 最有用的改动", out: "目录页列全" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => (s <= 1 ? s : s === 2 ? 3 : 4));
  const typed = useTypewriter("corner-bike-seo-pack-2026-12/", step >= 0, !Number.isFinite(step) || step > 0);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="归档，一共五步" tone="night">
      <ol className="flow3d five">
        {STEPS.map((s, i) => (
          <li key={s.no} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{s.no}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <div className="folder-line">
        <span className="task-label">文件夹</span>
        <span className="mono" lang="en">{typed}<i className={step === 0 ? "caret" : "caret off"} /></span>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (mark 8 rows against the original records) ───────────── */

type Mark = "ok" | "bad";
const ROWS: { id: string; file: string; item: string; text: string; truth: Mark; kind?: "url" | "date" | "ctr"; fix?: string }[] = [
  { id: "r1", file: "health-card.md", item: "网站", text: "http://www.example.com/", truth: "bad", kind: "url", fix: "https://www.example.com/" },
  { id: "r2", file: "keyword-map.md", item: "网站", text: "https://www.example.com/", truth: "ok" },
  { id: "r3", file: "page-changes.md", item: "价格和服务页上线", text: "2026-11-13", truth: "ok" },
  { id: "r4", file: "monthly-report.md", item: "新文章发布", text: "2026-11-22", truth: "bad", kind: "date", fix: "2026-11-20" },
  { id: "r5", file: "page-changes.md", item: "内链", text: "7 条", truth: "ok" },
  { id: "r6", file: "squeaky-disc-brakes.html", item: "统计的维修单", text: "37 单", truth: "ok" },
  { id: "r7", file: "monthly-report.md", item: "guide-1 点击率", text: "1.0% → 1.5%", truth: "bad", kind: "ctr", fix: "0.9% → 1.5%" },
  { id: "r8", file: "monthly-report.md", item: "新文章网址", text: "https://www.example.com/squeaky-disc-brakes.html", truth: "ok" }
];
const TRUTH = Object.fromEntries(ROWS.map((r) => [r.id, r.truth])) as Record<string, Mark>;

function checkMarks(marks: Record<string, Mark | undefined>): PracticeOutcome {
  if (ROWS.some((r) => !marks[r.id])) return "other";
  const missed = ROWS.find((r) => r.truth === "bad" && marks[r.id] === "ok");
  if (missed) return `wrong:${missed.kind}` as PracticeOutcome;
  if (ROWS.some((r) => r.truth === "ok" && marks[r.id] === "bad")) return "wrong:false";
  return "correct";
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("pack-consistency");
  const [marks, setMarks] = useState<Record<string, Mark | undefined>>({});
  const [checked, setChecked] = useState<PracticeOutcome | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setMarks(TRUTH);
    setChecked("correct");
  }, [revealed, outcome]);

  const mark = (id: string, m: Mark) => { if (!done) { setMarks((p) => ({ ...p, [id]: m })); setChecked(null); } };
  const check = () => { const r = checkMarks(marks); setChecked(r); submit(r); };
  const left = ROWS.filter((r) => !marks[r.id]).length;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "三处都找到了，改过来档案就能交" };
  else if (revealed) note = { tone: "right", text: "换成了标好的结果，对照看是哪三处" };
  else if (checked === "other") note = { tone: "wrong", text: `还有 ${left} 行没选` };
  else if (checked && checked !== "correct") note = { tone: "wrong", text: "有的行标得不对，对着右边原始记录再看" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="consist">
        <div className="consist-list">
          <span className="task-label">AI 列出的核对表 · 每行选一致或不一致</span>
          {ROWS.map((r) => {
            const m = marks[r.id];
            const showFix = done && r.truth === "bad";
            return (
              <div key={r.id} className={`consist-row${showFix ? " flagged" : ""}`}>
                <span className="consist-file mono" lang="en">{r.file}</span>
                <span className="consist-item">{r.item}</span>
                <span className="consist-text">{showFix ? <><s>{r.text}</s> → {r.fix}</> : r.text}</span>
                <span className="mark-group" role="group" aria-label={`${r.file} ${r.item}`}>
                  <button type="button" className={`mark-btn ok${m === "ok" ? " picked" : ""}`} aria-pressed={m === "ok"} onClick={() => mark(r.id, "ok")} disabled={done}>一致</button>
                  <button type="button" className={`mark-btn bad${m === "bad" ? " picked" : ""}`} aria-pressed={m === "bad"} onClick={() => mark(r.id, "bad")} disabled={done}>不一致</button>
                </span>
              </div>
            );
          })}
        </div>
        <div className="stack">
          <div className="truth-card">
            <span className="task-label">原始记录</span>
            <dl>
              <dt>网址</dt><dd className="mono">https://www.example.com/</dd>
              <dt>新文章发布</dt><dd className="mono">2026-11-20</dd>
              <dt>guide-1 点击率</dt><dd className="mono">0.9% → 1.5%</dd>
              <dt>上线日期</dt><dd>价格和服务页 11-13 · guide-1 11-14 · 内链 11-15</dd>
              <dt>内链</dt><dd>7 条</dd>
              <dt>维修单</dt><dd>37 单（workshop-notes.md）</dd>
            </dl>
            <p className="fact-src">compare-14-days.csv · 网址检查 · 改动日志</p>
          </div>
          <div className="plan-actions">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify (the one live file, four checks light up) ───────────── */

const LIVE = [
  { k: "状态", v: "200", note: "开发者工具 → Network" },
  { k: "作者和日期", v: "都在", note: "author-profile.md 核对" },
  { k: "内链", v: "2 条", note: "guide-1、服务页各 1 条" },
  { k: "网址检查", v: "网址已在 Google 上", note: "没显示就写“已请求，等待中”和日期" }
] as const;

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 第 4 步" title="新文章，要打开看" tone="night">
      <div className="live-grid">
        <div className="browser-card">
          <div className="browser-bar"><i /><i /><i /><span className="mono" lang="en">https://www.example.com/squeaky-disc-brakes.html</span></div>
          <div className="browser-body">
            <strong>碟刹异响</strong>
            <p>作者 阿森 · 2026-11-20 发布</p>
            <p className="muted">文中数字：37 单、21 单油污、17 单喷雾链条油（对 workshop-notes.md）</p>
          </div>
        </div>
        <ul className="live-checks">
          {LIVE.map((c, i) => (
            <li key={c.k} className={step >= 1 ? "on" : ""} style={{ transitionDelay: step === 1 ? `${i * 160}ms` : undefined }}>
              <span className="tick" aria-hidden>✓</span>
              <span><b>{c.k}</b> {c.v}</span>
              <small>{c.note}</small>
            </li>
          ))}
        </ul>
      </div>
      <p className={`data-note night ${show(step, 2)}`}>还没显示收录：写“已请求编入索引，等待中”和日期，别写“已收录”。</p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结 · 结课" title="这节课你学会了">
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><PackCard /></div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">{narration.summary.next}</p>
          </div>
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
