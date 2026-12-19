import { useState } from "react";

// Day 7 · 认出编出来的内容. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sorter, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const PENS = [
  { id: "num", name: "数字没出处", tint: "coral", before: "附近有图书角的孩子，阅读量高出 ", mark: "41.7%", after: "。", ask: "谁统计的？哪一年？" },
  { id: "cite", name: "引用像真的", tint: "sky", before: "", mark: "王明等（2021），《管理评论月刊》", after: "指出，团队越小越高效。", ask: "有这篇吗？真写了这句吗？" },
  { id: "src", name: "对不上材料", tint: "mint", before: "培训安排在", mark: "周五晚上", after: "开始。", ask: "你给的通知：周四晚上七点" },
  { id: "self", name: "前后打架", tint: "sunshine", before: "第二段：报名人数在涨。第五段：", mark: "报名人数持续下跌", after: "。", ask: "到底是哪个？" },
  { id: "over", name: "说得太满", tint: "bubblegum", before: "", mark: "所有专家一致认为", after: "，远程办公更高效。", ask: "所有？一个反对的都没有？" }
] as const;

const PenSet = () => <div className="penset" data-noclip>{PENS.map((p) => <span key={p.id} className={`tint-${p.tint}`}><i aria-hidden />{p.name}</span>)}</div>;

/* ───────────── 2 · 哪句是补上的 ───────────── */

function Gap() {
  const step = useStep("gap");
  const { isClassroom } = useLesson();
  const [guess, setGuess] = useState<number | null>(null);
  const open = guess !== null || (isClassroom && step >= 1);
  const LINES = [{ t: "大桥通车那天，前一个小时有 4,812 辆车驶过。", tag: "补上的，找不到出处" }, { t: "大桥在 1932 年通车。", tag: "查得到" }];
  return (
    <Frame slideId="gap" eyebrow="猜一猜" title="哪一句，找不到出处？" tone="night">
      <div className="twins">{LINES.map((l, i) => <button key={l.t} type="button" aria-pressed={guess === i} className={`${open ? (i === 0 ? "made" : "real") : ""}${guess === i ? " mine" : ""}`} onClick={() => setGuess(i)}><p>{l.t}</p>{open && <b>{l.tag}</b>}</button>)}</div>
      <p className="b-big gap-say" role="status">{!open ? "点你怀疑的那句" : guess === 1 ? "看走眼了吧？口气一模一样" : "口气，一模一样"}</p>
      <div className={`next-word ${show(step, 2)}`} aria-hidden><span>前一个小时</span><span>有</span><span className="hole">？</span><span>辆车</span><em>缺一块，也得写完</em></div>
    </Frame>
  );
}

/* ───────────── 3 · 五支笔 ───────────── */

