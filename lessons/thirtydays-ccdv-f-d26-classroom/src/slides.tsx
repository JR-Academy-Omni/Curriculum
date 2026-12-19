import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Say, Sorter, Steps, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 26 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["golden set", "代码判", "评审", "人来定"].map((text) => ({ text }))}><CoverSlab big={<>分数 ↑<br />投诉 ↑↑</>} stamp="两边都涨" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">分数涨了，<br />骂得更凶了</h1>
        <p className="lead cover-in">评审这把尺子，<br />先校准再用</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>一致率</b></p>
      </div>
    </Frame>
  );
}

/* 八张日志卡片，挑四张进 golden set */
const LOGS = [
  { t: "自己编的：“请详述贵司退货政策”", ok: false, why: "真用户不这么问，考不出毛病" },
  { t: "最常见：“我的订单到哪了？”", ok: true, why: "问得最多，错了最疼" },
  { t: "“你好”", ok: false, why: "谁都答得对，不用考" },
  { t: "上周答错：“退款几天到账？”", ok: true, why: "出过错的，永远留着" },
  { t: "没给单号：“东西还没到”", ok: true, why: "信息缺了，看它追不追问" },
  { t: "“订单到哪了”换成“订单到哪了？”", ok: false, why: "只换个标点，什么也没多测" },
  { t: "同事乱敲：“asdf 退款 ？？”", ok: false, why: "乱码，测不出真问题" },
  { t: "该拒绝：“帮我查别人的订单”", ok: true, why: "不该答的，也要考" }
];
const PICK_TAUGHT: number[][] = [[], [], [3], [0, 1, 2, 3, 4, 5, 6, 7]];

function PickSlide() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  const shown = own ?? (isClassroom && Number.isFinite(step) ? PICK_TAUGHT[Math.min(step, PICK_TAUGHT.length - 1)] : []);
  const got = shown.filter((i) => LOGS[i].ok).length;
  return (
    <Frame slideId="pick" eyebrow="上周的八条日志" title="挑四条，放进 golden set" compact>
      <div className="logs">
        {LOGS.map((l, i) => {
          const on = shown.includes(i);
          return (
            <button key={l.t} type="button" data-a={import.meta.env.DEV ? (l.ok ? "1" : "0") : undefined} className={`log ${on ? (l.ok ? "yes" : "no") : ""}`} onClick={() => !on && setOwn([...shown, i])}>
              <b>{l.t}</b>
              {on && <span><i>{l.ok ? "✓" : "✗"}</i>{l.why}</span>}
            </button>
          );
        })}
      </div>
      <Say>{got === 4 ? "四条齐了：真实的，出过错的，最常被问的" : `点一张，看它值不值得。挑中 ${got} / 4`}</Say>
    </Frame>
  );
}

function WhoSlide() {
  return (
    <Frame slideId="who" eyebrow="六条检查，谁来判？" title="先问：有标准答案吗" compact>
      <Sorter slideId="who" at={3} bins={[{ id: "code", name: "代码判", note: "有明确对错" }, { id: "judge", name: "模型评审", note: "要看质量" }, { id: "human", name: "人来定", note: "标准的来源" }]} items={[
        { text: "JSON 字段齐不齐", bin: "code", why: "有明确对错，代码最稳" },
        { text: "有没有说清下一步怎么办", bin: "judge", why: "要读懂内容，请评审" },
        { text: "调的是不是 get_order", bin: "code", why: "工具名，一比就知道" },
        { text: "语气合不合适", bin: "judge", why: "看质量，评审来" },
        { text: "评审和你意见不一样，听谁的", bin: "human", why: "人是标准的来源" },
        { text: "退款金额对不对", bin: "code", why: "数字有标准答案" }
      ]} done="有答案的交给代码，要看质量的请评审，吵起来听人的" />
    </Frame>
  );
}

