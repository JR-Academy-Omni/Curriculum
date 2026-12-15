import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 7 lesson text: the agreement, the summary, the corrected version) ───────────── */

const CLAUSE_2 = "期限届满前，任何一方未在到期日前 60 天（含当日）以书面形式通知对方不续约的，本协议自动续约 12 个月，续约期内年度服务费照常收取。";
const POINT_2 = "到期后不会自动续约，除非甲方在到期前 60 天书面通知要续约。";
const CLAUSE_7 = "活动前 14 天（含）以前取消，不收费；活动前不足 14 天取消，收取该场费用的 50%，因天气或场地方原因导致取消的除外。";
const POINT_6 = "活动前不足 14 天取消，一律收该场费用的 50%。";
const LIN_LINE = "最晚 2027 年 9 月 6 日前要以书面形式通知声海“不续约”（11 月 5 日往前数 60 天）；不通知，协议自动续 12 个月，要再付 A$3,600。";

/** The seven points of the corrected summary, as the lesson's finished example has them. */
const FIXED_POINTS = [
  "期限 12 个月：2026 年 11 月 6 日到 2027 年 11 月 5 日。",
  "自动续约：到期日前 60 天（含当日）没有书面通知不续约，就自动续约 12 个月，续约期照收年度服务费。",
  "年度服务费 A$3,600（含 GST），每个服务年度一次付清，发票开出后 30 天内付。",
  "活动前 48 小时内，拾光不得更改已确认的设备清单；因安全原因必须改的除外。",
  "声海不得转包，经拾光书面同意的除外；设备运输委托物流公司不算转包。",
  "活动前 14 天（含）以前取消不收费；不足 14 天取消收该场费用的 50%，因天气或场地方原因取消的除外。",
  "付款逾期超过 14 天，声海有权暂停服务，双方已书面约定延期的除外。"
];

const FIRST_ASK = "下面是协议原文和你之前写的要点。请逐条对照，每条要点写出对应合同第几条，再分别回答三件事：条件（什么情况、什么时间）是否一致；否定（不得、可以）是否一致；例外（除外）有没有漏。不一致的地方引出合同原句。\n\n【协议原文】\n（贴上 soundsea-service-agreement.md）\n\n【要点】\n（贴上 claude-contract-summary.md）";
const SECOND_ASK = "请按协议原文改写这七条要点，条件、否定、例外都和原文一致。然后回答：声海协议到期日是 2027 年 11 月 5 日，如果我们想在到期时结束合作，最晚哪一天之前要书面通知？不通知会多付多少钱？把算日期的过程一步步写出来。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "除非" }, { text: "不得" }, { text: "除外" }, { text: "默认状态" }, { text: "提前 60 天" }, { text: "A$3,600", code: true }];

