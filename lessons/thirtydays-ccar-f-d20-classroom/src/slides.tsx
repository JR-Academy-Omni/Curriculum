import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Dial, Pits, Recall, Sorter, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 20 facts: cca-f-cert-pack/thirty-days/day-20.md, Claude Code docs "Code Review", "CLI reference".

/* ───────────── 四十个文件 ───────────── */

const FilesArt = () => <div className="pile20">{range(40).map((i) => <i key={i} className={i === 22 ? "bug" : ""} style={{ animationDelay: `${i * 0.02}s` }} />)}</div>;

function FortySlide() {
  const step = useStep("forty");
  const [each, setEach] = useState(40);
  useEffect(() => { if (Number.isFinite(step)) setEach(step >= 2 ? 5 : 40); }, [step]);
  const people = Math.ceil(40 / each);
  const clear = each <= 8;
  return (
    <Frame slideId="forty" eyebrow="讲解" title="一个人看四十个文件">
      <div className="duo even">
        <div className={`files40${clear ? " clear" : ""}`} style={{ "--blur": `${Math.min(5, Math.max(0, (each - 5) / 6))}px` } as React.CSSProperties} data-free>{range(40).map((i) => <i key={i} className={`g${Math.floor(i / each) % 5}${i === 22 ? " bug" : ""}`}>{i === 22 ? "漏" : i + 1}</i>)}</div>
        <div className="side-col"><p className="crew"><b>{people}</b><span>个人在看</span></p><Dial min={4} max={40} value={each} onChange={setEach} label={`每人看 ${each} 个`} /><Verdict good={clear} big={clear ? "看见了" : "看不清"}>{clear ? "每个人手里就这几个，看得细。" : "装得下，可是小毛病滑过去了。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 走老路 ───────────── */

function SameSlide() {
  const step = useStep("same");
  const [mode, setMode] = useState("same");
  useEffect(() => { if (Number.isFinite(step)) setMode("same"); }, [step]);
  const fresh = mode === "fresh";
  return (
    <Frame slideId="same" eyebrow="讲解" title="它又走了一遍老路" tone="night">
      <svg className="trail" viewBox="0 0 1680 430" role="img" aria-label={fresh ? "新开的那个走了另一条路，到了终点" : "第二遍和第一遍拐进了同一个死胡同"}>
        <path className="road" d="M60 215 H640 C760 215 760 90 880 90 H1180" /><path className="road" d="M640 215 C760 215 760 340 880 340 H1540" />
        <path className="walk one" d="M60 203 H640 C752 203 752 78 880 78 H1180" /><path key={mode} pathLength={1} className={`walk two${fresh ? " fresh" : ""}`} d={fresh ? "M60 228 H640 C752 228 752 340 880 340 H1540" : "M60 228 H640 C768 228 768 102 880 102 H1180"} />
        <g className="sign"><rect x="1200" y="46" width="250" height="88" rx="30" className="bad" /><text x="1325" y="105">拐错了</text></g>
        <g className="sign"><rect x="1460" y="296" width="180" height="88" rx="30" className="good" /><text x="1550" y="355">对的</text></g>
      </svg>
      <div className="duo even trail-foot"><Switch value={mode} onChange={setMode} options={[{ id: "same", label: "原来那个，再查一遍", good: false }, { id: "fresh", label: "新开一个", good: true }]} /><Verdict good={fresh} big={fresh ? "没带旧想法" : "又拐错了"}>{fresh ? "它自己看路，才看得见岔口。" : "写的时候怎么想，查的时候还怎么想。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 给它什么 ───────────── */

function FreshSlide() {
  const step = useStep("fresh");
  return (
    <Frame slideId="fresh" eyebrow="讲解" title="给它两样，留下一样">
      <div className="desk20">
        <p className={`gift a ${lift(step, 1)}`}><b>要审的代码</b><span>给</span></p>
        <p className={`gift b ${lift(step, 1)}`}><b>审查的标准</b><span>给</span></p>
        <p className={`gift no ${lift(step, 2)}`}><b>写的时候怎么想的</b><span>不给</span></p>
      </div>
      <p className={`say big-say ${lift(step, 2)}`}>给了，你又把它带回老路上。</p>
    </Frame>
  );
}

/* ───────────── 放一起才撞上 ───────────── */

function CrossSlide() {
  const step = useStep("cross");
  const [mode, setMode] = useState("apart");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "both" : "apart"); }, [step]);
  const both = mode === "both";
  return (
    <Frame slideId="cross" eyebrow="讲解" title="单独看都对，放一起就错" tone="night">
      <div className={`pair20${both ? " both" : ""}`} data-free>
        <div className="sheet20 l"><em>ship.ts</em><code>function ship(</code><code>&nbsp;&nbsp;order, <mark>country</mark></code><code>)</code><b>{both ? "要两个" : "✓ 没毛病"}</b></div>
        <i>{both ? "✕" : ""}</i>
        <div className="sheet20 r"><em>cart.ts</em><code>// 下单以后</code><code>ship(<mark>order</mark>)</code><code>&nbsp;</code><b>{both ? "只给了一个" : "✓ 没毛病"}</b></div>
      </div>
      <div className="duo even trail-foot"><Switch value={mode} onChange={setMode} options={[{ id: "apart", label: "分开看", good: false }, { id: "both", label: "放一起看", good: true }]} /><Verdict good={both} big={both ? "撞上了" : "都说没问题"}>{both ? "要有一个人，专门看文件之间。" : "各看各的，谁也没看见隔壁。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 重跑 ───────────── */

const NOTES = [
  { text: "空列表会崩", tag: "已经修了", kind: "done" }, { text: "少了权限检查", tag: "还没修", kind: "open" }, { text: "金额没有取整", tag: "已经修了", kind: "done" }, { text: "日期写反了", tag: "已经修了", kind: "done" }, { text: "重试没有上限", tag: "新的", kind: "new" }
];
function AgainSlide() {
  const step = useStep("again");
  const [mode, setMode] = useState("zero");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "with" : "zero"); }, [step]);
  const carry = mode === "with";
  return (
    <Frame slideId="again" eyebrow="讲解" title="改完再审，别从头念一遍">
      <ul className={`notes20${carry ? " carry" : ""}`}>{NOTES.map((n) => <li key={n.text} className={n.kind}><b>{n.text}</b><span>{carry || n.kind === "new" ? n.tag : "又报一遍"}</span></li>)}</ul>
      <div className="duo even trail-foot"><Switch value={mode} onChange={setMode} options={[{ id: "zero", label: "什么都不给", good: false }, { id: "with", label: "带上次的意见", good: true }]} /><Verdict good={carry} big={carry ? "两条，都该看" : "五条，三条白念"}>{carry ? "新的一条，没修的一条。" : "修好的也念，人就不看了。"}</Verdict></div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["四十个文件", "谁来审"]} lead="换人来审，拆小了看，再合起来对一遍。" chips={["2 次提问", "动手做 2 件"]} orbit={["按文件分", "再汇总"]} art={<FilesArt />} />,
  <SameSlide />, <FreshSlide />, <FortySlide />, <CrossSlide />, <AgainSlide />,
  <Check slideId="check" practiceId="paste-the-chat" question="A teammate starts a fresh reviewer, then pastes in the whole chat that wrote the code, “so it has context”. What would you change?" options={[
    ["Nothing. More context is better.", "wrong:more"], ["Paste only the last few messages.", "wrong:half"], ["Tell it to be very strict.", "wrong:strict"], ["Send just the code and the criteria.", "correct"]
  ]} art={<div className="stamp20"><b>新来的</b><span>手里拿着旧聊天</span></div>} />,
  <Check slideId="check2" practiceId="all-files-pass" question="Forty files were reviewed one by one, and every review says “no issues”. Is the pull request ready to merge?" options={[
    ["Yes, every file passed.", "wrong:ship"], ["Not yet. Check how the files fit together.", "correct"], ["Review each file alone once more, to be sure.", "wrong:rerun"], ["Send all forty files to one reviewer.", "wrong:one"]
  ]} art={<div className="ticks20" data-free>{range(40).map((i) => <i key={i}>✓</i>)}</div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="大 PR，排三层" tone="night"><Steps slideId="demo" look="path" follow={[0, 1, 2, 2]} rows={[
    { k: "分开看", v: "每人几个文件，同一份标准", tone: "sun", note: "好几个" }, { k: "合起来看", v: "接口对不对，重复的合一条", tone: "sky", note: "一个" }, { k: "贴上去", v: "一条一条，贴到 PR 那一行", tone: "mint", note: "脚本" }
  ]} says={["手里东西少，才看得细。", "只有他看得见文件之间。", "每个人都设上圈数和花费的上限。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="排一次审查"><Builder practiceId="plan-review" name="40 个文件的 PR" slots={[
    { id: "who", label: "谁来审", ask: "谁来审？", right: "另开的，没看过写的过程", wrong: ["写代码的那个会话", "写的那个，提醒它严一点"], seat: 2 },
    { id: "split", label: "怎么分", ask: "四十个文件，怎么给？", right: "按文件分批，各看各的", wrong: ["一口气全给一个", "只看前十个"], seat: 0 },
    { id: "merge", label: "然后呢", ask: "都审完了，下一步？", right: "再来一个，看文件之间", wrong: ["都过了，直接放行", "每个文件再审一遍"], seat: 1 },
    { id: "again", label: "重跑时", ask: "同事又推了一次，给它什么？", right: "上次的意见，只报新的和没修的", wrong: ["什么都不给，免得它有偏见", "让它多跑几圈"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="派一个，还是排三层" tone="night"><Sorter practiceId="how-many-layers" ask="派几个？点下面的格子。" done="大的才拆，小的不折腾" bins={[{ id: "one", label: "派一个就够", sub: "干净的，独立的", tone: "mint" }, { id: "three", label: "排三层", sub: "分开看，合起来看", tone: "coral" }]} items={[
    { id: "typo", text: "改了说明文档里的一个错别字", tag: "错别字", bin: "one", why: "对，看一眼就够。" }, { id: "forty", text: "升级框架，改了 40 个文件", tag: "升级框架", bin: "three", why: "对，要分开看，再合起来。" }, { id: "rename", text: "一个公共函数加了参数，35 处都要跟着改", tag: "公共函数", bin: "three", why: "对，35 处都要对得上。" }, { id: "two", text: "登录页和它的测试，两个文件", tag: "登录页", bin: "one", why: "对，一个人看得过来。" }, { id: "move", text: "支付拆成新服务，动了 60 个文件", tag: "拆支付", bin: "three", why: "对，接口最容易撞上。" }, { id: "color", text: "改了一个按钮的颜色", tag: "按钮颜色", bin: "one", why: "" }
  ]} /></Frame>,
  <Frame slideId="card" eyebrow="你来做" title="判据卡：第四页"><Recall slideId="card" cards={[
    { q: "写了“仔细一点”，没用？", a: "写清报什么，跳过什么", tone: "coral" }, { q: "格式老是飘？", a: "3 到 5 个例子，各管一种", tone: "sky" }, { q: "资料里可能没有这一项？", a: "让它可以填 null", tone: "mint" }, { q: "一大批活，不着急？", a: "批处理，便宜一半", tone: "sun" }, { q: "自己审自己？", a: "另开一个干净的", tone: "pink" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "再查一遍", wrong: "让它再检查一遍，就算审过了。", right: "不算", why: "还是它自己，少了一双新眼睛。" },
    { short: "换大窗口", wrong: "PR 太大，换个大窗口就行。", right: "不对，要拆", why: "装得下，不等于看得细。" },
    { short: "都排三层", wrong: "为了保险，每个 PR 都排三层。", right: "不对，小的派一个", why: "两个文件排三层，白花钱。" }
  ]} />,
  <Wrap lines={[["换个人审", "另开一个，只给代码和标准"], ["拆开，再合", "分批看，再看文件之间"], ["带上旧意见", "只报新的和没修的"]]} tomorrow="聊着聊着，它怎么就忘了？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Code Review", why: "看 How reviews work，官方怎么派人审", time: "10 分钟", url: "https://code.claude.com/docs/en/code-review" },
    { kind: "官方 Notebook", title: "Evaluator-Optimizer Workflow", why: "一个写，一个评，再改。代码不长", time: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/evaluator_optimizer.ipynb" }
  ]} />
];
