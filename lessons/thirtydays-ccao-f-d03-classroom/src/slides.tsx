import { useState } from "react";

// Day 3 · 大活拆小步. One page per narration section, in the same order.

import { Ask, Cover, Sorter, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const CUTS = [{ name: "定大纲", tint: "coral" }, { name: "写数据", tint: "sky" }, { name: "写建议", tint: "mint" }, { name: "通读", tint: "sunshine" }] as const;

/* ───────────── 1 · 封面：一大块，切成四块 ───────────── */

const Loaf = () => (
  <div className="loaf">{CUTS.map((c, i) => <span key={c.name} className={`tint-${c.tint}`}><b>{i + 1}</b>{c.name}</span>)}</div>
);


/* ───────────── 2 · 一桶漆 ───────────── */

const ROOMS = ["背景", "数据", "分析", "建议", "计划"];

function Once() {
  const step = useStep("once");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const walls = picked ?? (isClassroom && step < 1 ? 1 : 5);
  return (
    <Frame slideId="once" eyebrow="一口气写完" title="一桶漆，刷几面墙？" compact>
      <div className="b-row walls-pick" role="group" aria-label="一次刷几面墙"><span>一次回答要写</span>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-pressed={walls === n} className={`b-pill${walls === n ? " on" : ""}`} onClick={() => setPicked(n)}>{n}</button>)}<span>块</span></div>
      <div className="paint">
        <div className="bucket" aria-hidden><i style={{ height: "62%" }} /><b>一次回答的心思</b></div>
        <div className="walls">{ROOMS.map((r, i) => <div key={r} className="wall"><i style={{ opacity: i < walls ? 1 / walls : 0 }} /><b>{r}</b><span>{i < walls ? (walls === 1 ? "写得很透" : walls < 4 ? "还行" : "点到为止") : "先不写"}</span></div>)}</div>
      </div>
      <p className={`b-moral once-moral ${show(step, 3)}`}>而且写到一半，你<span className="marker">插不上嘴</span></p>
      <div className={`talk03 ${show(step, 4)}`}>
        <p className="say03 tint-coral"><small>对新同事说</small>“做完发我”<em>三天后收到：三十页</em></p>
        <p className="say03 tint-mint"><small>你其实会说</small>“先拿大纲来我看一眼”<em>先收到：一页大纲</em></p>
      </div>
      <p className={`b-text once-end ${show(step, 5)}`}>对 Claude 也一样，那个“看一眼”的位置，要你自己提前留出来。</p>
    </Frame>
  );
}

/* ───────────── 3 · 三步，每步看什么 ───────────── */

const THREE = [
  { name: "要大纲", tint: "coral", ask: "先不写正文，只给我大纲", look: "有没有漏掉老板最关心的那块？", eg: "增长　✓　成本　✓" },
  { name: "逐章写", tint: "sky", ask: "只写第二部分，数字标出表里哪一行", look: "数字是不是来自我给的材料？", eg: "抽三个，回原表对行号" },
  { name: "通读", tint: "mint", ask: "把前后矛盾、重复、对不上的列出来", look: "三类毛病，各有几条？", eg: "矛盾　重复　数字" }
] as const;

