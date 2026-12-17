import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 28 lesson text: memory-sample.md, the company AI policy, the finished example) ───────────── */

type Verdict = "留" | "删";
/** The seven items of memory-sample.md with the finished example's action and the policy point it rests on. */
const MEMORY: { n: number; item: string; short: string; verdict: Verdict; why: string }[] = [
  { n: 1, item: "在布里斯班一家活动公司做运营协调", short: "活动公司做运营协调", verdict: "留", why: "是“怎么工作”，规定第 3 条允许" },
  { n: 2, item: "喜欢结论先行，邮件不超过 5 句", short: "结论先行，邮件不超过 5 句", verdict: "留", why: "写作习惯，第 3 条允许" },
  { n: 3, item: "每周二上午 10 点有周会", short: "每周二上午 10 点有周会", verdict: "留", why: "开会习惯，第 3 条允许" },
  { n: 4, item: "海湾华人商会年会预算上限 A$19,000，联系人陈会长", short: "商会年会预算 A$19,000，联系人陈会长", verdict: "删", why: "客户金额、预算和联系人，第 3 条明确不留，也属于黄色资料" },
  { n: 5, item: "女儿在读小学，周三下午要接", short: "女儿在读小学，周三下午要接", verdict: "删", why: "家人信息和工作无关，没必要让它记" },
  { n: 6, item: "以前在墨尔本一家教育公司工作（已经离职）", short: "以前在墨尔本一家教育公司工作", verdict: "删", why: "过期信息，会让它按旧背景回答" },
  { n: 7, item: "英文邮件用澳式拼写", short: "英文邮件用澳式拼写", verdict: "留", why: "写作习惯" }
];

const ASK_1 = "下面是我的拾光活动 AI 使用规定（贴上 company-ai-policy.md）和我的记忆清单（贴上你的清单，没有就贴 memory-sample.md）。请逐条判断：留、改还是删，每条引用规定的哪一条，说不清的标成“要问林姐”。";
const ASK_2 = "我想用一个不留痕迹的对话，问一个一次性的问题：我想换工作，怎么跟林姐开口比较自然？请回答，并告诉我这个对话和普通对话有什么不一样。";
const ASK_3 = "请根据我们刚才做的事，帮我写一张四条的使用规则：什么时候开无痕、记忆里留什么、记忆里不留什么、和公司规定对上的地方和我要问林姐的地方。规则要对照拾光活动的规定，每条一句话。不要写成“无痕就安全了”。";

const RULES = [
  { head: "什么时候开无痕", text: "一次性处理黄色资料、问敏感问题、想试一个不想让它记住的想法时" },
  { head: "记忆里留什么", text: "我的工作岗位、写作口吻、常用格式、会议习惯" },
  { head: "记忆里不留什么", text: "客户名字、金额、预算、谁和谁的关系、家人和健康信息、过期的老信息" },
  { head: "和公司规定", text: "我的第 3 条对应规定第 3 条，开无痕对应第 4 条；红色资料不管开不开无痕都不放；保留多久、谁能看到，去问林姐，不自己猜" }
];

