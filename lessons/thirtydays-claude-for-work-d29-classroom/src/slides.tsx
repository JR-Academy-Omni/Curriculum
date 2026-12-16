import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 29 lesson text: the before-after sheet, the finished record, the backup task) ───────────── */

/** The five parts of "After" in the finished record (minutes), in the order the record lists them. */
const AFTER_PARTS: { name: string; min: number; tone: string }[] = [
  { name: "放进资料", min: 5, tone: "sky" },
  { name: "抽数字", min: 8, tone: "mint" },
  { name: "归纳反馈", min: 7, tone: "sunshine" },
  { name: "成稿", min: 8, tone: "pink" },
  { name: "核对", min: 20, tone: "coral" }
];

/** The nine rows of before-after-sheet.md, each with what to write and the finished record's answer. */
const SHEET: { item: string; hint: string; done: string }[] = [
  { item: "这件事是什么", hint: "一件真活的名字", done: "做 11 月月报给林姐（Day 5 那件事）" },
  { item: "以前怎么做（几步）", hint: "手工做的几步", done: "手动：翻活动表、用计算器加合同额和人数、读回访找问题、读项目记录、在文档里写，共 5 步" },
  { item: "以前花了多久", hint: "分钟，加上怎么知道的", done: "150 分钟，手机计时，不是凭印象" },
  { item: "用 Claude 花了多久", hint: "交代 + 等待 + 核对 + 改", done: "48 分钟：放进资料 5 + 抽数字 8 + 归纳反馈 7 + 成稿 8 + 核对 20" },
  { item: "其中核对和修改", hint: "占多少分钟", done: "20 分钟，占 42%" },
  { item: "多做了哪些核对", hint: "数字回原资料查", done: "每个数字回到活动表对行；平均分自己算 26 ÷ 6 ≈ 4.3" },
  { item: "两个版本的差别", hint: "数字、漏项", done: "数字两版一样：6 场、A$75,500。Claude 那版有一句写反了：“11 月 15 日故障以后换了音响供应商”，其实 11 月 6 日就换了，核对时改掉。手工版漏了“E06 签到慢”这条反馈" },
  { item: "省了多少分钟", hint: "Before 减去含核对的 After", done: "150 − 48 = 102 分钟，约 68%" },
  { item: "下次还会这样做吗", hint: "为什么", done: "会：省下的是抽数字和写成稿的时间，核对一定要留，这 20 分钟不能省" }
];

const THREE_SENTENCES = "用 Claude 做 11 月月报，我花了 48 分钟，比手工的 150 分钟少 102 分钟（约 68%），其中包含 20 分钟核对。核对抓出了一处写反的事实：换音响供应商是在故障之前，不是之后；手工版则漏掉了一条反馈。这个数字只是一件事、做了一次的结果，我以后每个月再记一次，看会不会稳定。";

const ASK_1 = "角色：你是我的助手，帮我做［你的这件事］。\n背景：（一两句话说明，资料里有隐私的先脱敏）\n任务：［这件事要的结果］\n限制：只用我贴的资料；每个数字或结论后面写出处；拿不准的不要猜，单独列成“待确认”。\n格式：［你平时交给对方的格式］\n\n（这里贴上资料）";
const ASK_2 = "这是我手工做的版本和用你做的版本（分别贴上）。请只列出两者的差别：哪些数字或事实不一样、哪个版本漏了什么。不要评价谁好，也不要替我选。";
const ASK_3 = "我做了一次前后对照：以前（Before）用了［分钟］，用 Claude（含核对和修改）用了［分钟］，多做了的核对是［内容］，两版的差别是［内容］。请帮我写三句结论，用我给的数字，不要夸大，也不要写成“效率提升几倍”。";

const pct = (min: number) => `${(min / 150) * 100}%`;

