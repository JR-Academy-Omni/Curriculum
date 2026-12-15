import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { PanelButton, RefText, Shots } from "./panels";

/*
 * 30 天入门 SEO · Day 1 (series seo-with-ai, day seo-connect-gsc).
 * Source: jr-ai-learning apps/app/src/react-app/domains/career/content/thirty-days/seo-with-ai-days-1.ts
 * (seo-connect-gsc: steps, the 7-row verification note, mistakes) and docs/30-days-series/plans/seo-with-ai.json (Day 1).
 * Visual: talk-deck-3d (dark cover scene, 3D cards, lifted step nodes); questions and practice stay flat.
 */

/** The address the class works with: what the browser's address bar shows for the site. */
const SITE = "https://www.example.com/";
const GSC_URL = "search.google.com/search-console";

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden>
      <rect x="3" y="7" width="10" height="7" rx="2" fill="currentColor" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** A browser address bar showing the site's real address. */
function AddressBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`address-bar${dark ? " dark" : ""}`}>
      <span className="dots" aria-hidden><i /><i /><i /></span>
      <span className="url"><LockIcon /><span lang="en">{SITE}</span></span>
    </div>
  );
}

/** The day's result: the verification note. `full` shows all 7 rows the lesson asks for. */
function RecordCard({ full = false }: { full?: boolean }) {
  return (
    <div className="record">
      <span className="record-title">Search Console 验证记录</span>
      <dl>
        <dt>网站地址</dt><dd className="mono" lang="en">{SITE}</dd>
        {full && (<><dt>资源类型</dt><dd>网址前缀</dd></>)}
        <dt>验证方式</dt><dd>HTML 标签</dd>
        {full && (<><dt>改了哪里</dt><dd>首页 head 里贴了验证标签</dd></>)}
        <dt>状态</dt><dd><span className="verified">✓ 已验证</span></dd>
        {full && (<><dt>记录日期</dt><dd>今天的日期</dd><dt>明天读数用</dt><dd>自己网站的，或课程的 pages.csv</dd></>)}
      </dl>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">接上 Google Search Console</span><br />验证你的网站</h1>
          <p className="lead cover-in">SEO 就是搜索引擎优化。第一天只做一件事：把 Google 官方的免费工具 Search Console 接到你的网站上。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>还没有网站？用课程准备的五页练习网站，免费放到 GitHub Pages 上</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["收录", "搜索词", "曝光", "点击", "月报"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <RecordCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (flip cards) ───────────── */

const SHOWS = [
  { tone: "sky", head: "哪些页面被收录了", note: "收录：Google 把网页放进它的库里，别人搜的时候才有可能搜到" },
  { tone: "mint", head: "别人搜什么词看到了你", note: "这些词叫查询词，挑关键词时要用" },
  { tone: "sunshine", head: "被看到几次、被点了几次", note: "看到叫曝光，点进来叫点击" }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="Search Console：Google 眼里你的网站">
      <div className="what">
        <div className="tool-card">
          <span className="tool-name" lang="en">Google Search Console</span>
          <span className="tool-free">Google 官方 · 免费</span>
          <span className="tool-url mono" lang="en">search.google.com<br />/search-console</span>
        </div>
        <div className="show-cards">
          {SHOWS.map((item, i) => (
            <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, i === 0 ? 1 : 2)}`}>
              <span className="show-no">0{i + 1}</span>
              <strong>{item.head}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </div>
      <p className={`data-note ${show(step, 3)}`}>后面 29 天查收录、挑关键词、写月报，数据都从这里来。</p>
      <div className="panel-row"><UsesPanel /></div>
    </Frame>
  );
}

/** Two situations from the course's own site data (Day 2 pages.csv, Day 3 not-indexed-urls.csv). */
function UsesPanel() {
  return (
    <PanelButton label="看两个例子：什么时候会用到它" title="两个例子：接上以后，先看哪里">
      <RefText title="例 1 · 重要页面在 Google 上搜不到" lines={[
        "街角单车工坊写了一页工具清单 tools-checklist.html，在 Google 上怎么也搜不到。",
        "先别急着改内容，先查收录：Search Console 里这一页写着 Crawled - currently not indexed，意思是 Google 来看过，但没放进库里。没收录，别人当然搜不到。",
        "所以先弄清楚为什么没收录，再谈排名。这是 Day 3 要做的事。"
      ]} />
      <RefText title="例 2 · 很多人看到，却很少有人点" lines={[
        "另一页 guide-1.html，三个月里在搜索结果中出现了 9870 次，只有 95 个人点进来，点击率 1.0%。同一个网站的预约页是 11.3%。",
        "页面已经收录，也有人看到，问题多半在“看到了不想点”。去看这些人搜的是什么词，再看标题有没有回答他们要找的东西。",
        "不接 Search Console，这两个数你都看不到，只能猜。"
      ]} />
      <table className="orders">
        <caption>街角单车工坊 · 2026-08-01 至 2026-10-31</caption>
        <thead><tr><th>页面</th><th>点击</th><th>曝光</th><th>点击率</th></tr></thead>
        <tbody>
          <tr><td>guide-1.html</td><td>95</td><td>9870</td><td>1.0%</td></tr>
          <tr><td>booking.html</td><td>120</td><td>1060</td><td>11.3%</td></tr>
        </tbody>
      </table>
    </PanelButton>
  );
}

/** The real Search Console screens (captured 2026-12-15, Chinese interface), then what to do on the last two. */
function ScreensPanel({ primary }: { primary?: boolean }) {
  return (
    <PanelButton primary={primary} label="看真实界面：从添加网站到已验证" title="Search Console 里点哪里">
      <Shots items={[
        { src: "images/gsc-01-add.jpg", title: "添加网站", text: "打开 search.google.com/search-console，用你的 Google 账号登录，点 ①“添加网站”。以前加过网站的，点左上角的资源名称，再点“添加资源”。" },
        { src: "images/gsc-02-prefix.jpg", title: "选网址前缀", text: "选右边的 ①“网址前缀”，把地址栏里的完整网址贴进 ②，点 ③“继续”。左边的“网域”只能用 DNS 验证，今天不选。" }
      ]} />
      <RefText title="第 3 步 · 选验证方式" lines={[
        "点“继续”后会列出几种验证方法，找到“HTML 标记”（也叫 HTML 标签），点开，复制以 <meta name=\"google-site-verification\" 开头的那一行。",
        "贴进首页 index.html 的 head 部分，放在 title 那一行下面，保存并发布。GitHub Pages 要等一两分钟才更新。",
        "发布后先自查：打开你的首页，右键“查看网页源代码”，搜 google-site-verification，搜得到再往下走。"
      ]} />
      <RefText title="第 4 步 · 点验证" lines={[
        "回到 Search Console 点“验证”。页面告诉你所有权已验证，就接上了，把日期记进验证记录。",
        "没通过，先回去查首页源代码里有没有那一行，再点一次。别删掉那行标签，删了以后验证会失效。"
      ]} />
    </PanelButton>
  );
}

/* ───────────── 3 · address (3D address cards) ───────────── */

const WRITINGS = [
  { url: "http://example.com", match: false },
  { url: "https://example.com", match: false },
  { url: "http://www.example.com", match: false },
  { url: "https://www.example.com", match: true }
] as const;

function AddressSlide() {
  const step = useStep("address");
  return (
    <Frame slideId="address" eyebrow="讲解 · 第一步" title="网址照着地址栏抄，一个字母都别改" tone="night">
      <AddressBar dark />
      <div className={`writings${at(step, 2)}`}>
        {WRITINGS.map((w, i) => (
          <div key={w.url} className={`writing flip3d${at(step, 1)}${w.match ? " match" : ""}`} style={{ transitionDelay: step >= 1 && step < 2 ? `${i * 90}ms` : undefined }}>
            <span className="writing-url mono" lang="en">
              <b>{w.url.startsWith("https") ? "https" : "http"}</b>://{w.url.includes("www.") ? <b>www.</b> : null}example.com
            </span>
            <span className="writing-verdict">{w.match ? "✓ 和地址栏一致" : "对不上：数据可能是空的"}</span>
          </div>
        ))}
      </div>
      <p className={`night-note ${show(step, 3)}`}>少一个 s，Google 就当是另一个地址</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-address"
          question={inLang("照这个地址栏，添加网站时该填哪一个？", "Going by this address bar, which address do you enter when you add the site?")}
          options={[
            { label: "http://www.example.com", outcome: "wrong:http" },
            { label: "https://example.com", outcome: "wrong:no-www" },
            { label: "https://www.example.com", outcome: "correct" },
            { label: "http://example.com", outcome: "other" }
          ]}
          rightNote="和地址栏一模一样，数据才对得上"
          retryNote="对照地址栏：开头和 www 都看一眼"
        />
        <div className="stack check-bar">
          <span className="task-label">你的网站在浏览器里打开是这样</span>
          <AddressBar />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "登录", body: "打开 Search Console，用你的 Google 账号登录", out: "进入后台" },
  { no: 2, head: "添加网站", body: "选“网址前缀”，把地址栏里的网址整段复制，原样贴进去", out: "网址和地址栏一致" },
  { no: 3, head: "选验证方式", body: "向 Google 证明这个网站归你管：HTML 标签或 DNS", out: "按下面一种做好" },
  { no: 4, head: "点验证", body: "回到 Search Console 点验证", out: "看到“已验证”" }
] as const;

/** demo-01 → node 1, demo-02 → node 2, demo-03/04 → node 3, demo-05 → node 4. */
const nodeOfStep = (step: number) => [0, 1, 2, 2, 3][Math.min(step, 4)];

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="添加网站并验证，一共四步" tone="night">
      <span className="gsc-pill mono" lang="en">{GSC_URL}</span>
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
      <div className={`methods ${show(step, 3)}`}>
        <article className="method rise">
          <b>HTML 标签</b>
          <p>Google 给你一行代码，贴进首页代码开头的 head 部分，保存发布</p>
        </article>
        <article className="method rise">
          <b>DNS</b>
          <p>去你买域名的地方，在后台加一条 Google 给的记录</p>
        </article>
      </div>
      <div className="panel-row"><ScreensPanel /></div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat) ───────────── */

const TEMPLATE =
  "Search Console 验证记录\n网站地址（照地址栏原样）：\n资源类型（网址前缀 / 网域）：\n验证方式（HTML 标签 / DNS）：\n改了哪里：\n状态：\n记录日期：\n明天读数用（自己网站的表现报告 / 课程的 pages.csv）：";

const CHECKS = [
  { id: "address", text: "网站地址和浏览器地址栏一字不差：https 还是 http、有没有 www 都对上" },
  { id: "method", text: "写明了资源类型和验证方式：网址前缀还是网域，HTML 标签还是 DNS" },
  { id: "verified", text: "Search Console 显示“已验证”，记录里写了状态和日期" },
  { id: "source", text: "写明明天读数用哪份数据：自己网站的表现报告，还是课程的 pages.csv" }
] as const;

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("gsc-record");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>照四步接上你的网站，复制 ① 填好记录，再把 ② 和记录一起发给 AI，最后对照下面四条。</p>
          </div>
          <div className="panel-row tight"><ScreensPanel primary /></div>
          <TaskChecklist practiceId="gsc-record" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是填好的记录，对照四条看一遍</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <RecordCard full />
          ) : (
            <>
              <CopyBox label="① 验证记录（复制后填写）" text={TEMPLATE} lines />
              <CopyBox label="② 发给 AI，请它帮你检查" text={ASK} lines />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

/** pitfalls-01/02 → card 1, pitfalls-03 → card 2, pitfalls-04 → card 3. */
const cardOfStep = (step: number) => [0, 0, 1, 2][Math.min(step, 3)];

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, cardOfStep);
  const shown = (n: number) => (Number.isFinite(step) ? cardOfStep(step) >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 接上之后" title="三件事别误会" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">2–3 天</span>
          <p>表现报告里的数据，通常要晚 2–3 天才出来</p>
          <span className={`pit-chip ${show(step, 1)}`}>按美国太平洋时间算一天：在悉尼、北京看，日期可能差一天</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">实时测试<br />≠ 已收录</span>
          <p>网址检查里的实时测试通过了，只说明 Google 现在能读到这一页</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">不承诺排名</span>
          <p>接上工具不会让排名变好，这门课也不承诺排名和流量。它像一面镜子，先让你看清现状</p>
        </article>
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
          <div className="shot-wrap"><div className="shot"><RecordCard full /></div></div>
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
  <WhatSlide key="what" />,
  <AddressSlide key="address" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
