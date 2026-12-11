import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, asset, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 17 (series seo-with-ai, day seo-draft-with-proof).
 * Source: jr-ai-learning docs/30-days-series/plans/seo-with-ai.json day 17 and the lesson text in
 * content/thirty-days/seo-with-ai-days-4.ts (steps, reference draft, mistakes). Every number comes from
 * the course file workshop-notes.md (37 jobs, Sep–Oct 2026) and pricing.html.
 * Visual: Day 1's talk-deck-3d look; the question and the practice stay flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result: a draft with the learner's own additions marked. */
function DraftCard() {
  return (
    <div className="doc-card">
      <span className="doc-file">初稿 · 碟刹异响怎么处理</span>
      <p className="doc-h1"># 碟刹异响怎么处理？</p>
      <p className="doc-line"><b className="added-tag">【我补的 1】</b>2026 年 9–10 月，我们店因为“刹车响”接了 37 单</p>
      <p className="doc-line"><b className="added-tag">【我补的 2】</b>21 单油污里，有 17 单是客人在家用喷雾式链条油</p>
      <ul className="doc-meta">
        <li>5 个 H2</li><li>至少 3 处我补的</li><li>来源表</li>
      </ul>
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
          <h1 className="hero-title cover-in"><span className="shine">AI 写初稿</span><br />你补进真实经验</h1>
          <p className="lead cover-in">AI 照第 16 天的简报写完整初稿；你把编的数字换成记录里的数，把只有你知道的经验和照片补进去，每一处都标出来。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="cover-stage">
          <Orbit items={["37 单", "17 单", "1.5 毫米", "20 次", "对比照片"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <DraftCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · roles (two cards turn in) ───────────── */

function RolesSlide() {
  const step = useStep("roles");
  return (
    <Frame slideId="roles" eyebrow="讲解" title="AI 写骨架，你补事实">
      <div className="roles3d">
        <article className={`role-card wash-sky flip3d${at(step, 1)}`}>
          <span className="role-who">AI 做什么</span>
          <ul>
            <li>照简报写：H1 和 5 个 H2 一字不改，顺序不动</li>
            <li>只用简报和材料里的事实</li>
            <li>材料里没有的地方写“【待补】”，不编数字、价格、比例</li>
          </ul>
        </article>
        <article className={`role-card wash-mint flip3d${at(step, 2)}`}>
          <span className="role-who">你做什么</span>
          <ul>
            <li>每个数字回材料核一遍，对不上的删</li>
            <li>补进只有你知道的经验、数字、照片</li>
            <li>每处前面标【我补的 编号】，文末写来源</li>
          </ul>
        </article>
      </div>
      <p className={`data-note ${show(step, 3)}`}>Google 的说法：用 AI 生成内容可以，但发布前要人工逐条核实。</p>
    </Frame>
  );
}

/* ───────────── 3 · invented (four cards drop their answer) ───────────── */

const INVENTED = [
  { ai: "超过八成的碟刹异响都是油污造成的", truth: "记录：37 单里 21 单，约 57%", fix: "换成 37 单的分布表" },
  { ai: "刹车片一般每 6 个月换一次", truth: "记录和 guide-1.html 只看厚度，没有固定月份", fix: "换成“剩不到 1.5 毫米就换”" },
  { ai: "可以用洗洁精清洗碟片", truth: "阿森用的是异丙醇，洗洁精没出处", fix: "删掉，只写店里的做法" },
  { ai: "处理异响一般只要 50 元左右", truth: "记录里没有这个数，也没写币种", fix: "换成 $25，刹车片另算 $35–$55" }
] as const;

function InventedSlide() {
  const step = useStep("invented");
  return (
    <Frame slideId="invented" eyebrow="讲解 · AI 初稿原话" title="四句编的，对着材料一核就露馅" tone="night">
      <div className="lies">
        {INVENTED.map((item, i) => (
          <article key={item.ai} className={`lie flip3d${at(step, 0)}`} style={{ transitionDelay: step === 0 ? `${i * 90}ms` : undefined }}>
            <span className="lie-label">AI 写的</span>
            <p className={`lie-ai${step >= (i < 2 ? 1 : 2) ? " struck" : ""}`}>{item.ai}</p>
            <div className={`lie-truth${at(step, i < 2 ? 1 : 2)}`}>
              <span className="lie-label">材料里</span>
              <p>{item.truth}</p>
              <b>{item.fix}</b>
            </div>
          </article>
        ))}
      </div>
      <p className={`night-note ${show(step, 3)}`}>删掉的原句，记进“删掉的 AI 编造内容”表</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-eighty"
          question={inLang("初稿写着“超过八成都是油污造成的”，记录是 37 单里 21 单。你怎么处理？", "The draft says \"over 80% are caused by oil\"; the records show 21 of 37 jobs. What do you do?")}
          options={[
            { label: inLang("读着顺，留着", "Keep it; it reads well"), outcome: "wrong:keep" },
            { label: inLang("让 AI 给“八成”找个出处", "Ask the AI to find a source for 80%"), outcome: "wrong:ask-ai" },
            { label: inLang("换成记录里的数：37 单里 21 单，原句记进删改表", "Use the records: 21 of 37 jobs; log the removed sentence"), outcome: "correct" },
            { label: inLang("改成“大约九成”", "Change it to \"about 90%\""), outcome: "other" }
          ]}
          rightNote="每个数字都要能指出原句"
          retryNote="想一想：这个数在材料里是多少？"
        />
        <div className="stack">
          <div className="doc-card flat">
            <span className="doc-file">AI 初稿 · 第 2 段</span>
            <p className="doc-line">刹车异响可能由多种原因造成。<mark>超过八成的碟刹异响都是油污造成的。</mark></p>
          </div>
          <div className="notes-mini">
            <span className="task-label">workshop-notes.md</span>
            <p>两个月一共 <b>37</b> 单是因为“刹车响”来的；碟片上有油污：<b>21</b> 单</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "写初稿", body: "简报整页发给 AI：只用材料，没有就写【待补】", out: "H1 + 5 个 H2" },
  { no: 2, head: "核数字", body: "逐句找数字和做法，回材料核；AI 说找得到，你再搜一遍", out: "删改表" },
  { no: 3, head: "补经验", body: "自己的统计、参数、踩过的坑、照片，标【我补的】", out: "至少 3 处" },
  { no: 4, head: "处理待补", body: "能补的补上，补不了的连句子删；照片写明内容和文件名", out: "没有【待补】" },
  { no: 5, head: "存好", body: "文末列出看到但今天不动的套话", out: "明天删" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="初稿五步：先把事实做对" tone="night">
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
      <p className={`night-note ${show(step, 2)}`}>别让 AI “补充一些真实案例”：它没有你的案例，只会编</p>
    </Frame>
  );
}

/* ───────────── 6 · notes (the real job records → five additions) ───────────── */

const JOBS = [
  ["碟片上有油污", "21", "用异丙醇擦碟片，刹车片表面轻磨，再重新磨合"],
  ["刹车片磨到不足 1.5 毫米", "9", "换刹车片，磨合"],
  ["刹车片被油浸透，擦不干净", "4", "换刹车片，清洁碟片"],
  ["卡钳没对正，碟片蹭到", "3", "松开卡钳螺丝重新对正"]
] as const;

const ADDED = [
  { no: 1, what: "37 单按原因的分布：21 / 9 / 4 / 3", from: "工单表格" },
  { no: 2, what: "21 单油污里 17 单来自喷雾式链条油", from: "阿森的经验 第 1 条" },
  { no: 3, what: "油浸透的刹车片擦和烤都试过，大多还会响", from: "阿森的经验 第 3 条" },
  { no: 4, what: "对比照片 brake-pads-oil.jpg：左边正常，右边被油浸透发黑", from: "阿森的经验 第 4 条" },
  { no: 5, what: "新刹车片磨合：中速刹到慢速，约 20 次", from: "阿森的经验 第 2 条" }
] as const;

function NotesSlide() {
  const step = useStep("notes");
  return (
    <Frame slideId="notes" eyebrow="讲解 · 课程资料" title="补的东西，都从工单记录里来">
      <div className="notes-grid">
        <table className="orders compact jobs">
          <caption>workshop-notes.md · 2026 年 9–10 月 · 共 37 单</caption>
          <thead><tr><th>原因</th><th>单数</th><th>怎么处理</th></tr></thead>
          <tbody>
            {JOBS.map(([why, n, how]) => <tr key={why}><td>{why}</td><td className="num">{n}</td><td>{how}</td></tr>)}
          </tbody>
        </table>
        <ol className="added-list">
          {ADDED.map((item, i) => (
            <li key={item.no} className={`added-row flip3d${at(step, 1)}`} style={{ transitionDelay: step === 1 ? `${i * 110}ms` : undefined }}>
              <b className="added-tag">【我补的 {item.no}】</b>
              <span>{item.what}</span>
              <small>{item.from}</small>
            </li>
          ))}
        </ol>
      </div>
      <p className={`data-note ${show(step, 2)}`}>照片在练习包的 images 文件夹里（<a href={asset("practice/brake-pads-oil.jpg")} download="brake-pads-oil.jpg">在这里下载 brake-pads-oil.jpg</a>）：在文中写明拍的是什么和文件名，发布时把照片一起上传。</p>
    </Frame>
  );
}

/* ───────────── 7 · practice (flat, program-checked) ───────────── */

type CheckId = "h2" | "added" | "todo" | "invented";
type Inspection = { kind: "empty" } | { kind: "not-draft" } | { kind: "draft"; passed: CheckId[]; failed: CheckId | null; found: Partial<Record<CheckId, string>> };

/** The AI inventions the lesson removes; any of them left in the body fails the check. */
const INVENTED_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /八成|80\s*%/, label: "超过八成" },
  { pattern: /每\s*(6|六)\s*个月|every\s*6\s*months/i, label: "每 6 个月" },
  { pattern: /洗洁精|dish\s*soap/i, label: "洗洁精" },
  { pattern: /50\s*元|about\s*\$\s*50/i, label: "50 元左右" }
];

const ADDED_MARK = /【\s*我补的[^】]*】|\[\s*Added by me[^\]]*\]/gi;
const TAIL_START = /^\s*(---+|#{2,3}\s*(我补的内容|删掉的|今天还留着|What I added|AI inventions))/;

/** Reads the pasted draft: the body (before the end tables) and the "what I added" table rows. */
function inspectDraft(text: string): Inspection {
  if (!text.trim()) return { kind: "empty" };
  const lines = text.split(/\r?\n/);
  const cut = lines.findIndex((line) => TAIL_START.test(line));
  const body = (cut === -1 ? lines : lines.slice(0, cut)).join("\n");
  const tail = cut === -1 ? "" : lines.slice(cut).join("\n");
  const h2 = (body.match(/^\s*##\s+\S/gm) ?? []).length + (body.match(/<h2[\s>]/gi) ?? []).length;
  if (h2 === 0 && !/^\s*#\s+\S/m.test(body) && !/<h1[\s>]/i.test(body)) return { kind: "not-draft" };
  const marks = (body.match(ADDED_MARK) ?? []).length;
  const sourceRows = (tail.split(/\r?\n/).filter((line) => /^\s*\|\s*\d+\s*\|/.test(line))).length;
  const todo = /【\s*待补\s*】|\[\s*to add\s*\]/i.test(text);
  const leftover = INVENTED_PATTERNS.find((item) => item.pattern.test(body));
  const result: Record<CheckId, boolean> = {
    h2: h2 >= 5,
    added: marks >= 3 && sourceRows >= Math.min(marks, 3),
    todo: !todo,
    invented: !leftover
  };
  const order: CheckId[] = ["h2", "added", "todo", "invented"];
  return {
    kind: "draft",
    passed: order.filter((id) => result[id]),
    failed: order.find((id) => !result[id]) ?? null,
    found: { h2: `${h2} 个 H2`, added: `${marks} 处我补的，来源表 ${sourceRows} 行`, todo: todo ? "还有【待补】" : "", invented: leftover ? `还在：${leftover.label}` : "" }
  };
}

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "h2", text: "5 个 H2，和简报的 5 个问题一字不差" },
  { id: "added", text: "至少 3 处【我补的 编号】，文末来源表每处一行" },
  { id: "todo", text: "没有剩下“【待补】”" },
  { id: "invented", text: "正文里没有编的说法：超过八成、每 6 个月、洗洁精、50 元左右" }
];

type PracticeSpec = { prompt: string; reference: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

/** The lesson's finished draft (seo-with-ai-days-4.ts draftZh + its two end tables), shown on "看答案". */
const REFERENCE_DRAFT = `# 碟刹异响怎么处理？

碟刹异响是很多骑友都会遇到的烦恼。在骑行越来越流行的今天，了解刹车知识非常关键。无论你是新手还是老手，这篇文章都能帮到你。

## 碟刹为什么会响？

刹车异响可能由多种原因造成，需要具体情况具体分析。【我补的 1】2026 年 9–10 月，我们店因为“刹车响”接了 37 单：21 单碟片上有油污，9 单刹车片磨到不足 1.5 毫米，4 单刹车片被油浸透，3 单卡钳没对正。

## 自己在家能先做什么？

- 【我补的 2】给链条上油时挡住碟片。21 单油污里，有 17 单是客人在家用喷雾式链条油，喷的时候没挡住碟片。
- 看刹车片厚度：剩不到 1.5 毫米就要换。

## 什么时候要换刹车片？

剩不到 1.5 毫米就换。【我补的 3】被油浸透的刹车片，擦和烤我们都试过，大多数还会响，直接换更省事。
【我补的 4】照片：同一副刹车片，左边正常，右边被油浸透发黑（brake-pads-oil.jpg）。

## 新换的刹车片为什么刹不太住？

【我补的 5】新刹车片装上以后要磨合：在安全的平路上，从中速刹到慢速，重复 20 次左右。

## 到店处理要多少钱、多久？

刹车调整每个 $25，看原因 10–25 分钟；要换刹车片的，刹车片另算 $35–$55，换之前先打电话告诉你价格。

---
## 我补的内容和来源
| 编号 | 补了什么 | 来源 |
|---|---|---|
| 1 | 37 单按原因的分布（21 / 9 / 4 / 3） | workshop-notes.md 表格 |
| 2 | 21 单油污里 17 单来自喷雾式链条油 | 阿森的经验第 1 条 |
| 3 | 油浸透的刹车片擦和烤都试过，大多还会响 | 阿森的经验第 3 条 |
| 4 | 刹车片对比照片 brake-pads-oil.jpg | 阿森的经验第 4 条 |
| 5 | 新刹车片磨合约 20 次 | 阿森的经验第 2 条 |

## 删掉的 AI 编造内容
| AI 原句 | 为什么删 | 换成了什么 |
|---|---|---|
| 超过八成的碟刹异响都是油污造成的 | 记录是 37 单里 21 单，约 57% | 37 单的分布 |
| 刹车片一般每 6 个月换一次 | 只看厚度，没有固定月份 | 剩不到 1.5 毫米就换 |
| 可以用洗洁精清洗碟片 | 阿森用异丙醇，洗洁精没出处 | 删掉 |
| 处理异响一般只要 50 元左右 | 不是记录里的数 | $25，刹车片 $35–$55 |

今天还留着的套话（明天删）：开头两句、“具体情况具体分析”。`;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("draft-proof");
  const [text, setText] = useState("");
  const [result, setResult] = useState<Inspection | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setText(REFERENCE_DRAFT);
    setResult(inspectDraft(REFERENCE_DRAFT));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectDraft(text);
    setResult(next);
    if (next.kind === "empty" || next.kind === "not-draft") submit("error");
    else if (next.failed) submit(`wrong:${next.failed}`);
    else submit("correct");
  };

  const stateOf = (id: CheckId) => {
    if (done) return "ticked";
    if (result?.kind !== "draft") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：每个数字都指得出原句" };
  else if (revealed) note = { tone: "right", text: "框里是改好的初稿，对照四条看一遍" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把整篇初稿贴进右边的框" };
  else if (result?.kind === "not-draft") note = { tone: "wrong", text: "没找到标题：从 # 标题开始，贴到文末的两张表" };
  else if (result?.kind === "draft" && result.failed) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="改好初稿，贴回来检查">
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>复制 ① 的要求，连同你的简报和材料发给 AI</li>
            <li>照五步核数字、补经验，每处标【我补的 编号】</li>
            <li>把整篇初稿和文末两张表贴进 ②，点「检查」</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = result?.kind === "draft" && !done ? result.found[item.id] : "";
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 发给 AI 的要求" text={ASK} lines />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回你的初稿</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <textarea className="paste-area" value={text} onChange={(event) => setText(event.target.value)} placeholder={"# 你的 H1\n\n## 5 个 H2……\n\n---\n## 我补的内容和来源"} spellCheck={false} aria-label="粘贴你的初稿" disabled={done} />
          </div>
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
          <div className="shot-wrap"><div className="shot"><DraftCard /></div></div>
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
  <RolesSlide key="roles" />,
  <InventedSlide key="invented" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <NotesSlide key="notes" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
