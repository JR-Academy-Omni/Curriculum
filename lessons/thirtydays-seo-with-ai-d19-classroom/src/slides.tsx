import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 19 (series seo-with-ai, day seo-eeat-signals).
 * Source: jr-ai-learning docs/30-days-series/plans/seo-with-ai.json day 19 and content/thirty-days/
 * seo-with-ai-days-4.ts (author block, dates, the two source links, mistakes); author facts from the
 * course file author-profile.md. The two official links are the lesson's real manufacturer pages: SRAM's
 * Disc Brake Troubleshooting (bed-in) and Liqui Moly's Bike Chain Spray product page; "原文" quotes them.
 * Visual: Day 1's talk-deck-3d look; the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

const AUTHOR_TEXT = "作者：林森（客人都叫他阿森），街角单车工坊店主、单车维修师傅。做单车维修 11 年，开店前在一家连锁车行做了 6 年师傅。本文的 37 单都是他 2026 年 9–10 月在店里亲手处理的。";

/** The day's result: the article with its author block, dates and sources. */
function AuthorCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="doc-card">
      <span className="doc-file">squeaky-disc-brakes.html · 标题下面</span>
      <p className="doc-h1">碟刹异响怎么处理？</p>
      <div className="byline">
        <span className="avatar" aria-hidden>森</span>
        <p>{compact ? "林森（阿森）· 店主、维修师傅 · 做单车维修 11 年 · 文中 37 单是他亲手处理的" : AUTHOR_TEXT}</p>
      </div>
      <p className="date-line">发布：2026-11-20｜最后更新：2026-11-20</p>
      <ul className="doc-meta"><li>作者块</li><li>日期</li><li>2 条官方来源</li></ul>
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
          <h1 className="hero-title cover-in"><span className="shine">谁写的、何时写的</span><br />出处在哪</h1>
          <p className="lead cover-in">给定稿加三样读者能核对的东西：作者简介块，发布和更新日期，至少 2 条官方来源链接。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="cover-stage">
          <Orbit items={["作者", "11 年", "37 单", "发布日期", "官方来源"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <AuthorCard compact />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · three questions (cards flip to their answer) ───────────── */

const THREE = [
  { q: "谁写的？", a: "作者简介块", note: "名字、身份、做了多少年，他和这篇文章的关系", tone: "sky" },
  { q: "什么时候写的？", a: "发布和更新日期", note: "写在页面上看得见的地方", tone: "mint" },
  { q: "凭什么信？", a: "官方来源链接", note: "厂商说明书、官方指南这类一手出处", tone: "sunshine" }
] as const;

function ThreeSlide() {
  const step = useStep("three");
  return (
    <Frame slideId="three" eyebrow="讲解" title="读者点进来，先问三件事">
      <div className="three">
        {THREE.map((item) => (
          <div key={item.q} className={`flipper${step >= 1 ? " flipped" : ""}`}>
            <div className="flipper-inner">
              <article className="face front"><span className="face-q">读者想</span><strong>{item.q}</strong></article>
              <article className={`face back wash-${item.tone}`}><span className="face-q">{item.q}</span><strong>{item.a}</strong><p>{item.note}</p></article>
            </div>
          </div>
        ))}
      </div>
      <p className={`data-note ${show(step, 2)}`}>Google 建议：读者会想知道作者的地方，写上准确的作者信息。E-E-A-T（经验、专业、权威、可信）可以用来想内容值不值得信，但它本身不是具体的排名因素。</p>
    </Frame>
  );
}

/* ───────────── 3 · profile → author block ───────────── */

const PROFILE = [
  "姓名：林森（客人都叫他阿森）",
  "身份：街角单车工坊店主，单车维修师傅",
  "经历：做单车维修 11 年，开店前在一家连锁车行做了 6 年师傅",
  "证书：持有一家变速零件厂商的维修培训结业证书（证书照片在店里墙上，网站上没有）",
  "自己骑：每天骑车通勤 14 公里，周末骑公路车",
  "可以公开的联系方式：店里电话和网站的预约页 booking.html"
];

function ProfileSlide() {
  const step = useStep("profile");
  return (
    <Frame slideId="profile" eyebrow="讲解 · 课程资料" title="作者块：只写能核对的事">
      <div className="profile-grid">
        <div className="file-card">
          <span className="task-label">author-profile.md</span>
          <ul>{PROFILE.map((line) => <li key={line}>{line}</li>)}</ul>
        </div>
        <div className={`stack lift${at(step, 1)}`}>
          <div className="doc-card flat">
            <span className="doc-file">作者简介块</span>
            <p className="doc-line">作者：林森（客人都叫他阿森），街角单车工坊店主、单车维修师傅。做单车维修 11 年，开店前在一家连锁车行做了 6 年师傅；持有一家变速零件厂商的维修培训结业证书。每天骑车通勤 14 公里。<mark>本文的 37 单都是他 2026 年 9–10 月在店里亲手处理的。</mark></p>
          </div>
          <div className={`no-write ${show(step, 2)}`}>
            <span className="task-label">没写的</span>
            <p>证书照片网站上没有：只写“持有结业证书”，不放链接、不写编号</p>
            <p>“资深专家”“权威”：资料里没有，没法核对</p>
          </div>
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
          practiceId="check-date"
          question={inLang("计划 11 月 20 日上线，推迟到 22 日才真上线。发布日期写哪天？", "Planned for 20 November, it actually went live on the 22nd. Which publish date do you write?")}
          options={[
            { label: "2026-11-19（写好的那天）", outcome: "wrong:written" },
            { label: "2026-11-20（计划上线）", outcome: "wrong:planned" },
            { label: "2026-11-22（真上线）", outcome: "correct" },
            { label: inLang("不写日期，免得显得旧", "No date, so it never looks old"), outcome: "other" }
          ]}
          rightNote="写真上线的那天"
          retryNote="读者看到它，是哪一天？"
        />
        <ol className="timeline3d">
          <li><b>11-19</b>作者块和日期写好</li>
          <li><b>11-20</b>计划上线</li>
          <li className="live"><b>11-22</b>页面真正上线</li>
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const STEPS = [
  { no: 1, head: "作者块", body: "放在 H1 下面：名字、身份、年限、和文章的关系", out: "60–100 字" },
  { no: 2, head: "日期", body: "发布、最后更新，写在页面上看得见的地方", out: "发布｜最后更新" },
  { no: 3, head: "官方来源", body: "跟在它支持的那句话后面，链接文字写清来源", out: "至少 2 条" },
  { no: 4, head: "一手出处", body: "没有公开链接的记录写清出处；照片写替代文字", out: "每个数字有出处" },
  { no: 5, head: "当一回读者", body: "让 AI 问三问：谁写的？什么时候？出处在哪？", out: "三问都有答案" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="补齐五步：作者、日期、来源" tone="night">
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
      <p className={`night-note ${show(step, 2)}`}>课程里两条来源是 SRAM 的碟刹磨合说明和 Liqui Moly 的链条油产品页，都是英文，点开找到原话再放；用自己网站时换成你打开核对过的官方页面</p>
    </Frame>
  );
}

/* ───────────── 6 · practice (on the page: build the block, place the links) ───────────── */

type CheckId = "author" | "title" | "place" | "linktext";
type Fact = { id: string; text: string; real: boolean; role?: "who" | "years" | "relation" };

const FACTS: Fact[] = [
  { id: "name", text: "林森（客人都叫他阿森），街角单车工坊店主、单车维修师傅", real: true, role: "who" },
  { id: "years", text: "做单车维修 11 年，开店前在一家连锁车行做了 6 年师傅", real: true, role: "years" },
  { id: "expert", text: "资深业内专家", real: false },
  { id: "cert", text: "持有一家变速零件厂商的维修培训结业证书", real: true },
  { id: "intl", text: "拥有多项国际认证", real: false },
  { id: "ride", text: "每天骑车通勤 14 公里", real: true },
  { id: "jobs", text: "本文的 37 单都是他 2026 年 9–10 月在店里亲手处理的", real: true, role: "relation" },
  { id: "fans", text: "10 万骑友的选择", real: false }
];

const SENTENCES = [
  { id: "lube", text: "给链条上油时挡住碟片。" },
  { id: "bed", text: "新刹车片装上以后要磨合：从中速刹到慢速，重复 20 次左右。" },
  { id: "price", text: "刹车调整每个 $25，看原因 10–25 分钟。" }
];

const LINKS = [
  { id: "brake", source: "SRAM 的碟刹磨合说明", url: "https://www.sram.com/en/learn/disc-brake-troubleshooting", says: "新刹车要先磨合：中速用力刹到步行速度，重复约 20 次", right: "bed" },
  { id: "lubeMaker", source: "Liqui Moly 的链条油产品说明", url: "https://www.liqui-moly.com/en/gb/bike-chain-spray-p003247.html", says: "薄薄喷在干燥的链条上，避免接触刹车", right: "lube" }
] as const;

const LINK_TEXTS = ["点这里", "SRAM 的碟刹磨合说明", "了解更多"] as const;

function judge(picked: string[], place: Record<string, string>, linkText: string): CheckId | "none" | null {
  if (picked.length === 0 && !Object.values(place).some(Boolean) && !linkText) return "none";
  if (FACTS.some((f) => !f.real && picked.includes(f.id))) return "title";
  if (!["who", "relation"].every((role) => FACTS.some((f) => f.role === role && picked.includes(f.id)))) return "author";
  if (LINKS.some((l) => place[l.id] !== l.right)) return "place";
  if (linkText !== "SRAM 的碟刹磨合说明") return "linktext";
  return null;
}

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "author", text: "作者块有名字、身份，和他与这篇文章的关系" },
  { id: "title", text: "没有资料里没有的头衔或背书" },
  { id: "place", text: "两条来源各自跟在它支持的那句话后面" },
  { id: "linktext", text: "链接文字写清是什么来源" }
];

const ANSWER = { picked: ["name", "years", "cert", "ride", "jobs"], place: { brake: "bed", lubeMaker: "lube" }, linkText: "SRAM 的碟刹磨合说明" };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("eeat-block");
  const [picked, setPicked] = useState<string[]>([]);
  const [place, setPlace] = useState<Record<string, string>>({ brake: "", lubeMaker: "" });
  const [linkText, setLinkText] = useState("");
  const [verdict, setVerdict] = useState<CheckId | "none" | null | undefined>(undefined);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    setPicked(ANSWER.picked); setPlace(ANSWER.place); setLinkText(ANSWER.linkText);
  }, [revealed, passed]);

  const toggle = (id: string) => {
    if (done) return;
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setVerdict(undefined);
  };
  const check = () => {
    const result = judge(picked, place, linkText);
    setVerdict(result);
    if (result === "none") submit("error");
    else if (result) submit(`wrong:${result}`);
    else submit("correct");
  };

  const fails: Record<CheckId, boolean> = {
    title: FACTS.some((f) => !f.real && picked.includes(f.id)),
    author: !["who", "relation"].every((role) => FACTS.some((f) => f.role === role && picked.includes(f.id))),
    place: LINKS.some((l) => place[l.id] !== l.right),
    linktext: linkText !== "SRAM 的碟刹磨合说明"
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : verdict === undefined || verdict === "none" ? "" : fails[id] ? "missed" : "ticked");

  const block = FACTS.filter((f) => picked.includes(f.id)).map((f) => f.text).join("；");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: "谁写的、凭什么能写、出处在哪，这一页都找得到" };
  else if (revealed) note = { tone: "right", text: "这是做好的样子：只用资料里的事实" };
  else if (verdict === "none") note = { tone: "wrong", text: "先点选作者块的说法，再给两条链接选位置" };
  else if (verdict) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="拼作者块，放来源链接">
      <div className="practice eeat">
        <div className="stack">
          <div className="pick-box">
            <span className="task-label">① 点选要写进作者块的说法</span>
            <div className="chips">
              {FACTS.map((f) => (
                <button key={f.id} type="button" className={`chip${picked.includes(f.id) ? " on" : ""}${done && !f.real ? " fake" : ""}`} onClick={() => toggle(f.id)} disabled={done} aria-pressed={picked.includes(f.id)}>{f.text}</button>
              ))}
            </div>
          </div>
          <div className="pick-box">
            <span className="task-label">② 两条官方来源，各放在哪句话后面</span>
            {LINKS.map((l) => (
              <label key={l.id} className="place-row">
                <span><b>{l.source}</b><small>原文：{l.says}</small></span>
                <select value={place[l.id]} disabled={done} onChange={(e) => { setPlace((p) => ({ ...p, [l.id]: e.target.value })); setVerdict(undefined); }}>
                  <option value="">选一句</option>
                  {SENTENCES.map((s) => <option key={s.id} value={s.id}>{s.text}</option>)}
                </select>
              </label>
            ))}
            <div className="linktext-row">
              <span>③ 第一条的链接文字：</span>
              {LINK_TEXTS.map((t) => (
                <button key={t} type="button" className={`chip small${linkText === t ? " on" : ""}`} disabled={done} onClick={() => { setLinkText(t); setVerdict(undefined); }}>{t}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="stack">
          <div className="doc-card flat preview">
            <div className="paste-head">
              <span className="doc-file">页面上的样子 · 标题下面</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <p className="doc-line">{block ? `作者：${block}。` : <span className="placeholder">点选左边的说法，这里拼出作者块</span>}</p>
            <p className="date-line">发布：2026-11-20｜最后更新：2026-11-20</p>
          </div>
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
          {!note && <p className="own-tip">用自己的网站：照这四条写你自己的作者块，链接换成你打开核对过的官方页面。</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls ───────────── */

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="补可信信息，三个坑别踩" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">署名“小编”</span>
          <p>写“小编”“编辑部”，或者干脆不写</p>
          <span className="pit-chip">写真实的人：名字、身份、他和文章的关系。没有真实作者就先不发</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">营销号转述</span>
          <p>引用别人的转述，不是官方文档</p>
          <span className="pit-chip">用厂商说明书、官方指南这类一手出处，自己打开核对过再放</span>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">日期看不见</span>
          <p>日期只写在代码里，或者写了未来的日期</p>
          <span className="pit-chip">写在读者看得见的地方，写真上线的那天；改了内容只改“最后更新”</span>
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
          <div className="shot-wrap"><div className="shot"><AuthorCard compact /></div></div>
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
  <ThreeSlide key="three" />,
  <ProfileSlide key="profile" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
