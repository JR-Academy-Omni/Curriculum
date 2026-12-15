import type { ReactNode } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 10 lesson text: the checklist, the spare email, the facts) ───────────── */

/** The finished checklist (day-10 reference): what to check, and what to check it against. */
const ITEMS: { what: string; how: string }[] = [
  { what: "日期、星期、时间", how: "对着资料逐个核对，星期用日历确认" },
  { what: "数字", how: "桌数、人数、金额，自己重算一遍" },
  { what: "名字和称呼", how: "人名、公司名、称呼和资料一致" },
  { what: "承诺", how: "有没有替公司答应没人批准的事：免费、折扣、保证、期限" },
  { what: "读者不该看到的", how: "预算、成本、内部评价" },
  { what: "附件和链接", how: "写了“附上”的，确认真的有、能打开" },
  { what: "读者看完知道做什么", how: "有没有一句清楚的行动" },
  { what: "谁先看", how: "对外、涉及钱或承诺的，让林姐或 Grace 看过再发" }
];

/** The six problems in the spare email: where, what the facts say, and which checklist item caught it. */
const PROBLEMS: { where: string; fact: string; item: number }[] = [
  { where: "12 月 22 日（周三）", fact: "资料是 23 日；日历上 22 日是周二", item: 1 },
  { where: "可以放 20 桌", fact: "资料只确认放得下 16 桌", item: 2 },
  { where: "17:00 开始签到", fact: "资料是 17:30", item: 1 },
  { where: "免费升级音响", fact: "没有任何人批准过", item: 4 },
  { where: "预算上限和已用金额", fact: "内部信息，不能给客户", item: 5 },
  { where: "我附上了平面图", fact: "酒店还没发，根本没有这个附件", item: 6 }
];

const FIXED_MAIL = "陈会长您好，12 月 23 日（周三）年会的场地由 A 厅换到 B 厅（A 厅空调临时要维修，酒店 12 月 18 日通知了我们）。B 厅放得下 16 桌；入口改走侧门，正门有指示牌；17:30 开始签到，18:30 开席，22:00 结束。想先看场地，12 月 21 日下午 3 点到 5 点可以，阿凯陪您，B 厅平面图酒店还没发来，看场地当天现场拿。";

const ASK_1 = "我这周学到四件事：1）简报里每一句都要回得到原文；2）合同和通知要把条件、否定、例外逐条对；3）它说得再肯定也不代表对，要看写错的后果，把东西分成直接用、抽查、必须找人看；4）不同的读者看到的内容不同，客户不能看到内部的钱和抱怨。请帮我合成一张“发送前检查清单”，不超过 8 条，每条必须是一个人两分钟内能做完的动作，做完能说出结果，不要“确保质量”“注意语气”这类空话。";
const ASK_2 = "下面是年会资料和这封要发给客户的邮件。请对着资料逐句检查，找出所有和资料不符、替公司做了没批准的承诺、或不该给客户看的内容，并说明是资料里哪一句。（贴上 annual-party-facts.md 和 pre-send-draft.md）";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "发送前检查" },
  { text: "每条是动作" },
  { text: "两分钟" },
  { text: "不超过 8 条" },
  { text: "谁先看" },
  { text: "Human-in-the-loop", code: true }
];

