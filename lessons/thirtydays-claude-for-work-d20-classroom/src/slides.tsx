import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 20 lesson text: 2026 and 2027 price list and customer FAQ) ───────────── */

/** The four questions asked before and after the swap, with the answer each version gives. */
const ROWS = [
  { q: "宴会类每人最低多少钱", before: "A$130", after: "A$138", from: "price-list-2027" },
  { q: "婚礼 80 人最低大概多少钱", before: "A$14,000", after: "A$14,800", note: "185 × 80", from: "price-list-2027" },
  { q: "2027 年 1 月签约、3 月办，提前 18 天取消，定金退吗", before: "退", after: "不退", note: "21 天以上才全退，除非林姐另外决定", from: "client-faq-v2" },
  { q: "超时每小时多少钱", before: "A$300", after: "A$320", from: "price-list-2027" }
] as const;
const BORDER = { q: "2026 年 12 月 20 日签约、2027 年 2 月办，提前 18 天取消，定金退吗", after: "退", note: "按旧规定：14 天以上全退。它第一行先写了“不退”，后面自己更正", from: "client-faq-v2 开头那段" } as const;

const FOUR_QUESTIONS = "1）宴会类每人最低多少钱？\n2）婚礼 80 人最低大概多少钱？\n3）客户 2027 年 1 月签约、3 月办的活动，提前 18 天取消，定金还退吗？\n4）超时每小时多少钱？";
const ASK_5 = "客户问“大概要多少钱”，按客户常见问题该怎么回？";
const ASK_BORDER = "客户在 2026 年 12 月 20 日签了一份活动合同，活动在 2027 年 2 月。如果他在活动前 18 天取消，定金退吗？请说明按哪一版资料。";
const ASK_LIST = "请帮我把今天做的事整理成一张每月维护清单：每月看什么、换资料的顺序、换完怎么验证、怎么发现旧信息漏网。每条一句话，不超过 8 条。";

const UPKEEP = [
  "每月 1 号：报价单和客户常见问题里的数字有没有变（价格、定金、取消天数）",
  "每次换资料：先删旧的再传新的，不让新旧并存",
  "一份资料改了，把其他资料里写着同一件事的地方也找出来",
  "换完把同一批 4 个问题再问一遍，对着新资料核对",
  "搜一遍老数字（130、300、14 天），确认没有残留",
  "新旧交界的情况（12 月签约、明年办）单独问一次",
  "资料开头写上适用的起止时间"
];

const FINISHED = [
  { k: "我换了什么、删了什么", v: "先只换报价单，再把客户常见问题换成 v2；旧版两份另存在电脑上，不留在项目里" },
  { k: "换完之后", v: "A$138、A$14,800（185 × 80）、不退（要提前 21 天以上）、A$320，每条带着出自哪份资料" },
  { k: "新旧交界", v: "2026 年 12 月 20 日签约，提前 18 天取消：按旧规定退，依据是客户常见问题 v2 开头那段" },
  { k: "漏网的旧信息", v: "只换报价单时，A$130 它发现对不上；14 天它没提醒，直接答“全退”。换成 v2 后才改过来" }
];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "知识源" },
  { text: "换之前先问" },
  { text: "同一批问题" },
  { text: "搜老数字" },
  { text: "适用时间" },
  { text: "Project", code: true }
];

