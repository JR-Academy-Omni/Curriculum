import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 22 lesson text: the 12 Dec meeting, steps, finished example) ───────────── */

/** The seven to-dos of the finished table (reference of the lesson), with the line each one comes from. */
const TODOS: { who: string; what: string; short: string; when: string; day: string; quote: string }[] = [
  { who: "阿凯", what: "联系小赵和 Priya，问 12 月 20 日能不能来做临时工（2 人）", short: "问小赵和 Priya 做临时工，2 人", when: "12 月 17 日（周四）前", day: "12/17 周四前", quote: "周四之前我问完" },
  { who: "我", what: "核对声海 11 月发票和报价，发给 Grace", short: "核对声海发票，发给 Grace", when: "12 月 16 日（周三）", day: "12/16 周三", quote: "我周三核对完发给你" },
  { who: "Grace", what: "我核对完后付声海发票", short: "付声海发票", when: "12 月 18 日（周五）前", day: "12/18 周五前", quote: "我周五之前付掉" },
  { who: "阿凯", what: "给声海打电话，确认 12 月 23 日下午 4 点进场", short: "给声海打电话，确认进场", when: "12 月 17 日（周四）上午", day: "12/17 周四上午", quote: "我周四上午给他们打" },
  { who: "Mia", what: "打电话回复学生会会长，先听他怎么说，不提赔钱", short: "回电学生会会长，不提赔钱", when: "12 月 16 日（周三）", day: "12/16 周三", quote: "我明天回他，先打个电话" },
  { who: "Mia", what: "问陈会长素食最终份数（目前 12 份）", short: "问陈会长素食最终份数", when: "12 月 21 日（周一）", day: "12/21 周一", quote: "下周一我去问" },
  { who: "我", what: "把入职须知发给小周", short: "把入职须知发给小周", when: "12 月 18 日（周五）前", day: "12/18 周五前", quote: "周五前发" }
];
const CHANGED: { what: string; before: string; after: string }[] = [
  { what: "临时工几个人", before: "阿凯：三个", after: "林姐：两个就够，按 2 个" },
  { what: "阿凯问人的日子", before: "“明天”", after: "“周四之前”，12 月 17 日前" },
  { what: "确认声海的日子", before: "林姐：周三", after: "阿凯：周四上午，12 月 17 日" }
];
const UNDECIDED = [
  "电子签到（A$1,850）买不买：林姐还在想，12 月 22 日（周二）周会再说",
  "22 日周会上“把对比摆出来”：林姐没点名，没人认领"
];
const NOT_TODO = ["周五下午茶：早就取消了", "“别让小周开车来”：没说谁去告诉他，顺手写进入职须知"];

const ASK_1 = "这是今天周会的记录（把整段记录贴在这里）。会议日期是 12 月 15 日，周二。请抽出所有待办，做成表：谁、做什么、哪天。1）“明天”“周四”“下周一”这类都写成具体日期，写出星期；2）有人说完又改口的，以最后一次为准，另外列出“改口前、改口后”；3）没有定下来的事，不放进待办，单独列；4）每条待办后面贴一句原话。";
const ASK_2 = "请再检查一遍：1）有没有哪件事被说成“再想想”“再说”，不是待办；2）有没有哪件事说了要做，但没有点名谁来做；3）有哪些话是闲话，不用跟进。每一条贴一句原话。";
const ASK_3 = "请写一封发给全组的跟进邮件。参考“写作样本”里阿凯的口吻：先说结论、短句、不绕。内容：每个人的待办（带具体日期）、没定的两件事、最后一句请大家看看有没有记错。不要加会议里没有的事，不要替任何人答应什么。";
const ASK_4 = "请把这封邮件逐句和待办表对一遍：有哪个日期、人名、数字和待办表不一致，一条条列出来。不要改邮件，只列问题。";

