import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 30 lesson text: days-1-29-record.md, ccao-f-domains.md, portfolio-brief.md, the finished example) ───────────── */

/** The six CCAO-F domains of ccao-f-domains.md (weights follow the Cert Master exam guide) with the finished work of the days they cover. */
const DOMAINS: { en: string; zh: string; weight: number; days: string; tone: string; works: string[] }[] = [
  { en: "Task Definition and Prompting", zh: "任务定义与提示", weight: 15, days: "Day 1–5", tone: "coral", works: ["入职须知和五要素模板", "12/22 筹备会纪要", "官网“团队”页一段和 30 秒口头版", "换厅通知的两个口吻版本", "11 月月报（四步做成）"] },
  { en: "Output Evaluation and Quality Control", zh: "输出评估与质量把关", weight: 20, days: "Day 6–10", tone: "sky", works: ["标注版报告，5 处编造", "改对的合同要点", "三档核实规则卡", "三个版本的进展更新", "发送前检查清单"] },
  { en: "Capability, Model, and Context Selection", zh: "功能、模型与上下文选择", weight: 15, days: "Day 11–15", tone: "mint", works: ["一个 Artifact 小工具", "Excel 预算表", "PowerPoint 演示稿", "带出处的调研简报", "选模型速查卡"] },
  { en: "Configuration and Knowledge Management", zh: "配置与知识管理", weight: 15, days: "Day 16–20", tone: "sunshine", works: ["公司 Project", "Project 指令第二版和 5 道刁钻题记录", "周报 Skill", "从 Drive 找资料的回答和权限记录", "换掉过期资料的前后对比和每月维护清单"] },
  { en: "Workflow Design and Integration", zh: "工作流设计与集成", weight: 18, days: "Day 21–25", tone: "bubblegum", works: ["分工地图", "待办表和跟进邮件草稿", "比价表和填好的表单", "整理好的文件夹和改动清单", "一页 ROI 说明"] },
  { en: "Responsible Use, Data Protection, and Governance", zh: "负责任使用、数据保护与治理", weight: 17, days: "Day 26–30", tone: "night", works: ["脱敏名单和“绝不上传”清单", "两份第三方插件体检结论", "记忆与无痕使用规则", "前后对照表", "工作台、一页作品集和自评表"] }
];

/** The finished self-check of the lesson: rating, the work that backs it, what to add. */
const SELF: { zh: string; rating: "能独立做" | "要看笔记"; proof: string; add: string }[] = [
  { zh: "任务定义与提示", rating: "能独立做", proof: "Day 5 的 11 月月报，分四步做成", add: "把五要素模板放进 Project" },
  { zh: "输出评估与质量把关", rating: "能独立做", proof: "Day 6 的标注报告，5 处编造都找到", add: "再做一次抽查记录" },
  { zh: "功能、模型与上下文选择", rating: "要看笔记", proof: "Day 15 的选模型卡，但选模型靠翻卡", add: "再用同一道题测两个模型" },
  { zh: "配置与知识管理", rating: "能独立做", proof: "Day 16 的 Project 和 Day 20 的资料维护", add: "每月清一次过期资料" },
  { zh: "工作流设计与集成", rating: "要看笔记", proof: "Day 21 的分工地图；Chrome 和 Cowork 只做过一次", add: "找一件真活再跑一遍 Cowork" },
  { zh: "负责任使用、数据保护与治理", rating: "能独立做", proof: "Day 26 的脱敏名单，Day 28 的规则", add: "公司账号的无痕对话保留多久，去问林姐" }
];

