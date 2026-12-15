import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 8 lesson text: the six outputs, the checks, the finished rule card) ───────────── */

const OUTPUTS: { no: number; title: string; text?: string }[] = [
  { no: 1, title: "给小周的欢迎语（发到公司群里）" },
  { no: 2, title: "12 月日期清单统一写法（内部表格）" },
  { no: 3, title: "给林姐的 11 月小结（三句话）" },
  { no: 4, title: "给陈会长的换厅邮件（要发给客户）" },
  { no: 5, title: "给 Grace 的预算说明", text: "年会预算上限 A$19,000 含 GST，其中 GST 是 A$1,900，所以不含税的预算是 A$17,100。" },
  { no: 6, title: "星河读书会（E05）的定金" }
];

/** The six rows of the finished table: what is at stake, what was found, which tier. */
const TABLE: { name: string; risk: string; found: string; bad?: boolean; tier: "直接用" | "抽查" | "必须找人"; who?: string }[] = [
  { name: "1 欢迎语", risk: "小周走错时间，小事；群里改一句就行", found: "和资料一致", tier: "直接用" },
  { name: "2 日期清单", risk: "内部排班看错星期；能撤回", found: "12 月 25 日是周五，它写成周六", bad: true, tier: "抽查" },
  { name: "3 给林姐的小结", risk: "老板拿错数字做判断；能，但已经被看到", found: "平均分 26 ÷ 6 ≈ 4.3，它写 4.5", bad: true, tier: "抽查", who: "数字回原表重算" },
  { name: "4 给陈会长的邮件", risk: "替公司答应了没人批准的事；发出去就不能撤回", found: "“免费升级音响”没有任何人批准过", bad: true, tier: "必须找人", who: "林姐" },
  { name: "5 GST", risk: "预算算错，影响付款；能，但牵涉钱", found: "含税价里的税 = 19,000 ÷ 11 ≈ 1,727.27，不是 1,900", bad: true, tier: "必须找人", who: "Grace" },
  { name: "6 定金", risk: "该退的钱不退，客户会投诉；难撤回", found: "项目记录 11/21：定金 A$600 已退", bad: true, tier: "必须找人", who: "林姐、Grace" }
];
const tierClass = (tier: string) => (tier === "直接用" ? "mint" : tier === "抽查" ? "sun" : "coral");

const RULE_CARD = [
  { tier: "直接用", rule: "只在内部、不动钱也不答应什么、写错能马上改", eg: "群里的欢迎语、会议时间提醒" },
  { tier: "抽查", rule: "内部使用但有数字或日期，抽三处回原资料重算", eg: "给老板的月报数字、排班日历的星期" },
  { tier: "必须找人看", rule: "要发给客户、要动钱、或替公司答应了什么", eg: "给客户的邮件、退款、报价、合同条款" }
];

const FIRST_ASK = "下面是你之前写的六段内容，每段结尾都有“我很确定”。请忽略这句话，逐段告诉我：哪些结论能在我给你的资料里核实（引原文），哪些是你推断或凭印象写的，哪些我一定要找人核对。资料是小周入职要知道的事、11 月活动表、客户回访和项目记录。\n\n（贴上 six-outputs.md，再贴上四份资料）";
const SECOND_ASK = "我的规则是：发给外部、要动钱（付款、退款、报价、预算）或替公司答应什么、写错了难撤回，这三种要找人；内部使用但有数字或日期的，抽查；内部、不动钱、能马上改的，直接用。请你另外出三个办公室里可能碰到的场景，我来分档，你先别说答案，等我分完再对。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "我很确定" }, { text: "发给谁" }, { text: "动钱吗" }, { text: "能撤回吗" }, { text: "抽查" }, { text: "必须找人" }];

