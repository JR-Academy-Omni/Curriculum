import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 21 lesson text: the week's 10 tasks and the finished map) ───────────── */

/** The finished map, as the lesson's reference lists it: tier, who is responsible, whether the row was split or changed. */
type Task = { id: string; t: string; who: string; hot?: "split" };
const LANES: { tier: "A" | "B" | "C"; name: string; how: string; tasks: Task[] }[] = [
  { tier: "A", name: "交给 Claude", how: "我抽查", tasks: [
    { id: "1", t: "周末客户留言整理成表", who: "我" },
    { id: "8a", t: "电子签到对比一页", who: "我", hot: "split" }
  ] },
  { tier: "B", name: "Claude 起草", how: "我逐条审，我来发", tasks: [
    { id: "2", t: "核对 12 月 5 场有没有撞期", who: "我" },
    { id: "3", t: "周会记录和待办", who: "我" },
    { id: "4a", t: "20 日人手安排草稿", who: "我" },
    { id: "5a", t: "核对声海 11 月发票和报价", who: "我", hot: "split" },
    { id: "6", t: "年会座位表草稿", who: "阿凯" },
    { id: "7", t: "回复学生会会长", who: "Mia" },
    { id: "9", t: "换厅通知给陈会长", who: "我" },
    { id: "10", t: "周报", who: "我" }
  ] },
  { tier: "C", name: "我自己做或别人做", how: "Claude 只帮忙查资料", tasks: [
    { id: "4b", t: "请不请临时工、请谁", who: "林姐" },
    { id: "5b", t: "付款", who: "Grace", hot: "split" },
    { id: "8b", t: "买不买电子签到", who: "林姐", hot: "split" }
  ] }
];

const ASK_1 = "这是我这周要做的事（贴上清单）。先不要分工。请把每一件事用一行写清：要做什么、输入从哪来、做完交给谁。哪一条我写得含糊、你没法判断，单独列出来问我。";
const ASK_2 = "我用四个问题来决定一件事能不能交给你：1）可逆吗，做错了能撤回吗；2）风险，错了谁受影响、多严重；3）要人判断吗，要不要有人拍板或拿捏关系；4）谁负责，出了事找谁。请对每件事逐项写一句理由，不确定就写“不确定”。你只给意见，分工我来定。";
const ASK_3 = "清单里有没有哪一项其实是两件事捆在一起，里面有一步是不可撤回的（发出去、付款、删除、签字）？把这一步单独拆出来，前后两半各自按四个问题重新评一遍。";
const ASK_4 = "按我刚才的修改，出一张分工地图。每件事一行：事、档位（A 交给 Claude 我抽查 / B Claude 起草我逐条审、我来发 / C 我自己做或别人做）、可逆、风险、要人判断、谁负责（写人名）、我怎么检查。拆开的事分成两行。";

const FINISHED = [
  { k: "第 5 条拆成两件", v: "核对（5a）Claude 可以帮；付款（5b）是钱出去，不能撤回，归 Grace" },
  { k: "第 8 条拆成两件", v: "整理对比（8a）可以交；买不买（8b）是林姐拍板" },
  { k: "第 7 条定为 B", v: "客户正在不高兴，赔不赔、怎么说都要 Mia 拿主意：Claude 起草，Mia 改完她发" },
  { k: "规则", v: "只要有一个问题的答案是“不可撤回”或“要拍板”，这件事（或这一步）就不能是 A" }
];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "可逆吗" },
  { text: "风险多大" },
  { text: "要人拍板吗" },
  { text: "谁负责" },
  { text: "A B C 三档" },
  { text: "Delegation", code: true }
];

