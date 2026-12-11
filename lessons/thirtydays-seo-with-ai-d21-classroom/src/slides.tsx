import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 21 (series seo-with-ai, day seo-robots-sitemap).
 * Source: jr-ai-learning docs/30-days-series/plans/seo-with-ai.json day 21 and content/thirty-days/
 * seo-with-ai-days-5.ts (the check record reference, steps and mistakes); robots.txt and sitemap.xml
 * are the course practice pack's files for the bike shop at https://www.example.com/.
 * Visual: Day 1's talk-deck-3d look; the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const RIGHT_LINE = "Sitemap: https://www.example.com/sitemap.xml";

const ROBOTS = [
  { line: "User-agent: *", means: "下面的规则对所有抓取程序生效", ok: true },
  { line: "Disallow: /admin/", means: "不让抓后台，保留", ok: true },
  { line: "Disallow: /drafts/", means: "不让抓草稿，保留", ok: true },
  { line: "Sitemap: http://example.com/sitemap.xml", means: "协议是 http，域名缺 www：地址不对", ok: false }
];

const OLD_URLS = [
  { path: "/", keep: true, why: "首页" },
  { path: "services.html", keep: true, why: "正常页面" },
  { path: "pricing.html", keep: true, why: "正常页面" },
  { path: "old-page.html", keep: false, why: "Day 22 要改成跳转" },
  { path: "spring-sale.html", keep: false, why: "已经 404" },
  { path: "drafts/winter-tips.html", keep: false, why: "被 robots.txt 拦着" }
];

const ADDED = ["booking.html", "guide-1.html", "puncture-repair-guide.html", "brake-pads-guide.html", "tubeless-vs-tubes.html", "about.html", "contact.html", "gear-adjustment-guide.html", "blog.html", "winter-bike-storage.html", "squeaky-disc-brakes.html"];

