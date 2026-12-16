import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 25 lesson text: time-log.md, boss-questions.md, the finished page) ───────────── */

/** time-log.md: minutes. “now” is split into the time Claude takes to draft and the time you take to check. */
const ROWS = [
  { what: "月报", times: 1, before: 180, draft: 25, check: 30 },
  { what: "会后纪要和待办", times: 4, before: 45, draft: 5, check: 10 },
  { what: "对客户的通知邮件", times: 6, before: 30, draft: 3, check: 7 },
  { what: "周报", times: 4, before: 40, draft: 5, check: 10 }
].map((row) => {
  const now = row.draft + row.check;
  const save = row.before - now;
  return { ...row, now, save, month: save * row.times };
});
const TOTAL = ROWS.reduce((sum, row) => sum + row.month, 0); // 465
const HOURS = TOTAL / 60; // 7.75
const RATE = 38; // A$ per hour, the internal cost Grace gave
const MONEY = Math.round(HOURS * RATE); // 295 (294.5)
const SUM_TEXT = ROWS.map((row) => row.month).join(" + ");

/** boss-questions.md and where each answer comes from. */
const QUESTIONS: { who: string; q: string; a: string; kind: "src" | "way" | "none" }[] = [
  { who: "林姐", q: "它算错数怎么办？", a: "11 月总结有一稿写成“故障以后换了音响供应商”，其实 11 月 6 日就换了，我对着项目记录查出来的", kind: "src" },
  { who: "林姐", q: "客户的资料会不会泄露？", a: "姓名、电话、金额、证件号先去掉再用，这条规矩写给她过目", kind: "way" },
  { who: "Grace", q: "省的时间是谁量的？", a: "用时记录，我自己记的，不是估的", kind: "src" },
  { who: "阿凯", q: "信会不会一股 AI 腔？", a: "我改成阿凯的口吻，Mia 或阿凯看过，人点发送", kind: "way" },
  { who: "Mia", q: "客户知道会不会不高兴？", a: "没有证据", kind: "none" },
  { who: "林姐", q: "每个月要花多少钱？", a: "没有证据，月费以官方页面当天标价为准", kind: "none" }
];
const KIND_LABEL = { src: "有出处", way: "我的做法", none: "没有证据" } as const;

const ASK_1 = "这是我自己记的用时记录（贴上）。请算每件事每次省多少分钟：以前的时间，减去现在的出稿时间加核对时间。再乘每月次数，算出每月合计，换成小时，再按 A$38 一小时折成钱。每一步写出算式。";
const ASK_2 = "这是同事们的 6 条质疑（贴上）。请逐条回答，每条不超过两句。只能用这几份资料里的事实：用时记录、11 月活动表和阿凯的项目记录（贴上）。资料里没有证据的，就写“没有证据”，不要编。";
const ASK_3 = "请根据我这门课里亲手做过的事，列出 4 个风险。每个风险写：发生过什么、谁来把关、怎么检查。再列出“什么情况不该用 Claude”，至少 4 条。其中一条风险用 11 月总结的例子：有一稿写“故障以后换了音响供应商”，其实 11 月 6 日就换了，比 11 月 15 日的故障早。不要编没发生过的事。";
const ASK_4 = "请写一页给林姐的说明，不超过 600 字。结构：一句话建议（试用一个月，用在哪几件事）、省多少（表格，写出核对时间已计入，合计和折算的钱）、风险在哪、谁来把关、什么情况不该用、请你决定（两件事）。数字只用前面算过的，不要新算；订阅月费我不知道，不要写具体金额，写“以官方页面当天标价为准”。说话像同事，不要夸大。";