function ReminderPage() {
  return (
    <div className="remind">
      <span className="remind-title">声海音响协议 · 给林姐的提醒</span>
      <p className="remind-when">最晚<b>2027 年 9 月 6 日前</b>书面通知声海“不续约”</p>
      <p className="remind-cost">不通知：协议自动续 12 个月，再付 A$3,600</p>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <ReminderPage />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="拾光活动 · 合同提醒" address="soundsea-reminder.md" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">抓出合同里<br />被写反的条件</h1>
        <p className="lead cover-in">Claude 的要点读着通顺，不代表对。逐条核对，再写一句给林姐的提醒。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>两份资料</b>声海音响服务协议、Claude 写的协议要点</p>
          <p><b>一支笔</b>圈出“除非”“不得”“除外”</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="拾光活动 · 合同提醒" address="soundsea-reminder.md">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三个小词 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="三个小词，读反了整句都倒">
      <div className="words">
        <article className={`word-card sky ${lift(step, 1, "flip")}`}>
          <span className="word-tag">条件</span>
          <p className="word-ask">什么情况、什么时间</p>
          <p className="word-eg"><small>合同第 3 条</small>发票开出后<mark>30 天内</mark>支付</p>
          <div className="word-chips"><span>前</span><span>未</span><span>天内</span></div>
        </article>
        <article className={`word-card coral ${lift(step, 1, "flip")}`}>
          <span className="word-tag">否定</span>
          <p className="word-ask">能做，还是不能做</p>
          <p className="word-eg"><small>合同第 6 条</small>乙方<mark>不得</mark>转包给第三方</p>
          <div className="flip-pair"><span>不得</span><i>⇄</i><span>可以</span></div>
        </article>
        <article className={`word-card sun ${lift(step, 2, "flip")}`}>
          <span className="word-tag">例外</span>
          <p className="word-ask">什么情况下不算数</p>
          <p className="word-eg"><small>合同第 8 条</small>已书面约定延期的<mark>除外</mark></p>
          <p className="word-note">“除外”后面，往往是钱的例外</p>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>怎么核</b>
        <span>圈出这几个词，和原文同一条并排读</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · default：什么都不做，结果是什么 ───────────── */

function DefaultSlide() {
  const step = useStep("default");
  return (
    <Frame slideId="default" eyebrow="讲解" title="第 2 条：两边读着都顺" tone="night">
      <p className={`ask-banner ${show(step, 1)}`}>什么都不做，结果是什么？</p>
      <div className="pair">
        <div className="pair-col">
          <article className="paper big rise">
            <span className="paper-head">合同第 2 条（原文）</span>
            <p><Highlighted text={CLAUSE_2} marks={["自动续约 12 个月"]} on={step >= 1} /></p>
          </article>
          <div className={`res right ${lift(step, 2, "flip")}`}><small>没有通知</small>自动续约 12 个月，续约期照收年度服务费</div>
        </div>
        <div className="pair-col">
          <article className="paper big rise">
            <span className="paper-head alt">Claude 写的要点 2</span>
            <p><Highlighted text={POINT_2} marks={["不会自动续约，除非"]} on={step >= 1} /></p>
          </article>
          <div className={`res bad ${lift(step, 2, "flip")}`}><small>没有通知</small>不续约，要续约得你主动通知</div>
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
          practiceId="which-kind"
          question={inLang(
            "要点 6 和合同第 7 条对不上。它的毛病属于哪一种？",
            "Point 6 does not match clause 7 of the agreement. Which kind of problem is it?"
          )}
          options={[
            { label: inLang("条件写错了：把 14 天写成了别的天数", "A wrong condition: 14 days became another number"), outcome: "wrong:condition" },
            { label: inLang("否定写反了：把“不得”写成“可以”", "A flipped negation: “may not” became “may”"), outcome: "wrong:negation" },
            { label: inLang("漏了例外：少了“除外”那半句", "A missing exception: the “except” half is gone"), outcome: "correct" }
          ]}
          rightNote="对：漏了“除外”那半句，钱就算错了"
          retryNote="想一想：合同比要点多了哪半句？"
        />
        <div className="two-papers rise">
          <article className="paper"><span className="paper-head">合同第 7 条</span><p>{CLAUSE_7}</p></article>
          <article className="paper"><span className="paper-head alt">Claude 的要点 6</span><p>{POINT_6}</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：Claude 的逐条对照 ───────────── */

const ROWS: { point: string; clause: string; verdict: string; note: string; flag?: boolean; at?: number }[] = [
  { point: "1 期限", clause: "第 1 条", verdict: "一致", note: "2026 年 11 月 6 日到 2027 年 11 月 5 日" },
  { point: "2 续约", clause: "第 2 条", verdict: "写反了", note: "合同：没通知就自动续约；要点：不续约，除非通知", flag: true, at: 1 },
  { point: "3 年度服务费", clause: "第 3 条", verdict: "一致", note: "A$3,600，发票开出后 30 天内付" },
  { point: "4 设备清单", clause: "第 5 条", verdict: "写反了", note: "合同“不得更改”被写成“可以更改”，安全原因的例外也没了", flag: true, at: 2 },
  { point: "5 转包", clause: "第 6 条", verdict: "一致", note: "说法不同，意思一样" },
  { point: "6 取消", clause: "第 7 条", verdict: "漏了例外", note: "少了“天气或场地方原因导致取消的除外”；14 天（含）以前免费也没写", flag: true, at: 2 },
  { point: "7 逾期付款", clause: "第 8 条", verdict: "一致", note: "“已书面约定延期的除外”保留了" }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="Claude 给的逐条对照" compact>
      <div className="cmp">
        <div className="cmp-row head"><span>要点</span><span>合同</span><span>结论</span><span>说明</span></div>
        {ROWS.map((row) => (
          <div key={row.point} className={`cmp-row ${row.flag ? `flag ${stage >= (row.at ?? 0) ? "on" : ""}` : ""}`}>
            <b>{row.point}</b>
            <span className="no">{row.clause}</span>
            <span className="verdict-chip">{row.verdict}</span>
            <span>{row.note}</span>
          </div>
        ))}
      </div>
      <p className={`cmp-foot ${show(stage, 3)}`}>自己把要点和合同原句并排再读一遍：真的是三处吗？</p>
    </Frame>
  );
}

/* ───────────── 6 · date：最晚哪天通知 ───────────── */

function DateSlide() {
  const step = useStep("date");
  return (
    <Frame slideId="date" eyebrow="老师演示" title="最晚哪天通知？不通知多付多少？">
      <div className="tl rise">
        <div className="tl-end last"><b>9 月 6 日</b><span>最晚书面通知</span></div>
        <div className="tl-bar"><span>往前数 60 天</span></div>
        <div className="tl-end due"><b>11 月 5 日</b><span>协议到期日（2027 年）</span></div>
      </div>
      <div className="date-row">
        <div className="calc">
          <span className="task-label">Claude 一步步算的</span>
          <ol>
            <li>11 月 5 日往前 5 天<b>10 月 31 日</b></li>
            <li>再往前 31 天<b>9 月 30 日</b></li>
            <li>再往前 24 天，合计 60 天<b>9 月 6 日</b></li>
          </ol>
        </div>
        <div className={`tip-card ${lift(step, 1, "flip")}`}>
          <span className="task-label">你再数一遍</span>
          <p>手机日历从 11 月 5 日往前翻 60 天。和它不一样，以你数的为准。</p>
        </div>
        <div className={`cost-card ${lift(step, 1, "flip")}`}>
          <span className="task-label">不通知</span>
          <strong>A$3,600</strong>
          <p>自动续约 12 个月，年度服务费再收一次</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "table", text: "Claude 给了逐条对照表，不一致的地方带着合同原句" },
  { id: "own", text: "你自己把原文和要点并排读过，不是只信 Claude 的对照" },
  { id: "date", text: "最晚通知日你拿日历自己数过，和 Claude 的对得上" },
  { id: "line", text: "给林姐的一句话里有具体日期和金额" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("clause-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="抓出写反的条件，写一句提醒" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先自己读合同，圈出“除非”“不得”“除外”“前”“未”</li>
            <li>在你自己的 Claude 里发 ①，把两份资料贴进去</li>
            <li>自己并排核对，再发 ②，改对要点、算日期</li>
          </ol>
          <TaskChecklist practiceId="clause-check" checks={CHECKS} />
          <p className="save-tip">两份资料就在课文页。作业里存好改对的一页和给林姐的一句话。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是改对的一页：七条要点和给林姐的一句话</p>
              <div className="paper"><h3>改对的合同要点</h3><ol>{FIXED_POINTS.map((p) => <li key={p}>{p}</li>)}</ol></div>
              <div className="paper"><h3>给林姐的一句话</h3><p>{LIN_LINE}</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段（再把两份资料贴进去）" text={FIRST_ASK} compact />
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
  { bad: "总结读起来很通顺，就当它没错", fix: "圈出小词，和原文同一条并排读" },
  { bad: "只看漏没漏条款，没看默认状态", fix: "每条问：什么都不做，结果是什么" },
  { bad: "Claude 给了日期，就直接用", fix: "用日历自己数一遍，数错一天可能就错过通知期" }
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
        <article className={`paper big lin-card ${lift(step, 2)}`}>
          <span className="paper-head">给林姐的一句话</span>
          <p>{LIN_LINE}</p>
          <span className="lin-foot">有日期，有金额，林姐一看就知道哪天做什么</span>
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
          <p className="carry"><b>下次直接用：</b>报销规定、请假制度、服务条款，让 Claude 总结后，把“如果、除非、不得、除外”拿出来，和原文并排读</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <DefaultSlide key="default" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <DateSlide key="date" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