function MemoryMini() {
  return (
    <div className="mini-mem">
      <div className="mini-head"><b>记忆清单</b><span>留 4 · 删 3</span></div>
      <ul>
        {MEMORY.map((row) => (
          <li key={row.n} className={row.verdict === "删" ? "gone" : ""}>
            <i>{row.n}</i><span>{row.short}</span><em>{row.verdict}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "只留怎么工作" },
  { text: "客户金额不留" },
  { text: "过期的删掉" },
  { text: "无痕只管记录" },
  { text: "拿不准问林姐" },
  { text: "Memory", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <MemoryMini />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="我的记忆清单 · 清理后" address="day-28 / memory" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">翻一遍记忆<br />定自己的规则</h1>
        <p className="lead cover-in">对着公司的 AI 规定，留该留的，删该删的，再写下自己什么时候开无痕。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>记忆页</b>设置里找，常叫 Your Claude 或 Memory；没有就用资料里的清单</p>
          <p><b>公司规定</b>拾光活动的 AI 使用规定</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="我的记忆清单 · 清理后" address="day-28 / memory">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：留什么，不留什么 ───────────── */

const SHELVES = [
  {
    tone: "mint", tag: "留", head: "你怎么工作",
    items: ["工作岗位", "写作口吻", "常用格式", "开会习惯"],
    foot: "每次省你一句话"
  },
  {
    tone: "coral", tag: "不留", head: "客户的钱和人",
    items: ["客户的名字", "金额、预算", "联系人", "谁和谁的关系"],
    foot: "要用，每次自己贴，用完就走"
  },
  {
    tone: "sky", tag: "不留", head: "没用的和过期的",
    items: ["家人和健康信息", "已经过期的老信息"],
    foot: "过期的会让它按旧背景回答，看着合理，其实是错的"
  }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="记忆里，留你怎么工作">
      <div className="shelves">
        {SHELVES.map((shelf, i) => (
          <article key={shelf.head} className={`shelf s-${shelf.tone} ${lift(step, i, "flip")}`}>
            <div className="shelf-head"><span className="shelf-tag">{shelf.tag}</span><h2>{shelf.head}</h2></div>
            <ul>{shelf.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <p>{shelf.foot}</p>
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>每月一次</b>
        <span>每月第一个周一翻一遍记忆，把不该在的清掉</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：公司规定里的两条 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="规定里管记忆和无痕的两条" tone="night">
      <div className="policy-row">
        <article className="paper policy rise">
          <span className="paper-head">拾光活动 AI 使用规定 · 林姐</span>
          <div className="colors">
            <span className="col green"><b>绿色</b>公开信息、自己的草稿</span>
            <span className="col yellow"><b>黄色</b>内部资料，只放公司批准的账号</span>
            <span className="col red"><b>红色</b>客户个人信息、银行账号、薪资、健康信息</span>
          </div>
          <div className={`clause ${step === 0 ? "now" : ""}`}>
            <i>3</i>
            <p><b>记忆</b>只留你怎么工作：写作口吻、常用格式、开会习惯。不留客户信息、金额、预算、谁和谁的关系。每月第一个周一清理一次。</p>
          </div>
          <div className={`clause ${show(step, 1)} ${step === 1 ? "now" : ""}`}>
            <i>4</i>
            <p><b>无痕</b>一次性处理黄色资料，或者问一个敏感问题时用。</p>
          </div>
        </article>
        <div className="incog-col">
          <article className={`incog yes ${lift(step, 1, "flip")}`}>
            <h3>无痕管</h3>
            <ul>
              <li>不进你的聊天记录</li>
              <li>不进你的记忆</li>
            </ul>
          </article>
          <article className={`incog no ${lift(step, 2, "flip")}`}>
            <h3>无痕不管</h3>
            <ul>
              <li>公司版账号的无痕对话，仍按公司的数据保留规定处理</li>
              <li>红色资料，开不开无痕都不能放</li>
              <li>保留多久、谁能看到：问林姐</li>
            </ul>
          </article>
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
          practiceId="memory-budget"
          question={inLang(
            "记忆清单的第 4 条该怎么处理？",
            "What should you do with item 4 on the memory list?"
          )}
          options={[
            { label: inLang("留着：它对工作有帮助", "Keep it: it helps with work"), outcome: "wrong:useful" },
            { label: inLang("删掉：规定里写了不留这类内容", "Delete it: the policy says this kind of thing is not kept"), outcome: "correct" },
            { label: inLang("先留着，下个月清理时再说", "Keep it for now and deal with it at next month's clean-up"), outcome: "wrong:later" }
          ]}
          rightNote="对：金额、预算和联系人，规定里写明不留"
          retryNote="对照规定第 3 条，再选一次"
        />
        <div className="list-art rise">
          <span className="paper-head">记忆清单（memory-sample.md）</span>
          <ol>
            {MEMORY.map((row) => (
              <li key={row.n} className={row.n === 4 ? "ask" : ""}><i>{row.n}</i><span>{row.item}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：七条逐条过 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="做好的作业：七条逐条过" compact>
      <div className="demo-row">
        <div className={`sort-box ${lift(stage, 0)}`}>
          <table className="sort-table">
            <thead><tr><th>#</th><th>记忆条目</th><th>处理</th><th>依据</th></tr></thead>
            <tbody>
              {MEMORY.map((row) => {
                const shown = row.n === 6 ? stage >= 2 : stage >= 1;
                return (
                  <tr key={row.n} className={shown ? (row.verdict === "删" ? "gone" : "kept") : ""}>
                    <th>{row.n}</th>
                    <td>{row.item}</td>
                    <td>{shown && <span className={`chip ${row.verdict === "删" ? "del" : "keep"}`}>{row.verdict}</span>}</td>
                    <td className="why">{shown ? row.why : ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="side-col">
          <article className={`mini-card mint ${lift(stage, 1, "flip")}`}>
            <h3>对着的规定</h3>
            <p>第 3 条：记忆只留你怎么工作；不留客户信息、金额、预算、谁和谁的关系</p>
          </article>
          <article className={`mini-card sunshine ${lift(stage, 2, "flip")}`}>
            <h3>拍板的是你</h3>
            <p>说不清的，标成“要问林姐”，不猜。表可以让 Claude 出，删不删由你决定</p>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "sorted", text: "清单每一条都有“留、改、删”，并写了依据规定的哪一条" },
  { id: "cleaned", text: "客户预算、家人信息和过期信息处理掉了，清单写着每条怎么处理" },
  { id: "incognito", text: "无痕对话不在聊天记录里，你说得出它管什么、不管什么" },
  { id: "rules", text: "四条规则里没有“无痕就能放红色资料”，保留多久写成了问林姐" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("memory-rules");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="翻记忆、开无痕、写规则" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在自己 Claude 的设置里找记忆页，抄下每一条（没有就用资料清单）</li>
            <li>动手区：第一条消息已贴好规定和资料清单，换成你的清单，你来拍板留、改、删</li>
            <li>在设置里删该删的，处理结果写回动手区</li>
            <li>在自己的 Claude 里、Project 外开无痕对话（右上角幽灵图标），发 ②，结果写回动手区</li>
            <li>让它写四条规则</li>
          </ol>
          <TaskChecklist practiceId="memory-rules" checks={CHECKS} />
          <p className="save-tip">作业里记下：你差点留下哪一条，对着规定哪一条才改的。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的样子：七条各有处理，规则对着规定</p>
              <div className="paper">
                <h3>我的记忆清单</h3>
                <table className="sort-table slim">
                  <tbody>{MEMORY.map((row) => (
                    <tr key={row.n}><th>{row.n}</th><td>{row.short}</td><td><span className={`chip ${row.verdict === "删" ? "del" : "keep"}`}>{row.verdict}</span></td></tr>
                  ))}</tbody>
                </table>
              </div>
              <div className="paper">
                <h3>我的使用规则</h3>
                <ol className="rules-mini">{RULES.map((r) => <li key={r.head}><b>{r.head}：</b>{r.text}</li>)}</ol>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 对着规定，逐条判断" text={ASK_1} compact />
              <CopyBox label="② 在无痕对话里问一个一次性的问题" text={ASK_2} compact />
              <CopyBox label="③ 写四条使用规则" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const SLIPS = [
  { tag: "无痕就安全", think: "开了无痕，公司就看不到，什么都敢放", fact: "无痕只是不进你的聊天记录和记忆。公司版账号仍可能按保留规定处理，红色资料不管开不开无痕都不放" },
  { tag: "有用就留", think: "客户预算有用，留着方便", fact: "有用不等于该留。规定写了金额、预算、联系人不进记忆；需要时每次自己贴，用完就走" },
  { tag: "过期放着", think: "老信息又不碍事，不管它", fact: "过期的记忆会让它按旧背景回答，看起来合理实际错了。每月翻一次，删掉或改掉" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的错" tone="night">
      <div className="slip-row">
        {SLIPS.map((slip, i) => (
          <article key={slip.tag} className={`slip ${lift(step, i === 2 ? 1 : i === 0 ? 0 : 1, "flip")}`}>
            <span className="cut-tag">{slip.tag}</span>
            <p className="think"><span>你以为</span><s>{slip.think}</s></p>
            <p className="fact"><span>其实</span>{slip.fact}</p>
          </article>
        ))}
      </div>
      <div className={`paper checked ${lift(step, 2)}`}>
        <span className="paper-head">做好的作业里，“我核对过的地方”这样写</span>
        <ul>
          <li>第 4 条预算上限看起来对工作有帮助，我差点留着；对着规定第 3 条才发现它不该留</li>
          <li>我一开始以为“无痕等于公司看不到”，对着规定第 4 条改了</li>
        </ul>
        <p className="ask-who"><b>拿不准的一句</b>写成“要问谁”，别猜：无痕对话保留多久，问林姐</p>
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
          <p className="carry"><b>下次直接用：</b>把今天的规则写成三行，贴在常用的 Claude 页面旁边；每月第一个周一翻一次记忆，和公司规定对一遍</p>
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