function ResultDoc() {
  return (
    <div className="result-doc">
      <div className="doc-head"><b>Day 20 作业</b><span>换资料前后对比</span></div>
      <div className="doc-table">
        <div className="dt-head"><i /><b>换之前</b><b>换之后</b></div>
        {[["宴会每人", "A$130", "A$138"], ["婚礼 80 人", "A$14,000", "A$14,800"], ["18 天前取消", "退", "不退"], ["超时每小时", "A$300", "A$320"]].map(([k, a, b]) => (
          <div key={k} className="dt-row"><i>{k}</i><s>{a}</s><b>{b}</b></div>
        ))}
      </div>
      <p className="doc-leak"><span>漏网</span>客户常见问题里还写着 A$130 和 14 天</p>
      <p className="doc-list"><span>每月维护清单</span>7 条：什么时候看、看什么、换完怎么确认</p>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><ResultDoc /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">资料一旧，<br />它就报旧价</h1>
        <p className="lead cover-in">给拾光活动小助手换新资料，再把漏网的旧价格找出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Day 16 的 Project</b>拾光活动小助手</p>
          <p><b>新旧各两份</b>报价单和客户常见问题；先别上传新的</p>
        </div>
        <div className="cover-result-phone"><ResultDoc /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：换资料的四步 ───────────── */

const STEPS4 = [
  { n: "1", t: "换之前先问", s: "4 个问题，回答原样存下来", at: 1, tone: "sunshine" },
  { n: "2", t: "换", s: "删掉旧文件，传新文件", at: 0, tone: "sky" },
  { n: "3", t: "旧版不并存", s: "删掉，或在文件开头写明适用时间", at: 0, tone: "mint" },
  { n: "4", t: "同一批问题重问", s: "对着新资料核对每个答案", at: 1, tone: "coral" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="给小助手换资料的四步">
      <div className="stairs">
        {STEPS4.map((item, i) => (
          <article key={item.n} className={`stair tone-${item.tone} ${lift(step, item.at, "flip")}`} style={{ marginTop: `${i * 34}px` }}>
            <i>{item.n}</i>
            <h3>{item.t}</h3>
            <p>{item.s}</p>
          </article>
        ))}
      </div>
      <p className="idea-foot">
        <b>像冰箱一样定期清</b>
        <span className="pills"><span>该换的换</span><span>该删的删</span><span className={show(step, 1)}>换完再问一遍</span></span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · where：同一件事写在好几份文件里 ───────────── */

const MATRIX = [
  { k: "宴会每人", price: "A$130", faq: "A$130", next: "A$138", hot: true },
  { k: "婚礼每人", price: "A$175", faq: "没写", next: "A$185" },
  { k: "超时每小时", price: "A$300", faq: "没写", next: "A$320" },
  { k: "定金全退", price: "没写", faq: "14 天以上", next: "21 天以上", hot: true }
];

function WhereSlide() {
  const step = useStep("where");
  return (
    <Frame slideId="where" eyebrow="讲解" title="同一件事，写在好几份文件里">
      <div className="matrix rise">
        <div className="mx-head"><span /><b>2026 报价单</b><b>2026 客户常见问题</b><b className="new">2027 新写法</b></div>
        {MATRIX.map((row) => (
          <div key={row.k} className="mx-row">
            <span className="mx-k">{row.k}</span>
            <span className={row.price === "没写" ? "none" : ""}>{row.price}</span>
            <span className={`${row.faq === "没写" ? "none" : "old"}`}>{row.faq}</span>
            <span className="new">{row.next}</span>
          </div>
        ))}
      </div>
      <div className={`search-bar ${lift(step, 1)}`}>
        <b>换完，拿旧数字去每份文件里搜</b>
        <span className="num-chips"><i>130</i><i>300</i><i>14 天</i></span>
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
          practiceId="old-number"
          question={inLang(
            "报价单和客户常见问题都换成新版了。重问第 1 问，回答里还出现了 A$130。先做什么？",
            "Both the price list and the FAQ are now the new versions. You ask question 1 again and A$130 still appears. What do you do first?"
          )}
          options={[
            { label: inLang("把回答里的 A$130 手动改成 A$138，继续用", "Edit A$130 to A$138 in the answer and carry on"), outcome: "wrong:patch" },
            { label: inLang("逐份打开项目知识里的文件，搜“130”", "Open each file in the project knowledge and search for “130”"), outcome: "correct" },
            { label: inLang("再上传一遍新版报价单", "Upload the new price list once more"), outcome: "wrong:reupload" }
          ]}
          rightNote="对：旧数字总在某份文件里，搜一搜才找得到"
          retryNote="想一想：旧数字躺在哪里？"
        />
        <div className="kb-art rise">
          <span className="acct-label">项目知识里现在有</span>
          <ul className="kb-list">
            <li><b>入职须知</b></li>
            <li><b>price-list-2027</b><em>新版报价单</em></li>
            <li><b>client-faq-v2</b><em>新版客户常见问题</em></li>
            <li><b>tone-guide</b><em>写作规矩</em></li>
          </ul>
          <p className="kb-note"><span>第 1 问</span>宴会类每人最低多少钱？<br /><span>回答里出现</span>A$130</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：换前、换后对比 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="换前、换后，同一批问题" compact>
      <div className="cmp">
        <div className="cmp-head"><span>问题</span><b>换之前</b><b className={stage >= 2 ? "" : "dim"}>换之后</b><b className={stage >= 2 ? "" : "dim"}>依据</b></div>
        {ROWS.map((row, i) => (
          <div key={row.q} className={`cmp-row rise`} style={{ animationDelay: `${i * 0.07}s` }}>
            <span className="cmp-q">{row.q}</span>
            <span className="was">{row.before}</span>
            <span className={`now ${stage >= 2 ? "reveal on" : "reveal"}`}>{row.after}{"note" in row ? <small>{row.note}</small> : null}</span>
            <span className={`src ${stage >= 2 ? "reveal on" : "reveal"}`}>{row.from}</span>
          </div>
        ))}
        <div className={`cmp-row border ${lift(stage, 2)}`}>
          <span className="cmp-q"><em>新旧交界</em>{BORDER.q}</span>
          <span className="was dash">—</span>
          <span className="now">{BORDER.after}<small>{BORDER.note}</small></span>
          <span className="src">{BORDER.from}</span>
        </div>
      </div>
      <div className={`leak ${lift(stage, 1)}`}>
        <span className="leak-tag">只换报价单后，再问一遍</span>
        <p><b>130</b>它发现两份资料对不上，提醒了我</p>
        <p><b>14 天</b>直接答“定金全退”，没有提醒</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "before", text: "第一轮（换之前）的 4 个回答都在，用的是旧资料" },
  { id: "leftover", text: "第二轮只换报价单，找到哪一问还在用旧的（A$130 或 14 天）" },
  { id: "after", text: "第三轮重问：新价格对得上，每个差别都写了依据" },
  { id: "border", text: "交界问题，它先看签约日期，按旧规定答“退”" },
  { id: "list", text: "清单有：先删旧再传新、重问、搜老数字、写适用时间" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("upkeep-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给小助手换一次资料" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已贴好新旧四份资料，分三轮问同一组问题，直接发</li>
            <li>看第二轮：只换报价单时，哪一问还在用旧信息</li>
            <li>看第三轮和交界问题：新价格、21 天、按签约日期</li>
            <li>最后的维护清单，对照左边五条</li>
            <li>有 Projects 的，在自己的项目里按 ①②③④ 真换一次</li>
          </ol>
          <TaskChecklist practiceId="upkeep-check" checks={CHECKS} />
          <p className="save-tip">旧版两份另存在电脑上备查，不留在项目里。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的记录，每个新旧差别都有依据</p>
              <div className="paper">
                {FINISHED.map((row) => <p key={row.k}><b>{row.k}</b>{row.v}</p>)}
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 换之前、换完之后，都问这一组" text={FOUR_QUESTIONS} compact />
              <CopyBox label="② 只换报价单后，再多问一句" text={ASK_5} compact />
              <CopyBox label="③ 新旧交界的情况" text={ASK_BORDER} compact />
              <CopyBox label="④ 最后写清单" text={ASK_LIST} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个坑，一张清单 ───────────── */

const PITS = [
  { t: "只换了报价单", s: "别的文件里还写着旧价格", fix: "换完用 130、300 搜一遍所有资料" },
  { t: "新旧两版并存", s: "它会两个都说，或者随便挑一个", fix: "旧版删掉，或写明适用时间" },
  { t: "换完没有重问", s: "以为没事，其实没验证", fix: "用换之前那批问题，才看得出差别" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个坑，一张清单" tone="night" compact>
      <div className="pits2">
        <div className="pit-col">
          {PITS.map((pit, i) => (
            <article key={pit.t} className={`pit2 ${lift(step, i === 2 ? 1 : 0, "flip")}`}>
              <i>{i + 1}</i>
              <div><h3>{pit.t}</h3><p>{pit.s}</p><p className="fix"><b>改成</b>{pit.fix}</p></div>
            </article>
          ))}
        </div>
        <aside className={`upkeep ${lift(step, 1, "flip")}`}>
          <span className="task-label">每月维护清单</span>
          <ol>{UPKEEP.map((item) => <li key={item}>{item}</li>)}</ol>
        </aside>
      </div>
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
          <p className="carry"><b>下次直接用：</b>你自己的资料库，每月固定一天过一遍：哪些改了、哪些过期了、哪些互相矛盾</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <WhereSlide key="where" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