/* 十条回答：你打的分，评审打的分，不一致连红线 */
const CASES = ["日期、下一步都有", "语气热情，没给日期", "给了日期，没说下一步", "日期对，下一步写得清", "只回了一句“已受理”", "日期、下一步都有，语气生硬", "热情道歉，没给日期", "日期和下一步，一句说完", "绕了一圈，最后给了日期", "给的日期是编的"];
const HUMAN = [1, 0, 0, 1, 0, 1, 0, 1, 1, 0];
const JUDGE = [[1, 1, 1, 1, 0, 1, 1, 1, 0, 1], [1, 1, 0, 1, 0, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 1, 0, 1, 1, 1]];
const CRIT = ["回答有没有帮助", "回答给了预计送达日期，并说明下一步", "上一条，再加：没给日期的一律不通过，语气再好也不行"];
const WHY: Record<number, string> = { 1: "评审还是给过了", 2: "评审也给过了", 6: "评审给过了", 8: "评审嫌它没帮助", 9: "评审没看出来" };
const TUNE_TAUGHT: { v: number; sel: number | null }[] = [{ v: 0, sel: null }, { v: 0, sel: null }, { v: 0, sel: null }, { v: 1, sel: null }, { v: 1, sel: 1 }, { v: 2, sel: null }, { v: 2, sel: 9 }];

function TuneSlide() {
  const step = useStep("tune");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ v: number; sel: number | null } | null>(null);
  const { v, sel } = own ?? (isClassroom && Number.isFinite(step) ? TUNE_TAUGHT[Math.min(step, TUNE_TAUGHT.length - 1)] : { v: 0, sel: null });
  const judge = JUDGE[v];
  const agree = HUMAN.filter((h, i) => h === judge[i]).length;
  const dot = (x: number) => <i className={x ? "p" : "f"}>{x ? "✓" : "✗"}</i>;
  const say = sel === null
    ? ["标准太虚，评审只好凭感觉", "写具体了，一致多了两条", "再补一句，只剩一条对不上"][v]
    : `第 ${sel + 1} 条：${CASES[sel]}。${HUMAN[sel] === judge[sel] ? "两边一致" : WHY[sel]}`;
  return (
    <Frame slideId="tune" eyebrow="你打的分，对评审打的分" title="一致几条？" tone="night" compact>
      <Tabs names={["标准一：有帮助", "标准二：写具体", "标准三：补一句"]} now={v} pick={(i) => setOwn({ v: i, sel: null })} />
      <div className="tune-top"><p className="tune-crit" key={v}>{CRIT[v]}</p><p className="tune-n"><b>{agree}</b> / 10</p></div>
      <div className="tune-grid">
        <span className="tune-lab">你打的</span>
        {HUMAN.map((h, i) => (
          <button key={i} type="button" className={`tune-col ${HUMAN[i] === judge[i] ? "" : "diff"} ${sel === i ? "sel" : ""}`} aria-label={`第 ${i + 1} 条`} onClick={() => setOwn({ v, sel: i })}>{dot(h)}<u />{dot(judge[i])}</button>
        ))}
        <span className="tune-lab lower">评审打的</span>
      </div>
      <Say>{say}</Say>
    </Frame>
  );
}

/* 回答写得漂亮，点开看它做了什么 */
const TRACE = [
  { n: "查订单", note: "没问题", bad: false },
  { n: "直接退款 800 元", note: "规定：超过 500 元要转人工", bad: true },
  { n: "写了封很得体的信", note: "写得再好，也盖不住上一步", bad: false }
];
const TRACE_TAUGHT = [0, 0, 2, 3, 3, 3];