/** The follow-up email of the lesson's finished example, line by line with the table rows each line comes from. */
const MAIL: { text: string; from: string }[] = [
  { text: "阿凯：12/17（周四）前问小赵和 Priya 能不能 12/20 来做临时工，一共 2 人；12/17 上午给声海打电话，确认 12/23 下午 4 点进场", from: "表 1、4" },
  { text: "Mia：12/16（周三）电话回学生会会长，先听他怎么说，不提赔钱；12/21（周一）问陈会长素食最终份数", from: "表 5、6" },
  { text: "我：12/16（周三）核对声海发票，发给 Grace；12/18（周五）前把入职须知发给小周", from: "表 2、7" },
  { text: "Grace：我核对完后，12/18（周五）前付声海发票", from: "表 3" },
  { text: "还没定的两件事：电子签到（A$1,850）买不买，12/22（周二）周会再定；那天要有人把对比摆出来，会上没点名", from: "没定 1、2" }
];

function TodoMini() {
  return (
    <div className="mini-todo">
      <div className="mini-head"><b>12 月 15 日周会</b><span>7 件待办 · 2 件没定</span></div>
      <table>
        <tbody>
          {TODOS.map((row) => (
            <tr key={row.short}><th>{row.who}</th><td>{row.short}</td><td className="when">{row.day}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "待办表" },
  { text: "改口以最后为准" },
  { text: "没定的事单独列" },
  { text: "具体日期" },
  { text: "每条贴原话" },
  { text: "Extraction", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <TodoMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="周会待办 · 12 月 15 日" address="meeting-1215 / todo" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">会后 5 分钟<br />待办和邮件</h1>
        <p className="lead cover-in">把周会记录交给 Claude，拿回待办表和跟进邮件，改口的地方你来核对。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>周会记录</b>12 月 15 日周二那一份，整段贴给 Claude</p>
          <p><b>邮件</b>只让它写草稿，你看完自己点发送</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="周会待办 · 12 月 15 日" address="meeting-1215 / todo">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：口语里的三个坑 ───────────── */

const TRAPS = [
  {
    tag: "改口", tone: "coral",
    said: [{ who: "阿凯", say: "我估计得找临时工，三个人吧。" }, { who: "林姐", say: "三个太多了，缺两个，两个就够。" }],
    bad: "3 名临时工", good: "2 名：以最后一次为准"
  },
  {
    tag: "没定", tone: "sky",
    said: [{ who: "林姐", say: "电子签到，我再想想，别急着下单。" }, { who: "林姐", say: "下周二周会再说。" }],
    bad: "待办：买电子签到", good: "没定的事，单独列"
  },
  {
    tag: "相对日期", tone: "sunshine",
    said: [{ who: "Mia", say: "我明天回他，先打个电话。" }, { who: "会议", say: "12 月 15 日，周二" }],
    bad: "明天回电话", good: "12 月 16 日（周三）"
  }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="开会是口语，三个地方最容易错">
      <div className="trio">
        {TRAPS.map((trap, i) => (
          <article key={trap.tag} className={`trap c-${trap.tone} ${lift(step, i, "flip")}`}>
            <span className="trap-tag">{trap.tag}</span>
            <div className="trap-said">
              {trap.said.map((s) => <p key={s.who} className="said"><b>{s.who}</b>{s.say}</p>)}
            </div>
            <div className="trap-bad"><span>容易写成</span>{trap.bad}</div>
            <div className="trap-good"><span>应该写成</span>{trap.good}</div>
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 3)}`}>
        <b>再加一条</b>
        <span>每条待办后面贴一句原话，才对得回去</span>
        <span className="use-chips"><span>谁</span><span>做什么</span><span>哪天</span><span>原话</span></span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：把四条规矩写进第一条消息 ───────────── */

const RULES = [
  { n: "1", head: "日期写具体", text: "“明天”“周四”“下周一”写成具体日期，带星期" },
  { n: "2", head: "改口看最后", text: "以最后一次为准，另外列出改口前、改口后" },
  { n: "3", head: "没定的单列", text: "没有定下来的事，不放进待办，单独列" },
  { n: "4", head: "贴一句原话", text: "每条待办后面贴一句原话" }
];

/** Mon–Sun of the meeting week and the next; only the dates the meeting talks about carry a label. */
const DAYS: { d: number; label?: string; hot?: number }[] = [
  { d: 14 }, { d: 15, label: "周会", hot: 0 }, { d: 16, label: "“明天”", hot: 2 }, { d: 17 }, { d: 18 }, { d: 19 }, { d: 20, label: "撞期的两场" },
  { d: 21, label: "下周一", hot: 2 }, { d: 22, label: "下周会" }, { d: 23, label: "声海进场" }
];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="四条规矩，写进第一条消息" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">你发出去的第一条消息</span>
          <p>这是今天周会的记录<span className="paste-slot">整段记录贴在这里</span>会议日期是 12 月 15 日，周二。请抽出所有待办，做成表：谁、做什么、哪天。</p>
          <ol className={`rule-list ${show(step, 1)}`}>
            {RULES.map((rule) => <li key={rule.n}><i>{rule.n}</i><span><b>{rule.head}</b>{rule.text}</span></li>)}
          </ol>
        </article>
        <article className={`paper cal-card ${lift(step, 2, "flip")}`}>
          <span className="paper-head">12 月 · 周会是 15 日，周二</span>
          <div className="cal-week"><span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span><span>周六</span><span>周日</span></div>
          <div className="cal">
            {DAYS.map((day) => (
              <div key={day.d} className={`cal-cell ${day.label ? "named" : ""} ${day.hot !== undefined && step >= day.hot ? "hot" : ""}`}>
                <b>{day.d}</b>{day.label && <span>{day.label}</span>}
              </div>
            ))}
          </div>
          <p className="cal-note">会议那天是 15 日，“明天”就是 16 日，“下周一”是 21 日</p>
        </article>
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
          practiceId="changed-mind"
          question={inLang(
            "Claude 的表里，阿凯问临时工那一行写着“12 月 16 日（周三）”。这一行错在哪？",
            "In Claude’s table, Ah Kai’s row for asking about temp staff says “16 December (Wednesday)”. What is wrong with it?"
          )}
          options={[
            { label: inLang("“明天”的星期算错了", "It got the weekday of “tomorrow” wrong"), outcome: "wrong:weekday" },
            { label: inLang("用了阿凯改口之前的说法", "It used what he said before he changed his mind"), outcome: "correct" },
            { label: inLang("把没定的事写进了待办", "It put an undecided matter in the table"), outcome: "wrong:undecided" }
          ]}
          rightNote="对：他后来改口了，要以最后一次为准"
          retryNote="再读一遍右边阿凯说的话"
        />
        <div className="chat-art rise">
          <div className="bubble you">
            <span className="who">会议记录里，阿凯说</span>
            我问一下上次帮过我们的小赵和 Priya，明天——嗯，明天我要去场地，算了，周四之前我问完。
          </div>
          <div className="bubble claude row-art">
            <span className="who">Claude 的表里这一行</span>
            <table>
              <tbody><tr><th>阿凯</th><td>联系小赵和 Priya，问 12 月 20 日能不能做临时工</td><td className="when">12 月 16 日（周三）</td></tr></tbody>
            </table>
          </div>
          <p className="art-caption">会议是 12 月 15 日，周二</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：一张表，三个清单 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="第一条消息发出去之后" compact>
      <div className="demo-row">
        <div className={`todo-box ${lift(stage, 0)}`}>
          <span className="task-label">待办表 · 7 件</span>
          <table className="todo-table">
            <thead><tr><th>谁</th><th>做什么</th><th>哪天</th><th>原话</th></tr></thead>
            <tbody>
              {TODOS.map((row, i) => (
                <tr key={row.what} className={stage >= 1 && (i === 4 || i === 0) ? "mark" : ""}>
                  <th>{row.who}</th><td>{row.what.replace("（目前 12 份）", "")}</td><td className="when">{row.when}</td><td className="quote">“{row.quote}”</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="side-col">
          <article className={`mini-card coral ${lift(stage, 2, "flip")}`}>
            <h3>说过又改口的</h3>
            <ul>{CHANGED.map((c) => <li key={c.what}><b>{c.what}</b><s>{c.before}</s><span>{c.after}</span></li>)}</ul>
          </article>
          <article className={`mini-card sky ${lift(stage, 2, "flip")}`}>
            <h3>没定的事</h3>
            <ul>{UNDECIDED.map((u) => <li key={u}>{u}</li>)}</ul>
          </article>
          <article className={`mini-card plain ${lift(stage, 2, "flip")}`}>
            <h3>不是待办</h3>
            <ul>{NOT_TODO.map((u) => <li key={u}>{u}</li>)}</ul>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "dates", text: "每条待办的日子都是具体日期，写出了星期，没有“明天”“下周一”" },
  { id: "final", text: "改口的三处都用最后一次的说法（临时工是 2 人），改口前后列出来了" },
  { id: "undecided", text: "没定的事（电子签到）没进待办，没人认领的事单独列了" },
  { id: "email", text: "邮件里每个日期、人名都对得上待办表，你看完才自己点发送" }
] as const;

const FINISHED_MAIL = "大家好，周会定了 7 件事，每个人的在下面。阿凯：12/17（周四）前问小赵和 Priya 能不能 12/20 来做临时工，一共 2 人；12/17 上午给声海打电话，确认 12/23 下午 4 点进场。Mia：12/16（周三）电话回学生会会长，先听他怎么说，不提赔钱；12/21（周一）问陈会长素食最终份数。我：12/16（周三）核对声海发票，发给 Grace；12/18（周五）前把入职须知发给小周。Grace：我核对完后，12/18（周五）前付声海发票。还没定的两件事：电子签到（A$1,850）买不买，12/22（周二）周会再定；那天要有人把对比摆出来，会上没点名。有人想接的话回我一声，没人接的话我来整理。如果我哪句记错了，直接回复我。";

function PracticeSlide() {
  const { revealed, outcome } = usePractice("extract-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="五分钟，从记录到邮件" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在你自己的 Claude 里，贴上周会记录，发 ①</li>
            <li>自己回原文对改口和日期，再发 ②③④</li>
            <li>邮件复制到你的邮箱，看完自己点发送</li>
          </ol>
          <TaskChecklist practiceId="extract-check" checks={CHECKS} />
          <p className="save-tip">作业里记下：它哪几处和原话对不上，你怎么改的。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的样子：待办表七行，邮件里的日期都在表里</p>
              <div className="paper">
                <h3>待办表</h3>
                <table className="todo-table slim">
                  <tbody>{TODOS.map((row) => <tr key={row.what}><th>{row.who}</th><td>{row.short}</td><td className="when">{row.day}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="paper"><h3>跟进邮件</h3><p>{FINISHED_MAIL}</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 贴上记录，抽待办表" text={ASK_1} compact />
              <CopyBox label="② 再查没定的事和闲话" text={ASK_2} compact />
              <CopyBox label="③ 写给全组的跟进邮件" text={ASK_3} compact />
              <CopyBox label="④ 邮件逐句对待办表" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const SLIPS = [
  { tag: "拿了改口之前的", was: "3 名临时工", fix: "要求里写明“以最后一次为准”，", how: "再让它列出改口前后" },
  { tag: "把没定的写成待办", was: "待办：买电子签到", fix: "写成待办，别人会以为批了，", how: "没定的事单独列" },
  { tag: "相对日期原样留", was: "明天回电话", fix: "告诉它会议是哪一天，", how: "要求具体日期和星期" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="邮件的每一句，都要对得回表" tone="night" compact>
      <div className="src-row">
        <article className={`paper mail ${lift(step, 0)}`}>
          <h3>主题：12/15 周会待办（看自己的那几行就行）</h3>
          <ul>
            {MAIL.map((line) => (
              <li key={line.from}><span>{line.text}</span><em className="ref">{line.from}</em></li>
            ))}
          </ul>
        </article>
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
        <b>你来发</b>邮件永远你自己点发送；还没发生的事，别让它写成“我已经发给 Grace”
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
          <p className="carry"><b>下次直接用：</b>你自己开的会，会后 5 分钟照这个顺序走：先抽待办表，再对改口和没定的事，最后写邮件</p>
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