const POSITION = "我是运营协调，用 Claude 把报告、纪要和跟进做得更快，并且每个数字都核过。";
const PRODUCTS: { title: string; did: string; how: string; result: string }[] = [
  { title: "11 月月报", did: "把活动表、客户回访、项目记录做成给老板看的月报", how: "Prompt Chaining，分四步，每个数字标出处", result: "6 场、A$75,500、客户平均 4.3 分" },
  { title: "16 桌年会花艺比价", did: "比三家花艺供应商的报价", how: "把报价网页文字交给它，提示里写明网页里的话只当资料", result: "按含送货总价选最便宜的一家，比被推荐的那家少 A$24" },
  { title: "月报前后对照", did: "同一件月报，手工和用 Claude 各计一次时", how: "五要素提示加逐项核对", result: "手工 150 分钟，含核对 48 分钟，省 102 分钟；20 分钟核对改掉一处先后顺序写反的事实" }
];
const BENCH = ["五要素提示", "核实规则卡", "公司 Project", "周报 Skill", "前后对照表"];
const SAFETY = "客户资料脱敏后才进 AI；第三方插件先体检再装；发出去的东西人核对过。";
const CV = "用 Claude 把月报制作时间从 150 分钟缩到 48 分钟（含 20 分钟人工核对），核对时改掉一处写反的事实（课程练习项目，有计时记录）。";

const ASK_1 = "下面是我 30 天里真的会反复用的东西（贴上你挑的 5 样，每样一句话）。请整理成一页工作台清单：每一样写什么时候用、第一步怎么开始、一个容易出错的地方。只用我给的内容，没给的不要补。";
const ASK_2 = "我对下面两个领域的自评是“要看笔记”：［领域一］、［领域二］。请你各问我一道工作场景题，等我回答后再点评：我答得对的地方、我漏掉的地方。一次只问一题，不要直接告诉我答案。";
const ASK_3 = "请根据下面的事实写一页作品集和简历里的一条经历：我的岗位、三个成品的内容和数字、我的工作台、我的安全做法（贴上）。格式：一句话定位、三个成品每个三行（做了什么、用了 Claude 的哪个功能、结果）、工作台、一句安全做法。只用我给的事实和数字，不要用“精通”“资深”这类词，课程练习项目要写明是课程练习项目，不要出现任何真实客户的名字、金额和联系方式。";