/** The cover's page and the finished page: the lesson's own reference. */
function PageTable({ compact }: { compact?: boolean }) {
  return (
    <table className={`tbl${compact ? " small" : ""}`}>
      <thead><tr><th>事</th><th className="num">以前</th><th className="num">现在</th><th className="num">每次省</th><th className="num">每月省</th></tr></thead>
      <tbody>
        {ROWS.map((row) => (
          <tr key={row.what}><td>{row.what}</td><td className="num">{row.before}</td><td className="num">{row.draft} + {row.check}</td><td className="num">{row.save}</td><td className="num">{row.month}</td></tr>
        ))}
        <tr className="total"><td colSpan={4}>每月合计（分钟）</td><td className="num">{TOTAL}</td></tr>
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "省的时间" },
  { text: "核对也算" },
  { text: "数字有出处" },
  { text: "风险写真事" },
  { text: "谁来把关" },
  { text: "请她决定" }
];

function OnePage({ compact }: { compact?: boolean }) {
  return (
    <div className="doc">
      <span className="doc-tag">给林姐的一页</span>
      <h2 className="doc-title">每月省 {TOTAL} 分钟，约 A${MONEY}</h2>
      <PageTable compact={compact} />
      <p className="doc-note">核对的时间已经算进去；这是时间折成的钱，不是账上多出来的钱。</p>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-doc float ${step >= 1 ? "lit" : ""}`}><OnePage /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一页纸，<br />让林姐点头</h1>
        <p className="lead cover-in">省多少、风险在哪、谁把关。每个数字都回得到出处。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>三份资料</b>用时记录、6 条质疑、11 月活动表和项目记录</p>
          <p><b>用的是</b>你这门课里真记过、真对过的数字</p>
        </div>
        <div className="cover-doc-phone"><OnePage compact /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一行怎么算 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const march = ROWS[0];
  const pct = (n: number) => `${(n / march.before) * 100}%`;
  return (
    <Frame slideId="idea" eyebrow="讲解" title="省的时间，要减掉你核对的时间">
      <div className="idea-grid">
        <article className="bars-card rise">
          <span className="task-label">以月报这一行为例（分钟）</span>
          <div className="bar-row">
            <span className="bar-name">以前</span>
            <div className="bar"><span className="seg before" style={{ width: "100%" }}>{march.before}</span></div>
          </div>
          <div className={`bar-row ${show(step, 1)}`}>
            <span className="bar-name">现在</span>
            <div className="bar">
              <span className="seg draft" style={{ width: pct(march.draft) }}><i>{march.draft}</i></span>
              <span className="seg check" style={{ width: pct(march.check) }}><i>{march.check}</i></span>
              <span className={`seg saved ${show(step, 2)}`} style={{ width: pct(march.save) }}>省 {march.save}</span>
            </div>
          </div>
          <div className={`bar-legend ${show(step, 1)}`}>
            <span><i className="dot draft" />Claude 出稿</span>
            <span><i className="dot check" />你自己核对</span>
          </div>
        </article>
        <div className="formulas">
          <article className={`formula ${lift(step, 2, "flip")}`}>
            <span className="task-label">每次省</span>
            <p className="eq">以前 −（出稿 + 核对）</p>
            <p className="eq-note">月报：{march.before} −（{march.draft} + {march.check}）= {march.save}</p>
          </article>
          <article className={`formula ${lift(step, 3, "flip")}`}>
            <span className="task-label">折成钱</span>
            <p className="eq">分钟 ÷ 60 = 小时，再乘 A${RATE}</p>
            <p className="eq-note warn">折出来是时间的价值，不是账上多出来的钱</p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · ask：6 条质疑，答案从哪来 ───────────── */

function AskSlide() {
  const step = useStep("ask");
  return (
    <Frame slideId="ask" eyebrow="讲解" title="同事的 6 句质疑，答案从哪来" tone="night" compact>
      <ul className="qlist">
        {QUESTIONS.map((item, i) => (
          <li key={item.q} className={`qrow ${lift(step, Math.floor(i / 2), "rise")}`}>
            <span className="qwho">{item.who}</span>
            <span className="qtext">{item.q}</span>
            <span className="qans">{item.a}</span>
            <span className={`qkind ${item.kind}`}>{KIND_LABEL[item.kind]}</span>
          </li>
        ))}
      </ul>
      <p className={`where-ext ${show(step, 2)}`}><b>资料里没有的</b>就写“没有证据”，不让它替你补一个看着合理的数</p>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="what-missed"
          question={inLang(
            "小林算出每月省 617 分钟。右边是用时记录，她最可能漏了哪一步？",
            "Lin worked out that you save 617 minutes a month. The time log is on the right. Which step did she most likely leave out?"
          )}
          options={[
            { label: inLang("没有把“核对”那一栏减进去", "It did not subtract the “checking” column"), outcome: "correct" },
            { label: inLang("没有乘每月次数", "It did not multiply by times per month"), outcome: "wrong:times" },
            { label: inLang("没有换成小时", "It did not convert to hours"), outcome: "wrong:hours" }
          ]}
          rightNote="对：核对的时间也是你的，要一起减"
          retryNote="想一想：“现在”那一格，是几项相加？"
        />
        <div className="chat-art rise">
          <article className="log-card">
            <span className="task-label">你的用时记录（分钟）</span>
            <table className="tbl small">
              <thead><tr><th>事</th><th className="num">每月次数</th><th className="num">以前</th><th className="num">出稿</th><th className="num">核对</th></tr></thead>
              <tbody>
                {ROWS.map((row) => <tr key={row.what}><td>{row.what}</td><td className="num">{row.times}</td><td className="num">{row.before}</td><td className="num">{row.draft}</td><td className="num">{row.check}</td></tr>)}
              </tbody>
            </table>
          </article>
          <div className="bubble claude"><span className="who">小林算的</span>每月合计：617 分钟</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：四行算出来，自己再验一遍 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="算出每月省多少，再自己验一遍" compact>
      <div className="demo-grid">
        <article className="calc-card">
          <span className="tag">把用时记录贴给它，要求每一步写算式</span>
          <table className="tbl">
            <thead><tr><th>事</th><th className="num">以前</th><th className="num">出稿 + 核对</th><th className="num">每次省</th><th className="num">每月次数</th><th className="num">每月省</th></tr></thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.what}>
                  <td>{row.what}</td><td className="num">{row.before}</td>
                  <td className="num">{row.draft} + {row.check} = {row.now}</td>
                  <td className={`num ${show(stage, 1)}`}>{row.before} − {row.now} = {row.save}</td>
                  <td className="num">{row.times}</td>
                  <td className={`num ${show(stage, 1)}`}><b>{row.month}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
        <div className="calc-side">
          <article className={`sum-card ${lift(stage, 2, "pop")}`}>
            <span className="task-label">每月合计</span>
            <p className="sum-big">{TOTAL} 分钟</p>
            <p className="sum-line">= {HOURS} 小时，× A${RATE} 约 A${MONEY}</p>
          </article>
          <article className={`hand-card ${lift(stage, 3)}`}>
            <span className="task-label">你用计算器自己验</span>
            <p>{SUM_TEXT} = <b>{TOTAL}</b></p>
            <p>{TOTAL} ÷ 60 = {HOURS}，{HOURS} × {RATE} = {HOURS * RATE}</p>
            <p className="hand-ok">和它的数字对得上，才算数</p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：写一页给林姐 ───────────── */

const CHECKS = [
  { id: "time", text: "合计和折算都带着算式，核对的时间已经减进去了" },
  { id: "hand", text: "你自己用计算器验过至少一行和合计" },
  { id: "real", text: "风险写的是真发生过的事（音响供应商 11 月 6 日就换了），没有编出来的事故和订阅价格" },
  { id: "source", text: "页里每个数字你都说得出出处，说不出的删掉" }
] as const;

const DELIVER = ["一句话建议", "省多少（表格）", "风险在哪", "谁来把关", "什么情况不该用", "请她决定两件事"];

function PracticeSlide() {
  const { revealed, outcome } = usePractice("boss-page-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="写一页给林姐" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先只算时间，再自己用计算器验一遍</li>
            <li>让它答 6 条质疑，再列风险和不该用的情况</li>
            <li>最后写成一页，请她决定两件事</li>
          </ol>
          <TaskChecklist practiceId="boss-page-check" checks={CHECKS} />
          <p className="save-tip">每条后面贴上对应的资料。作业里记下你核对过的地方。</p>
          <article className="deliver-card">
            <span className="task-label">最后交一页，六块内容</span>
            <ul>
              {DELIVER.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的一页，每个数字都回得到出处</p>
              <div className="paper">
                <h3>给林姐：让我在日常工作里用 Claude</h3>
                <p><b>一句话建议</b>　从 12 月起试用一个月，只用在月报、会后纪要和待办、对客户的通知邮件、周报。1 月初我拿数字回来，要不要继续由你定。</p>
                <PageTable compact />
                <p>合计每月省 {TOTAL} 分钟，约 {HOURS} 小时，按 A${RATE} 一小时约 A${MONEY}。这是省下的时间折成的钱，不是账上多出来的钱。</p>
                <p><b>请你决定</b>　1 同意试用一个月；2 每周让阿凯抽查一份。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先只算时间（贴上用时记录）" text={ASK_1} compact />
              <CopyBox label="② 逐条回答 6 条质疑（贴上质疑和 11 月资料）" text={ASK_2} compact />
              <CopyBox label="③ 列风险和不该用的情况" text={ASK_3} compact />
              <CopyBox label="④ 写成一页给林姐" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：每个数字回到出处 ───────────── */

const SOURCES = [
  { num: `${TOTAL} 分钟`, from: "用时记录，四行相加" },
  { num: `${HOURS} 小时`, from: `${TOTAL} ÷ 60` },
  { num: `A$${MONEY}`, from: `${HOURS} × A$${RATE}（Grace 给的时薪成本）` },
  { num: "11 月 6 日", from: "阿凯项目记录：声海音响成为新的音响供应商" },
  { num: "11 月 15 日", from: "11 月活动表 E04；项目记录：断音用的是旧供应商的设备" },
  { num: "A$1,850", from: "阿凯 11 月 18 日的电子签到报价" }
];
const SLIPS = [
  { tag: "只算出稿", was: "每月省 617 分钟", how: "把核对的时间减掉，才是 465，Grace 一追问就垮" },
  { tag: "说成多赚", was: "每月多赚 A$295", how: "这是时间折成的钱，要说清省下的时间拿去做什么" },
  { tag: "风险写空话", was: "AI 有时候会出错", how: "写 11 月总结那件真事：一稿把换供应商写在故障之后，对着项目记录查出来" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="每个数字，都回得到出处" tone="night" compact>
      <div className="src-row">
        <article className={`sentence-card ${lift(step, 0)}`}>
          <h3>页里的数字，和它们的出处</h3>
          <ul className="src-list">
            {SOURCES.map((item) => <li key={item.num}><b>{item.num}</b><span>{item.from}</span></li>)}
          </ul>
        </article>
        <div className="cut-col">
          {SLIPS.map((item, i) => (
            <article key={item.tag} className={`cut-card ${lift(step, i === 0 ? 1 : 2, "flip")}`}>
              <span className="cut-tag">{item.tag}</span>
              <span className="cut-was"><s>{item.was}</s></span>
              <p className="cut-fix"><b>{item.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>说不出来源的数</b>就删掉，或者写“我还没有核实”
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
          <p className="carry"><b>下次直接用：</b>想让谁批准一件事，先算清“省的时间减去核对的时间”，列他最可能问的三句和你的证据，最后一句写清要他决定什么</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <AskSlide key="ask" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