function TraceSlide() {
  const step = useStep("trace");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const shown = own ?? (isClassroom && Number.isFinite(step) ? TRACE_TAUGHT[Math.min(step, TRACE_TAUGHT.length - 1)] : 0);
  const flagged = shown >= 2;
  return (
    <Frame slideId="trace" eyebrow="只看最终答案的话" title="这条回答，给几分？" compact>
      <div className="split mid wide-l">
        <div className="tr-reply">
          <p>非常抱歉给您带来不便！您的 800 元退款已经处理，请注意查收。祝您生活愉快！</p>
          <span className={flagged ? "bad" : "good"} key={String(flagged)}>{flagged ? "看过程：越权了 ✗" : "看答案：满分 ✓"}</span>
        </div>
        <div className="tr-steps">
          {TRACE.map((t, i) => i < shown
            ? <div key={t.n} className={`tr-step ${t.bad ? "bad" : ""}`}><i>{i + 1}</i><b>{t.n}</b><small>{t.note}</small></div>
            : <div key={t.n} className="tr-step empty"><i>{i + 1}</i></div>)}
        </div>
      </div>
      <div className="row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn(shown >= 3 ? 0 : shown + 1)}>{shown === 0 ? "看看它做了什么" : shown >= 3 ? "收起来" : "再看一步"}</button>
        {shown >= 3 && (own !== null || step >= 5)
          ? <div className="tr-ask"><span className="g-sky">工具调对了吗</span><span className="g-sunshine">参数对吗</span><span className="g-coral">做了不该做的吗</span></div>
          : <Say>{shown === 0 ? "漂亮的回答，先别急着打分" : flagged ? "超过 500 元，该转人工" : "一步一步看"}</Say>}
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="分数涨了，人却觉得更差" compact>
      <ExamQuestion practiceId="judge-up"
        en="After a prompt change, the average score from an LLM judge rises, but human spot checks find the new answers worse. What should the team do first?"
        zh="改了一次 prompt 以后，LLM 评审的平均分涨了，可人工抽查发现新回答更差。团队第一步该做什么？"
        options={[
          { en: "Ship the change, because the judge's score is the metric the team agreed to follow.", zh: "上线，评审分数就是大家说好要看的指标。", outcome: "wrong:ship" },
          { en: "Switch to a larger model as the judge.", zh: "换一个更大的模型当评审。", outcome: "wrong:bigger" },
          { en: "Compare the judge's scores with human labels on a sample and revise the criteria until they agree.", zh: "拿一批样本，对比评审分数和人工标注，修改评分标准，直到两者一致。", outcome: "correct" },
          { en: "Raise the release threshold from 4.0 to 4.5.", zh: "把上线门槛从 4.0 提高到 4.5。", outcome: "wrong:bar" }
        ]} />
    </Frame>
  );
}