function SheetCard({ compact }: { compact?: boolean }) {
  return (
    <div className={`sheet ${compact ? "compact" : ""}`}>
      <div className="sheet-head"><b>发送前检查</b><span>两分钟</span></div>
      <ol>
        {ITEMS.map((item) => <li key={item.what}><i /> {item.what}</li>)}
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
          <div className={`cover-result sheet-result float ${step >= 1 ? "lit" : ""}`}><SheetCard /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">发出去之前<br />先过一遍</h1>
        <p className="lead cover-in">把这一周的教训合成一张清单，两分钟查完，再决定发不发。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>两份材料</b>换厅通知草稿、年会资料</p>
          <p><b>可选</b>你这周真要发的一份东西</p>
        </div>
        <div className="cover-result-phone"><SheetCard compact /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：空话清单 vs 动作清单，再加一条原则 ───────────── */

const EMPTY = ["注意语气", "确保准确", "确保质量"];
const ACTION: [string, string][] = [
  ["查什么", "日期和星期"],
  ["对着什么查", "年会资料、日历"],
  ["查完能说", "对，或者不对"]
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="清单的每一条，都得是一个动作">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">空话清单</span>
          <ul className="vague">
            {EMPTY.map((item) => <li key={item}><i />{item}</li>)}
          </ul>
          <p className="duo-note">查不了，也不知道查完没有</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">动作清单</span>
          <p className="act-title">对着资料，核对日期和星期</p>
          <ul className="act">
            {ACTION.map(([label, text]) => <li key={label}><span>{label}</span>{text}</li>)}
          </ul>
          <p className="duo-note">两分钟内做完，结果说得出口</p>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>有人先看</b>
        <span>你，或者比你更有权的人，看过再发</span>
        <span className="use-chips"><span>外部</span><span>钱</span><span>承诺</span></span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：八条，每条对着什么查（表格） ───────────── */

function ReadSlide() {
  const step = useStep("read");
  const group = (i: number) => (i < 3 ? "g1" : i < 6 ? "g2" : "g3");
  const shown = (i: number) => (i < 3 ? "reveal on" : i < 6 ? show(step, 1) : show(step, 2));
  return (
    <Frame slideId="read" eyebrow="讲解" title="八条，每条对着什么查" tone="night" compact>
      <table className="chk-table">
        <thead><tr><th /><th>查什么</th><th>怎么查</th></tr></thead>
        <tbody>
          {ITEMS.map((item, i) => (
            <tr key={item.what} className={`${group(i)} ${shown(i)}`}>
              <td><i>{i + 1}</i></td>
              <td>{item.what}</td>
              <td>{item.how}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`where-ext ${show(step, 2)}`}>
        <b>查要对着资料</b>手里没有资料，就没东西可对；清单用你读得顺的话写，6 到 8 条
      </p>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="no-source"
          question={inLang(
            "你让 Claude 查那封邮件，回复是“没有问题”。接下来最该怎么办？",
            "You asked Claude to check the email and it replied “No problems.” What should you do next?"
          )}
          options={[
            { label: inLang("可以发了，Claude 已经查过了", "Send it; Claude has checked it"), outcome: "wrong:trust" },
            { label: inLang("把年会资料一起给它，再自己用清单过一遍", "Give it the facts too, then go through your checklist yourself"), outcome: "correct" },
            { label: inLang("换个更严的说法再问一遍，还是只贴邮件", "Ask more sternly, still with only the email"), outcome: "wrong:rephrase" }
          ]}
          rightNote="对：资料一起给它，它才有东西对"
          retryNote="想一想：它手里有什么可以对？"
        />
        <div className="chat-art rise">
          <div className="bubble you"><span className="who">你发出去的</span>下面这封邮件有没有问题？</div>
          <div className="sent-files">
            <span className="file yes">已贴：换厅通知草稿</span>
            <span className="file no">没贴：年会资料</span>
          </div>
          <div className="bubble claude"><span className="who">Claude 的回复</span>没有问题。</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：用清单查备用邮件，找出 6 个问题 ───────────── */

function Flag({ n, on, children }: { n: number; on: boolean; children: ReactNode }) {
  return on ? <mark className="flag">{children}<sup>{n}</sup></mark> : <>{children}</>;
}

function DemoSlide() {
  const step = useStep("demo");
  const at = (n: number) => step >= (n <= 3 ? 1 : n <= 5 ? 2 : 3);
  const cardStep = (i: number) => (i < 3 ? 1 : i < 5 ? 2 : 3);
  return (
    <Frame slideId="demo" eyebrow="老师做一遍" title="用清单查备用邮件，对着年会资料" compact>
      <div className="mail-row">
        <article className="paper mail">
          <span className="paper-head">给陈会长的换厅通知（Claude 写的草稿）</span>
          <p className="subject">主题：12 月 22 日年会换厅通知</p>
          <p>陈会长您好，</p>
          <p>海湾华人商会年会定于 <Flag n={1} on={at(1)}>12 月 22 日（周三）</Flag>晚在酒店 B 厅举行。原定的 A 厅因空调临时维修，酒店 12 月 18 日通知我们换厅。</p>
          <p>B 厅比 A 厅大一些，<Flag n={2} on={at(2)}>可以放 20 桌</Flag>，您订的 16 桌绰绰有余。入口改走侧门，正门有指示牌。<Flag n={3} on={at(3)}>17:00 开始签到</Flag>，18:30 开席，22:00 结束。</p>
          <p>为表歉意，我们会<Flag n={4} on={at(4)}>免费为年会升级音响设备</Flag>。您放心，我们的<Flag n={5} on={at(5)}>预算上限是 A$19,000，目前已用 A$14,600</Flag>，一切都在控制之中。</p>
          <p><Flag n={6} on={at(6)}>我附上了 B 厅的平面图</Flag>，您可以先看看。如果想提前到现场看，12 月 21 日下午 3 点到 5 点可以，阿凯陪您。</p>
        </article>
        <div className="found-col">
          {PROBLEMS.map((p, i) => (
            <article key={p.where} className={`found-card ${lift(step, cardStep(i), "flip")}`}>
              <i>{i + 1}</i>
              <div><b>{p.where}</b><span>{p.fact}</span></div>
              <em>清单第 {p.item} 条</em>
            </article>
          ))}
          <p className={`ask-twice ${show(step, 3)}`}>再让 Claude 查两次：先不给资料，再给资料，对比它抓到几个</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：合成清单，自己查，再让 Claude 复核 ───────────── */

const CHECKS = [
  { id: "actions", text: "清单不超过 8 条，每条是个动作，写了查什么、对着什么查" },
  { id: "six", text: "你自己用清单查出备用邮件的 6 个问题，并记下是哪一条抓到的" },
  { id: "source", text: "让 Claude 复核时，年会资料和邮件一起给了它" },
  { id: "decide", text: "你真要发的东西写了“发／暂停”和“谁先看”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("send-check");
  const showFinished = (revealed && outcome !== "correct");
  return (
    <Frame slideId="practice" eyebrow="你来做" title="做一张你自己的发送前清单" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>发 ①，让 Claude 合成清单，再改成 6 到 8 条</li>
            <li>先不问 Claude，用清单查备用邮件，计时两分钟</li>
            <li>再发 ②，对比它抓到几个</li>
            <li>查你真要发的东西，写下“发／暂停”和谁先看</li>
          </ol>
          <TaskChecklist practiceId="send-check" checks={CHECKS} />
          <p className="save-tip">材料：pre-send-draft.md 是草稿，annual-party-facts.md 是年会资料。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的清单、查出的 6 个问题和决定</p>
              <div className="paper">
                <h3>我的清单</h3>
                <ol className="mini-list">{ITEMS.map((item) => <li key={item.what}>{item.what}：{item.how}</li>)}</ol>
              </div>
              <div className="paper">
                <h3>决定：暂停，先让林姐看一眼，再发</h3>
                <p>{FIXED_MAIL}</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段，合成清单" text={ASK_1} compact />
              <CopyBox label="② 自己查完，再发这一段让它复核" text={ASK_2} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见的坑 ───────────── */

const PITS = [
  { was: "清单写成“注意语气、确保准确”", fix: "每条必须是动作，能说清查什么、对着什么查" },
  { was: "不给资料，它说“没问题”就发了", fix: "资料一定一起给它，你再用清单自己过一遍" },
  { was: "清单全过了，涉及钱和承诺的邮件没让人看", fix: "最后一步：让林姐或 Grace 看过再发" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的坑" tone="night" compact>
      <div className="pit-row">
        {PITS.map((pit, i) => (
          <article key={pit.was} className={`pit-card ${lift(step, i, "flip")}`}>
            <span className="pit-tag">坑 {i + 1}</span>
            <p className="pit-was"><s>{pit.was}</s></p>
            <span className="pit-arrow" aria-hidden>↓</span>
            <p className="pit-fix">{pit.fix}</p>
          </article>
        ))}
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>算一笔账</b>两分钟的检查，比发错后的一封道歉邮件便宜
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
          <p className="carry"><b>下次直接用：</b>每次发外部邮件、报价、通知之前过一遍，计时两分钟；用几次后，删掉用不到的，加上你吃过亏的</p>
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
