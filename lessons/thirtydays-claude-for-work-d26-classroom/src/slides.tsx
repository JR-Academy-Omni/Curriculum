import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 26 lesson text: client-list-raw.csv and its finished version) ───────────── */

/** The clean list and the key table, as the lesson's finished example has them (C1 … C7 follow E01 … E07). */
const CLEAN = [
  { code: "C1", kind: "社团", range: "1.5 万以上", note: "有素食需求" },
  { code: "C2", kind: "企业", range: "7 千以下", note: "无" },
  { code: "C3", kind: "个人", range: "7 千到 1.5 万", note: "场地有设施要求" },
  { code: "C4", kind: "社团", range: "7 千到 1.5 万", note: "对接人将更换" },
  { code: "C5", kind: "社团", range: "7 千以下", note: "已取消" },
  { code: "C6", kind: "企业", range: "1.5 万以上", note: "对接人将更换" },
  { code: "C7", kind: "个人", range: "7 千以下", note: "有餐饮要求" }
];

/** Two notes from the raw file's 备注 column (the parts to take out are marked), and what they become. */
const NOTES: { id: string; raw: { t: string; m?: boolean }[]; marks: string[]; now: string }[] = [
  { id: "E02", raw: [{ t: "罗女士的女儿在读大学想找兼职", m: true }, { t: "；罗女士私人手机 " }, { t: "0400 000 112", m: true }, { t: " 更好找" }], marks: ["家人的情况", "私人手机号"], now: "无" },
  { id: "E04", raw: [{ t: "方同学 " }, { t: "21 岁，毕业后回国", m: true }, { t: "，之后联系他的学弟小林 " }, { t: "0400 000 114", m: true }], marks: ["年龄和去向", "别人的手机号"], now: "对接人将更换" }
];

const NEVER = [
  { what: "证件号、护照、驾照", why: "丢了就是身份被冒用", how: "删掉，需要时自己手查" },
  { what: "银行账号、BSB、卡号", why: "直接关系到钱", how: "删掉，退款自己在银行里操作" },
  { what: "密码、验证码、API 密钥", why: "一旦进对话就算泄露", how: "永远不贴" }
];

const ASK_2 = "我要把一张客户名单交给你整理，但里面有隐私。这是它的表头：编号、客户、联系人、手机、邮箱、证件号、银行账号、合同额、备注。请逐列告诉我：删掉、换成代号、改成区间，还是可以保留，并说一句理由。再提醒我备注这种自由文字列有什么风险。";
const ASK_3 = "这是名单原件（贴上 client-list-raw.csv）。请按刚才的规则处理：删掉联系方式、证件号、银行账号，编号列也删掉；客户换成代号 C1 到 C7，同一个客户全表只用一个代号；合同额改成“7 千以下 / 7 千到 1.5 万 / 1.5 万以上”；备注里的个人信息改成一句需求，手机邮箱全部去掉。客户类型只写社团、企业、个人、学生组织。最后把代号对照表单独放在最后，标明“这张表不要贴回对话”。";
const ASK_4 = "这是一份已经脱敏的客户名单。请你当一个想认出客户的人：从类型、金额区间和备注里，有没有哪一行还能让人猜出是谁或者联系到谁？逐行说，并说明理由。";
const ASK_5 = "我在一家 6 人的活动策划公司做运营协调，平时会用到客户资料、报价、合同、供应商价格。请帮我列一张“绝不上传”清单，每一项写清：是什么、为什么不行、不能上传时我可以怎么做。只写日常能执行的做法，不要吓唬我。";

function CleanTable({ small }: { small?: boolean }) {
  return (
    <table className={`tbl${small ? " small" : ""}`}>
      <thead><tr><th>代号</th><th>类型</th><th>合同额区间</th><th>备注</th></tr></thead>
      <tbody>
        {CLEAN.map((row) => <tr key={row.code}><td><b className="code">{row.code}</b></td><td>{row.kind}</td><td>{row.range}</td><td>{row.note}</td></tr>)}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "删掉" },
  { text: "换代号" },
  { text: "改成区间" },
  { text: "备注逐句读" },
  { text: "对照表自己留" },
  { text: "绝不上传" }
];

