import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 18 lesson text: two weeks of notes, the weekly-report skill, the run) ───────────── */

const TRIGGER = "用拾光周报，写这周的周报：（贴上这一周的零散记录）";
const ASK_1 = "我每周要写一份周报，下面是模板和规矩（贴上周报模板）。请帮我写成一份 SKILL.md：最开头用两行 --- 包住 name 和 description，name 写 shiguang-weekly-report，description 用一句话写清楚做什么、什么时候用（不超过 200 个字符）；后面写步骤，再放模板和规矩。规矩要包含“没有记录的一天写无记录，不替我编”“每个数字写出自哪一天”“数字照记录原意写，不改说法”。";
const ASK_2 = "用拾光周报，写这周的周报：（贴上 week-notes-dec-7.md 的全部内容）";
const ASK_3 = "用拾光周报，写这周的周报：（贴上 week-notes-nov-30.md 的全部内容）";

/** The SKILL.md of the lesson, row by row (the lesson's reference answer). */
const FILE_ROWS = [
  { k: "---", fence: true },
  { k: "name:", v: "shiguang-weekly-report", tag: "名字" },
  { k: "description:", v: "我说“写周报”并贴上一周零散记录时，按拾光周报模板写出不超过 300 字的周报", tag: "什么时候用", hot: true },
  { k: "---", fence: true },
  { k: "步骤", v: "1）按天读一遍，列出每天有没有记录　2）只依据记录整理，不补充没有的事　3）按模板写周报　4）列出没把握的地方", body: true },
  { k: "模板", v: "本周完成 / 数字 / 下周要做 / 需要林姐知道的，不超过 300 字", body: true },
  { k: "规矩", v: "没记录的一天写“无记录”；每个数字后面括号写是哪一天；数字照记录原意写，不改说法；不确定的放在最后一行“待确认”", body: true }
];

/** Week 1 (12 月 7 日–11 日): what was written each day, and what the report says. */
const WEEK1 = [
  { d: "周一", t: "声海音响确认 12 月 23 日下午 4 点进场；12 月已确认 5 场整理入表" },
  { d: "周二", t: "周会；2 个新咨询；发了公司年会报价" },
  { d: "周三", t: "", blank: true },
  { d: "周四", t: "1 个新咨询；问了两家兼职公司" },
  { d: "周五", t: "座位图初稿发给阿凯" }
];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "Skill" },
  { text: "SKILL.md", code: true },
  { text: "一句话就跑" },
  { text: "无记录" },
  { text: "数字标出处" },
  { text: "换一周再跑" }
];

