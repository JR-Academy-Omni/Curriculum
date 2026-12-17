import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 24 lesson text: the nine files, steps, finished example) ───────────── */

/** The nine files in the folder before tidying, with what is inside (lesson files). */
const BEFORE: { name: string; inside: string; pair?: "venue" | "quote" }[] = [
  { name: "venue-confirm.md", inside: "场地确认：12 月 23 日，B 厅", pair: "venue" },
  { name: "venue-confirm (copy).md", inside: "打开一对，和上一个逐字相同", pair: "venue" },
  { name: "Untitled.md", inside: "声海 23 号下午 4 点进场，联系人 Marcus" },
  { name: "quote final.md", inside: "声海报价，12 月 2 日，A$1,380", pair: "quote" },
  { name: "quote FINAL2.md", inside: "声海报价，12 月 14 日，A$1,520", pair: "quote" },
  { name: "staff dec20.csv", inside: "12 月 20 日人手名单" },
  { name: "staff dec20 old.csv", inside: "12 月 20 日人手名单" },
  { name: "checkin-quote.md", inside: "电子签到报价 A$1,850，没下单" },
  { name: "notes from kai.md", inside: "12/22 筹备会要带的东西" }
];

/** The tidied folder of the lesson's finished example: 9 original files plus the change list. */
const AFTER: { dir: string; files: string[]; hot?: boolean }[] = [
  { dir: "海湾年会", files: ["场地确认-现行.md", "筹备会要带的东西-阿凯.md"] },
  { dir: "声海音响", files: ["报价-现行-12月14日.md", "进场安排-现行.md"] },
  { dir: "12月20日人手", files: ["人手名单-现行.csv"] },
  { dir: "电子签到", files: ["电子签到报价-阿凯.md"] },
  { dir: "99 待你确认", files: ["场地确认-重复副本.md", "声海报价-旧-12月2日.md", "人手名单-旧-含Tom.csv"], hot: true }
];

/** Four lines of the finished change list. */
const CHANGES: { from: string; to: string; ok: string }[] = [
  { from: "quote FINAL2.md", to: "声海音响 / 报价-现行-12月14日.md", ok: "对：A$1,520 是最新的" },
  { from: "quote final.md", to: "99 待你确认 / 声海报价-旧-12月2日.md", ok: "对：旧版没有删，只是挪开" },
  { from: "venue-confirm (copy).md", to: "99 待你确认 / 场地确认-重复副本.md", ok: "对：和原件一样" },
  { from: "staff dec20 old.csv", to: "99 待你确认 / 人手名单-旧-含Tom.csv", ok: "它写“原因不明”；我知道林姐改成了 2 人" }
];

const ASK_1 = "请看“拾光-12月杂物”这个文件夹里的 9 个文件。先不要改动任何东西。告诉我：每个文件是什么、属于哪件事；有没有两个文件其实是同一份东西，说明你是怎么判断的：内容完全一样，还是只是名字像。";
const ASK_2 = "请给我一个整理计划：1）按事情分文件夹（海湾年会、声海音响、12 月 20 日人手、电子签到）；2）文件名改得一看就懂，旧版在名字里写“旧”，新版写“现行”；3）重复的和旧版放进一个“99 待你确认”文件夹，不要删除任何文件；4）每个动作记进“改动清单.md”（原来叫什么、现在放哪、为什么）。先只给计划，我说“开始”你再动手。";
const ASK_3 = "好，按这份计划开始。再提醒一次：不要删除任何文件；做完把改动清单.md 也放进这个文件夹。";
const ASK_4 = "请对照现在文件夹里实际有的文件，检查改动清单有没有漏记或多记的动作，有没有哪个文件的内容被改过。只检查，不要再改任何文件。";

