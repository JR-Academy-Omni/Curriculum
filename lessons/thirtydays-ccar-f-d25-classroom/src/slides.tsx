import { type ReactNode, useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Recall, Sorter, Steps, Switch, Verdict, Wrap, range, vars } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 25 facts: cca-f-cert-pack/thirty-days/day-25.md; scenarios and domains: SYLLABUS_OFFICIAL.md section 4.

/* ───────────── 一个场景：先看雷，再看正解 ───────────── */

type Side = { label: string; big: string; text: string };
function Scene({ id, no, title, domains, night, bad, good, art }: {
  id: string; no: string; title: string; domains: number[]; night?: boolean; bad: Side; good: Side; art: (fixed: boolean) => ReactNode;
}) {
  const step = useStep(id);
  const [mode, setMode] = useState("bad");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "good" : "bad"); }, [step]);
  const fixed = mode === "good", side = fixed ? good : bad;
  return (
    <Frame slideId={id} eyebrow={`场景${no}`} title={title} tone={night ? "night" : "canvas"}>
      <div className="scene25">
        <div className={`set25 ${id}${fixed ? " fixed" : ""}`} data-free>{art(fixed)}</div>
        <div className="side-col">
          <ol className="doms" aria-label={`考第 ${domains.join("、")} 域`}>{range(5).map((i) => <li key={i} className={domains.includes(i + 1) ? `on d${i + 1}` : ""}>{i + 1}</li>)}<li className="tail">域</li></ol>
          <Switch value={mode} onChange={setMode} options={[{ id: "bad", label: bad.label, good: false }, { id: "good", label: good.label, good: true }]} />
          <Verdict good={fixed} big={side.big}>{side.text}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

const MODULES = ["价格", "用户", "政策", "风险"];

/* ───────────── 哪一域漏得多 ───────────── */

const DOMAINS = [{ n: 4, w: 27, t: "第一域" }, { n: 3, w: 18, t: "第二域" }, { n: 3, w: 20, t: "第三域" }, { n: 3, w: 20, t: "第四域" }, { n: 2, w: 15, t: "第五域" }];
function ScoreSlide() {
  const step = useStep("score");
  const [miss, setMiss] = useState([1, 1, 0, 2, 1]);
  useEffect(() => { if (Number.isFinite(step)) setMiss([1, 1, 0, 2, 1]); }, [step]);
  const lost = DOMAINS.map((d, i) => (d.w * miss[i]) / d.n);
  const worst = lost.map((v, i) => [v, i]).filter(([v]) => v > 0).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, i]) => i);
  return (
    <Frame slideId="score" eyebrow="讲解" title="别看总分，看哪一域漏得多" tone="night">
      <div className="pipes">{DOMAINS.map((d, i) => (
        <button key={d.t} type="button" className={worst.includes(i) && step >= 1 ? "worst" : ""} onClick={() => setMiss(miss.map((m, j) => (j === i ? (m + 1) % (d.n + 1) : m)))}>
          <b>{d.t}</b><span className="tube"><i style={vars({ "--v": `${Math.round((lost[i] / 27) * 100)}%` })} /></span><em>{miss[i] ? `${d.n} 道错 ${miss[i]}` : "全对"}</em>
        </button>
      ))}</div>
      <p className="say big-say" key={worst.join()}>{worst.length ? `先补${worst.map((i) => DOMAINS[i].t).join("和")}。` : "一道没错，那就都再看一眼。"}</p>
    </Frame>
  );
}

/* ───────────── 三条规矩 ───────────── */

const RULES = [["合上", "资料合上，AI 关掉"], ["写一句", "我靠哪个词选的"], ["做完再对", "别做一道，看一道"]];
function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="讲解" title="十五道小测，三条规矩">
      <div className="rules25">
        <div className="paper25"><b>15</b><span>道题，30 分钟</span><p>{[4, 3, 3, 3, 2].map((n, i) => <i key={i} className={`d${i + 1}`}>{range(n).map((k) => <u key={k} />)}</i>)}</p></div>
        <ol>{RULES.map(([k, v], i) => <li key={k} className={lift(step, [1, 1, 2][i])}><b>{k}</b><span>{v}</span></li>)}</ol>
      </div>
    </Frame>
  );
}

const CoverArt = () => <div className="six25">{["客服", "写代码", "做研究", "帮开发", "CI/CD", "抽数据"].map((t, i) => <b key={t} className={`k${i}`}>{t}</b>)}</div>;