function PortfolioMini() {
  return (
    <div className="mini-port">
      <div className="mini-head"><b>一页作品集</b><span>30 / 30</span></div>
      <p className="mp-pos">{POSITION}</p>
      <ul>
        {PRODUCTS.map((p) => <li key={p.title}><i /><span>{p.title}</span><em>课程练习项目</em></li>)}
      </ul>
      <div className="mp-bench">{BENCH.map((b) => <span key={b}>{b}</span>)}</div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "工作台" },
  { text: "一页作品集" },
  { text: "六个领域自评" },
  { text: "谁能验证" },
  { text: "毕业是起点" },
  { text: "CCAO-F", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <PortfolioMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL} · 毕业`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="一页作品集 · 毕业" address="day-30 / portfolio" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">30 天走完<br />毕业啦</h1>
        <p className="lead cover-in">把二十多件成品变成别人看得懂的东西：工作台、一页作品集，和一张六个领域自评表。</p>
        <div className="day-dots cover-in" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={`dd d${Math.floor(i / 5)}`} />)}</div>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>三份资料</b>成品回顾、六个领域对照、一页作品集要写什么</p>
          <p><b>别放</b>真实客户的名字、金额和联系方式</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="一页作品集 · 毕业" address="day-30 / portfolio">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：六块成品墙 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="回头看" title="三十天，六个领域，二十多件成品" compact>
      <div className="wall">
        {DOMAINS.map((d, i) => (
          <article key={d.zh} className={`dom t-${d.tone} rise`}>
            <header>
              <span className="dom-days">{d.days}</span>
              <span className="dom-w">{d.weight}%</span>
            </header>
            <h2>{d.zh}</h2>
            <span className="dom-en">{d.en}</span>
            <ul className={i < 4 ? show(step, 1) : show(step, 2)}>
              {d.works.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：三档和成品作证 ───────────── */

const LEVELS = [
  { tone: "mint", head: "能独立做", text: "不看笔记，能说清为什么这样做，并且有成品为证" },
  { tone: "sunshine", head: "要看笔记", text: "做过，但步骤得翻回去看" },
  { tone: "sky", head: "还没做过", text: "跳过了，或者只看没动手" }
];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="自评分三档，要有成品作证" tone="night">
      <div className="level-row">
        <div className="levels">
          {LEVELS.map((lv, i) => (
            <article key={lv.head} className={`level lv-${lv.tone} ${lift(step, 0, i === 0 ? "rise" : "rise")}`}>
              <b>{lv.head}</b><span>{lv.text}</span>
            </article>
          ))}
        </div>
        <div className="proof-col">
          <article className={`proof-rule ${lift(step, 2, "flip")}`}>
            <span className="paper-head">最关键的一条</span>
            <p>评“能独立做”的领域，必须写出一份你真做出来的成品</p>
          </article>
          <article className={`paper proof-rows ${lift(step, 2, "flip")}`}>
            <span className="paper-head">做好的自评表里，两行是这样写的</span>
            {[SELF[1], SELF[2]].map((row) => (
              <div key={row.zh} className="proof-line">
                <b>{row.zh}</b>
                <em className={row.rating === "能独立做" ? "yes" : "notes"}>{row.rating}</em>
                <span>{row.proof}</span>
                <span className="add">想补：{row.add}</span>
              </div>
            ))}
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

const EVIDENCE: { zh: string; proof: string }[] = [
  { zh: "任务定义与提示", proof: "Day 5 的 11 月月报，分四步做成" },
  { zh: "输出评估与质量把关", proof: "Day 6 的标注报告" },
  { zh: "功能、模型与上下文选择", proof: "Day 15 的选模型卡" },
  { zh: "配置与知识管理", proof: "Day 16 的 Project 和 Day 20 的资料维护" },
  { zh: "工作流设计与集成", proof: "Day 21 的分工地图；Chrome 和 Cowork 只做过一次" },
  { zh: "负责任使用、数据保护与治理", proof: "Day 26 的脱敏名单，Day 28 的规则" }
];

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="self-rating"
          question={inLang(
            "“工作流设计与集成”这一栏，该评哪一档？",
            "Which level fits the “Workflow Design and Integration” row?"
          )}
          options={[
            { label: inLang("能独立做：有分工地图为证", "Can do alone: the task map is my proof"), outcome: "wrong:overrate" },
            { label: inLang("要看笔记：做过，步骤得翻回去看", "Need my notes: I did it, but I have to look the steps up"), outcome: "correct" },
            { label: inLang("还没做过：就当没学过", "Not done yet: count it as not learned"), outcome: "wrong:never" }
          ]}
          rightNote="对：做过，但步骤得翻回去看，就是要看笔记"
          retryNote="再看右边这一栏手里的成品，再选一次"
        />
        <div className="evidence rise">
          <span className="paper-head">六个领域，各自手里的成品</span>
          <ul>
            {EVIDENCE.map((row) => (
              <li key={row.zh} className={row.zh === "工作流设计与集成" ? "ask" : ""}><b>{row.zh}</b><span>{row.proof}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：一页作品集 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一页作品集，做好的样子" compact>
      <div className="port">
        <p className={`port-pos ${lift(stage, 0)}`}><b>一句话定位</b>{POSITION}</p>
        <div className={`port-cards ${lift(stage, 1)}`}>
          {PRODUCTS.map((p, i) => (
            <article key={p.title} className="port-card">
              <header><span className="no">{i + 1}</span><h3>{p.title}</h3></header>
              <em>课程练习项目</em>
              <dl>
                <dt>做了什么</dt><dd>{p.did}</dd>
                <dt>怎么用 Claude</dt><dd>{p.how}</dd>
                <dt>结果</dt><dd>{p.result}</dd>
              </dl>
            </article>
          ))}
        </div>
        <div className={`port-foot ${lift(stage, 2)}`}>
          <div className="port-bench"><b>工作台</b><div>{BENCH.map((b) => <span key={b}>{b}</span>)}</div></div>
          <div className="port-safe"><b>安全做法</b><span>{SAFETY}</span></div>
          <div className="port-cv"><b>简历一条</b><span>{CV}</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "record", text: "对着成品回顾清单打了勾，找不到的如实标成“没做”" },
  { id: "toolkit", text: "工作台清单里每一样都是你真的做过的，没有你没学过的功能" },
  { id: "selfcheck", text: "六个领域都有自评和成品作证，至少一个写了想补的一件事" },
  { id: "portfolio", text: "作品集每个数字都有出处，没有“精通”，课程项目写明是课程练习项目" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("graduation");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="整理工作台，自评，写作品集" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>对着成品回顾清单，一天一天找，找不到就写“没做”</li>
            <li>挑 5 样真会用的，发 ①，整理成工作台</li>
            <li>自评六个领域，每个写出成品作证</li>
            <li>发 ②，让 Claude 当考官，一次只问一题</li>
            <li>发 ③，写作品集和简历里的一条</li>
          </ol>
          <TaskChecklist practiceId="graduation" checks={CHECKS} />
          <p className="save-tip">作品集里每句话问一遍：谁能验证？验证不了的删掉。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的样子：每个“能独立做”都对着一个成品</p>
              <div className="paper">
                <h3>CCAO-F 六个领域自评</h3>
                <table className="self-table">
                  <tbody>{SELF.map((row) => (
                    <tr key={row.zh}><th>{row.zh}</th><td><span className={`chip ${row.rating === "能独立做" ? "keep" : "note"}`}>{row.rating}</span></td><td>{row.proof}</td></tr>
                  ))}</tbody>
                </table>
                <p>我先补的是权重最大、自评又是“要看笔记”的：工作流设计与集成。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 整理工作台清单" text={ASK_1} compact />
              <CopyBox label="② 当考官，问最弱的两个领域" text={ASK_2} compact />
              <CopyBox label="③ 写一页作品集和简历一条" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：红笔批改 ───────────── */

const MARKS = [
  { was: "六个领域，全部“能独立做”", now: "拿不出成品的，如实写“要看笔记”，再写下想补的一件事" },
  { was: "作品集写“精通”“效率提升十倍”", now: "只写你测过的数字和你真做过的事" },
  { was: "把练习项目写成真实工作经历，或放进客户的真名和金额", now: "课程里的项目写明是课程练习项目；自己工作里的，用真测的数字，先脱敏" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="红笔批改：三个常见的错" tone="night">
      <div className="markup">
        <div className="markup-head"><span>批改前</span><span>批改后</span></div>
        {MARKS.map((m, i) => (
          <div key={m.was} className={`mark-row ${lift(step, i === 0 ? 0 : i === 1 ? 1 : 1, "flip")}`}>
            <i>{i + 1}</i>
            <p className="was"><s>{m.was}</s></p>
            <p className="now">{m.now}</p>
          </div>
        ))}
      </div>
      <p className={`last-line ${show(step, 2)}`}>
        <b>每句话问一遍</b>谁能验证？验证不了的，删掉。
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap：毕业 ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="毕业" title="三十天，走完了" tone="night">
      <div className="confetti" aria-hidden>{Array.from({ length: 16 }, (_, i) => <i key={i} />)}</div>
      <div className="wrap">
      <div className="grad">
        <div className="grad-left rise">
          <div className="day-grid" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={`dd d${Math.floor(i / 5)}`}>{i + 1}</i>)}</div>
          <p className="grad-count"><b>30</b> / 30</p>
        </div>
        <div className="grad-right">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
      </div>
      <div className={`next-card grad-next ${lift(step, 1)}`}>
        <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
        <p className="next-title">毕业是起点：挑最弱的领域，去考证匠的 CCAO-F 题库练一练</p>
        <p className="carry"><b>这门课不保证你通过 CCAO-F，</b>但它让你知道考之前该练什么。一句话定位放进 LinkedIn 简介，第 29 天的数字写进简历</p>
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