function CompareMini() {
  return (
    <div className="mini-cmp">
      <div className="mini-head"><b>11 月月报 · 前后对照</b><span>这份记录</span></div>
      <div className="mini-bar"><label>Before 手工</label><div className="track"><i className="bar before" style={{ width: "100%" }}>150 分钟</i></div></div>
      <div className="mini-bar"><label>After 用 Claude</label>
        <div className="track"><i className="bar after" style={{ width: pct(48) }}>48 分钟</i></div></div>
      <div className="mini-foot">
        <span className="big">102</span><span>分钟，约 68%</span>
        <em>含 20 分钟核对</em>
      </div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "先量 Before" },
  { text: "After 含核对" },
  { text: "数字有出处" },
  { text: "只说这一次" },
  { text: "三句话结论" },
  { text: "Before / After", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <CompareMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="前后对照表 · 11 月月报" address="day-29 / before-after" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">同一件事<br />前后各量一次</h1>
        <p className="lead cover-in">用计时器量出真数字：以前多久，用 Claude 多久，哪里多了核对。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>一件真活</b>你自己的，半天内能做完，手上有资料；有隐私先按 Day 26 脱敏</p>
          <p><b>计时器</b>手机的就行。没有合适的活，做备用任务：给林姐做 11 月客户跟进清单</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="前后对照表 · 11 月月报" address="day-29 / before-after">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：两条横条 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="两个数字，都要有出处">
      <div className="bars">
        <div className={`bar-row ${lift(step, 0)}`}>
          <div className="bar-label"><b>Before</b><span>手工做</span></div>
          <div className="track"><i className="bar before" style={{ width: "100%" }}>150 分钟<em>手机计时，不是凭印象</em></i></div>
        </div>
        <div className={`bar-row ${lift(step, 1)}`}>
          <div className="bar-label"><b>After</b><span>用 Claude，含核对</span></div>
          <div className="track"><i className="bar after" style={{ width: pct(48) }}>48 分钟</i></div>
        </div>
        <div className={`parts ${lift(step, 1)}`}>
          <span className="parts-head">After 的 48 分钟拆开</span>
          <div className="parts-bar">
            {AFTER_PARTS.map((part) => (
              <span key={part.name} className={`part p-${part.tone}`} style={{ flexGrow: part.min }}><b>{part.min}</b>{part.name}</span>
            ))}
          </div>
        </div>
      </div>
      <div className={`rules2 ${lift(step, 2, "flip")}`}>
        <article className="rule2 coral"><h3>Before 要有出处</h3><p>手机计时、日历、邮件发出时间；不写“大概半天”</p></article>
        <article className="rule2 sky"><h3>After 要含四样</h3><p>交代、等待、核对、修改，缺一样省下的时间就是假的</p></article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：对照表和核对的窍门 ───────────── */

const HUNT = [
  { head: "日期先后", note: "谁在前、谁在后，和原文对一遍" },
  { head: "金额", note: "回到原资料查" },
  { head: "取消或作废的条目", note: "最容易被漏看" }
];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="前后对照表，一件事一行" tone="night">
      <div className="sheet-row">
        <article className="paper sheet rise">
          <span className="paper-head">before-after-sheet.md · 一件事填一行</span>
          <table>
            <tbody>
              {SHEET.map((row, i) => (
                <tr key={row.item} className={i < 4 ? "" : show(step, 1)}>
                  <th>{row.item}</th><td>{row.hint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
        <div className={`hunt-col ${lift(step, 2, "flip")}`}>
          <span className="hunt-head">找不出错时，专门查这三类</span>
          {HUNT.map((h) => (
            <article key={h.head} className="hunt"><b>{h.head}</b><span>{h.note}</span></article>
          ))}
          <p className="hunt-foot">数字回原资料查，结论回你自己的判断</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="after-minutes"
          question={inLang(
            "After 该写多少分钟？",
            "How many minutes should After say?"
          )}
          options={[
            { label: inLang("28 分钟", "28 minutes"), outcome: "wrong:nocheck" },
            { label: inLang("48 分钟", "48 minutes"), outcome: "correct" },
            { label: inLang("20 分钟", "20 minutes"), outcome: "wrong:onlycheck" }
          ]}
          rightNote="对：五块都算，核对的 20 分钟也在里面"
          retryNote="再看右边这五块，After 要含哪些？"
        />
        <div className="parts-list rise">
          <span className="paper-head">这份记录里，用 Claude 做的计时</span>
          <ul>
            {AFTER_PARTS.map((part) => (
              <li key={part.name}>
                <span className="pname">{part.name}</span>
                <span className="ptrack"><i className={`pfill p-${part.tone}`} style={{ width: `${(part.min / 20) * 100}%` }} /></span>
                <b>{part.min} 分钟</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：一张填好的对照表 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一张填好的对照表" compact>
      <div className="fill-row">
        <div className="fill-box">
          <span className="fill-head">11 月月报 · 这份记录</span>
          <table className="fill-table">
            <tbody>
              {SHEET.map((row, i) => (
                <tr key={row.item} className={`${stage >= (i < 5 ? 0 : i < 7 ? 1 : 2) ? "reveal on" : "reveal"} ${i === 3 || i === 7 ? "key" : ""}`}>
                  <th>{row.item}</th><td>{row.done}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="end-col">
          <article className={`mini-card sunshine ${lift(stage, 2, "flip")}`}>
            <h3>三句话结论</h3>
            <p>{THREE_SENTENCES}</p>
          </article>
          <article className={`mini-card coral ${lift(stage, 2, "flip")}`}>
            <h3>你的数字要自己量</h3>
            <p>这是这份记录里一件事、做了一次的数字，不是谁都能省这么多。你的 Before 和 After，用你的计时器量</p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "before", text: "Before 有出处：计时或记录，不是“大概半天”" },
  { id: "after", text: "After 是完整的分钟数，含交代、等待、核对和修改" },
  { id: "checked", text: "记下错了几处、漏了几处，并回原资料亲自查过谁对" },
  { id: "summary", text: "三句里每个数字都在你的表里，没有“效率提升几倍”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("before-after");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="量两次，填一张表" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>选一件真活，先不用 Claude，量 Before</li>
            <li>发 ① 用 Claude 做，计时器一直开着</li>
            <li>核对：回原资料查，记下错几处、漏几处</li>
            <li>发 ② 只列两版的差别，再回原资料看谁对</li>
            <li>填表，发 ③ 写三句结论</li>
          </ol>
          <TaskChecklist practiceId="before-after" checks={CHECKS} />
          <p className="save-tip">没有真活，做备用任务：林姐要周会前看到 11 月客户跟进清单，用回访和项目记录两份资料。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的样子：表里每个数字都有出处</p>
              <div className="paper">
                <h3>前后对照表</h3>
                <table className="fill-table slim">
                  <tbody>{SHEET.filter((_, i) => [2, 3, 4, 6, 7].includes(i)).map((row) => <tr key={row.item}><th>{row.item}</th><td>{row.done}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="paper"><h3>三句话结论</h3><p>{THREE_SENTENCES}</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 用 Claude 做这件事" text={ASK_1} compact />
              <CopyBox label="② 只列两版的差别" text={ASK_2} compact />
              <CopyBox label="③ 写三句带数字的结论" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const SLIPS = [
  { tag: "只算回答的几秒", wrong: "After 只算 Claude 回答的几秒", fix: "After 要含交代、等待、核对和修改。把核对扣掉，省下的时间就是假的" },
  { tag: "凭印象的 Before", wrong: "以前大概要半天", fix: "用日历、邮件时间、手机计时，或者现在重做一遍" },
  { tag: "一次写成十倍", wrong: "效率提升十倍", fix: "一件事做一次，只能说这一次省了多少。攒到几次，再说平均" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的错" tone="night">
      <div className="swap-list">
        {SLIPS.map((slip, i) => (
          <article key={slip.tag} className={`swap ${lift(step, i === 0 ? 0 : 1, "flip")}`}>
            <span className="swap-tag">{slip.tag}</span>
            <p className="swap-wrong"><span>不要这样写</span><s>{slip.wrong}</s></p>
            <p className="swap-fix"><span>这样做</span>{slip.fix}</p>
          </article>
        ))}
      </div>
      <p className={`last-line ${show(step, 2)}`}>
        <b>做好的结论，最后一句</b>这个数字只是一件事、做了一次的结果，我以后每个月再记一次，看会不会稳定。
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
          <p className="carry"><b>下次直接用：</b>每次用 Claude 做完一件反复要做的事，都记一行前后对照；攒几行，ROI 就有真数据，回头和 Day 25 估的数字对一对</p>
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
