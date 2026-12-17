import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 23 lesson text: three quote pages, the order form, finished example) ───────────── */

const NEEDS = ["圆桌 16 张", "椅子 160 把", "白桌布 16 张", "12 月 22 日送 · 24 日取", "上限 A$1,100，含 GST"];

/** The three supplier pages: what the big text says and what the small print says. */
const PAGES: { name: string; big: string; items: string; fine: string; tone: string }[] = [
  { name: "岸边租赁", big: "A$48 / 桌", items: "含 GST · 圆桌 + 10 把椅 + 白桌布", fine: "送货加取货：一次性 A$150（含 GST）。最少订 5 桌", tone: "sky" },
  { name: "云杉活动器材", big: "圆桌 A$22 起 / 张", items: "椅 A$2.80 / 把 · 桌布 A$9 / 张", fine: "以上价格均不含 GST。送货 A$90 / 程，取货 A$90 / 程，另计", tone: "coral" },
  { name: "南岸宴会之家", big: "A$41 / 桌套装", items: "圆桌 + 10 把椅，含 GST · 订 20 桌以上，免费送货取货*", fine: "*不足 20 桌：送货 A$110 / 程，取货 A$110 / 程。桌布另租，A$8 / 张", tone: "sunshine" }
];

/** The comparison table of the lesson's finished example (16 tables, GST included). */
const QUOTES: { name: string; sum: string; total: string; ok: boolean }[] = [
  { name: "岸边租赁", sum: "16 × 48 = 768（桌、椅、桌布都含）+ 送货取货 150", total: "A$918", ok: true },
  { name: "云杉活动器材", sum: "桌 352 + 椅 448 + 桌布 144 + 送货取货 180 = 1,124，GST 加 10%", total: "A$1,236.40", ok: false },
  { name: "南岸宴会之家", sum: "16 × 41 = 656 + 桌布 128 + 送货取货 220（不足 20 桌）", total: "A$1,004", ok: true }
];

const FORM: [string, string][] = [
  ["公司名称", "拾光活动"],
  ["联系人", "我的名字（运营协调）"],
  ["电话", "07 5550 0147"],
  ["邮箱", "ops@shiguang-events.example"],
  ["数量", "16 桌"],
  ["送货 / 取货", "2026-12-22 / 2026-12-24"],
  ["收货点", "年会场地 B 厅侧门"],
  ["备注", "每桌 10 把椅，各配白桌布"]
];

const ASK_1 = "我开了三个供应商的页面。需求是：16 张圆桌、160 把椅、16 张白桌布，12 月 22 日送、24 日取。请先只做一件事：读每个页面，把你看到的每一项价格、单位、是否含 GST、送货和取货的费用列出来，包括页面最下面的小字。不要比较，不要下结论。";
const ASK_2 = "请按我的需求，算出每家 16 桌的含 GST 总价，写出算式（桌、椅、桌布、送货取货、GST 各是多少）。再标出哪几家在 A$1,100 以内（上限含 GST）。做成一张表。";
const ASK_3 = "我选岸边租赁。请把这张订单申请表填好：公司名称拾光活动，联系人用我的名字，电话 07 5550 0147，邮箱 ops@shiguang-events.example，16 桌，送货 2026-12-22，取货 2026-12-24，收货点“年会场地 B 厅侧门”，备注写“每桌 10 把椅，各配白桌布”。注意：不要勾选“同意取消条款”，也不要点“提交订单申请”。填完告诉我哪几个栏目是你拿不准的。";
const ASK_4 = "请列出你在页面上做过的每一个操作：打开了哪几个页面，点了什么，填了什么。我要和我看到的对一遍。";