/** The day's result: the fixed line and the 14-URL sitemap. */
function ResultCard() {
  return (
    <div className="record">
      <span className="record-title">核对记录</span>
      <code className="fixed-line" lang="en">{RIGHT_LINE}</code>
      <dl>
        <dt>误拦</dt><dd>0 个重要页面</dd>
        <dt>站点地图</dt><dd>留 3 · 删 3 · 加 11 = <span className="verified">14</span></dd>
      </dl>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in">检查 <span className="shine">robots.txt</span><br />和站点地图</h1>
          <p className="lead cover-in">两个只有几行的文件：读懂每一行，看有没有误拦重要页面，改对 Sitemap 地址，把站点地图理成该有的样子。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="cover-stage">
          <Orbit items={["User-agent", "Disallow", "https + www", "404", "14 个网址"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · files ───────────── */

function FilesSlide() {
  const step = useStep("files");
  return (
    <Frame slideId="files" eyebrow="讲解" title="两个文件，各管一件事">
      <div className="two-files">
        <article className={`file-face wash-sky flip3d${at(step, 0)}`}>
          <span className="task-label">robots.txt</span>
          <strong>哪些路径不要进</strong>
          <p>放在网站根目录，给 Google 的抓取程序看</p>
        </article>
        <article className={`file-face wash-mint flip3d${at(step, 1)}`}>
          <span className="task-label">sitemap.xml</span>
          <strong>想让它看哪些页面</strong>
          <p>一份网页清单，帮 Google 找到页面</p>
        </article>
      </div>
      <div className={`risk-row ${show(step, 2)}`}>
        <p><b>重要页面被误拦</b>Google 进不去</p>
        <p><b>清单里全是 404</b>Google 一直读到废信息</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · robots (night: read the four lines) ───────────── */

function RobotsSlide() {
  const step = useStep("robots");
  const active = useActiveNode(step, 2, (s) => Math.min(s, 1));
  return (
    <Frame slideId="robots" eyebrow="讲解 · 课程练习包" title="逐行读 robots.txt" tone="night">
      <div className="robots-file">
        {ROBOTS.map((r, i) => (
          <div key={r.line} className={`robots-line${r.ok ? "" : " bad"}${(i < 3 ? active === 0 : active === 1) ? " active" : ""}`}>
            <code lang="en">{r.line}</code>
            <span>{r.means}</span>
          </div>
        ))}
        <div className={`robots-line fix ${show(step, 1)}`}>
          <code lang="en">{RIGHT_LINE}</code>
          <span>和地址栏逐字一样：https，带 www</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-noindex"
          question={inLang("drafts/winter-tips.html 不想出现在搜索里，现在被 /drafts/ 拦着。怎么做？", "You want drafts/winter-tips.html kept out of search; /drafts/ is blocked. What do you do?")}
          options={[
            { label: inLang("继续拦着，再给页面加 noindex", "Keep it blocked and add noindex"), outcome: "wrong:both" },
            { label: inLang("把 robots.txt 里的 Disallow 全删掉", "Delete every Disallow line"), outcome: "wrong:delete" },
            { label: inLang("把它列进站点地图", "List it in the sitemap"), outcome: "other" },
            { label: inLang("不拦它，页面里写 noindex，不进站点地图", "Unblock it, add noindex, keep it out of the sitemap"), outcome: "correct" }
          ]}
          rightNote="Google 读得到页面，才看得到 noindex"
          retryNote="noindex 写在哪？Google 读得到吗？"
        />
        <div className="gate3d">
          <div className="gate-card"><code lang="en">Disallow: /drafts/</code><p>Google 不进门</p></div>
          <span className="gate-arrow" aria-hidden>✕</span>
          <div className="gate-card dim"><code lang="en">&lt;meta name="robots" content="noindex"&gt;</code><p>写在门里面，它读不到</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const STEPS = [
  { no: 1, head: "打开读一遍", body: "域名后面加 /robots.txt，整段复制，逐行读", out: "逐行解释" },
  { no: 2, head: "对比路径", body: "重要页面的路径以 Disallow 开头 = 被拦", out: "误拦 0 个" },
  { no: 3, head: "改 Sitemap 行", body: "和地址栏逐字一样，贴进浏览器能看到 XML", out: "https + www" },
  { no: 4, head: "核对清单并提交", body: "每个网址留、删或加；Search Console 提交", out: "状态 · 网址数" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 3));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="核对四步：先读，再改" tone="night">
      <ol className="flow3d">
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
      <p className={`night-note ${show(step, 2)}`}>Google 只读域名根目录下的 robots.txt；github.io 练习站的文件在 /仓库名/ 下，当文件核对就行</p>
    </Frame>
  );
}

/* ───────────── 6 · sitemap ───────────── */

function SitemapSlide() {
  const step = useStep("sitemap");
  return (
    <Frame slideId="sitemap" eyebrow="讲解" title="站点地图：留 3，删 3，加 11">
      <div className="sitemap-grid">
        <div className="url-list">
          {OLD_URLS.map((u, i) => (
            <div key={u.path} className={`url-row${i < 3 ? at(step, 0) + " keep" : at(step, 1) + " drop"}`}>
              <code lang="en">{u.path}</code><span className="tag">{u.keep ? "留" : "删"}</span><small>{u.why}</small>
            </div>
          ))}
        </div>
        <div className={`add-list ${show(step, 2)}`}>
          <span className="task-label">对照 pages.csv 加上（11 个）</span>
          <div className="add-chips">{ADDED.map((p) => <code key={p} lang="en">{p}</code>)}</div>
          <p className="total">3 + 11 = <b>14</b> 个网址</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice (flat, program-checked) ───────────── */

type CheckId = "line" | "keep" | "count";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "line", text: "Sitemap 一行和真实地址逐字一样" },
  { id: "keep", text: "6 个网址留删判断正确" },
  { id: "count", text: "要加的网址数正确" }
];

const normalize = (s: string) => s.trim().replace(/\s+/g, " ").replace(/^sitemap\s*:\s*/i, "Sitemap: ");

function judge(line: string, picks: Record<string, boolean | undefined>, count: string) {
  const fails: Record<CheckId, boolean> = {
    line: normalize(line) !== RIGHT_LINE,
    keep: OLD_URLS.some((u) => picks[u.path] !== u.keep),
    count: count.trim() !== "11"
  };
  return { fails, first: CHECKS.find((c) => fails[c.id])?.id ?? null };
}

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("sitemap-fix");
  const [line, setLine] = useState("Sitemap: http://example.com/sitemap.xml");
  const [picks, setPicks] = useState<Record<string, boolean | undefined>>({});
  const [count, setCount] = useState("");
  const [fails, setFails] = useState<Record<CheckId, boolean> | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setLine(RIGHT_LINE);
    setPicks(Object.fromEntries(OLD_URLS.map((u) => [u.path, u.keep])));
    setCount("11");
  }, [revealed, outcome]);

  const check = () => {
    const untouched = !line.trim() && Object.keys(picks).length === 0 && !count.trim();
    setEmpty(untouched);
    if (untouched) { setFails(null); submit("error"); return; }
    const result = judge(line, picks, count);
    setFails(result.fails);
    submit(result.first ? `wrong:${result.first}` : "correct");
  };
  const pick = (path: string, keep: boolean) => { if (!done) { setPicks((p) => ({ ...p, [path]: keep })); setFails(null); } };
  const stateOf = (id: CheckId) => (done ? "ticked" : !fails ? "" : fails[id] ? "missed" : "ticked");
  const rowWrong = (path: string, keep: boolean) => !done && fails?.keep && picks[path] !== keep;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "全对：一行改好，清单一共 14 个网址" };
  else if (revealed) note = { tone: "right", text: "这是改好的样子" };
  else if (empty) note = { tone: "wrong", text: "先写 Sitemap 那一行，再给六个网址点留或删" };
  else if (fails) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="改一行，理一份清单">
      <div className="practice">
        <div className="stack">
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">① 改好最后一行（网站在 https://www.example.com/）</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <input className="line-input" lang="en" value={line} onChange={(e) => { setLine(e.target.value); setFails(null); }} disabled={done} aria-label="Sitemap 一行" spellCheck={false} />
          </div>
          <div className="paste-box">
            <span className="task-label">② 站点地图原来的 6 个网址</span>
            {OLD_URLS.map((u) => (
              <div key={u.path} className={`pick-row${rowWrong(u.path, u.keep) ? " wrong-row" : ""}`}>
                <code lang="en">{u.path}</code>
                <span className="seg">
                  <button type="button" className={picks[u.path] === true ? "on keep" : ""} onClick={() => pick(u.path, true)} disabled={done} aria-label={`${u.path} 留`}>留</button>
                  <button type="button" className={picks[u.path] === false ? "on drop" : ""} onClick={() => pick(u.path, false)} disabled={done} aria-label={`${u.path} 删`}>删</button>
                </span>
              </div>
            ))}
            <label className="count-row">③ 对照 pages.csv 的 14 个页面，还要加几个？
              <input type="number" min={0} value={count} onChange={(e) => { setCount(e.target.value); setFails(null); }} disabled={done} aria-label="要加几个" />
            </label>
          </div>
        </div>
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
          <CopyBox label="核对你自己的站点地图，发给 AI" text={ASK} lines />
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><ResultCard /></div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">明天：{narration.summary.next}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <FilesSlide key="files" />,
  <RobotsSlide key="robots" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <SitemapSlide key="sitemap" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
