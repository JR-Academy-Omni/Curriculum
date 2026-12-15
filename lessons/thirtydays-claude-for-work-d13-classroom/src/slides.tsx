import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 13 lesson text: the party proposal and its finished deck) ───────────── */

/** The finished deck's six slides: the one-sentence conclusion, where each number comes from (party-proposal.md, part 1–5). */
const OUTLINE: { title: string; part: string }[] = [
  { title: "12 月 23 日年会在酒店 B 厅办，入口走侧门", part: "第一部分" },
  { title: "当晚从 17:30 签到到 21:00 送客", part: "第二部分" },
  { title: "报价 A$18,900，比上限低 A$100", part: "第三部分" },
  { title: "11 月做了 6 场、接待 635 位，评分 4.3", part: "第四部分" },
  { title: "签到排队和音响，这次都有对策", part: "第四部分" },
  { title: "接下来三个日期：21、22、23 日", part: "第五部分" }
];
const STRIP = ["场地", "流程", "报价", "成绩", "对策", "日程"];
const QUOTE: { item: string; amount: string }[] = [
  { item: "餐饮", amount: "9,900" },
  { item: "场地与布置", amount: "4,100" },
  { item: "设备", amount: "1,500" },
  { item: "人员", amount: "2,300" },
  { item: "其他", amount: "1,100" }
];
const FIRST_ASK = "下面是给海湾华人商会陈会长的年会方案。观众是商会的几位理事，我有 10 分钟。先别做页面，给我一份 6 页的大纲：每页一个标题（写成一句结论）和 2 到 3 个要点，每个数字后面注明出自方案哪一部分。不要加方案里没有的内容。\n\n（这里贴上方案全文）";
const ASK_2 = "按这份大纲，在当前这份空白演示稿里做 6 页。每页只讲一个观点，文字少，数字用大字。不要加任何方案里没有的内容，也不要改数字。";
const ASK_3 = "把演示稿里出现的每一个数字列成表：页码、数字、方案里对应的原句。方案里找不到原句的，标成“找不到”。";
const ASK_4 = "给每页加讲稿备注，每页讲一分钟，口语化，像对着几位理事聊天，不要把页面上的字念一遍。注意：不要加方案里没有的新数字或承诺。";
const FIX_REPLY = "第 X 页的 Y 应该是方案里的 Z，请改，并检查整份演示稿有没有同样的错。";

/** A page of the finished deck, drawn as the page itself (title, one big number, one line). */
function PSlide({ no, title, big, sub, children }: { no: number; title: string; big?: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="pslide">
      <span className="pslide-no">{no}</span>
      <p className="pslide-title">{title}</p>
      {big && <p className="pslide-big">{big}</p>}
      {sub && <p className="pslide-sub">{sub}</p>}
      {children}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "先出大纲" },
  { text: "一页一个观点" },
  { text: "数字回方案核对" },
  { text: "讲稿备注" },
  { text: "10 分钟" },
  { text: "PowerPoint", code: true }
];