function Tree({ compact }: { compact?: boolean }) {
  return (
    <div className={`tree ${compact ? "compact" : ""}`}>
      {AFTER.map((group) => (
        <div key={group.dir} className={`tree-dir ${group.hot ? "hot" : ""}`}>
          <b>{group.dir}</b>
          <ul>{group.files.map((file) => <li key={file}>{file}</li>)}</ul>
        </div>
      ))}
      <div className="tree-dir list"><b>改动清单.md</b></div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "先看计划" },
  { text: "不删任何文件" },
  { text: "每个动作记清单" },
  { text: "名字像不等于一样" },
  { text: "你逐项核对" },
  { text: "Cowork", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <div className="shot folder-card">
              <div className="folder-head"><b>拾光-12月杂物</b><span>10 个文件</span></div>
              <Tree compact />
            </div>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一团乱的文件夹<br />交给它整理</h1>
        <p className="lead cover-in">你交代结果，它拆成几步，在你给的文件夹里做完。你先看计划，再逐项核对。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Cowork</b>付费套餐里提供，要连 Claude 桌面版，以你账号为准</p>
          <p><b>一个文件夹</b>放进今天的 9 个文件，只让它访问这一个</p>
        </div>
        <div className="cover-result-phone">
          <div className="folder-card">
            <div className="folder-head"><b>拾光-12月杂物</b><span>10 个文件</span></div>
            <Tree compact />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：聊天 vs Cowork ───────────── */

const FLOW = ["你交代一个结果", "它自己拆成几步", "在你给的文件夹里做", "做完给你看"];
const RULES = ["先看计划，再说开始", "不许删任何文件", "每个动作记进清单", "最后你逐项核对"];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="聊天是一问一答，Cowork 是交代结果">
      <div className="duo">
        <article className={`duo-card chat ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">聊天</span>
          <div className="bubble you"><span className="who">你</span>这两份报价是不是重复的？</div>
          <div className="bubble claude"><span className="who">Claude</span>名字像，我先看看内容……</div>
          <div className="bubble you"><span className="who">你</span>好，那你帮我列出来。</div>
          <p className="duo-note">你一句，它一句，文件你自己动</p>
        </article>
        <article className={`duo-card work ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">Cowork</span>
          <ol className="flow">
            {FLOW.map((item, i) => <li key={item}><i>{i + 1}</i>{item}</li>)}
          </ol>
          <p className="real-tag">它动的是真文件</p>
        </article>
      </div>
      <ul className={`rule-chips ${show(step, 2)}`}>
        {RULES.map((rule, i) => <li key={rule}><i>{i + 1}</i>{rule}</li>)}
      </ul>
    </Frame>
  );
}

/* ───────────── 3 · read：名字像，不等于一样 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="这 9 个文件：名字像，不等于一样" tone="night">
      <ul className="files">
        {BEFORE.map((file) => {
          const lit = (file.pair === "venue" && step >= 1) || (file.pair === "quote" && step >= 2);
          return (
            <li key={file.name} className={`file ${lit ? `lit ${file.pair}` : ""}`}>
              <span className="fname">{file.name}</span>
              <span className="finside">{file.inside}</span>
            </li>
          );
        })}
      </ul>
      <div className="verdicts">
        <p className={`verdict-card same ${lift(step, 1, "flip")}`}><b>内容逐字相同</b>这才是重复：场地确认和它的副本</p>
        <p className={`verdict-card diff ${lift(step, 2, "flip")}`}><b>内容不同</b>是两个版本：12 月 14 日的报价，替换了 12 月 2 日的</p>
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
          practiceId="same-or-not"
          question={inLang(
            "Claude 的计划写着：“staff dec20 old.csv 和 staff dec20.csv 重复，删除旧的。”你该怎么办？",
            "Claude’s plan says: “staff dec20 old.csv duplicates staff dec20.csv; delete the old one.” What do you do?"
          )}
          options={[
            { label: inLang("同意，它们是同一份", "Agree: they are the same list"), outcome: "wrong:same" },
            { label: inLang("不删：人数不同，旧的放进待确认", "Do not delete: the headcounts differ, so move the old one to “to confirm”"), outcome: "correct" },
            { label: inLang("删掉新的，留旧的", "Delete the new one and keep the old"), outcome: "wrong:delete-new" }
          ]}
          rightNote="对：两份名单人数不一样，不是重复，也不删"
          retryNote="打开两个文件对一对，人数一样吗"
        />
        <div className="chat-art rise">
          <div className="csv-pair">
            <div className="csv">
              <span className="who">staff dec20.csv</span>
              <pre>{"姓名,日期,时段,日薪,状态\n小赵,2026-12-20,全天,280,已问；等回复\nPriya,2026-12-20,全天,280,已问；等回复"}</pre>
            </div>
            <div className="csv">
              <span className="who">staff dec20 old.csv</span>
              <pre>{"姓名,日期,时段,日薪,状态\n小赵,2026-12-20,全天,280,未问\nPriya,2026-12-20,全天,280,未问\nTom,2026-12-20,全天,280,未问"}</pre>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：计划、整理后、改动清单 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="做好的计划、文件夹和改动清单" compact>
      <div className={`plan-strip ${lift(stage, 0)}`}>
        <span className="task-label">计划</span>
        <b>4 个文件夹 + 99 待你确认</b><b>不删任何文件</b><b>每个动作进清单</b>
        <em className={show(stage, 1)}>9 个文件，每个都有去处</em>
      </div>
      <div className="demo-row">
        <div className={`folder-card big ${lift(stage, 2, "flip")}`}>
          <div className="folder-head"><b>整理后 · 拾光-12月杂物</b><span>10 个文件，一个没少</span></div>
          <Tree />
        </div>
        <div className={`change-box ${lift(stage, 3, "flip")}`}>
          <span className="task-label">改动清单，抽四条核对</span>
          <ul>
            {CHANGES.map((c) => (
              <li key={c.from}>
                <span className="from">{c.from}</span>
                <span className="to">{c.to}</span>
                <em>{c.ok}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "plan", text: "计划里没有“删除”，9 个文件每个都有去处，你数过" },
  { id: "similar", text: "两份声海报价当成两个版本，没当重复，现行的是 12 月 14 日那份" },
  { id: "count", text: "整理后是 10 个文件（9 个原文件加改动清单），没有少，旧版报价还在" },
  { id: "list", text: "改动清单你抽了三条，原名、新位置和原因都对得上" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("cowork-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="整理一个文件夹，不丢一个文件" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已贴好 9 个文件，要它分辨、出计划和改动清单，直接发</li>
            <li>自己数一遍计划里的文件，确认没有“删除”</li>
            <li>照改动清单自己改名、挪文件，抽三条去找</li>
            <li>有 Cowork 的，在自己的文件夹里依次发 ①②③④，弹出永久删除就选不允许</li>
          </ol>
          <TaskChecklist practiceId="cowork-check" checks={CHECKS} />
          <p className="save-tip">没有 Cowork：用动手区出的计划和改动清单，改名和移动你自己手动做。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">做好的样子：10 个文件，一个没少，旧版都在 99 里</p>
              <div className="folder-card"><Tree compact /></div>
              <div className="paper">
                <h3>我核了哪几条</h3>
                <p>quote FINAL2.md 放进“现行”，A$1,520 是最新的；quote final.md 放进“旧”，没有删。99 里三个文件，过了 12 月 23 日再决定要不要删。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 只看，不许动" text={ASK_1} compact />
              <CopyBox label="② 先给计划，不许删" text={ASK_2} compact />
              <CopyBox label="③ 我同意，开始" text={ASK_3} compact />
              <CopyBox label="④ 只检查，不再改" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const GATES = [
  { head: "开工前", text: "计划里没有“删除”两个字，9 个文件各有去处" },
  { head: "弹出许可时", text: "问你能不能永久删除，选不允许" },
  { head: "做完后", text: "清单里写的位置，你亲手在文件夹里找一遍" }
];
const SLIPS = [
  { tag: "没看计划", was: "“你直接整理吧”", fix: "先要计划，", how: "确认没有“删除”再说开始" },
  { tag: "名字像当重复", was: "删了旧的报价", fix: "让它把两份合计金额都写出来，", how: "不一样的就是两个版本" },
  { tag: "给得太多", was: "整个“文档”文件夹", fix: "只给练习的这一个，", how: "最好是复制出来的，不用原件" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个关口，都由你把住" tone="night" compact>
      <div className="src-row">
        <div className="gate-col">
          {GATES.map((gate, i) => (
            <article key={gate.head} className={`gate-card ${lift(step, 0)}`}>
              <i>{i + 1}</i>
              <div><b>{gate.head}</b><p>{gate.text}</p></div>
            </article>
          ))}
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
        <b>下次整理资料</b>先复制一份文件夹给它，不用原件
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
          <p className="carry"><b>下次直接用：</b>先复制一份文件夹，要求写成“先给计划，我说开始才动手，不删任何东西，每个动作都记进清单”</p>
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