function Steps() {
  const step = useStep("steps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="steps" eyebrow="三步拆法" title="每一步，你要看什么？" compact>
      <div className="b-three steps03" role="group" aria-label="三步">
        {THREE.map((t, i) => (
          <button key={t.name} type="button" aria-pressed={open(i)} className={`tint-${t.tint}${open(i) ? " on" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
            <b>{i + 1}</b><strong>{t.name}</strong><small>“{t.ask}”</small>
            <span className="look03"><i>我看</i>{open(i) ? t.look : "点开看看"}</span>
            <em>{open(i) ? t.eg : ""}</em>
          </button>
        ))}
      </div>
      <p className={`b-moral steps-moral ${show(step, 4)}`}>发请求<span className="marker">之前</span>，先写好看什么<small>这样的停靠点，英文叫 checkpoint，检查点</small></p>
    </Frame>
  );
}

/* ───────────── 4 · 在哪一站发现 ───────────── */

const STOPS = [
  { name: "大纲", redo: 0, say: "改几行字，五分钟的事" },
  { name: "写完第 1 章", redo: 6, say: "还好，后面的没跟着错" },
  { name: "写完第 3 章", redo: 18, say: "有点疼了" },
  { name: "全部写完", redo: 30, say: "三十页，从头来" }
];
const WHY3 = [
  { name: "结构", why: "错了，后面全白写", tint: "coral" },
  { name: "数据", why: "要对外说，错了会被追问", tint: "sky" },
  { name: "通读", why: "各章拼起来才冒出的毛病", tint: "mint" }
] as const;

function Stops() {
  const step = useStep("stops");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? (step === 1 ? 2 : step >= 2 ? 0 : 3) : 0);
  return (
    <Frame slideId="stops" eyebrow="检查点" title="方向错了，你在哪一站发现？" tone="night" compact>
      <div className="road" role="group" aria-label="在哪一站发现方向错了">
        {STOPS.map((s, i) => <button key={s.name} type="button" aria-pressed={at === i} className={at === i ? "on" : i < at ? "passed" : ""} onClick={() => setPicked(i)}><i>{at === i ? "⚑" : ""}</i><strong>{s.name}</strong></button>)}
      </div>
      <div className="redo">
        <div className="pages" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={i < STOPS[at].redo ? "bad" : ""} style={{ transitionDelay: `${i * 14}ms` }} />)}</div>
        <p className="redo-say" role="status"><strong>{STOPS[at].redo}</strong><span>页要重写<em>{STOPS[at].say}</em></span></p>
      </div>
      <p className={`b-moral rule ${show(step, 2)}`}>停在<b>错了最贵</b>、又<b>最早看得出</b>的地方</p>
      <div className={`b-three why03 ${show(step, 3)}`}>{WHY3.map((w) => <div key={w.name} className={`b-card tint-${w.tint}`}><strong>{w.name}</strong><p>{w.why}</p></div>)}</div>
      <p className={`b-text each03 ${show(step, 4)}`}>每段都停？段落本来就好改，停得越勤，越容易随手扫过去。</p>
    </Frame>
  );
}

/* ───────────── 5 · 哪些活不用拆 ───────────── */

const THREEQ = ["多长？", "错了谁吃亏，吃多大亏？", "我能一眼看完吗？"];
const JOBS = [
  { text: "回同事的两行消息", box: "one", why: "一眼看完，错了顺手改。直接要。", hint: "三个问题问一遍：一眼看得完吗？" },
  { text: "二十页，给客户，三个月的数据", box: "split", why: "长，错了贵，一眼看不完。该拆。", hint: "长不长？错了贵不贵？一眼看得完吗？" },
  { text: "只给自己看的五页笔记", box: "one", why: "错了只是自己多改一下。直接要。", hint: "错了谁吃亏？只有你自己。" },
  { text: "五页的季度摘要，发给老板", box: "split", why: "一对外，错了就贵。先要个大纲。", hint: "对外的东西，错了贵不贵？" },
  { text: "二十页，只给自己查资料", box: "one", why: "错了只是白读一段。直接要也行。", hint: "再想想，错了谁吃亏？" }
];

function Small() {
  const step = useStep("small");
  const { isClassroom } = useLesson();
  const [sorted, setSorted] = useState(false);
  const after = sorted || (isClassroom && step >= 3);
  return (
    <Frame slideId="small" eyebrow="拆不拆" title="哪些活不用拆？" compact>
      <ol className={`qs03 ${show(step, 1)}`}>{THREEQ.map((q, i) => <li key={q}><b>{i + 1}</b>{q}</li>)}</ol>
      <div className={show(step, 2)}>
        <Sorter className="split03" end="分好了。" onDone={() => setSorted(true)} items={JOBS}
          boxes={[{ id: "one", name: "直接要", note: "一次说完", tint: "mint" }, { id: "split", name: "拆开", note: "设检查点", tint: "coral" }]} />
      </div>
      <p className={`b-text after03 ${after ? "reveal on" : "reveal"}`} role="status">夹在中间的，看<b>错了贵不贵</b>：对外就贵，只给自己的，错了只是白读。</p>
    </Frame>
  );
}

/* ───────────── 6 · 开口第一句 ───────────── */

const WAYS = [
  { id: "idea", name: "出点子", eg: "活动主题", tint: "bubblegum", say: "给我五个不同方向的主题，每个一句话，我挑两个往下做。", not: "直接给我一个最好的" },
  { id: "why", name: "做分析", eg: "退货变多了", tint: "sky", say: "先列出数据里的规律，每条标出依据在哪几行，再说最可能的原因。", not: "先说结论，再解释" },
  { id: "form", name: "照样子写", eg: "每周周报", tint: "mint", say: "照下面这份上周的周报，用同样的栏目和语气，写本周的。", not: "写得像我们平时那样" },
  { id: "cite", name: "引材料", eg: "合同摘要", tint: "sunshine", say: "每句话后面标出它出自材料的哪一段。", not: "请准确引用" }
] as const;
const MAP3 = [["大纲", "出点子"], ["增长分析", "做分析"], ["格式", "照样子写"], ["数据", "引材料"]];

function Ways() {
  const step = useStep("ways");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 3) : 0);
  const way = WAYS[at];
  return (
    <Frame slideId="ways" eyebrow="换问法" title="活儿不同，开口第一句也不同" compact>
      <div className="ways">
        <div className="way-keys" role="group" aria-label="四种活儿">{WAYS.map((w, i) => <button key={w.id} type="button" aria-pressed={i === at} className={`tint-${w.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><strong>{w.name}</strong><span>{w.eg}</span></button>)}</div>
        <div key={way.id} className={`way-say tint-${way.tint}`} role="status"><small>别这么说</small><s>{way.not}</s><small>这么开口</small><p>{way.say}</p></div>
      </div>
      <div className={`map03 ${show(step, 5)}`}>{MAP3.map(([a, b]) => <p key={a}><b>{a}</b><i>→</i>{b}</p>)}</div>
    </Frame>
  );
}

/* ───────────── 7 · 拆完以后怎么排 ───────────── */

const ARR = [
  { id: "seq", name: "分条发", en: "sequenced prompts", fit: "各块相对独立", eg: "增长、成本、计划，各写各的", tint: "sky" },
  { id: "fol", name: "同一对话追问", en: "follow-ups", fit: "后一步要用前一步的细节", eg: "大纲刚定，紧接着写第二章", tint: "coral" },
  { id: "proj", name: "固定进 Project", en: "Project workflow", fit: "以后还要再做", eg: "指令和上季度样稿放进去，下季度只换数据", tint: "mint" }
] as const;
type Pair = { dep: "yes" | "no"; later: "yes" | "no" };
const arrOf = (p: Pair) => (p.later === "yes" ? "proj" : p.dep === "yes" ? "fol" : "seq");
const BY_STEP: (Pair | null)[] = [null, { dep: "no", later: "no" }, { dep: "yes", later: "no" }, { dep: "yes", later: "yes" }, { dep: "yes", later: "no" }, { dep: "yes", later: "no" }];

function Order() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Pair | null>(null);
  const none: Pair = { dep: "no", later: "no" };
  const sel = mine ?? (isClassroom ? BY_STEP[Math.min(step, 5)] : none);
  const shown = sel ?? none;
  const now = sel ? arrOf(sel) : null;
  const yn = [{ id: "yes" as const, text: "要看" }, { id: "no" as const, text: "不用看" }];
  const yn2 = [{ id: "yes" as const, text: "还要做" }, { id: "no" as const, text: "就这一次" }];
  return (
    <Frame slideId="order" eyebrow="拆完怎么排" title="三种排法，看两个问题" compact>
      <div className="b-cols r fill order03">
        <div className={`ask03 ${show(step, 4)}`}>
          <p><b>后一步，要看前一步的内容吗？</b></p>
          <Switch label="后一步要不要看前一步" value={shown.dep} options={yn} onChange={(dep) => setMine({ ...shown, dep })} />
          <p><b>这件事以后还做吗？</b></p>
          <Switch label="以后还做不做" value={shown.later} options={yn2} onChange={(later) => setMine({ ...shown, later })} />
          <p className="b-small note03" role="status">{now === "proj" ? "还要再做，就把流程固定下来。" : now === "fol" ? "要接着上一步，就在同一个对话里追问。" : "各写各的，分条发。"}</p>
        </div>
        <div className="b-stack arrs03">
          {ARR.map((a, i) => (
            <div key={a.id} className={`arr03 tint-${a.tint}${now === a.id ? " on" : ""} ${show(step, i + 1)}`}>
              <strong>{a.name}<em>{a.en}</em></strong><p>适合：{a.fit}</p><small>{a.eg}</small>
            </div>
          ))}
        </div>
      </div>
      <p className={`b-text order-end ${show(step, 5)}`}>季度汇报：先在同一个对话里追问着做，觉得每季度都会来，再搬进 Project。</p>
    </Frame>
  );
}

/* ───────────── 8 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="big-report" title="二十页的复盘，你会怎么劝她？"
    scene={<blockquote className="b-quote tint-sky">三个月的数据全在这儿了，写完整的复盘。<footer>项目经理准备一次发出去<br />20 页 · 要交给客户</footer></blockquote>}
    en="What is the better way to produce this client report?" zh="这份给客户的复盘，哪种做法更合适？"
    options={[
      { en: "Send everything at once, then revise the weak paragraphs one by one.", zh: "一次全发过去，写得不好的再逐段改。", outcome: "wrong:late" },
      { en: "Ask for a structure, confirm it, draft by section, then read through for conflicts.", zh: "先要结构，确认后分章写，最后通读找矛盾。", outcome: "correct" },
      { en: "Use the most capable model and have it write the full report in one pass.", zh: "用最强的模型，一次写完整份。", outcome: "wrong:model" },
      { en: "Have Claude score its own report and rewrite anything it rates below eight.", zh: "让 Claude 给自己打分，低于八分就重写。", outcome: "wrong:self" }
    ]} />
);

/* ───────────── 9 · 题干里的信号 ───────────── */

const SIGNS = [
  { w: "25-page", say: "长，一口气写不透" },
  { w: "the board", say: "对外，错了很贵" },
  { w: "six months of figures", say: "材料多，数字要核" }
];
const WRONGS = [
  { name: "写完再改", why: "检查全推到最后，错了整篇重来" },
  { name: "换最强的模型", why: "换了脑子，没换结构，你照样插不上嘴" },
  { name: "让它自己打分", why: "没有你这个人在看，自己批自己的卷子" }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [signs, setSigns] = useState<number[]>([]);
  const [wrongs, setWrongs] = useState<number[]>([]);
  const sOn = (i: number) => signs.includes(i) || isClassroom;
  const wOn = (i: number) => wrongs.includes(i) || (isClassroom && step >= 2);
  const chip = (i: number) => <button type="button" className={`sign03${sOn(i) ? " on" : ""}`} aria-pressed={sOn(i)} onClick={() => setSigns([...new Set([...signs, i])])}>{SIGNS[i].w}</button>;
  return (
    <Frame slideId="exam" eyebrow="读题" title="题干里的信号" compact>
      <p className="stem03" lang="en">A finance analyst must write a {chip(0)} paper for {chip(1)} from {chip(2)}. She plans to paste everything in and ask for the finished paper in one request.</p>
      <div className="says03" role="status">{SIGNS.map((s, i) => <p key={s.w} className={sOn(i) ? "on" : ""}>{sOn(i) ? s.say : "点一个词"}</p>)}</div>
      <ol className={`flow03 ${show(step, 1)}`}>{["先定结构", "你确认", "分章写", "最后通读"].map((x) => <li key={x}>{x}</li>)}</ol>
      <div className={`wrongs03 ${show(step, 2)}`} role="group" aria-label="三种错的选项">{WRONGS.map((w, i) => <button key={w.name} type="button" aria-pressed={wOn(i)} className={wOn(i) ? "on" : ""} onClick={() => setWrongs([...new Set([...wrongs, i])])}><strong>{w.name}</strong><span>{wOn(i) ? w.why : "点开看"}</span></button>)}</div>
      <div className={`rev03 ${show(step, 3)}`}><p lang="en">Ask Claude for a two-sentence notice that the third-floor printer is out of service.</p><span>两句话的通知：分步大材小用</span></div>
      <p className={`b-moral exam-end ${show(step, 4)}`}>先估大小，再估错了<span className="marker">贵不贵</span>，最后看选项</p>
    </Frame>
  );
}

/* ───────────── 10 · 演示：大纲 ───────────── */

const MISSING = ["下季度计划", "公司简介", "封面设计"];
const WHYS = [["读者和关心的事", "增长、成本各占一块"], ["给了材料", "数字有出处"], ["只要大纲，说用哪些材料", "你一眼看出它用的对不对"]];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [tried, setTried] = useState<string | null>(null);
  const added = tried === MISSING[0] || (isClassroom && step >= 5);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="季度汇报，先要大纲" compact>
      <div className="b-cols r fill halts-wrap">
        <div className="b-stack">
          <div className={`b-stack ${show(step, 1)}`}>
            <p className="b-me">我要做一份季度汇报，读者是老板和三位部门负责人，他们最关心增长和成本。我会给你本季度的数据表和三条重点事项。</p>
            <p className={`b-me ${show(step, 2)}`}>先不要写正文，只给我一份大纲，每部分一句话说明要讲什么，再说你打算用我给的哪些材料。</p>
          </div>
          <div className={`whys03 ${show(step, 3)}`}>{WHYS.map(([a, b], i) => <p key={a} className={`tint-${["coral", "sky", "mint"][i]}`}><b>{a}</b>{b}</p>)}</div>
        </div>
        <div className="b-stack">
          <ol className={`outline3d ${show(step, 4)}`} data-noclip>{["这季度的结论", "增长数据", "成本变化", "三件重点事", "遇到的问题"].map((x) => <li key={x}>{x}</li>)}{added && <li className="new">下季度计划</li>}</ol>
          <div className={`missing ${show(step, 4)}`}><b>老板看完会问什么？大纲漏了哪一块</b><div className="b-row">{MISSING.map((m) => <button key={m} type="button" className={`b-pill${tried === m ? " on" : ""}`} disabled={added} onClick={() => setTried(m)}>{m}</button>)}</div>
            <p className="b-small" role="status">{added ? "对，他会问：下一步呢？" : tried ? "这个晚点补也来得及，再想想老板的最后一句话" : "点一个试试"}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · 第二停：抽三个数 ───────────── */

const CHECKS = [
  { name: "总数", say: "总收入 1,240 万", row: "表第 3 行：1,240 万", ok: true },
  { name: "百分比", say: "增长率 18%", row: "表第 7 行：12%", ok: false },
  { name: "占比", say: "成本占比 34%", row: "表第 9 行：34%", ok: true }
];

function Data() {
  const step = useStep("data");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [fixedMine, setFixedMine] = useState(false);
  const seen = (i: number) => mine.includes(i) || (isClassroom && (i === 1 ? step >= 3 : step >= 2));
  const fixed = fixedMine || (isClassroom && step >= 4);
  const bad = seen(1) && !fixed;
  return (
    <Frame slideId="data" eyebrow="老师演示" title="第二停：抽三个数，回表对" compact>
      <div className="b-cols r fill data03">
        <div className="b-stack">
          <p className="b-me">现在只写第二部分，增长数据。只用我附的数据表，每个数字后面标出它在表里的哪一行。</p>
          <div className={`whys03 ${show(step, 1)}`}>{[["只写一部分", "才有地方停"], ["只用数据表", "数字有出处"], ["标行号", "你才核得动"]].map(([a, b], i) => <p key={a} className={`tint-${["coral", "sky", "mint"][i]}`}><b>{a}</b>{b}</p>)}</div>
          <div className={`fix03 ${seen(1) ? "reveal on" : "reveal"}`}><p className="b-me">增长率写成了 18%，表里是 12%，请重新核对本部分的百分比，说明错在哪。</p><strong className="stop03">停在这一步，不往下一章走</strong></div>
        </div>
        <div className={`b-stack ${show(step, 2)}`}>
          <div className="rows03" role="group" aria-label="抽三个数">
            {CHECKS.map((c, i) => {
              const on = seen(i); const ok = c.ok || (i === 1 && fixed);
              return (
                <button key={c.name} type="button" className={on ? (ok ? "ok" : "no") : ""} aria-pressed={on} onClick={() => setMine([...new Set([...mine, i])])}>
                  <small>{c.name}</small><b>{i === 1 && fixed ? "增长率 12%" : c.say}</b><span>{on ? (ok ? "✓ " : "✗ ") + (i === 1 && fixed ? "表第 7 行：12%" : c.row) : "点一下，回表对"}</span>
                </button>
              );
            })}
          </div>
          <div className={`spread03 ${show(step, 4)}`}><span>18%</span><i>→</i><span>分析</span><i>→</i><span>结论</span><i>→</i><span>摘要</span></div>
          <button type="button" className="b-pill redo03" disabled={fixed || !seen(1)} onClick={() => setFixedMine(true)}>改完了，再抽一遍</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · 小结带着走 ───────────── */

const NOTE = [
  { k: "已定的结构", v: "结论、增长数据、成本变化、三件重点事、遇到的问题，再加下季度计划，共六部分", tint: "coral" },
  { k: "用的口径", v: "增长用本季度对上季度的环比，数据来自数据表", tint: "sky" },
  { k: "还没定的", v: "成本的口径还没定，下一步先问我", tint: "sunshine" }
] as const;

function Carry() {
  const step = useStep("carry");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="carry" eyebrow="交接" title="一步做完，带什么走？" compact>
      <div className="b-cols fill carry03">
        <div className="pile03" aria-hidden><div>{["第 1 步", "第 2 步", "第 3 步", "第 4 步"].map((x) => <i key={x}>{x} 全文</i>)}</div><b>全贴回去：越滚越重</b></div>
        <div className={`b-stack ${show(step, 1)}`}>
          <p className="b-mid">两三句小结，写三样</p>
          <div className="note03" role="group" aria-label="小结里的三样">{NOTE.map((n, i) => <button key={n.k} type="button" aria-pressed={open(i)} className={`tint-${n.tint}${open(i) ? " on" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}><strong>{n.k}</strong><span>{open(i) ? n.v : "点开看"}</span></button>)}</div>
          <div className={`gap03 ${show(step, 3)}`}><span>第 2 章：成本含人力</span><i>≠</i><span>第 5 章：成本不含人力</span><em>通读时才打起来</em></div>
          <p className={`send03 ${show(step, 4)}`}><b>下一条请求</b>小结 + 这一步要用的材料</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 你来做：四步拆分表 ───────────── */

const ROWS = [
  { tint: "coral", give: "读者、篇幅、重点材料", look: "大纲里有没有漏掉老板最关心的一块" },
  { tint: "sky", give: "本季度的数据表", look: "抽三个数字，回原表对行号" },
  { tint: "mint", give: "前两步的小结", look: "每条建议后面，有没有对应的数据" },
  { tint: "sunshine", give: "全文", look: "同一个指标，前后数字一样吗" }
] as const;
const VAGUE = /^(看看|看一下|检查一下|对不对|没问题|还行|是否正确|看看对不对|检查)[。！]?$/;

function Practice() {
  const { outcome, revealed, submit } = usePractice("split-plan");
  const [name, setName] = useState("");
  const [cells, setCells] = useState<Record<string, string>>({});
  const [flag, setFlag] = useState<number | null>(null);
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const set = (key: string, value: string) => { setChanged(true); setCells({ ...cells, [key]: value }); };
  const finish = () => {
    setChanged(false);
    const looks = ROWS.map((_, i) => (cells[`look${i}`] ?? "").trim());
    if (looks.some((l) => !l) || ROWS.some((_, i) => !(cells[`give${i}`] ?? "").trim())) submit("wrong:short");
    else if (looks.some((l) => VAGUE.test(l) || l.length < 5)) submit("wrong:vague");
    else if (!name.trim() || flag === null) submit("other");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="拆一份你自己的大活" compact>
      <input className="job-name" aria-label="这份大活叫什么" value={name} disabled={done} placeholder="这份大活叫什么，比如：第四季度复盘" onChange={(e) => { setChanged(true); setName(e.target.value); }} />
      <div className="plan">
        <div className="plan-head" aria-hidden><span /><span>我给它什么</span><span>停下来，我看哪里</span><span>错了最贵</span></div>
        {ROWS.map((r, i) => (
          <div key={r.tint} className={`plan-row tint-${r.tint}${flag === i ? " flagged" : ""}`}>
            <b>{i + 1}</b>
            <textarea rows={2} aria-label={`第 ${i + 1} 步给什么`} placeholder={r.give} disabled={done} value={cells[`give${i}`] ?? ""} onChange={(e) => set(`give${i}`, e.target.value)} />
            <textarea rows={2} aria-label={`第 ${i + 1} 步看哪里`} placeholder={r.look} disabled={done} value={cells[`look${i}`] ?? ""} onChange={(e) => set(`look${i}`, e.target.value)} />
            <button type="button" className="flag" disabled={done} aria-pressed={flag === i} aria-label={`第 ${i + 1} 步最贵`} onClick={() => { setChanged(true); setFlag(i); }}>⚑</button>
          </div>
        ))}
      </div>
      <div className="plan-end">{!done && <button type="button" className="run-btn" onClick={finish}>拆好了</button>}{outcome && !changed && <TeacherReply practiceId="split-plan" outcome={outcome} />}</div>
    </Frame>
  );
}

/* ───────────── 14、15 ───────────── */

const THOUGHTS = [
  { say: "拆得越细越好，来二十步", title: "四五步就够", fix: "每一步都要你确认，来回比自己写还累，后面就开始跳着看。错了贵的地方才值得停。", tint: "coral" },
  { say: "大纲点过头，后面就放心了", title: "逐章时对一眼大纲", fix: "看有没有多出大纲里没有的内容，或者少了哪一块。这一眼很便宜。", tint: "sunshine" },
  { say: "通读，就说一句“检查一下”", title: "点名要找的毛病", fix: "前后矛盾、重复、数字对不上，每一类各列一条。", tint: "sky" }
] as const;

function Pitfalls() {
  const step = useStep("pitfalls");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const on = picked ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 2) : 0);
  const seen = (i: number) => i === on || (isClassroom && step - 1 > i);
  return (
    <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="这三个想法，划掉它" tone="night">
      <div className="b-swaps">
        <div className="b-thoughts" role="group" aria-label="三种想法">
          {THOUGHTS.map((it, i) => <button key={it.say} type="button" aria-pressed={i === on} className={`${i === on ? "on" : ""}${seen(i) ? " seen" : ""}`} onClick={() => setPicked(i)}>{it.say}</button>)}
        </div>
        <div key={on} className={`b-answer tint-${THOUGHTS[on].tint}`} role="status"><strong>{THOUGHTS[on].title}</strong><p>{THOUGHTS[on].fix}</p></div>
      </div>
    </Frame>
  );
}

const Close = () => (
  <Wrap title="今天带走三句话"
    keeps={[
      { big: "先拆开", text: "一口气写完，每块都浅，你还插不上嘴", tint: "coral" },
      { big: "停对地方", text: "错了最贵、又最早看得出的那一站", tint: "sunshine" },
      { big: "换问法", text: "创意要几个方向，分析先摆依据，引用标出处", tint: "sky" }
    ]}
    next="四份写坏了的输出，你来当医生，看看各是什么毛病。"
    watch={{ title: "Lesson 6: A closer look at Description", why: "要什么、怎么做、怎么配合，都说清楚，拆完的每一步才接得上。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=DmgujoZ1mmk", length: "4 分 21 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>大活<br />拆小步</>} lead="每一步，都停下来看一眼" orbit={["三十页", "一口气？", "先看大纲", "抽三个数"]} art={<Loaf />} />,
  <Once />, <Steps />, <Stops />, <Small />, <Ways />, <Order />, <Check />, <Exam />, <Demo />, <Data />, <Carry />, <Practice />, <Pitfalls />, <Close />
]);