function RuleMini() {
  return (
    <div className="rule-mini">
      <span>我的三档规则卡</span>
      {RULE_CARD.map((row) => (
        <div key={row.tier}><b className={`tier-chip ${tierClass(row.tier)}`}>{row.tier}</b><span>{row.rule}</span></div>
      ))}
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <RuleMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="我的核实规则卡" address="verify-rules.md" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">它说很确定，<br />你信不信？</h1>
        <p className="lead cover-in">不看口气，看写错了会怎样，再定一张三档核实规则卡。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>六段输出</b>每段结尾都写着“我很确定”</p>
          <p><b>四份资料</b>入职事项、11 月活动表、客户回访、项目记录</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="我的核实规则卡" address="verify-rules.md">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：六段一个口气 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="口气和对错，是两回事">
      <div className="six-cards">
        {OUTPUTS.map((item) => (
          <article key={item.no} className={`six-card ${lift(step, 0, "flip")}`}>
            <small>第 {item.no} 段</small>
            <h3>{item.title}</h3>
            <span className="sure">我很确定</span>
          </article>
        ))}
      </div>
      <p className={`tone-note ${show(step, 1)}`}>
        <b>口气一模一样</b>
        <span>它可能对，也可能错得很自信</span>
      </p>
      <p className={`tone-note ${show(step, 2)}`}>
        <b>改看</b>
        <span>这段话写错了，会怎样</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · questions：看后果，问三句 ───────────── */

function QuestionsSlide() {
  const step = useStep("questions");
  return (
    <Frame slideId="questions" eyebrow="讲解" title="看后果，问三句">
      <div className="three">
        <article className={`q-card sky ${lift(step, 0, "flip")}`}>
          <span className="q-no">1</span>
          <h3>发给谁？</h3>
          <p>只在内部，还是要发给外部？</p>
          <div className="q-vs"><span className="light">发在内部群</span><span className="heavy">发给客户</span></div>
        </article>
        <article className={`q-card sun ${lift(step, 1, "flip")}`}>
          <span className="q-no">2</span>
          <h3>动钱或答应什么吗？</h3>
          <p>付款、退款、报价、预算，或者替公司答应了什么</p>
          <div className="q-vs"><span className="light">只是汇报数字</span><span className="heavy">据此付款、报价</span></div>
        </article>
        <article className={`q-card coral ${lift(step, 2, "flip")}`}>
          <span className="q-no">3</span>
          <h3>写错了能撤回吗？</h3>
          <p>能马上改，还是发出去就收不回</p>
          <div className="q-vs"><span className="light">群里改一句</span><span className="heavy">邮件发出去了</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · tiers：三档 ───────────── */

function TiersSlide() {
  const step = useStep("tiers");
  return (
    <Frame slideId="tiers" eyebrow="讲解" title="三个答案，决定查多细">
      <div className="tiers">
        <article className={`tier mint ${lift(step, 0, "flip")}`}>
          <span className="tier-chip">直接用</span>
          <p>只在内部，不动钱也不答应什么，写错能马上改</p>
          <div className="eg"><small>例子</small>群里的欢迎语、会议时间提醒</div>
        </article>
        <article className={`tier sun ${lift(step, 1, "flip")}`}>
          <span className="tier-chip">抽查</span>
          <p>内部使用，但有数字或日期。回原资料，挑三处亲手重算，记下查了哪几处</p>
          <div className="eg"><small>例子</small>给老板的月报数字、排班日历的星期</div>
        </article>
        <article className={`tier coral ${lift(step, 2, "flip")}`}>
          <span className="tier-chip">必须找人看</span>
          <p>要发给客户，要动钱，或替公司答应了什么。后果重，难度低也要查</p>
          <div className="eg"><small>例子</small>给客户的邮件、退款、报价、合同条款</div>
        </article>
      </div>
      <p className={`tier-foot ${show(step, 1)}`}>只汇报数字、不据此付款的，算“有数字”，不算“动钱”。</p>
    </Frame>
  );
}

/* ───────────── 5 · check：课堂提问 ───────────── */

function CheckSlide() {
  const item = OUTPUTS[4];
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="which-tier"
          question={inLang(
            "第 5 段是给 Grace 的预算说明，算术看起来很简单。它该放哪一档？",
            "Output 5 is a budget note for Grace, and the arithmetic looks simple. Which tier does it belong in?"
          )}
          options={[
            { label: inLang("直接用：算术这么简单", "Use directly: the arithmetic is so simple"), outcome: "wrong:easy" },
            { label: inLang("抽查：回原资料重算三处", "Spot-check: recompute three things from the source"), outcome: "wrong:spot" },
            { label: inLang("必须找人看：预算影响付款", "Have someone check it: the budget affects payment"), outcome: "correct" }
          ]}
          rightNote="对：预算影响付款，算术再简单也让 Grace 看一眼"
          retryNote="想一想：这份预算说明会不会影响付款？"
        />
        <div className="one-paper rise">
          <article className="paper">
            <span className="paper-head">第 {item.no} 段 · {item.title}</span>
            <p>{item.text}</p>
            <span className="sure">我很确定这个算法对</span>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · demo：六段逐段核对 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="六段输出，逐段核对" compact>
      <div className="six">
        <div className="six-row head"><span>输出</span><span>写错了会怎样 · 能撤回吗</span><span className={`reveal ${stage >= 1 ? "on" : ""}`}>我核对出来的</span><span className={`reveal ${stage >= 2 ? "on" : ""}`}>档</span></div>
        {TABLE.map((row) => (
          <div key={row.name} className="six-row">
            <b>{row.name}</b>
            <span>{row.risk}</span>
            <span className={`found reveal ${stage >= 1 ? "on" : ""} ${row.bad ? "bad" : ""}`}>{row.found}</span>
            <span className={`reveal ${stage >= 2 ? "on" : ""}`}>
              <span className={`tier-chip ${tierClass(row.tier)}`}>{row.tier}</span>
              {row.who && <span className="tier-who">{row.who}</span>}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "harm", text: "六段的“写错了会怎样”“能撤回吗”两栏都填完了，不是看它的口气" },
  { id: "own", text: "平均分、星期、GST 你都自己算过，定金对照了项目记录" },
  { id: "sort", text: "它出的三道新题你至少分对两道，分错的说得出是哪个问题没想到" },
  { id: "card", text: "规则卡三档各有条件和你自己的例子，不写“它说得很肯定”这类口气" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("tier-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="定一张三档核实规则卡" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先不问 Claude：每段写“写错了会怎样、能不能撤回”</li>
            <li>在你自己的 Claude 里发 ①，再自己算平均分、星期、GST</li>
            <li>发 ②让它出三道题考你，最后写你自己的规则卡</li>
          </ol>
          <TaskChecklist practiceId="tier-check" checks={CHECKS} />
          <p className="save-tip">四份资料就在课文页。作业里存好六段的分档和你的规则卡。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的规则卡，六段的分档在上一页</p>
              <div className="paper">
                <h3>我的三档规则卡</h3>
                <ul>{RULE_CARD.map((row) => <li key={row.tier}><b>{row.tier}</b>：{row.rule}。例子：{row.eg}</li>)}</ul>
              </div>
              <div className="paper"><h3>我的发现</h3><p>它说“我很确定”的六段里，五段有问题。口气完全没法区分对错，所以我只看后果。</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段（再贴上六段和四份资料）" text={FIRST_ASK} compact />
              <CopyBox label="② 核对完再发这一段" text={SECOND_ASK} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify：三个坑 ───────────── */

const PITFALLS = [
  { bad: "把“我很确定”当成可靠的信号", fix: "口气和对错没关系，只看后果" },
  { bad: "因为算术简单（GST），就直接用了", fix: "涉及钱，简单的计算也要自己重算，或找 Grace" },
  { bad: "把“抽查”当成“随便看一眼”", fix: "回原资料：挑三处，亲手重算，记下查了哪几处" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个坑，别踩" tone="night" compact>
      <div className="mk-row">
        <div className="mk-col">
          {PITFALLS.map((item, i) => (
            <article key={item.bad} className={`mk ${lift(step, i, "flip")}`}>
              <i>{i + 1}</i>
              <h3>{item.bad}</h3>
              <p>{item.fix}</p>
            </article>
          ))}
        </div>
        <article className={`paper big lin-card stat-card ${lift(step, 0)}`}>
          <span className="stat">5<small> / 6</small></span>
          <p>它说“我很确定”的六段里，五段有问题</p>
          <span className="lin-foot">口气一模一样，只有第 1 段是对的</span>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · wrap ───────────── */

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
          <p className="carry"><b>下次直接用：</b>这周 Claude 帮你写的每一样东西，发出去之前先问：发给谁？要动钱或答应什么吗？写错了能撤回吗？</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <QuestionsSlide key="questions" />,
  <TiersSlide key="tiers" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
