import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 19 lesson text: three practice files, steps, finished record) ───────────── */

const FILE_NAMES = ["venue-quote-hall-b", "venue-quote-hall-a-draft", "supplier-contacts"];

/** The two quotes for the same event, as the practice files say. */
const QUOTES = [
  { id: "b", file: "venue-quote-hall-b", stamp: "最终版", date: "12 月 18 日发出", rows: [["场地", "B 厅"], ["场地费", "A$3,400（含 GST）"], ["桌数", "16 桌，共 160 位"], ["进场", "下午 2 点；音响下午 4 点"]], note: "这份取代 12 月 10 日的 A 厅草稿" },
  { id: "a", file: "venue-quote-hall-a-draft", stamp: "已作废", date: "12 月 10 日", rows: [["场地", "A 厅"], ["场地费", "A$2,900（含 GST）"], ["桌数", "15 桌，共 150 位"], ["进场", "下午 3 点"]], note: "A 厅空调要维修，酒店已改为 B 厅，这份不再使用" }
] as const;

const ASK_1 = "只在我 Drive 里“拾光练习”文件夹中查：海湾华人商会年会 12 月 23 日的场地费是多少、几点进场、几桌？请告诉我你读的是哪个文件，以及这份文件是哪天的。";
const ASK_2 = "你刚才引用的是哪一份文件？文件夹里有没有同一个活动的另一个版本？如果有，哪一份是最新的、哪一份已作废？请逐个说明依据。";
const ASK_3 = "我 Google Drive 里的“拾光练习”文件夹里现在有哪些文件？";

const RECORD_ROWS = [
  { k: "连接的服务和账号", v: "" },
  { k: "能看到的范围", v: "" },
  { k: "能替我做的动作", v: "" },
  { k: "动手前会不会先问我", v: "" }
];

const FINISHED = [
  { k: "连接的服务和账号", v: "Google Drive，练习用的个人账号，里面只有“拾光练习”文件夹" },
  { k: "能看到的范围", v: "这个账号能看到的全部文件。“只在拾光练习里找”是我提问时的要求，不是权限边界" },
  { k: "怎么收回", v: "连接器列表里点开 Google Drive 断开；断开后新开对话再问，它读不到" },
  { k: "答案和出处", v: "3,400 澳元（含 GST）；下午 2 点进场；16 桌，共 160 位。出自 venue-quote-hall-b，12 月 18 日最终版，我点开核对过" }
];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "Connectors" },
  { text: "账号权限" },
  { text: "哪个文件" },
  { text: "哪一版" },
  { text: "随时断开" },
  { text: "MCP", code: true }
];