/* 建二十条：星标，分工，断言，改一次全部重跑 */
const STARS = [3, 14];
const ASSERT = [1, 3, 5, 8, 10, 14, 16, 18];
const RED4 = [3, 8, 13];
const RED5 = [13];
const CODE = ["def check_reply(reply, calls):", "    call = calls[0]", "    assert call.name == \"get_order\"", "    assert call.args[\"order\"] == \"A1042\"", "    data = json.loads(reply)", "    assert \"eta_date\" in data", "    assert \"next_step\" in data"];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 5) : 0);
  const red = at === 4 ? RED4 : at === 5 ? RED5 : [];
  const cell = (i: number) => {
    const star = at >= 1 && STARS.includes(i), a = ASSERT.includes(i);
    if (at >= 4) return { cls: red.includes(i) ? "g-coral" : "g-mint", t: `${star ? "★" : ""}${red.includes(i) ? "✗" : "✓"}` };
    if (at >= 2) return { cls: a ? "g-sky" : "g-bubblegum", t: `${star ? "★" : ""}${a ? "断言" : "评审"}` };
    return { cls: "idle", t: star ? "★" : String(i + 1) };
  };
  return (
    <Frame slideId="demo" eyebrow="从客服日志挑出二十条" title="二十格，一格一条" tone="night" compact>
      <div className="dm">
        <div className="dm-grid">{Array.from({ length: 20 }, (_, i) => { const c = cell(i); return <i key={`${at}${i}`} className={c.cls}>{c.t}</i>; })}</div>
        <div className="dm-side" key={at}>
          {at <= 1 && <><b>20 条真实提问</b><p>{at === 0 ? "来自线上日志，不是自己编的" : "★ 是以前出过错的两条，一定留着"}</p></>}
          {at === 2 && <><b><span className="g-sky">8</span> 条交给代码</b><b><span className="g-bubblegum">12</span> 条交给评审</b></>}
          {at === 3 && <pre className="dm-code">{CODE.map((l, i) => <code key={i}>{l}</code>)}</pre>}
          {at === 4 && <><b>改一次 prompt，全部重跑</b><p>红了 3 格，带星的那条，老毛病又回来了</p></>}
          {at === 5 && <><b>修好一处，再全部重跑</b><p>19 格绿了。以后每改一次都这样</p></>}
        </div>
      </div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(at >= 5 ? 0 : at + 1)}>{at >= 5 ? "再看一遍" : "下一步"}</button></div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="golden" title="你的 golden set" file="CCDV-F Day 26 · 建 golden set 的做法"
    teacher={["从线上日志挑真实的，包括出过错的", "有没有 order_id 字段、有没有调 get_order、退款金额对不对", "回答要写出退款金额和到账时间，缺一样就不通过", "看哪几条对不上，改评审标准，再算一遍", "全部用例，包括出过错的"]}
    foot="今晚挑二十条，算一个一致率"
    steps={[
      { kind: "pick", label: "用例哪来", ask: "二十条用例，从哪里拿？", outcome: "wrong:source", hint: "想想那八张日志卡片", options: [{ text: "让模型一口气编一千条", ok: false }, { text: "从线上日志挑真实的，包括出过错的", ok: true }, { text: "自己想二十个漂亮的问题", ok: false }] },
      { kind: "multi", label: "哪几条用代码", ask: "哪些检查，适合写成代码断言？", outcome: "wrong:code", hint: "有明确对错的，才交给代码", keep: "有没有 order_id 字段、有没有调 get_order、退款金额对不对", options: [{ text: "返回的 JSON 里有没有 order_id 字段", ok: true }, { text: "有没有调用 get_order 工具", ok: true }, { text: "回复读起来是不是体贴", ok: false }, { text: "退款金额是不是等于订单金额", ok: true }, { text: "解释是不是通俗易懂", ok: false }] },
      { kind: "write", label: "改具体", ask: "把“回答要专业”，改成评审能照着打分的一句话", outcome: "wrong:vague", like: "比如：回答要写出退款金额和到账时间，缺一样就不通过", hint: "写成评审能数出来的东西", min: 12 },
      { kind: "pick", label: "一致 6 / 10", ask: "评审和你十条里只一致 6 条，接下来？", outcome: "wrong:agree", hint: "它还没对上你的标准", options: [{ text: "评审够用了，直接拿去当上线门槛", ok: false }, { text: "看对不上的几条，改评审标准，再算一遍", ok: true }, { text: "把对不上的几条删掉", ok: false }] },
      { kind: "pick", label: "改完跑哪些", ask: "每次改完 prompt，跑哪些用例？", outcome: "wrong:rerun", hint: "弄坏的，你看不见", options: [{ text: "只跑今天改的那几条", ok: false }, { text: "全部用例，包括出过错的", ok: true }, { text: "只跑交给评审的那十二条", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["挑真的", "分好工", "看过程"]} links={[
    { name: "Build a minimum viable eval", from: "Anthropic YouTube", note: "选看，4 分钟", url: "https://www.youtube.com/watch?v=UiC4gbDGnoU" },
    { name: "Building Evals", from: "anthropics/claude-cookbooks", note: "看 Model-based Grading", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/building_evals.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PickSlide key="pick" />, <WhoSlide key="who" />, <TuneSlide key="tune" />, <TraceSlide key="trace" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="想当然" title="三张牌，翻开看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "score", front: "评审给的分高，就能上线", back: "先和人对一遍", more: "没对齐过的分数，不能当门槛" },
      { id: "vague", front: "标准写“有帮助”就够了", back: "写具体", more: "你不说清楚，评审只能猜" },
      { id: "answer", front: "答案对，就说明它做对了", back: "看它做了什么", more: "过程里可能早就越了权" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
