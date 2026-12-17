import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 14 lesson text: the research question, our own data, the finished brief) ───────────── */

const FILES = ["research-question.md", "client-feedback-nov.md", "project-log-nov.md", "sales-nov.csv"];
/** Our own data, as the finished brief lists it (from the three internal files). */
const OWN_DATA = [
  "E01 南岸华人商会：打 5 分，写了“签到排队太久，等了 15 分钟”",
  "E06 启明科技：打 4 分，写了“签到还是慢，嘉宾挤在门口”",
  "11 月 18 日阿凯提议：两台平板加扫码软件，一次性 A$1,850",
  "11 月完成的合同额共 A$75,500（含 GST），取消的 E05 不算"
];
/** The six outside claims Claude returned and what the check found. */
const CLAIMS: { kind: "keep" | "usd" | "dead"; src: string; text: string }[] = [
  { kind: "keep", src: "Humanitix 帮助页", text: "手机扫二维码，或按名字查人" },
  { kind: "keep", src: "Humanitix 帮助页", text: "开场前试用，备好设备和充电宝" },
  { kind: "keep", src: "Humanitix 澳洲价格页", text: "免费活动不收费" },
  { kind: "usd", src: "GuestDay 价格页", text: "300 美元一场起" },
  { kind: "usd", src: "Check-in Pax 价格页", text: "250 美元一场起" },
  { kind: "dead", src: "收集客人信息的说明页", text: "链接打不开" }
];
const OUTCOME = { keep: "保留", usd: "删除", dead: "删除" } as const;
const GAPS = [
  { head: "澳元价格范围", text: "查到的软件价是美元，租平板要询价，所以不判断 A$1,850 是贵还是便宜" },
  { head: "收集宾客信息", text: "找到的官方页面打不开，只当提醒，具体请林姐找懂行的人确认" },
  { head: "同类公司买了什么", text: "一年内两家以上澳大利亚同类公司实际买了什么，没找到" }
];
const ASK_1 = "请帮我做一份调研。问题：澳大利亚的活动公司用电子签到（扫码、平板）通常怎么做；价格大概在什么范围（只要澳元）；收集宾客信息要注意什么（只要简单提醒）。范围：只要澳大利亚的资料，近两年内；价格只要澳元；每条结论后面给出可以点开的链接。我们公司自己的数据我另外给你，请不要和网上查到的混在一起。";
const ASK_2 = "这是我们公司自己的三份文件：11 月客户回访、11 月项目记录和 11 月销售表。请另外写一块“我们自己的数据”，只用这三份文件里的内容，不要和网上查到的混在一起。注意：销售表里有一场已取消的活动，不算进完成的合同额。";
const ASK_4 = "我核对过了：这几条结论的页面没有写到，或币种不对，请删除（列出哪几条）。请重写成一页简报，分三块：我们自己的数据、网上查到并核实的（每条带链接）、没有查到或没有核实的。最后给阿凯一句建议，只能用前两块里有的内容。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "限定范围" },
  { text: "只要澳元" },
  { text: "数据分开写" },
  { text: "逐条点开链接" },
  { text: "三块简报" },
  { text: "Research", code: true }
];