export const slides = [
  <Cover title={["六个场景", "都走一遍"]} lead="每个场景考哪几个域，雷埋在哪，今天一次认全。" chips={["2 次提问", "动手做 2 件"]} orbit={["6 抽 4", "判据卡"]} art={<CoverArt />} />,
  <Scene id="s1" no="一" title="客服工单" domains={[1, 2, 5]} bad={{ label: "写一句话", big: "钱照样出去了", text: "prompt 是嘱咐，总有漏的时候。" }} good={{ label: "装一道门", big: "没验证，门不开", text: "退款之前，用 hook 拦。" }}
    art={(ok) => <><p className="who">我要退款</p><div className="gate25"><i /><b>{ok ? "先验证身份" : "请先验证哦"}</b><i /></div><p className="cash">¥ 800</p></>} />,
  <Scene id="s2" no="二" title="用 Claude Code 写代码" domains={[3, 5]} night bad={{ label: "写进 CLAUDE.md", big: "一张便利贴", text: "多半会听，不保证。" }} good={{ label: "写进 deny", big: "一把锁", text: "不准的事，放进权限规则。" }}
    art={(ok) => <><div className="safe25"><b>secrets/</b><i>{ok ? "deny" : "开着"}</i></div><p className="memo25">CLAUDE.md：<br />请不要读密钥</p></>} />,
  <Scene id="s3" no="三" title="一群 agent 做研究" domains={[1, 2, 5]} bad={{ label: "怪查资料的", big: "冤枉人家了", text: "派到的活，都交了。" }} good={{ label: "往上看派工单", big: "从来没派出去", text: "是 coordinator 拆漏了。" }}
    art={(ok) => <><p className="boss25">{ok ? "派工单：少写了“风险”" : "coordinator"}</p><div className="crew25">{MODULES.map((m, i) => <b key={m} className={i === 3 ? "gap" : ""}>{i === 3 ? "？" : m}</b>)}</div><p className="rep25">报告：少了一整块</p></>} />,
  <Scene id="s4" no="四" title="帮开发者干活" domains={[1, 2, 3]} night bad={{ label: "全念进主对话", big: "桌子堆满了", text: "还没开工，就忘事了。" }} good={{ label: "派人去翻", big: "只收一张小结", text: "subagent 翻，主对话干活。" }}
    art={(ok) => ok ? <div className="note25"><em>subagent 带回来的</em><b>登录走 auth/</b><b>接口在 api/</b><b>测试用 vitest</b></div> : <div className="heap25">{range(24).map((i) => <i key={i}>{["auth.ts", "user.ts", "cart.ts", "api.ts"][i % 4]}</i>)}</div>} />,
  <Scene id="s5" no="五" title="放进 CI/CD" domains={[3, 4]} bad={{ label: "调短超时", big: "等于拔电源", text: "活没干完，也没交代。" }} good={{ label: "装两个刹车", big: "它自己会停", text: "一个管圈数，一个管花费。" }}
    art={(ok) => <><div className="wheel25"><i /><b>{ok ? "停" : "转"}</b></div><div className="brakes">{ok ? <><code>--max-turns</code><code>--max-budget-usd</code></> : <code className="off">timeout: 2 min</code>}</div></>} />,
  <Scene id="s6" no="六" title="从文件里抽数据" domains={[4, 5]} night bad={{ label: "税号必填", big: "它给你编一个", text: "你逼它，它就编。" }} good={{ label: "可以空着", big: "没有就写 null", text: "空着，比编的强。" }}
    art={(ok) => <><div className="slip25"><b>手写收据</b><span>咖啡　12</span><span>面包　8</span></div><i className="to25">→</i><div className="form25"><p><em>总额</em>20</p><p className="tax"><em>税号</em>{ok ? "null" : "51824…"}</p></div></>} />,
  <RulesSlide />, <ScoreSlide />,
  <Check slideId="check" practiceId="explore-big-repo" question="You ask Claude to read an entire unfamiliar repo before changing anything. Halfway through, it forgets what you said at the start. What would you change?" options={[
    ["Move to a model with a bigger window.", "wrong:window"], ["Have subagents explore and return summaries.", "correct"], ["Ask it to read the whole repo again.", "wrong:again"], ["Add “remember this” to CLAUDE.md.", "wrong:rule"]
  ]} art={<div className="set25 s4"><div className="heap25">{range(16).map((i) => <i key={i}>{["auth.ts", "user.ts", "cart.ts", "api.ts"][i % 4]}</i>)}</div></div>} />,
  <Check slideId="check2" practiceId="asked-for-human" question="A customer opens with “I want a real person”. Your support agent could solve the problem by itself. What should it do?" options={[
    ["Solve it first, then offer a person.", "wrong:try"], ["Transfer only if the customer sounds angry.", "wrong:mood"], ["Transfer if its confidence is below 80%.", "wrong:score"], ["Hand over right away.", "correct"]
  ]} art={<p className="bubble25">我要找真人。</p>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="错题，多问一句"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "第一道错题", v: "我选了“prompt 里再强调一遍”", tone: "coral" }, { k: "错在第三步", v: "大声嘱咐那张脸，没认出来", tone: "sun", note: "回去认脸" }, { k: "第二道错题", v: "我选了“再试五次”", tone: "coral" }, { k: "错在第一步", v: "“可能没有”四个字，没圈", tone: "sky", note: "回去练圈词" }
  ]} says={["先别翻答案。", "四步里，错在哪一步？", "再来一道。", "都是错，补法不一样。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="它在考哪个场景" tone="night"><Sorter practiceId="which-scenario" ask="哪个场景？点下面的格子。" done="读一句，就知道站在哪" bins={[{ id: "desk", label: "客服工单", tone: "coral" }, { id: "ci", label: "放进 CI/CD", tone: "sky" }, { id: "data", label: "抽数据", tone: "mint" }]} items={[
    { id: "refund", text: "客户说商品坏了，要求退款", tag: "要退款", bin: "desk", why: "对，钱来了，先想门。" }, { id: "pipeline", text: "夜里自动跑，没人能点“允许”", tag: "夜里自动跑", bin: "ci", why: "对，没人看着，想刹车。" }, { id: "invoice", text: "发票格式五花八门，要统一成一张表", tag: "发票成表", bin: "data", why: "对，想 schema。" }, { id: "pr", text: "每次有人提 PR，自动留评论，可误报太多", tag: "PR 误报", bin: "ci", why: "对，想判据。" }, { id: "order", text: "查订单的时候，它老去调查会员的工具", tag: "工具调错", bin: "desk", why: "对，想工具描述。" }, { id: "batch", text: "三千份扫描件，明天早上要结果", tag: "三千份扫描", bin: "data", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="体检报告怎么看"><Builder practiceId="read-my-score" name="接下来怎么补" slots={[
    { id: "weak", label: "先补谁", ask: "先补哪一域？", right: "第二域，三道错两道", wrong: ["第一域，它权重最高", "五个域都来一点"], seat: 1 },
    { id: "days", label: "回看", ask: "回去看哪几天？", right: "第 8 到 11 天", wrong: ["第 16 到 20 天", "从第 1 天重新来"], seat: 2 },
    { id: "why", label: "每道错题", ask: "每道错题，写什么？", right: "错在四步的哪一步", wrong: ["正确答案的字母", "“下次注意”"], seat: 0 },
    { id: "skip", label: "这个分数", ask: "这个分数，拿来干什么？", right: "只用来找弱点", wrong: ["算官方能考几分", "发朋友圈"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="card" eyebrow="你来做" title="判据卡：最后一页" tone="night"><Recall slideId="card" cards={[
    { q: "聊太长，它忘事？", a: "要紧的事实单独记，一直带着", tone: "coral" }, { q: "什么时候转给人？", a: "开口要人，政策没写，走不下去", tone: "sky" }, { q: "整体准确率很高？", a: "按类型拆开看，高信心的也抽查", tone: "mint" }, { q: "一路没查成？", a: "说清楚没连上，别装成没有", tone: "sun" }, { q: "两个选项都对？", a: "挑简单的，再对一遍圈的词", tone: "pink" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "偷看", wrong: "做小测的时候，偷看一眼。", right: "合上再做", why: "那个分数，骗的是你自己。" },
    { short: "只看总分", wrong: "总分不错，那就稳了。", right: "按域拆开看", why: "好看的总分，会盖住弱的那一域。" },
    { short: "只改答案", wrong: "改成正确答案，下一题。", right: "问错在哪一步", why: "不然换个故事，你还会再选它。" }
  ]} />,
  <Wrap lines={[["六个都认得", "读完第一段，知道在哪"], ["合上再做", "写下靠哪个词选的"], ["看哪里漏", "再问错在哪一步"]]} tomorrow="模考。两个小时，怎么花？" />,
  <ClosingSlide links={[
    { kind: "官方测验", title: "Quiz on Agents and Workflows", why: "官方课里的小测，热热身。它不是认证考题", time: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-agents-and-workflows" },
    { kind: "推荐观看", title: "Building headless automation with Claude Code", why: "官方现场讲解，看他用了哪些刹车", time: "21 分钟", url: "https://www.youtube.com/watch?v=dRsjO-88nBs", pick: true }
  ]} />
];