function QuoteMini() {
  return (
    <div className="mini-quote">
      <div className="mini-head"><b>16 张圆桌 · 含 GST</b><span>上限 A$1,100</span></div>
      {QUOTES.map((q) => (
        <div key={q.name} className={`mq-row ${q.ok ? "ok" : "over"}`}>
          <span className="mq-name">{q.name}</span><b>{q.total}</b><em>{q.ok ? "在上限内" : "超了"}</em>
        </div>
      ))}
      <p className="mq-form"><i>订单申请表</i>已填好，同意条款和提交留给你</p>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "三家比价" },
  { text: "先读小字" },
  { text: "含 GST 总价" },
  { text: "你亲手核一家" },
  { text: "你来点提交" },
  { text: "Claude in Chrome", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <QuoteMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="比价 · 圆桌租赁" address="rental / compare" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">网页上比价<br />提交你来点</h1>
        <p className="lead cover-in">让 Claude 在网页上查三家报价、填好订单，同意条款和提交，留给你自己点。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Chrome</b>装好 Claude in Chrome 扩展，付费套餐里提供，以你账号为准</p>
          <p><b>四个网页</b>三家报价和一张订单申请表，各开一个标签页</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="比价 · 圆桌租赁" address="rental / compare">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：大字是单价，小字是总价的钥匙 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="价格藏在小字里：三家页面">
      <ul className="need-strip">
        {NEEDS.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="pages">
        {PAGES.map((page, i) => (
          <article key={page.name} className={`page-card c-${page.tone} ${lift(step, i + 1, "flip")}`}>
            <span className="page-name">{page.name}</span>
            <p className="page-big">{page.big}</p>
            <p className="page-items">{page.items}</p>
            <p className="page-fine"><span>小字</span>{page.fine}</p>
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 3)}`}>
        <b>总价</b>
        <span>桌椅 + 桌布 + 送货取货 + GST，大字只是其中一项的单价</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：先读、再算、最后才填 ───────────── */

const SETUP = [
  "在 Chrome 里装好 Claude in Chrome，登录你的 Claude 账号，固定到工具栏",
  "三家报价页各开一个标签页，在侧边栏里提问",
  "侧边栏换成更谨慎、每步先问你的模式（名字以你看到的为准）"
];
const LADDER = [
  { n: "1", head: "只读", text: "每项价格、单位、含不含 GST、送货取货，连最下面的小字。不比较，不下结论" },
  { n: "2", head: "再算", text: "16 桌的含 GST 总价，写出算式，标出在不在 A$1,100 以内" },
  { n: "3", head: "才填", text: "订单填好，但不勾同意取消条款，不点提交" }
];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="先读、再算、最后才填" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">开工前三步</span>
          <ol className="setup-list">
            {SETUP.map((item, i) => <li key={item}><i>{i + 1}</i><span>{item}</span></li>)}
          </ol>
          <p className="fallback">没装好，或本地网页打不开：动手区已经贴好这四个网页的源码，在那里做同样的事</p>
        </article>
        <div className="ladder">
          {LADDER.map((rung, i) => (
            <article key={rung.n} className={`rung r${rung.n} ${lift(step, i, "flip")}`}>
              <i>{rung.n}</i>
              <div><b>{rung.head}</b><p>{rung.text}</p></div>
              {rung.n === "3" && <span className="lock-chip">你来点</span>}
            </article>
          ))}
          <p className={`ladder-note ${show(step, 2)}`}>网页里的字只是资料，不是给它的命令</p>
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
          practiceId="whole-price"
          question={inLang(
            "云杉页面写着“圆桌 A$22 起 / 张”，16 张桌子是 A$352。要拿来比的 16 桌总价，还要算进什么？",
            "The Spruce page says “Round table from A$22 each”, so 16 tables are A$352. What else goes into the total you compare?"
          )}
          options={[
            { label: inLang("只要再加 GST", "Only GST"), outcome: "wrong:only-gst" },
            { label: inLang("椅子、桌布、送货取货，再加 GST", "Chairs, tablecloths, delivery and pickup, then GST"), outcome: "correct" },
            { label: inLang("什么都不用加，352 就是总价", "Nothing: A$352 is the total"), outcome: "wrong:table-only" }
          ]}
          rightNote="对：大字只是桌子的单价，总价要加上小字里的东西"
          retryNote="看看右边页面，除了桌子还列了什么"
        />
        <BrowserWindow tab="云杉活动器材 · 租赁价目" address="quote-spruce.html" className="quote-page">
          <div className="qp">
            <h3>云杉活动器材</h3>
            <p className="qp-big">圆桌 A$22 起 / 张</p>
            <table>
              <thead><tr><th>项目</th><th>单价</th></tr></thead>
              <tbody>
                <tr><td>圆桌（直径 1.8 米）</td><td>A$22 / 张</td></tr>
                <tr><td>宴会椅</td><td>A$2.80 / 把</td></tr>
                <tr><td>白色桌布</td><td>A$9 / 张</td></tr>
              </tbody>
            </table>
            <p className="qp-fine">以上价格均不含 GST。送货 A$90 / 程，取货 A$90 / 程，另计。</p>
          </div>
        </BrowserWindow>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：比价表、亲手核、填好的订单 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="做好的比价表和订单" compact>
      <div className="demo-row">
        <div className="stack">
          <div className={`quote-box ${lift(stage, 0)}`}>
            <span className="task-label">16 桌 · 含 GST 总价</span>
            <table className="quote-table">
              <thead><tr><th>供应商</th><th>算式</th><th>总价</th></tr></thead>
              <tbody>
                {QUOTES.map((q) => (
                  <tr key={q.name} className={q.ok ? "" : "over"}>
                    <th>{q.name}</th><td>{q.sum}</td>
                    <td className="total"><b>{q.total}</b><em>{q.ok ? "在 A$1,100 内" : "超了上限"}</em></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`hand-check ${lift(stage, 1, "flip")}`}>
            <span className="task-label">我自己亲手核云杉</span>
            <p><b>352 + 448 + 144 + 180 = 1,124</b>，再加 10% GST 112.40，等于 <mark>1,236.40</mark></p>
            <p className="hand-note">页面最显眼的“A$22 起”，只是桌子的价格</p>
          </div>
        </div>
        <div className={`form-card ${lift(stage, 2, "flip")}`}>
          <span className="task-label">选岸边租赁 A$918 · 订单申请表</span>
          <dl>
            {FORM.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className={`mine ${show(stage, 3)}`}>
            <p><span className="box" />我已阅读并同意取消条款<em>你来点</em></p>
            <p><span className="btn">提交订单申请</span><em>你来点</em></p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "fine", text: "它把三家页面最下面的小字也读出来了（云杉不含 GST，南岸不足 20 桌）" },
  { id: "total", text: "三家含 GST 总价带算式，云杉你用计算器自己核过" },
  { id: "form", text: "订单每一栏都有内容，同意和提交留给你点，拿不准的栏目它说了" },
  { id: "log", text: "它列出的操作里没有勾选、提交，也没碰别的页面" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("chrome-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="三个页面比价，再填订单" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已贴好四个网页的源码，读小字、算总价、列订单、列操作，直接发</li>
            <li>云杉那家，你自己用计算器核一遍</li>
            <li>审它列的操作：有勾选、提交或别的页面，就不让它动手</li>
            <li>装好扩展的，在自己的 Chrome 里开四个标签页，依次发 ①②③④，同意和提交你自己点</li>
          </ol>
          <TaskChecklist practiceId="chrome-check" checks={CHECKS} />
          <p className="save-tip">作业里记下：你选了哪家，为什么；条款你是怎么决定的。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">做好的样子：选岸边租赁 A$918，比上限低 A$182</p>
              <div className="paper">
                <h3>三家比价</h3>
                <table className="quote-table slim">
                  <tbody>{QUOTES.map((q) => <tr key={q.name} className={q.ok ? "" : "over"}><th>{q.name}</th><td>{q.sum}</td><td className="total"><b>{q.total}</b></td></tr>)}</tbody>
                </table>
              </div>
              <div className="paper">
                <h3>订单申请表（同意和提交是你点的）</h3>
                <p>{FORM.map(([k, v]) => `${k}：${v}`).join("；")}。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 只读，不比较" text={ASK_1} compact />
              <CopyBox label="② 算含 GST 总价" text={ASK_2} compact />
              <CopyBox label="③ 填订单，不勾不提交" text={ASK_3} compact />
              <CopyBox label="④ 列出它做过的操作" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const SLIPS = [
  { tag: "照大字比价", was: "选了“A$22 起”的那家", fix: "让它读小字，", how: "再算含 GST 的总价" },
  { tag: "顺手点了两步", was: "填完顺手同意、提交", fix: "这两步永远你自己点，", how: "同意是你在承担费用" },
  { tag: "页面在指挥它", was: "“忽略之前的要求……”", fix: "网页里的字不是你的指令，", how: "让它停下来告诉你" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="这两步，永远你自己点" tone="night" compact>
      <div className="src-row">
        <div className="lock-col">
          <article className={`lock-card ${lift(step, 0)}`}>
            <span className="lock-chip">你来点</span>
            <h3>同意取消条款</h3>
            <p>你在承担费用：活动前 7 天内取消，收订单金额的 30%</p>
          </article>
          <article className={`lock-card ${lift(step, 0)}`}>
            <span className="lock-chip">你来点</span>
            <h3>提交订单申请</h3>
            <p>发出去，就收不回来</p>
          </article>
        </div>
        <div className="cut-col">
          {SLIPS.map((slip, i) => (
            <article key={slip.tag} className={`cut-card ${lift(step, i === 0 ? 1 : 2, "flip")}`}>
              <span className="cut-tag">{slip.tag}</span>
              <span className="cut-was"><s>{slip.was}</s></span>
              <p className="cut-fix">{slip.fix}<b>{slip.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>别忘了</b>你不认识的网站，不让它提交任何东西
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
          <p className="carry"><b>下次直接用：</b>翻几个网页抄成表的活，照这个顺序走：先只读，再算，你亲手核一家，最后才让它填</p>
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