function BriefPage() {
  return (
    <div className="brief-page">
      <p className="brief-title">给阿凯：电子签到值不值得买</p>
      <div className="bblock mint"><span>我们自己的数据</span><p>11 月合同额 A$75,500，两场客户提到签到慢</p></div>
      <div className="bblock sky"><span>网上查到并核实的</span><p>3 条，链接都点开核过</p></div>
      <div className="bblock sun"><span>没有查到或没有核实的</span><p>澳元价格</p></div>
      <p className="brief-advice"><b>建议</b><span>先用免费的扫码应用试一场，再决定花不花 A$1,850</span></p>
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
            <BriefPage />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一页简报<br />每句有出处</h1>
        <p className="lead cover-in">Claude 十几分钟交一份带链接的报告，链接要你自己点开核对。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Claude 网页版</b>Research 部分套餐、部分地区才有</p>
          <p><b>没有 Research</b>打开联网搜索，或让它列出该搜什么</p>
          <p><b>三份资料</b>11 月客户回访、项目记录、销售表</p>
        </div>
        <div className="cover-result-phone"><BriefPage /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：有链接，不等于有依据 ───────────── */

const FAILS = [
  { tone: "coral", head: "链接打不开", line: "看着像出处，找不到原文", mark: "✕", note: "标“打不开”" },
  { tone: "sunshine", head: "页面没写那句话", line: "链接能开，页面里没有这句", mark: "?", note: "标“没写”" },
  { tone: "sky", head: "价格是别国的", line: "美元的数，比不了澳元的 A$1,850", mark: "$", note: "币种不对，删" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="有链接，不等于有依据">
      <div className="stages">
        {FAILS.map((fail, i) => (
          <article key={fail.head} className={`stage-card ${fail.tone} ${lift(step, i, "flip")}`}>
            <span className="stage-no">{fail.mark}</span>
            <h3>{fail.head}</h3>
            <p>{fail.line}</p>
            <p className="stage-fix">{fail.note}</p>
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>今天练的是检查</b>
        <span>报告看起来再像样，每一条保留的结论，你都要自己点开看到原文</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：先写清问题，数据分开放 ───────────── */

const BLOCKS = [
  { tone: "mint", head: "我们自己的数据", text: "来自三份内部文件" },
  { tone: "sky", head: "网上查到并核实的", text: "每条带链接" },
  { tone: "sun", head: "没有查到或没有核实的", text: "没查到就写没查到" }
];
const CHECK_COLS = ["点开了吗", "页面真的写了吗", "币种和年份对吗", "保留还是删"];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="先写清问题，数据分开放" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">调研问题：电子签到要不要买</span>
          <ol className="q-list">
            <li>澳大利亚的活动公司用电子签到（扫码、平板）通常怎么做？</li>
            <li>这类工具价格大概在什么范围？A$1,850 一次性买断算不算合理？</li>
            <li>收集宾客姓名、邮箱要注意什么？只要简单提醒。</li>
          </ol>
          <p className="scope">
            <Highlighted text="范围：只要澳大利亚的资料，近两年内；价格只要澳元；来源要能点开看。" marks={["只要澳大利亚的资料，近两年内", "价格只要澳元", "来源要能点开看"]} on={step >= 0} />
          </p>
        </article>
        <div className="stack">
          <div className={`msg-card ${lift(step, 1, "flip")}`}>
            <span className="task-label">简报分三块</span>
            <ul className="blocks">
              {BLOCKS.map((b) => <li key={b.head} className={b.tone}><b>{b.head}</b><span>{b.text}</span></li>)}
            </ul>
          </div>
          <div className={`msg-card ${lift(step, 2, "flip")}`}>
            <span className="task-label">逐条点开链接，填这四格</span>
            <ul className="cols">
              {CHECK_COLS.map((c, i) => <li key={c}><i>{i + 1}</i>{c}</li>)}
            </ul>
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
          practiceId="usd-claim"
          question={inLang(
            "Research 交回一条价格结论，标的是美元，来自国外厂商的官网。你怎么处理？",
            "Research returns a price claim in US dollars from an overseas vendor's website. What do you do?"
          )}
          options={[
            { label: inLang("拿它和报价 A$1,850 比一比", "Compare it with the A$1,850 quote"), outcome: "wrong:compare" },
            { label: inLang("币种不对，比不了，删掉", "The currency is wrong and cannot be compared, so remove it"), outcome: "correct" },
            { label: inLang("有链接，就保留", "It has a link, so keep it"), outcome: "wrong:has-link" }
          ]}
          rightNote="对：币种不对，比不了，这一条删掉"
          retryNote="想一想：问题里写的是只要哪种币？"
        />
        <div className="chat-art rise">
          <span className="art-label">Research 交回的一条结论</span>
          <div className="claim-card">
            <dl>
              <div><dt>来源</dt><dd>国外厂商的官网</dd></div>
              <div><dt>价格标的币种</dt><dd>美元</dd></div>
              <div><dt>我们要比的</dt><dd>报价 A$1,850（澳元）</dd></div>
            </dl>
          </div>
          <p className="art-caption">链接是有的，能不能用，要你来判断</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：从问题到简报 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="从问题到一页简报" compact>
      <div className="demo-grid">
        <div className="stack">
          <article className={`ask-card ${lift(stage, 0)}`}>
            <span className="task-label">发给 Claude 的问题</span>
            <ul className="scope-chips">
              <li>只要澳大利亚</li><li>近两年内</li><li>价格只要澳元</li><li>每条带可点开的链接</li>
            </ul>
            <p>自己的数据我另外给你，不要混在一起。</p>
          </article>
          <article className={`own-card ${lift(stage, 1)}`}>
            <span className="task-label">我们自己的数据（只来自三份文件）</span>
            <ul>
              {OWN_DATA.map((line, i) => <li key={line} className={i === 3 ? "total" : ""}>{line}</li>)}
            </ul>
          </article>
        </div>
        <div className="stack">
          <article className={`claims-card ${lift(stage, 2)}`}>
            <span className="task-label">网上查到的 6 条结论，逐条点开</span>
            <ol className="claims">
              {CLAIMS.map((claim, i) => (
                <li key={i} className={claim.kind}>
                  <i>{i + 1}</i><span><b>{claim.src}</b>{claim.text}</span><em>{OUTCOME[claim.kind]}</em>
                </li>
              ))}
            </ol>
          </article>
          <article className={`gap-card ${lift(stage, 3)}`}>
            <span className="task-label">重写后，“没有核实的”一块</span>
            <p><b>澳元价格</b>没有可核实的公开价，所以不判断 A$1,850 是贵还是便宜</p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己做，对照四条 ───────────── */

const CHECKS = [
  { id: "question", text: "调研问题写明了范围、币种和年份，要求每条结论带能点开的链接" },
  { id: "owndata", text: "内部数据单独成一块，只来自三份文件，合同额是 A$75,500" },
  { id: "opened", text: "外部结论的链接你至少点开了 3 个，价格类看了币种" },
  { id: "brief", text: "撑不住的结论删掉了，简报分三块，没查到的写明白" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("brief-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给阿凯做一页有出处的简报" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在自己的 Claude 里发 ①，开启 Research</li>
            <li>报告回来，自己逐条点开链接，填核对表</li>
            <li>动手区：第一条消息已贴好三份内部文件，填上报告和核对表再发，它会单独写内部数据、删掉撑不住的、重写成三块</li>
          </ol>
          <TaskChecklist practiceId="brief-check" checks={CHECKS} />
          <ul className="file-chips" aria-label="今天的资料">
            {FILES.map((file) => <li key={file}>{file}</li>)}
          </ul>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的简报：自己的数据、核实的、没核实的，三块分开</p>
              <div className="paper">
                <h3>我们自己的数据</h3>
                <p>11 月完成 6 场，宾客 635 位，客户平均评分 4.3。签到被客户提到两次（E01、E06）。阿凯提议的电子签到：两台平板加扫码软件，一次性 A$1,850。11 月完成的合同额共 A$75,500（含 GST）。</p>
              </div>
              <div className="paper">
                <h3>没有查到或没有核实的</h3>
                <p>澳元价格范围：查到的软件价是美元，租平板要询价，所以不判断 A$1,850 是贵还是便宜。</p>
              </div>
              <div className="paper">
                <h3>给阿凯的建议</h3>
                <p>11 月至少有两场因签到慢被客户提到，先用 Humanitix 在一场免费活动上试扫码签到；好用，再请 1 到 2 家澳大利亚供应商报价，和 A$1,850 比。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段，开启 Research" text={ASK_1} compact />
              <CopyBox label="② 报告回来，把三份文件发给它，再发这一段" text={ASK_2} compact />
              <div className="check-form">
                <span className="task-label">③ 自己点开每个链接，填核对表（不用发给 Claude）</span>
                <ul className="cols">
                  {CHECK_COLS.map((c, i) => <li key={c}><i>{i + 1}</i>{c}</li>)}
                </ul>
              </div>
              <CopyBox label="④ 删掉撑不住的，再发这一段" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：撑不住的删掉，没查到就写没查到 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="撑不住的删掉，没查到就写没查到" tone="night" compact>
      <div className="src-row">
        <div className="left-col">
          <article className={`sentence-card gaps ${lift(step, 1)}`}>
            <h3>没有查到或没有核实的</h3>
            <ul>
              {GAPS.map((gap) => <li key={gap.head}><b>{gap.head}</b>{gap.text}</li>)}
            </ul>
          </article>
          <article className={`advice-card ${lift(step, 2)}`}>
            <span className="task-label">给阿凯的建议</span>
            <p>11 月至少有两场因签到慢被客户提到，先用 Humanitix 在一场免费活动上试扫码签到；好用，再请 1 到 2 家澳大利亚供应商报价，和 A$1,850 比。</p>
          </article>
        </div>
        <div className="cut-col">
          <article className={`cut-card keep ${lift(step, 0, "flip")}`}>
            <span className="cut-tag">保留 3 条</span>
            <span className="cut-was">都是 Humanitix 自己的页面</span>
            <p className="cut-fix">点开看到原文，<b>才算有依据</b></p>
          </article>
          <article className={`cut-card ${lift(step, 0, "flip")}`}>
            <span className="cut-tag">删除 2 条</span>
            <span className="cut-was"><s>300 美元一场、250 美元一场</s></span>
            <p className="cut-fix">比不了 A$1,850，<b>币种不对，删</b></p>
          </article>
          <article className={`cut-card ${lift(step, 0, "flip")}`}>
            <span className="cut-tag">删除 1 条</span>
            <span className="cut-was"><s>链接打不开</s></span>
            <p className="cut-fix">找不到原文，<b>标“打不开”，不替它猜</b></p>
          </article>
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>敢不敢交</b>每一句的来源你说得出来才留；有缺口的真话，比看着完整的假话有用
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
          <p className="carry"><b>下次直接用：</b>挑一个你工作里真要查的问题，限定范围、分开写自己的数据和网上的数据、逐条点开链接</p>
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