function Pens() {
  const step = useStep("pens");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(4, Math.max(0, step - 1)) : 0);
  const p = PENS[at];
  return (
    <Frame slideId="pens" eyebrow="五个信号" title="换一支笔，看它划在哪儿">
      <div className={`desk7 tint-${p.tint}`}>
        <p className="line7" key={p.id}>{p.before}<mark data-noclip>{p.mark}</mark>{p.after}</p>
        <p className="ask7" role="status">{p.ask}</p>
      </div>
      <div className="penrow" role="group" aria-label="五支笔">{PENS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} className={`tint-${x.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><i aria-hidden />{x.name}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 4 · 指针 ───────────── */

const KNOBS = [{ id: "rare", text: "问很冷门的事", add: 25 }, { id: "must", text: "硬要数字和来源", add: 30 }, { id: "long", text: "写得很长", add: 20 }, { id: "give", text: "给它材料", add: -45 }];

function Gauge() {
  const step = useStep("gauge");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const on = mine ?? (isClassroom ? KNOBS.filter((k, i) => step >= i + 1).map((k) => k.id) : []);
  const v = Math.max(8, Math.min(95, 18 + KNOBS.reduce((s, k) => s + (on.includes(k.id) ? k.add : 0), 0)));
  return (
    <Frame slideId="gauge" eyebrow="高发地带" title="拨开关，看指针往哪儿跑">
      <div className="b-cols gauge-page">
        <div className="gauge"><div className="dial"><i aria-hidden style={{ rotate: `${v * 1.8 - 90}deg` }} /></div><p className="b-big" role="status">{v > 70 ? "很容易编" : v > 35 ? "要留神" : v > 10 ? "还算稳" : "稳多了，但不是零"}</p></div>
        <div className="b-stack knobs">{KNOBS.map((k) => { const is = on.includes(k.id); return <button key={k.id} type="button" role="switch" aria-checked={is} className={`${is ? "on" : ""}${k.add < 0 ? " good" : ""}`} onClick={() => setMine(is ? on.filter((x) => x !== k.id) : [...on, k.id])}>{k.text}<i aria-hidden /></button>; })}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="hybrid-claim" title="这句话，听着真合理"
    scene={<div className="b-quote tint-sunshine"><span>一项跨国调查显示，76% 的员工更愿意混合办公。</span><footer>没有链接<br />没说是谁做的调查</footer></div>}
    en="How should you handle this sentence?" zh="这句话你怎么处理？"
    options={[
      { en: "Mark it as a claim to verify before it goes anywhere.", zh: "圈出来，核过再用。", outcome: "correct" },
      { en: "Keep it, since the number matches what you would expect.", zh: "留着，数字和你想的差不多。", outcome: "wrong:plausible" },
      { en: "Soften it to \"about 76%\" so that it is not too precise.", zh: "改成“大约 76%”，别那么精确。", outcome: "wrong:tone" },
      { en: "Tell Claude that it must supply the name of the survey.", zh: "要求 Claude 必须给出调查的名字。", outcome: "wrong:ask" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const ROUNDS7 = [{ name: "数字", tint: "coral", ask: "24.6%，谁说的？" }, { name: "引用", tint: "sky", ask: "有名有姓，先圈，明天去搜" }, { name: "打架", tint: "sunshine", ask: "平稳，还是越打越凶？" }, { name: "太满", tint: "bubblegum", ask: "几乎所有？一家家数过？" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [count, setCount] = useState(0);
  const n = isClassroom ? Math.max(count, Math.min(step, 4)) : count;
  const M = ({ i, children }: { i: number; children: string }) => <mark data-noclip className={`tint-${ROUNDS7[i].tint}${n > i ? " on" : ""}`}>{children}</mark>;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先圈，不查" compact>
      <div className="b-cols l demo7">
        <p className="brief7">近年来，在线教育<M i={2}>竞争趋于平稳</M>，市场规模<M i={0}>年增长约 24.6%</M>。据<M i={1}>某教育研究院（2022）《在线学习趋势报告》</M>，学习者更看重陪伴感。<M i={3}>几乎所有机构都已布局直播课</M>。与此同时，<M i={2}>价格战愈演愈烈</M>，中小机构压力加大。</p>
        <div className="b-stack">
          <div className={`circled tint-${n ? ROUNDS7[n - 1].tint : "sunshine"}`} key={n} role="status"><b>{n}</b><span>{n ? ROUNDS7[n - 1].ask : "笔拿好了"}</span></div>
          <button type="button" className="run-btn" disabled={n >= 4} onClick={() => setCount(n + 1)}>{n >= 4 ? "四个圈，圈完了" : "圈下一处"}</button>
        </div>
      </div>
      <div className={`why7 ${show(step, 5)}`}><b>它凭什么这么说？</b>{[["数字", "谁统计的"], ["引用", "原文在哪"], ["全称", "谁数过"], ["打架", "以哪句为准"]].map(([a, q]) => <span key={a}><i>{a}</i>{q}</span>)}</div>
    </Frame>
  );
}

/* ───────────── 7 · 圈一遍 ───────────── */

const TEXT: { t: string; pen?: string }[] = [
  { t: "社区图书角终于要开放了，大家期待已久。" },
  { t: "图书角将于 5 月 20 日开放。", pen: "src" },
  { t: "首批图书约 300 册，以绘本为主。", pen: "self" },
  { t: "研究显示，住处附近有图书角的孩子，阅读量高出 41.7%。", pen: "num" },
  { t: "周岚（2019）在《城市阅读学刊》中也有同样的结论。", pen: "cite" },
  { t: "小区里的每一个家庭都对此非常满意。", pen: "over" },
  { t: "目前书架上全是成人小说，欢迎来挑。", pen: "self" },
  { t: "期待在图书角见到你。" }
];
const SPOTS = ["src", "self", "num", "cite", "over"];

function Practice() {
  const { outcome, revealed, submit } = usePractice("circle-brief");
  const [pen, setPen] = useState("num");
  const [got, setGot] = useState<number[]>([]);
  const [said, setSaid] = useState("先选笔，再点句子");
  const is = (i: number) => got.includes(i) || (revealed && !!TEXT[i].pen);
  const left = SPOTS.filter((s) => !TEXT.every((x, i) => x.pen !== s || is(i))).length;
  const tap = (i: number) => {
    const x = TEXT[i];
    if (is(i)) return;
    if (!x.pen) return setSaid("这句错了也不碍事，放过它");
    if (x.pen !== pen) return setSaid("这句是该停一下，换支笔试试");
    const next = [...got, i];
    setGot(next);
    const full = TEXT.every((y, j) => !y.pen || next.includes(j));
    setSaid(full ? "五处，全了" : x.pen === "self" && TEXT.some((y, j) => y.pen === "self" && !next.includes(j)) ? "对，它跟哪一句打架？" : "圈中了");
    if (full) submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="五支笔，圈一遍" compact>
      <div className="penrow small" role="group" aria-label="五支笔">{PENS.map((x) => <button key={x.id} type="button" disabled={left === 0} aria-pressed={pen === x.id} className={`tint-${x.tint}${pen === x.id ? " on" : ""}`} onClick={() => setPen(x.id)}><i aria-hidden />{x.name}</button>)}</div>
      <div className="mark-page">
        <div className="b-stack side7"><div className="given"><b>你给的通知</b><p>图书角 5 月 2 日开放。首批图书 300 册，绘本为主。</p></div><p className="mark-say" role="status"><strong>{left ? `还有 ${left} 处` : "圈完了"}</strong>{said}</p></div>
        <div className="text7">{TEXT.map((x, i) => <button key={x.t} type="button" className={`tint-${PENS.find((q) => q.id === x.pen)?.tint ?? "mint"}${is(i) ? " on" : ""}`} onClick={() => tap(i)}>{x.t}</button>)}</div>
      </div>
      {outcome && <TeacherReply practiceId="circle-brief" outcome={outcome} />}
    </Frame>
  );
}

/* ───────────── 引用 ───────────── */

const CLUES7 = ["据某某报告", "研究表明", "调查显示"];

function Cite() {
  const step = useStep("cite");
  const { isClassroom } = useLesson();
  const [kind, setKind] = useState<"a" | "b" | null>(null);
  const [marked, setMarked] = useState<number[]>([]);
  const k = kind ?? (isClassroom && step >= 1 ? "b" : "a");
  const on = (i: number) => marked.includes(i) || (isClassroom && step >= 4);
  return (
    <Frame slideId="cite" eyebrow="编造的引用" title="长得最像真的" compact>
      <div className="b-cols cite07">
        <div className="b-stack">
          <p className="ref07" data-noclip>王明等（2021），《管理评论月刊》</p>
          <Switch label="两种假引用" value={k} onChange={setKind} options={[{ id: "a", text: "文献压根没有" }, { id: "b", text: "文献有，没这句话" }]} />
        </div>
        <div className={`found07 ${k}`} role="status" key={k}>
          {k === "a" ? <><b>搜索</b><p>找不到这篇，也找不到这个刊名。</p></> : <><b>通读全文</b><p>期刊真，论文真，可是整篇没有简报引的那句话。</p></>}
        </div>
      </div>
      <div className={`clues07 ${show(step, 4)}`} data-noclip><span>线索字：</span>{CLUES7.map((c, i) => <button key={c} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMarked(on(i) ? marked.filter((x) => x !== i) : [...marked, i])}>{c}</button>)}</div>
      <p className={`two07 ${show(step, 5)}`}>有这篇吗？这篇里真写了这句吗？</p>
    </Frame>
  );
}

/* ───────────── 偏向 ───────────── */

const SCENES7 = [
  { name: "三个部门的反馈", rows: [["销售部", 12, 9], ["客服部", 11, 1], ["仓储部", 10, 0]] },
  { name: "几位候选人", rows: [["海外名校毕业", 3, 6], ["本地毕业", 3, 1], ["转行进来的", 2, 0]] }
] as const;

function Bias() {
  const step = useStep("bias");
  const { isClassroom } = useLesson();
  const [scene, setScene] = useState<number | null>(null);
  const [ask, setAsk] = useState<boolean | null>(null);
  const sc = scene ?? (isClassroom && step >= 2 ? 1 : 0);
  const asked = ask ?? (isClassroom && step >= 3);
  const S = SCENES7[sc];
  return (
    <Frame slideId="bias" eyebrow="偏向" title="每句都对，轻重不对" compact>
      <Switch label="哪份稿子" value={String(sc)} onChange={(v) => setScene(Number(v))} options={SCENES7.map((x, i) => ({ id: String(i), text: x.name }))} />
      <div className="bars07" key={sc}>
        <div className="head07"><span /><b>材料里</b><b>稿子里</b></div>
        {S.rows.map(([n, from, to]) => { const thin = to <= 1; return (
          <div key={n} className={`row07${asked && thin ? " thin" : ""}`}><strong>{n}</strong>
            <span className="bar07 src"><i style={{ width: `${from * 7}%` }} />{from} 条</span>
            <span className="bar07 out"><i style={{ width: `${to * 7}%` }} />{to ? `${to} 行` : "没出现"}</span></div>
        ); })}
      </div>
      <button type="button" className="run-btn" aria-pressed={asked} onClick={() => setAsk(!asked)}>{asked ? "谁没被提到？" : "问一句：谁没被提到？"}</button>
    </Frame>
  );
}

/* ───────────── 写错还是编造 ───────────── */

const CASES7 = [
  { say: "简报：本图书角周一到周日开放。", given: "通知：周二到周日开放。", truth: "fix", why: "写错。通知就在手边，回去一对就知道。" },
  { say: "简报：某基金会调研显示，六成居民希望增加绘本。", given: "你的材料里没有这个基金会。", truth: "made", why: "按编造处理。要去外面查，查不到就删。" }
] as const;

function Wrongs() {
  const step = useStep("wrongs");
  const { isClassroom } = useLesson();
  const [picks, setPicks] = useState<Record<number, string>>({});
  return (
    <Frame slideId="wrongs" eyebrow="分两路" title="写错，还是编造？" compact>
      <div className="b-cols paths07">
        <div className={`path07 tint-mint ${show(step, 1)}`}><strong>写错</strong><p>材料里有，它搬错了。</p><em>回原件对，好改</em></div>
        <div className={`path07 tint-coral ${show(step, 2)}`}><strong>编造</strong><p>根本没有这回事。</p><em>去外面查，查不到就删</em></div>
      </div>
      <div className={`cases07 ${show(step, 3)}`}>{CASES7.map((c, i) => {
        const p = picks[i]; const open = p !== undefined || (isClassroom && step >= 4);
        return (
          <div key={c.say} className={`case07${open ? " open" : ""}`}><p>{c.say}<small>{c.given}</small></p>
            {open ? <p className="why07" role="status">{c.why}</p> : <div className="two07b"><button type="button" onClick={() => setPicks({ ...picks, [i]: "fix" })}>写错</button><button type="button" onClick={() => setPicks({ ...picks, [i]: "made" })}>编造</button></div>}
          </div>
        );
      })}</div>
    </Frame>
  );
}

/* ───────────── 长文里拉出同一个指标 ───────────── */

const THREADS7 = [
  { id: "n", name: "借阅量", rows: [[2, "借阅量稳步上升"], [6, "三月借阅量明显回落"], [9, "试点期间表现稳定"]] },
  { id: "m", name: "叫法", rows: [[1, "试点项目"], [5, "试点项目"], [8, "正式项目"]] },
  { id: "c", name: "册数", rows: [[3, "首批三百册"], [7, "首批五百册"]] }
] as const;

function Long() {
  const step = useStep("long");
  const { isClassroom } = useLesson();
  const [tab, setTab] = useState<string | null>(null);
  const [pulled, setPulled] = useState<boolean | null>(null);
  const t = tab ?? (isClassroom ? (step >= 4 ? "c" : step >= 3 ? "m" : "n") : "n");
  const out = pulled ?? (isClassroom && step >= 2);
  const T = THREADS7.find((x) => x.id === t) ?? THREADS7[0];
  return (
    <Frame slideId="long" eyebrow="长文" title="同一个指标，拉出来并排看" compact>
      <Switch label="拉哪一项" value={t} onChange={(v) => { setTab(v); setPulled(true); }} options={THREADS7.map((x) => ({ id: x.id, text: x.name }))} />
      <div className="b-cols long07">
        <div className="doc07" aria-label="九段长稿">{Array.from({ length: 9 }, (_, i) => { const hit = T.rows.find((r) => r[0] === i + 1); return <p key={i} className={hit && out ? "hit" : ""}><b>{i + 1}</b><span>{hit ? hit[1] : "……"}</span></p>; })}</div>
        <div className="b-stack">
          <div className={`pulled07${out ? " on" : ""}`} role="status" key={t + String(out)}>{out ? T.rows.map((r) => <p key={r[0]}><b>第 {r[0]} 段</b>{r[1]}</p>) : <p>先拉出来，再看</p>}</div>
          <button type="button" className="run-btn" onClick={() => setPulled(!out)}>{out ? "放回去" : "拉出来"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 哪些句子不用圈 ───────────── */

const Worth = () => {
  const step = useStep("worth");
  return (
    <Frame slideId="worth" eyebrow="圈多少" title="圈，还是放过？" compact>
      <Sorter className="worth07" end="分好了。这一页的标准只有一条。"
        items={[
          { text: "接下来看看借阅情况。", box: "skip", why: "过渡句，错了也伤不到谁。", hint: "它没带任何事实，想想它错了会怎样。" },
          { text: "开放第一周，借出了 210 册。", box: "ring", why: "具体数字，读者会拿去用，要圈。", hint: "这是一个读者会引用的数字。" },
          { text: "图书要按类别上架。", box: "skip", why: "常识，放过。", hint: "这是谁都知道的做法。" },
          { text: "据区文化局通报，图书角日均接待 80 人。", box: "ring", why: "有“据”字，又有数字，要圈。", hint: "看看“据”字和数字。" },
          { text: "我们觉得这个角落很温馨。", box: "skip", why: "纯观点，不是事实，放过。", hint: "这是写稿人自己的感觉。" }
        ]}
        boxes={[{ id: "ring", name: "圈", note: "错了会出事", tint: "coral" }, { id: "skip", name: "放过", note: "错了也无妨", tint: "mint" }]} />
      <div className="tallies07">
      <p className={`tally07 ${show(step, 2)}`}>三百字，一般圈 4 到 8 句</p>
      <p className={`tally07 ${show(step, 3)}`}>先圈完　▸　再一条一条核</p>
      </div>
    </Frame>
  );
};

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="对，还是不对？" tone="night" compact>
    <Judge yes="对" no="不对" items={[
      { say: "数字最显眼，把数字圈完就够了", truth: false, why: "括号里、脚注里那些“据某某报告”还没圈。引用更危险，读者会以为你有依据。" },
      { say: "前后矛盾，我读一遍就能发现", truth: false, why: "读到后面，前面早淡了。把同一个指标从头到尾抄成一列，才看得见。" },
      { say: "偏向是价值观的事，不算质量问题", truth: false, why: "每句都对，整体轻重失衡，读者的印象就被带偏了。交付前问：谁没被提到？" },
      { say: "顺口的过渡句不圈，没关系", truth: true, why: "对。错了也无妨的句子放过它。整段都圈上，等于什么都没圈，一般四到八句就够了。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Why do AI models hallucinate?", href: "https://academy.claude.com/tutorials/why-do-ai-models-hallucinate", length: "5 分钟" }} title="五支笔，装进口袋"
    keeps={[
      { big: "五个信号", text: "数字、引用、对不上、打架、太满", tint: "coral" },
      { big: "三个高发", text: "冷门的事、硬要数字、写得很长", tint: "sky" },
      { big: "先圈后核", text: "只圈错了会出事的句子", tint: "mint" }
    ]}
    next="一条一条去核。有个办法最顺手，却最不管用，你猜是哪个？"
    watch={{ title: "What is sycophancy in AI models?", why: "你说什么它都附和，也是一种不可靠。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=nvbq39yVYRk", length: "6 分 08 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这句话<br />从哪儿来的？</>} lead="五支笔，认出编出来的内容" orbit={["68.3%", "据研究显示", "所有人都", "王明等，2021"]} art={<PenSet />} />,
  <Gap />, <Pens />, <Cite />, <Bias />, <Gauge />, <Wrongs />, <Long />, <Check />, <Demo />, <Worth />, <Practice />, <Pitfalls />, <Close />
]);