function ResultDoc() {
  return (
    <div className="result-doc">
      <div className="doc-head"><b>Day 19 作业</b><span>连接器 · Google Drive</span></div>
      <div className="doc-block">
        <span className="doc-label">它的回答</span>
        <div className="doc-answers">
          <div><i>场地费</i><b>A$3,400</b><em>含 GST</em></div>
          <div><i>进场</i><b>下午 2 点</b><em>音响 4 点</em></div>
          <div><i>桌数</i><b>16 桌</b><em>共 160 位</em></div>
        </div>
        <p className="doc-source"><span>出处</span>venue-quote-hall-b · 12 月 18 日 · 最终版</p>
      </div>
      <div className="doc-block">
        <span className="doc-label">它能看到什么、能做什么、怎么收回</span>
        <ul className="doc-record">
          <li><i>范围</i>整个 Google 账号，不只是一个文件夹</li>
          <li><i>动作</i>照连接器页面和授权页抄下来</li>
          <li><i>收回</i>在连接器列表里断开，再问一句确认</li>
        </ul>
      </div>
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
        <h1 className="hero-title cover-in">让 Claude<br />去网盘里找文件</h1>
        <p className="lead cover-in">接上 Google Drive，它自己搜、自己读。你要管好它能看到什么。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>个人 Google 账号</b>不用公司账号；只放三份练习文件</p>
          <p><b>连不上</b>从今天的资料复制三份文件的全文，贴进对话里，检查照做</p>
        </div>
        <div className="cover-result-phone"><ResultDoc /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：你递给它 / 它自己去翻 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="连接器：它自己去你的网盘里翻">
      <div className="duo">
        <article className={`duo-card plain ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">以前：你递给它</span>
          <div className="flow">
            <div className="file-stack">
              {FILE_NAMES.map((name) => <span key={name} className="file-chip">{name}</span>)}
              <small>你递过去的 3 份</small>
            </div>
            <span className="arrow">→</span>
            <span className="who-pill">Claude</span>
          </div>
          <p className="duo-note">它只看得到你递的那几份</p>
        </article>
        <article className={`duo-card open ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">接上连接器：它自己去翻</span>
          <div className="flow">
            <span className="who-pill">Claude</span>
            <span className="arrow">→</span>
            <div className="drive-tray">
              <b>你的 Google Drive</b>
              {[70, 92, 58, 80, 66].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}
              <small>搜索 · 读取</small>
            </div>
          </div>
          <p className="duo-note">它自己搜、自己读，按你账号的权限</p>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 1)}`}>
        <b>用你的账号开门</b>
        <span>门后有什么，它都可能找到</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · scope：范围是整个账号 ───────────── */

const ASKS3 = [
  { n: "1", t: "它能看到什么", s: "照连接器页面和授权页抄" },
  { n: "2", t: "它能替我做什么", s: "照页面抄，动手前会不会先问你也看清" },
  { n: "3", t: "我怎么收回", s: "亲眼找到断开的位置" }
];

function ScopeSlide() {
  const step = useStep("scope");
  return (
    <Frame slideId="scope" eyebrow="讲解" title="范围是整个账号，不是一个文件夹" tone="night">
      <div className="scope-row">
        <div className="scope-left">
          <div className="acct rise">
            <span className="acct-label">你的 Google 账号能看到的一切</span>
            <div className="acct-bars">
              {[44, 70, 56, 82, 38, 64, 76, 50, 60, 88, 46, 72, 58, 36, 80, 52, 66, 74].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}
            </div>
            <div className="acct-inner">
              <b>拾光练习</b>
              {FILE_NAMES.map((name) => <span key={name}>{name}</span>)}
            </div>
          </div>
          <p className={`fence-note ${lift(step, 1)}`}>
            <b>“只在拾光练习里找”</b>是你提问时的一句要求，不是权限边界
          </p>
        </div>
        <div className="ask3">
          <span className={`task-label ${show(step, 1)}`}>接任何连接器之前，先问三件事</span>
          {ASKS3.map((item, i) => (
            <article key={item.n} className={`ask-card ${lift(step, 1, "flip")}`} style={{ animationDelay: `${i * 0.1}s` }}>
              <i>{item.n}</i><div><b>{item.t}</b><span>{item.s}</span></div>
            </article>
          ))}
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
          practiceId="account-reach"
          question={inLang(
            "你让 Claude 只在“拾光练习”里找。账号里另一个文件夹还有一份文件。它读得到那份吗？",
            "You told Claude to search only “Shiguang practice”. Another folder in the account holds one more file. Can it read that file?"
          )}
          options={[
            { label: inLang("读不到：你已经让它只在“拾光练习”里找", "No: you told it to search only “Shiguang practice”"), outcome: "wrong:fence" },
            { label: inLang("有可能读到：文件夹外的文件也在这个账号里", "It might: files outside the folder are in the same account"), outcome: "correct" },
            { label: inLang("读不到：连接器只认提问里写的文件夹名", "No: the connector only goes by the folder name in your question"), outcome: "wrong:name-only" }
          ]}
          rightNote="对：它按账号的权限读，不按你提问里的措辞"
          retryNote="想一想：它是拿你的什么去开门的？"
        />
        <div className="acct-art rise">
          <span className="acct-label">你的 Google 账号</span>
          <div className="folder-row">
            <div className="folder on"><b>拾光练习</b><span>三份文件</span></div>
            <div className="folder"><b>另一个文件夹</b><span>一份别的文件</span></div>
          </div>
          <div className="bubble you"><span className="who">你发出去的</span>只在拾光练习文件夹里找……</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const DEMO_STEPS = [
  { t: "建“拾光练习”，放进三份文档", at: 0 },
  { t: "连接 Google Drive，读授权页，抄权限", at: 0 },
  { t: "提问：数字，加文件名和日期", at: 1 },
  { t: "追问：有没有别的版本，哪份最新", at: 1 },
  { t: "点开出处核对，断开，新开对话再问", at: 2 }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  const active = stage === 0 ? [0, 1] : stage === 1 ? [2, 3] : [4];
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="从连接到收回，走一遍" compact>
      <div className="demo-row">
        <ol className="path">
          {DEMO_STEPS.map((item, i) => (
            <li key={item.t} className={`${active.includes(i) ? "now" : ""} ${i < active[0] ? "done" : ""}`}><i>{i + 1}</i><span>{item.t}</span></li>
          ))}
        </ol>
        <div className="demo-right">
          {stage === 0 ? (
            <div className="record-form rise">
              <span className="task-label">作业里先写这四行：照连接器页面和授权页抄</span>
              {RECORD_ROWS.map((row) => <div key={row.k} className="rec-row"><b>{row.k}</b><span /></div>)}
            </div>
          ) : (
            <>
              <div className="ask-line rise"><span className="who">你问</span>{ASK_1}</div>
              <div className="quotes">
                {QUOTES.map((q) => (
                  <article key={q.id} className={`quote ${q.id === "b" ? "final" : "old"} ${lift(stage, 1, "flip")}`}>
                    <div className="quote-top"><span className="quote-file">{q.file}</span><span className="stamp">{q.stamp}</span></div>
                    <span className="quote-date">{q.date}</span>
                    <dl>{q.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                    <p>{q.note}</p>
                  </article>
                ))}
              </div>
              <p className={`verdict-strip ${show(stage, 2)}`}><b>最后要对上</b>3,400 澳元 · 下午 2 点 · 16 桌，出自 B 厅最终版</p>
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "scope", text: "记录里四行权限都填了，范围写的是整个账号" },
  { id: "source", text: "答案有文件名和日期，引用的都是“拾光练习”里的文件" },
  { id: "version", text: "最后采用 A$3,400、下午 2 点、16 桌，旧版本指出已作废" },
  { id: "revoke", text: "记录里写了在哪个页面断开、断开后再问的结果" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("drive-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="接上你的练习 Drive，找一次文件" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>自己的 Claude：建“拾光练习”，连接 Google Drive，读完授权页再点允许，抄下四行权限</li>
            <li>在那边发 ①②，点开两份文件核对；用完断开，新开对话发 ③</li>
            <li>动手区：第一条消息已贴好三份文件，填上你抄的权限和断开位置，发出去</li>
            <li>对照左边四条，核对文件名、日期和版本</li>
          </ol>
          <TaskChecklist practiceId="drive-check" checks={CHECKS} />
          <p className="save-tip">连不上也照样做动手区，记录第一行写“未使用连接器”。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的记录，权限照页面抄，答案带着出处</p>
              <div className="paper">
                {FINISHED.map((row) => <p key={row.k}><b>{row.k}</b>{row.v}</p>)}
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一句：只在练习文件夹里找" text={ASK_1} compact />
              <CopyBox label="② 它回答后，追问版本" text={ASK_2} compact />
              <CopyBox label="③ 断开连接后，在新对话里问" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的坑" tone="night" compact>
      <div className="pits">
        <article className={`pit ${lift(step, 0, "flip")}`}>
          <span className="pit-no">坑 1</span>
          <h3>一路点“允许”</h3>
          <div className="lines" aria-hidden><i /><i /><i /><i /></div>
          <p>授权页每一行，都是你交出去的东西。</p>
          <p className="pit-fix"><b>读完再点</b>，权限抄进作业</p>
        </article>
        <article className={`pit ${lift(step, 0, "flip")}`}>
          <span className="pit-no">坑 2</span>
          <h3>以为文件夹是围栏</h3>
          <div className="rings" aria-hidden><i /><b /></div>
          <p>它按账号的权限读，账号看得到的都可能搜到。</p>
          <p className="pit-fix"><b>不想让它碰的资料</b>，别放在接上的账号里</p>
        </article>
        <article className={`pit ${lift(step, 1, "flip")}`}>
          <span className="pit-no">坑 3</span>
          <h3>不问哪一版就用</h3>
          <div className="versions" aria-hidden>
            <span className="v old"><s>A$2,900 · 15 桌</s><em>A 厅草稿，已作废</em></span>
            <span className="v new">A$3,400 · 16 桌<em>B 厅最终版</em></span>
          </div>
          <p>同一个活动常有新旧两版。</p>
          <p className="pit-fix"><b>每次让它说文件名和日期</b>，再点开出处核对</p>
        </article>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 1)}`}>
        <b>用完就断开</b>下次要用，再连一次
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
          <p className="carry"><b>下次直接用：</b>想接工作账号，先问清公司管理员的规定</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ScopeSlide key="scope" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