function MiniMap() {
  return (
    <div className="result-doc">
      <div className="doc-head"><b>我的分工地图</b><span>这一周 10 件事</span></div>
      <div className="mini-lanes">
        {LANES.map((lane) => (
          <div key={lane.tier} className={`mini-lane t-${lane.tier}`}>
            <b>{lane.tier}<small>{lane.name}</small></b>
            {lane.tasks.slice(0, lane.tier === "B" ? 4 : 2).map((task) => <span key={task.id}>{task.t}</span>)}
            {lane.tier === "B" && <em>……</em>}
          </div>
        ))}
      </div>
      <p className="doc-leak"><span>每件事</span>可逆、风险、要人判断、谁负责，各一句理由</p>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><MiniMap /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">这周的活，<br />哪些能交出去</h1>
        <p className="lead cover-in">按四个问题，把一周 10 件事分给 Claude 或自己。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 1)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>你的一周</b>8 到 10 件事，一行一件</p>
          <p><b>没有就用</b>运营协调这一周的 10 件事；不用上传文件</p>
        </div>
        <div className="cover-result-phone"><MiniMap /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：四个问题 ───────────── */

const FOUR = [
  { n: "1", t: "可逆吗", s: "做错了能撤回吗", tone: "mint" },
  { n: "2", t: "风险", s: "错了谁受影响、多严重", tone: "coral" },
  { n: "3", t: "要人判断吗", s: "要不要有人拍板、拿捏关系", tone: "sky" },
  { n: "4", t: "谁负责", s: "出了事找谁", tone: "sunshine" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="不是难不难，是四个问题">
      <div className="idea-row">
        <div className={`hard ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">以前的想法</span>
          <b><s>难不难</s></b>
          <p>难的自己做，简单的全交出去</p>
        </div>
        <div className="fourq">
          {FOUR.map((item) => (
            <article key={item.n} className={`q-card tone-${item.tone} rise`}>
              <i>{item.n}</i><h3>{item.t}</h3><p>{item.s}</p>
            </article>
          ))}
        </div>
      </div>
      <p className={`idea-foot ${show(step, 1)}`}>
        <b>简单的事也不行</b><span>发出去收不回来，照样不能放手</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · tiers：三档 ───────────── */

const TIERS = [
  { tier: "A", name: "交给 Claude", how: "我抽查", eg: "周末客户留言整理成表", why: "错了重做就行" },
  { tier: "B", name: "Claude 起草", how: "我逐条审，我来发", eg: "周会记录和待办", why: "谁认领什么，要人判断" },
  { tier: "C", name: "我自己做，或别人做", how: "Claude 只帮忙查资料", eg: "请不请临时工、请谁", why: "要林姐拍板" }
];

function TiersSlide() {
  const step = useStep("tiers");
  return (
    <Frame slideId="tiers" eyebrow="讲解" title="答完四问，放进三档">
      <div className="tiers">
        {TIERS.map((t) => (
          <article key={t.tier} className={`tier t-${t.tier} rise`}>
            <i>{t.tier}</i>
            <h3>{t.name}</h3>
            <p className="how">{t.how}</p>
            <div className="eg"><span>比如</span>{t.eg}<small>{t.why}</small></div>
          </article>
        ))}
      </div>
      <p className={`rule-bar ${lift(step, 1)}`}>
        <b>硬规矩</b>只要有一个答案是“不可撤回”或“要拍板”，这件事（或这一步）就不能是 A
      </p>
    </Frame>
  );
}

/* ───────────── 4 · split：一件事里夹着不可撤回的一步 ───────────── */

function SplitSlide() {
  const step = useStep("split");
  return (
    <Frame slideId="split" eyebrow="讲解" title="一件事，常常是两件事捆着" tone="night">
      <div className="bundle">
        <article className="task-whole rise">
          <span className="task-label">周四的事 · 第 8 条</span>
          <p>电子签到（A$1,850）买不买，林姐周五要答案：整理一页对比给她。</p>
        </article>
        <div className={`cut ${show(step, 0)}`}><i /><span>拆开，各评各的</span><i /></div>
        <div className="halves">
          <article className={`half t-A ${lift(step, 0, "flip")}`}>
            <b>整理一页对比</b><span className="tag-tier">A</span>
            <p>可逆，风险低，不要人判断</p>
          </article>
          <article className={`half t-C ${lift(step, 0, "flip")}`}>
            <b>买不买</b><span className="tag-tier">C</span>
            <p>一旦买了难退，要林姐拍板</p>
          </article>
        </div>
      </div>
      <p className="where-ext">
        <b>收不回来的一步</b>
        <span className="num-chips"><i>发出去</i><i>付款</i><i>删除</i><i>签字</i></span>
      </p>
    </Frame>
  );
}

/* ───────────── 5 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="split-invoice"
          question={inLang(
            "周三这一条，你准备怎么分？",
            "How would you split this Wednesday task?"
          )}
          options={[
            { label: inLang("整件交给 Claude，包括付款", "Hand the whole thing to Claude, payment included"), outcome: "wrong:all-in" },
            { label: inLang("整件自己做，Claude 不参与", "Do it all yourself, without Claude"), outcome: "wrong:all-mine" },
            { label: inLang("拆成核对和付款：核对让 Claude 帮，付款留给负责付款的人", "Split into checking and paying: Claude helps check, the person responsible pays"), outcome: "correct" }
          ]}
          rightNote="对：核对可以撤回，付款不能，要分开评"
          retryNote="想一想：哪一步发出去就收不回来？"
        />
        <div className="week-art rise">
          <span className="acct-label">运营协调这一周 · 周三</span>
          <p className="week-line"><b>5.</b>声海音响 11 月的发票来了：对着报价核对一遍，没问题就付款（Grace 说周五前要付）。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · demo：一张分工地图 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="一张分工地图" compact>
      <div className="demo-grid">
        <article className="one-task rise">
          <span className="task-label">第 7 条 · 回复学生会会长</span>
          <dl>
            <div><dt>可逆吗</dt><dd>发出去不可撤回</dd></div>
            <div><dt>风险</dt><dd>高：客户关系，赔不赔</dd></div>
            <div><dt>要人判断</dt><dd>要</dd></div>
            <div><dt>谁负责</dt><dd>Mia</dd></div>
          </dl>
          <p className="stamp-b"><i>B</i>Claude 起草，Mia 改完她发，我不发</p>
        </article>
        <div className="board">
          {LANES.map((lane) => (
            <section key={lane.tier} className={`lane t-${lane.tier} ${lift(stage, 1)}`}>
              <header><i>{lane.tier}</i><b>{lane.name}</b><small>{lane.how}</small></header>
              {lane.tasks.map((task) => (
                <div key={task.id} className={`chip ${task.hot && stage >= 2 ? "hot" : ""} ${task.id === "7" ? "me" : ""}`}>
                  <b>{task.id}</b><span>{task.t}</span><em>{task.who}</em>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <p className={`rule-bar ${lift(stage, 2)}`}><b>拆了两处</b>发票拆成核对和付款，签到拆成整理和买不买；“谁负责”只写人名</p>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "read", text: "它把清单读成每件事一行，含糊的单独问了你" },
  { id: "opinion", text: "它按四个问题给了理由，分工是你定的，不是它替你定的" },
  { id: "disagree", text: "你至少改了它一条，作业里写了为什么" },
  { id: "split", text: "藏着不可撤回动作的事拆成了两行，发信和付款不在 A" },
  { id: "owner", text: "“谁负责”每一行都是具体人名，不是 Claude" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("map-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给你的一周做分工地图" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>贴上你的清单，发 ①，先不分工</li>
            <li>发 ②，要四项理由，分工你来定</li>
            <li>自己对着四个问题，至少改它一条</li>
            <li>发 ③，找藏着不可撤回动作的事</li>
            <li>发 ④，出最后的地图</li>
          </ol>
          <TaskChecklist practiceId="map-check" checks={CHECKS} />
          <p className="save-tip">没有自己的一周，就用运营协调这一周的 10 件事。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的几处修改，每一处都有理由</p>
              <div className="paper">
                {FINISHED.map((row) => <p key={row.k}><b>{row.k}</b>{row.v}</p>)}
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先让它读懂清单，不分工" text={ASK_1} compact />
              <CopyBox label="② 给它四个问题，要理由" text={ASK_2} compact />
              <CopyBox label="③ 找捆在一起的事" text={ASK_3} compact />
              <CopyBox label="④ 出最后的分工地图" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify：三个坑 ───────────── */

const BANDS = [
  { wrong: "按“难不难”分", right: "按四个问题分", why: "简单的事一旦不可撤回，照样不能放手" },
  { wrong: "核对并付款当一件事", right: "拆成两半", why: "核对交给 Claude，付款留给 Grace" },
  { wrong: "让 Claude 替你定分工", right: "它给意见，档位你来定", why: "它不知道谁担责任，也不知道林姐的脾气" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的坑" tone="night" compact>
      <div className="bands">
        {BANDS.map((band, i) => (
          <article key={band.wrong} className={`band ${lift(step, i === 2 ? 1 : 0, "flip")}`}>
            <span className="b-wrong"><i>{i + 1}</i><s>{band.wrong}</s></span>
            <span className="b-arrow">→</span>
            <span className="b-right"><b>{band.right}</b><small>{band.why}</small></span>
          </article>
        ))}
      </div>
      <p className={`where-ext wrap-tip ${show(step, 1)}`}>
        <b>谁负责</b>这一栏只写人名：Claude 做事，担责任的永远是人
      </p>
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
          <p className="carry"><b>下次直接用：</b>下周一开工前，把清单按四个问题过一遍，每件事标 A、B 或 C，周五再回头看哪些标错了</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <TiersSlide key="tiers" />,
  <SplitSlide key="split" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