function CleanCard({ small }: { small?: boolean }) {
  return (
    <div className="doc">
      <span className="doc-tag">脱敏后的客户名单</span>
      <CleanTable small={small} />
      <p className="doc-note">只剩代号、类型和区间，排活动够用，看不出是谁。</p>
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
          <div className={`cover-doc float ${step >= 1 ? "lit" : ""}`}><CleanCard /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先脱敏，<br />再交给 AI</h1>
        <p className="lead cover-in">拿掉能认出人的部分，名单照样能用。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>客户名单原件</b>有姓名、电话、邮箱、证件号、银行账号</p>
          <p><b>真工作里</b>先在自己的电脑上删列、查找替换，再进对话</p>
        </div>
        <div className="cover-doc-phone"><CleanCard small /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：四种处理办法 ───────────── */

const WAYS = [
  { tone: "coral", name: "删掉", cols: "手机 · 邮箱 · 联系人 · 证件号 · 银行账号 · 编号", demo: "能直接联系到人，或能对回销售表的，全部删" },
  { tone: "sky", name: "换代号", cols: "客户", demo: "南岸华人商会  →  C1", extra: "同一个客户全表一个代号；谁是 C1，另做一张对照表，只放自己电脑里" },
  { tone: "mint", name: "改成区间", cols: "合同额", demo: "18,700  →  1.5 万以上", extra: "7 千以下 / 7 千到 1.5 万 / 1.5 万以上" },
  { tone: "sun", name: "可以留", cols: "类型", demo: "社团 · 企业 · 个人", extra: "只写大类，不写具体是谁" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const at = [0, 1, 2, 2];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="拿掉能认出人的部分，办法只有四种">
      <div className="ways">
        {WAYS.map((way, i) => (
          <article key={way.name} className={`way way-${way.tone} ${lift(step, at[i], "flip")}`}>
            <span className="way-name">{way.name}</span>
            <p className="way-cols">{way.cols}</p>
            <p className="way-demo">{way.demo}</p>
            {way.extra && <p className="way-extra">{way.extra}</p>}
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · notes：备注是最大的坑 ───────────── */

function NotesSlide() {
  const step = useStep("notes");
  return (
    <Frame slideId="notes" eyebrow="讲解" title="最大的坑，是备注这一列" tone="night">
      <div className="notes-grid">
        {NOTES.map((note, i) => (
          <article key={note.id} className={`note-row ${lift(step, i, "rise")}`}>
            <div className="note-raw">
              <span className="task-label">名单里的备注 · {note.id}</span>
              <p>
                {note.raw.map((part, j) => (part.m ? <mark key={j}>{part.t}</mark> : <span key={j}>{part.t}</span>))}
              </p>
              <ul className="note-marks">{note.marks.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
            <span className="note-arrow" aria-hidden>→</span>
            <div className="note-new">
              <span className="task-label">改成</span>
              <p>{note.now}</p>
            </div>
          </article>
        ))}
      </div>
      <p className={`where-ext ${show(step, 2)}`}><b>备注、说明、邮件正文</b>逐句读；再搜“04”“@”和常见姓氏复查。另外五条，你自己找</p>
    </Frame>
  );
}

/* ───────────── 4 · list：绝不上传清单 ───────────── */

function ListSlide() {
  const step = useStep("list");
  return (
    <Frame slideId="list" eyebrow="讲解" title="再写一张“绝不上传”清单">
      <div className="never">
        <table className="tbl big">
          <thead><tr><th>东西</th><th>为什么</th><th>不上传时我怎么办</th></tr></thead>
          <tbody>
            {NEVER.map((row, i) => (
              <tr key={row.what} className={`${lift(step, 0)}`}><td><b>{row.what}</b></td><td>{row.why}</td><td>{row.how}</td></tr>
            ))}
            <tr className={`mine ${lift(step, 1)}`}><td>你自己的一项……</td><td>……</td><td>五分钟内，在自己电脑上能做完</td></tr>
          </tbody>
        </table>
        <p className={`where-ext wrap-tip ${show(step, 1)}`}><b>每一项都写办法</b>只写“不能传”没用，要写不传的时候你怎么办</p>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="where-hides"
          question={inLang(
            "小林删掉了手机、邮箱、联系人、证件号、银行账号 5 列。剩下的 4 列里，哪一列最可能还藏着手机号和邮箱？",
            "Lin deleted the phone, email, contact, ID and bank account columns. Of the 4 columns left, which is most likely to still hide a phone number or email?"
          )}
          options={[
            { label: inLang("合同额", "Contract amount"), outcome: "wrong:amount" },
            { label: inLang("备注", "Notes"), outcome: "correct" },
            { label: inLang("编号", "ID"), outcome: "wrong:id" }
          ]}
          rightNote="对：备注是自由写字的地方，信息最爱藏在里面"
          retryNote="想一想：哪一列能让人随便写话？"
        />
        <div className="chat-art rise">
          <article className="log-card">
            <span className="task-label">删完以后，还剩 4 列</span>
            <div className="left-cols">
              {["编号", "客户", "合同额", "备注"].map((name) => <span key={name} className="col-chip">{name}</span>)}
            </div>
            <div className="ghost-rows" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => <div key={i}><i /><i /><i /><i /></div>)}
            </div>
          </article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · demo：新开一个对话，当“想认出客户的人” ───────────── */

/** What a fresh chat, asked to play someone trying to recognise clients, pointed at, and what the list became. */
const FINDS = [
  { at: 0, who: "C1", said: "风险最高：备注里“发票由联络人单独接收”，这种安排少见，经手的人一看就知道是谁" },
  { at: 1, who: "C3 和 C7", said: "“无台阶通道”和“过敏”，会让人猜到健康情况" },
  { at: 2, who: "C5", said: "“已取消、定金已退”，是一件认得出来的事" }
];
const FIXES = [
  { at: 0, code: "C1", was: "发票由联络人单独接收", now: "删掉这一句" },
  { at: 1, code: "C3", was: "无台阶通道", now: "场地有设施要求" },
  { at: 1, code: "C7", was: "过敏", now: "有餐饮要求" },
  { at: 2, code: "C5", was: "已取消、定金已退", now: "已取消" },
  { at: 2, code: "C4", was: "类型：学生组织", now: "放宽成“社团”" }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 2;
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="新开一个对话，让它来挑毛病" compact>
      <div className="demo-two">
        <div className="finds">
          <span className="task-label">新对话，只贴脱敏后的名单：“你是想认出客户的人”</span>
          {FINDS.map((item) => (
            <div key={item.who} className={`bubble claude find ${lift(stage, item.at, "flip")}`}>
              <span className="who">{item.who}</span>{item.said}
            </div>
          ))}
        </div>
        <article className="calc-card">
          <span className="tag">看一遍，再改：改前　→　改后</span>
          <ul className="fix-list">
            {FIXES.map((item) => (
              <li key={item.code} className={lift(stage, item.at, "rise")}>
                <b className="code">{item.code}</b>
                <span className="fix-was">{item.was}</span>
                <span className="fix-arrow" aria-hidden>→</span>
                <span className="fix-now">{item.now}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "circle", text: "你先自己圈过：备注里至少 3 个手机号或邮箱、1 处健康信息、1 处家人信息" },
  { id: "clean", text: "脱敏后的名单搜不到“04”开头的号码、“@”和人名，一个客户一个代号" },
  { id: "second", text: "新对话指出的每一行，你都回去看过，决定放宽还是保留" },
  { id: "list", text: "“绝不上传”清单有 6 到 8 行，每项都写了不上传时怎么办" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("redact-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="脱敏这份名单，再写你的清单" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先别问 Claude，自己对着名单把备注逐句圈一遍</li>
            <li>让它给规则，再按规则脱敏；新开对话再查一次</li>
            <li>写你自己的“绝不上传”清单</li>
          </ol>
          <TaskChecklist practiceId="redact-check" checks={CHECKS} />
          <p className="save-tip">对照表只放自己电脑里，不贴给 AI。作业里记下对照表放在哪。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的名单，代号和对照表都留在自己电脑里</p>
              <div className="paper"><h3>脱敏后的名单</h3><CleanTable small /></div>
              <div className="paper">
                <h3>绝不上传清单（节选）</h3>
                <p>证件号、护照、驾照；银行账号、BSB、卡号；完整的手机号和邮箱；客户的健康、年龄、家人情况；没公开的报价和合同金额；密码、验证码、API 密钥。每一项都写了不上传时怎么办。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 只发表头，问每一列怎么处理" text={ASK_2} compact />
              <CopyBox label="② 贴上名单，按规则脱敏" text={ASK_3} compact />
              <CopyBox label="③ 新开一个对话，只贴脱敏后的名单" text={ASK_4} compact />
              <CopyBox label="④ 写你的“绝不上传”清单" text={ASK_5} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify：三个坑 ───────────── */

const PITS = [
  { tag: "只删列，没看备注", pit: "手机、邮箱几列删了，备注里还留着号码和邮箱", fix: "备注逐句读，再搜“04”“@”和常见姓氏复查" },
  { tag: "一个客户，两个代号", pit: "后面做统计会错", fix: "一个客户一个代号；对照表只留自己电脑里" },
  { tag: "觉得没有名字就安全", pit: "“只有一家牙科、11 月、6,200”，几样加起来也能认出人", fix: "能改成区间、类型放宽的，就放宽" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个坑，一句追问" tone="night" compact>
      <div className="pit-row">
        <div className="pit-col">
          {PITS.map((item, i) => (
            <article key={item.tag} className={`pit-card ${lift(step, i, "flip")}`}>
              <span className="cut-tag">{item.tag}</span>
              <p className="pit-bad">{item.pit}</p>
              <p className="pit-fix"><b>{item.fix}</b></p>
            </article>
          ))}
        </div>
        <article className={`ask-card ${lift(step, 2, "pop")}`}>
          <span className="task-label">最后问一句</span>
          <p className="ask-big">这份名单被转发出去，谁能被认出来？</p>
          <p className="ask-sub">认识这些客户的人，也要想进去：它指出的每一行，你回到名单里看过，再决定放宽还是保留</p>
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
          <p className="carry"><b>下次直接用：</b>回想你这周碰过的一张表或一份文件，里面有没有能认出某个人的东西？按今天的做法脱一次，再决定能不能交给 AI</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <NotesSlide key="notes" />,
  <ListSlide key="list" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