function ReportCard() {
  return (
    <div className="rep-card">
      <div className="rep-head"><b>拾光周报</b><span>12 月 7 日–11 日</span></div>
      <p className="rep-trigger">用拾光周报，写这周的周报</p>
      <ul className="rep-lines">
        <li><em>周一</em>确认声海音响 12 月 23 日下午 4 点进场</li>
        <li><em>周二</em>发出公司年会报价</li>
        <li className="blank"><em>周三</em>无记录</li>
        <li><em>周四</em>问了两家兼职公司找临时工</li>
        <li><em>周五</em>座位图初稿发给阿凯</li>
      </ul>
      <p className="rep-num"><b>数字</b>12 月已确认 5 场，合同额 A$48,000（周一）</p>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><ReportCard /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">周报做成技能<br />一句话就跑</h1>
        <p className="lead cover-in">把每周最烦的那件事写成固定做法，换一周的记录也管用。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>两周的零散记录</b>和一份周报模板</p>
          <p><b>设置里打开</b>代码执行和文件创建；用不了就存成 Project 指令</p>
        </div>
        <div className="cover-result-phone"><ReportCard /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：Project 管知道什么，Skill 管怎么做 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="Project 管知道什么，Skill 管怎么做">
      <div className="duo">
        <article className={`duo-card proj ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">Project</span>
          <h3>它知道什么</h3>
          <div className="item-chips">
            <i>报价单</i><i>入职须知</i><i>客户常见问题</i><i>写作规矩</i>
          </div>
          <p className="duo-note">昨天放进去的四份资料</p>
        </article>
        <article className={`duo-card skill ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">Skill</span>
          <h3>这件事怎么做</h3>
          <div className="item-chips">
            <i>用哪个模板</i><i>哪些写，哪些不写</i><i>没记录怎么办</i>
          </div>
          <p className="duo-note">把固定做法写下来存好</p>
        </article>
      </div>
      <p className={`trigger-line ${show(step, 2)}`}><b>以后只说一句</b>{TRIGGER}</p>
      <p className={`idea-foot ${show(step, 3)}`}><b>别当资料库</b><span>公司价格、制度这类资料放进 Project</span></p>
    </Frame>
  );
}

/* ───────────── 3 · anatomy：一份 SKILL.md 长什么样 ───────────── */

function AnatomySlide() {
  const step = useStep("anatomy");
  return (
    <Frame slideId="anatomy" eyebrow="讲解" title="一份 SKILL.md 长什么样" tone="night">
      <div className="brief-row anatomy">
        <article className="paper rise">
          <span className="paper-head">shiguang-weekly-report / SKILL.md</span>
          <div className="file">
            {FILE_ROWS.map((row, i) => (
              <div key={`${row.k}${i}`} className={`frow ${row.fence ? "fence" : ""} ${row.body ? `body ${step >= 2 ? "reveal on" : "reveal"}` : ""} ${row.hot && step >= 1 ? "hot" : ""}`}>
                <code>{row.k}</code>
                {row.v && <span>{row.v}</span>}
                {row.tag && <em>{row.tag}</em>}
              </div>
            ))}
          </div>
        </article>
        <div className="side-cards">
          <div className={`msg-card ${lift(step, 0, "flip")}`}>
            <span className="task-label">一个 Skill 就是</span>
            <p>一个文件夹，里面放一份 SKILL.md</p>
          </div>
          <div className={`msg-card ${lift(step, 1, "flip")}`}>
            <span className="task-label">Claude 靠这一句判断</span>
            <p>什么时候拿它出来：写清做什么、什么时候用</p>
          </div>
          <div className={`msg-card ${lift(step, 3, "flip")}`}>
            <span className="task-label">写多长</span>
            <p>一句话，不超过 200 个字符，写具体</p>
          </div>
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
          practiceId="where-data"
          question={inLang(
            "拾光活动的报价单，这类公司资料该放在哪里？",
            "Where should company material such as the price list go?"
          )}
          options={[
            { label: inLang("写进周报技能的 SKILL.md", "Inside the weekly-report SKILL.md"), outcome: "wrong:in-skill" },
            { label: inLang("放进 Project 的资料里", "Into the Project's files"), outcome: "correct" },
            { label: inLang("写进 description 那一行", "Into the description line"), outcome: "wrong:in-description" }
          ]}
          rightNote="对：资料放进 Project，Skill 只写这件事怎么做"
          retryNote="想一想：Project 管什么，Skill 管什么？"
        />
        <div className="where-art rise">
          <div className="slot-box"><b>Project</b><span>它知道什么</span><i>？</i></div>
          <div className="slot-box"><b>Skill</b><span>这件事怎么做</span><i>？</i></div>
          <p className="file-chip"><code>price-list.md</code>拾光活动报价单</p>
          <p className="art-caption">这份资料，放左边还是右边？</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：存成技能，跑两周 ───────────── */

const SAVE_STEPS = [
  "让 Claude 写好 SKILL.md",
  "新建文件夹 shiguang-weekly-report，把 SKILL.md 放进去",
  "把文件夹压缩成 ZIP：Mac 右键选“压缩”，Windows 右键选“发送到”里的压缩文件夹",
  "在技能列表里上传，确认开关是打开的"
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="存成技能，跑两周" compact>
      <div className="demo-cols">
        <div className="save-col">
          <ol className="save-steps">
            {SAVE_STEPS.map((item, i) => (
              <li key={item}><i>{i + 1}</i><span>{item}</span></li>
            ))}
          </ol>
          <p className="trigger-line small"><b>一句话触发</b>{TRIGGER}</p>
        </div>
        <div className="weeks">
          <section className={`week ${lift(stage, 1)}`}>
            <h3>第一周 · 12 月 7 日–11 日</h3>
            <div className="days">
              {WEEK1.map((day) => (
                <div key={day.d} className={`day ${day.blank ? "blank" : ""}`}><b>{day.d}</b><span>{day.blank ? "没写任何记录" : day.t}</span></div>
              ))}
            </div>
            <p className="week-out"><em>周三</em>无记录　<em>新咨询</em>3 个：周二 2 个、周四 1 个，周四那条是追问，不重复算</p>
            <div className={`checked ${show(stage, 2)}`}>
              <b>回记录里核对</b><i>A$48,000（周一）</i><i>每人 A$280（周四）</i><i>2 名临时工（周四）</i>
            </div>
          </section>
          <section className={`week second ${lift(stage, 3)}`}>
            <h3>第二周 · 11 月 30 日–12 月 4 日</h3>
            <p className="fix-line"><em>写对了</em>11 月完成 6 场，合同额 A$75,500（周一），没写成“本周签下”</p>
            <p className="wrong-line"><em>超了</em>要求不超过 300 字，它写了 372 字</p>
            <p className="note-line"><em>改后重跑</em>“不超过 300 字”挪到规矩第一条，321 字；最后几句自己删</p>
          </section>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "skill", text: "技能说明里有名字、描述（写到“写周报”这个时机）、步骤、模板，规矩里有“无记录”“数字标明哪一天”“不超过 300 字”" },
  { id: "saved", text: "你在自己的 Claude 里存好了技能，开关是打开的；走替代做法的，Project 指令里有同一份说明" },
  { id: "week1", text: "第一周周报里，周三写“无记录”，新咨询是 3 个，每个数字后面写了哪一天，你对着记录核对过" },
  { id: "week2", text: "换第二周的记录再跑：周三“无记录”，不超过 300 字，A$75,500 写的是 11 月完成 6 场，不是“本周签下”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("skill-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把你的周报做成技能" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已贴好模板和两周记录，它写 SKILL.md、再按它写两周周报</li>
            <li>在自己的 Claude 里把 SKILL.md 存成技能、打开开关，用第二段、第三段各跑一次</li>
            <li>两周周报都对着记录核对，保存结果写回动手区</li>
          </ol>
          <TaskChecklist practiceId="skill-check" checks={CHECKS} />
          <p className="save-tip">找不到技能列表或上传失败：把同一份说明存进 Project 指令，用同样的一句话触发，作业里写明用了替代。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的技能说明，和两周的核对</p>
              <div className="paper mini-table">
                <p><b>名字</b>shiguang-weekly-report（拾光周报）</p>
                <p><b>什么时候用</b>我说“写周报”并贴上这一周的零散记录时</p>
                <p><b>规矩</b>记录里没有的一天写“无记录”；每个数字后面括号写是哪一天；数字照记录原意写，不改说法；不确定的放在最后一行“待确认”</p>
                <p><b>第二周</b>写成“11 月完成 6 场，合同额 A$75,500（周一）”；字数超了，规矩挪到第一条再跑，最后几句自己删</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先让 Claude 写 SKILL.md" text={ASK_1} compact />
              <CopyBox label="② 保存成技能后，跑第一周" text={ASK_2} compact />
              <CopyBox label="③ 核对完，换第二周再跑" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见的坑 ───────────── */

const PITS = [
  { bad: "只拿第一周测试", fix: "技能的意义是换一批资料也管用。至少用另一批记录再跑一次。" },
  { bad: "没写“没记录怎么办”，空白的周三被写得热热闹闹", fix: "在规矩里写明：没有记录的一天写“无记录”，不替我编。" },
  { bad: "把 Skill 当资料库，什么都往里塞", fix: "Skill 管“这件事怎么做”。公司价格、制度放进 Project，不要写进技能。" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的坑" tone="night" compact>
      <div className="pit3">
        {PITS.map((item, i) => (
          <div key={item.bad} className="pit-col">
            <article className="pit-bad rise"><span className="cut-tag">常见的坑 {i + 1}</span><p>{item.bad}</p></article>
            <article className={`pit-good ${lift(step, i + 1, "flip")}`}><span className="good-tag">改法</span><p>{item.fix}</p></article>
          </div>
        ))}
      </div>
      <p className={`where-ext ${show(step, 3)}`}><b>改技能</b>一次只改一条规矩，改完用两周的记录各跑一遍</p>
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
          <p className="carry"><b>下次直接用：</b>挑一件每周或每月都要重复交代的活（周报、会议纪要、客户跟进记录），写成 Skill，换一批新资料再测一次</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <AnatomySlide key="anatomy" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