function DeckPreview() {
  return (
    <div className="deck-preview">
      <PSlide no={3} title="报价 A$18,900，比上限低 A$100" big="18,900" sub="预算上限 A$19,000（含 GST）" />
      <ol className="strip" aria-label="6 页演示稿">
        {STRIP.map((text, i) => <li key={text} className={i === 2 ? "on" : ""}><i>{i + 1}</i>{text}</li>)}
      </ol>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <DeckPreview />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一份方案<br />变成演示稿</h1>
        <p className="lead cover-in">5 到 6 页，每页一个观点，每个数字都和方案对过，带讲稿备注。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>年会方案</b>陈会长那份，今天以它为准</p>
          <p><b>PowerPoint</b>加载项部分套餐、部分地区才有</p>
          <p><b>没有加载项</b>用网页版按页输出，或打开创建文件</p>
        </div>
        <div className="cover-result-phone"><DeckPreview /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：大纲 → 页面 → 核对 ───────────── */

const STAGES = [
  { no: "1", head: "先出大纲", lines: ["6 页，每页一句结论", "每个数字后注明出处"], tone: "sky" },
  { no: "2", head: "再做页面", lines: ["每页只讲一个观点", "数字用大字，细节进备注"], tone: "sunshine" },
  { no: "3", head: "最后核对数字", lines: ["每个数字回方案找原句", "对不上，让它改"], tone: "coral" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先大纲，再页面，最后对数字">
      <div className="stages">
        {STAGES.map((stage, i) => (
          <article key={stage.no} className={`stage-card ${stage.tone} ${lift(step, i, "flip")}`}>
            <span className="stage-no">{stage.no}</span>
            <h3>{stage.head}</h3>
            {stage.lines.map((line) => <p key={line}>{line}</p>)}
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>数字只认一个出处</b>
        <span>陈会长的年会方案。写错在方案，还是抄错在演示稿，台上都是你的错</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：先读清方案里哪句改过 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="先读清方案里哪句改过" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">年会方案（节选）</span>
          <p className="venue-line">
            场地：酒店 A 厅。12 月 18 日酒店通知，A 厅空调临时要维修，
            <Highlighted text="场地改为 B 厅，入口改走侧门" marks={["场地改为 B 厅，入口改走侧门"]} on={step >= 0} />。
          </p>
          <table className={`quote-table ${show(step, 1)}`}>
            <caption>三、报价（含 GST，澳元）</caption>
            <tbody>
              {QUOTE.map((row) => <tr key={row.item}><td>{row.item}</td><td>{row.amount}</td></tr>)}
              <tr className="total"><td>合计</td><td>18,900</td></tr>
            </tbody>
          </table>
          <p className={`sum-line ${show(step, 1)}`}>五项加起来必须等于 <b>18,900</b></p>
        </article>
        <div className="stack">
          <div className={`msg-card ${lift(step, 2, "flip")}`}>
            <span className="task-label">发给 Claude 的第一句</span>
            <span className="msg-slot">把方案整段贴在这里</span>
            <p>先别做页面，给我一份 6 页大纲，<mark>每个数字后面注明出自方案哪一部分</mark>。</p>
          </div>
          <div className={`msg-card reply ${lift(step, 2, "flip")}`}>
            <span className="task-label">数字对不上，这样回它</span>
            <p>{FIX_REPLY}</p>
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
          practiceId="total-mismatch"
          question={inLang(
            "Claude 做的第 3 页，合计写 18,800；方案里写的是 18,900。你该怎么办？",
            "Claude's slide 3 shows a total of 18,800, but the proposal says 18,900. What do you do?"
          )}
          options={[
            { label: inLang("以演示稿为准，它是新做的", "Trust the deck, because it is newer"), outcome: "wrong:trust-deck" },
            { label: inLang("回方案找原句，让它改，再查整份稿子", "Find the sentence in the proposal, have it fixed, then check the whole deck"), outcome: "correct" },
            { label: inLang("只把第 3 页的合计改成 18,900", "Only change the total on slide 3 to 18,900"), outcome: "wrong:fix-total" }
          ]}
          rightNote="对：方案是出处，对不上就回原句找，还要查整份稿子"
          retryNote="想一想：数字的出处，只有哪一份？"
        />
        <div className="chat-art rise">
          <span className="art-label">Claude 做的第 3 页</span>
          <PSlide no={3} title="报价">
            <table className="mini-table">
              <tbody>
                <tr><td>餐饮</td><td>9,900</td></tr>
                <tr><td>场地与布置</td><td>4,100</td></tr>
                <tr><td>设备</td><td>1,500</td></tr>
                <tr><td>人员</td><td>2,300</td></tr>
                <tr><td>其他</td><td>1,000</td></tr>
                <tr className="total"><td>合计</td><td>18,800</td></tr>
              </tbody>
            </table>
          </PSlide>
          <p className="art-caption">方案里写的合计：A$18,900</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：方案变成大纲，再对数字 ───────────── */

const CHECK_ROWS = [
  { page: "1", num: "B 厅", src: "“场地改为 B 厅”" },
  { page: "1", num: "16 桌", src: "“规模：16 桌，约 160 位宾客”" },
  { page: "4", num: "635 位、4.3", src: "“接待 635 位宾客，客户平均评分 4.3”" }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="方案变成大纲，再对数字" compact>
      <div className="demo-grid">
        <article className={`outline-card ${lift(stage, 0)}`}>
          <span className="task-label">Claude 交来的 6 页大纲</span>
          <ol className="outline">
            {OUTLINE.map((row, i) => (
              <li key={row.title} className={stage === 1 && (i === 0 || i === 2) ? "pointed" : ""}>
                <i>{i + 1}</i><span>{row.title}</span><em>{row.part}</em>
              </li>
            ))}
          </ol>
        </article>
        <div className="stack">
          <ol className="try-steps">
            <li>把方案整段贴给 Claude</li>
            <li>加上那句：先别做页面，先出 6 页大纲</li>
            <li>再让它把每个数字列成表，自己回方案对</li>
          </ol>
          <article className={`check-card ${lift(stage, 2)}`}>
            <span className="task-label">数字对照表（挑 3 行）</span>
            <table className="check-table">
              <tbody>
                {CHECK_ROWS.map((row) => <tr key={row.num}><td>第 {row.page} 页</td><td><b>{row.num}</b></td><td>{row.src}</td><td className="ok">对</td></tr>)}
              </tbody>
            </table>
            <p className={`sum-check ${show(stage, 3)}`}>9,900 + 4,100 + 1,500 + 2,300 + 1,100 = <b>18,900</b><span className="ok">对</span></p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己做，对照四条 ───────────── */

const CHECKS = [
  { id: "outline", text: "大纲每页一句结论，数字后面有方案里的出处，没有方案没写过的内容" },
  { id: "onepoint", text: "每页只有一个观点，最小的字坐在最后一排也看得清" },
  { id: "numbers", text: "数字对照表里，你随机挑 5 个回方案核对过，都对得上" },
  { id: "timed", text: "讲稿里没有新数字，你计时讲过一遍，不超过 10 分钟" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("deck-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把年会方案做成演示稿" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>方案贴进 ①，按 ①②③④ 的顺序发</li>
            <li>没有加载项：让它按页写文字，你自己贴进 PowerPoint</li>
            <li>最后自己对着稿子讲一遍，用手机计时</li>
          </ol>
          <TaskChecklist practiceId="deck-check" checks={CHECKS} />
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的大纲，每个数字都在方案里找得到原句</p>
              <div className="paper">
                <ol className="outline light">
                  {OUTLINE.map((row, i) => <li key={row.title}><i>{i + 1}</i><span>{row.title}</span><em>{row.part}</em></li>)}
                </ol>
              </div>
              <div className="paper"><h3>数字核对表</h3><p>第 3 页：18,900、19,000、低 100，对；9,900 + 4,100 + 1,500 + 2,300 + 1,100 = 18,900，对。第 4 页：6 场、635 位、4.3，对。第 5 页：15 分钟、2 个签到台、下午 4 点，对。</p></div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段，方案贴在最后" text={FIRST_ASK} compact />
              <CopyBox label="② 大纲没问题，再发这一段" text={ASK_2} compact />
              <CopyBox label="③ 页面做好，发这一段列数字" text={ASK_3} compact />
              <CopyBox label="④ 数字核对完，发这一段加备注" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三处错，都在数字里 ───────────── */

const CUTS = [
  { tag: "旧场地", was: "第 1 页写 A 厅", fix: "方案后半句写明改了，", how: "改成 B 厅，入口走侧门" },
  { tag: "抄错一格", was: "其他 1,000，合计成了 18,800", fix: "方案里是 1,100，", how: "改回 1,100，合计 18,900" },
  { tag: "记错分数", was: "客户评分 4.5", fix: "方案写的是 4.3，", how: "改回 4.3" }
];
const DONE_TABLE = [
  { page: "1", num: "16 桌、约 160 位、B 厅", src: "“规模：16 桌，约 160 位宾客”“场地改为 B 厅”" },
  { page: "3", num: "18,900 / 19,000 / 低 100", src: "“报价是 A$18,900，比预算上限低 A$100”" },
  { page: "3", num: "五项加起来", src: "9,900 + 4,100 + 1,500 + 2,300 + 1,100 = 18,900" },
  { page: "4", num: "6 场、635 位、4.3", src: "第四部分第一条" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三处错，都在数字里" tone="night" compact>
      <div className="src-row">
        <article className={`sentence-card ${lift(step, 0)}`}>
          <h3>做好的数字核对表（节选）</h3>
          <table className="done-table">
            <tbody>
              {DONE_TABLE.map((row) => <tr key={row.src}><td>第 {row.page} 页</td><td><b>{row.num}</b></td><td>{row.src}</td><td className="ok">对</td></tr>)}
            </tbody>
          </table>
        </article>
        <div className="cut-col">
          {CUTS.map((cut, i) => (
            <article key={cut.tag} className={`cut-card ${lift(step, i === 0 ? 1 : 2, "flip")}`}>
              <span className="cut-tag">{cut.tag}</span>
              <span className="cut-was"><s>{cut.was}</s></span>
              <p className="cut-fix">{cut.fix}<b>{cut.how}</b></p>
            </article>
          ))}
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 3)}`}>
        <b>计时</b>6 页讲了 12 分钟，超了。删掉“当晚流程”那页，剩 5 页，9 分钟。讲到哪页卡住，哪页就有问题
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
          <p className="carry"><b>下次直接用：</b>找一份你手上的 3 到 5 页文档，先出大纲、再做页面、最后列出每个数字的出处</p>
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
