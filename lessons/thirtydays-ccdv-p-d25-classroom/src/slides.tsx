import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["工牌", "短期令牌", "账本", "吊销", "脱敏", "审批号"]} title={<>03:12，<br />谁退的钱？</>} lead="老板问你三句话，你拿什么答"
    pts={[["工牌", "一个 agent 一张"], ["钥匙", "短命，还看不见"], ["账本", "赖不掉"]]}
    art={<Sheet tone="bubblegum" head="退款记录" tag="03:12" rows={[["金额", "退错了"], ["操作人", "管理员"], ["依据", "（空着）"]]} stamp="谁？" />} />;
}

const CREW = ["退款 agent", "工单 agent", "政策 agent", "标签 agent"];
function LineupSlide() {
  const step = useStep("lineup");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ each: boolean; off: boolean } | null>(null);
  const s = own ?? { each: isClassroom && step >= 2, off: isClassroom && step >= 1 };
  return (
    <Frame slideId="lineup" eyebrow="日志：03:12 退款" title={s.each ? (s.off ? "只停了它一个" : "原来是它") : s.off ? "四个一起停了！" : "操作人：管理员。哪一个？"} tone="night">
      <div className="two-way" role="group" aria-label="工牌怎么发"><button type="button" data-sweep className={s.each ? "" : "on"} aria-pressed={!s.each} onClick={() => setOwn({ each: false, off: false })}>共用一张工牌</button><button type="button" data-sweep className={s.each ? "on" : ""} aria-pressed={s.each} onClick={() => setOwn({ each: true, off: false })}>一人一张工牌</button></div>
      <div className="lineup">{CREW.map((c, i) => { const out = s.off && (!s.each || i === 0); return <div key={c} className={`${out ? "out" : ""} ${s.each && i === 0 ? "hit" : ""}`}><i aria-hidden /><b>{s.each ? c : "管理员"}</b><span>{out ? "停了" : s.each && i === 0 ? "03:12 退款" : "在干活"}</span></div>; })}</div>
      <div className="act-row"><button type="button" className="big-btn" data-sweep onClick={() => setOwn({ ...s, off: !s.off })}>{s.off ? "恢复" : "吊销出事的那张"}</button><p>{s.off ? (s.each ? "白天的工单，照常有人接" : "白天的工单，没人接了") : ""}</p></div>
    </Frame>
  );
}

const BOXES = ["张三", "李四", "王五", "赵六"];
function BadgeSlide() {
  const step = useStep("badge");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ all: boolean; open: number[] } | null>(null);
  const s = own ?? { all: !isClassroom || step < 2, open: isClassroom && step >= 1 ? [0, 1] : [0] };
  return (
    <Frame slideId="badge" eyebrow="张三来查订单" title={s.open.some((i) => i > 0) ? (s.all ? "李四的也开了，越权" : "打不开，还记了一笔") : "柜子在这儿，你去开"}>
      <div className="two-way" role="group" aria-label="带谁的权限"><button type="button" data-sweep className={s.all ? "on" : ""} aria-pressed={s.all} onClick={() => setOwn({ all: true, open: [0] })}>万能钥匙</button><button type="button" data-sweep className={s.all ? "" : "on"} aria-pressed={!s.all} onClick={() => setOwn({ all: false, open: [0] })}>带张三的工牌</button></div>
      <div className="lockers">{BOXES.map((b, i) => { const tried = s.open.includes(i), yes = tried && (s.all || i === 0); return <button key={b} type="button" data-sweep aria-pressed={tried} className={yes ? (i ? "leak" : "fine") : tried ? "deny" : ""} onClick={() => setOwn({ ...s, open: tried && i ? s.open.filter((n) => n !== i) : [...s.open, i] })}><b>{b}的订单</b><span>{yes ? "打开了" : tried ? "没权限" : "锁着"}</span></button>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>替谁办事，<span className="marker">下游就按谁的权限看</span></p>
    </Frame>
  );
}

function LifeSlide() {
  const step = useStep("life");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const t = own ?? (isClassroom && step >= 1 ? 24 : 0);
  const dead = t >= 1;
  return (
    <Frame slideId="life" eyebrow="两把钥匙，都被偷了" title={dead ? "一把废了，一把还能开" : "这会儿，两把都能开门"} tone="night">
      <div className="keys"><div className="live"><small>静态 key · 一直有效</small><b>能开</b><span>{t >= 24 ? "半年后也能" : "没人发现，就一直能"}</span></div><div className={dead ? "dead" : "live"}><small>短期令牌 · 只活 1 小时</small><b>{dead ? "过期了" : "能开"}</b><span>{dead ? "小偷白忙一场" : "抓紧，它快到点了"}</span></div></div>
      <Dial label="丢了以后，过去" unit="小时" min={0} max={48} value={t} onChange={setOwn} />
    </Frame>
  );
}

function HideSlide() {
  return (
    <Frame slideId="hide" eyebrow="模型看得见，就不行" title="钥匙放这儿，行吗？" compact>
      <Sorter label="放在" bins={[{ id: "ok", name: "行，它看不见", tone: "mint" }, { id: "no", name: "不行，会漏", tone: "coral" }]} items={[
        { text: "系统提示里，方便它知道自己有权限", to: "no", chip: "系统提示", why: "它读得到，就有人能哄它念出来。", no: "系统提示，它一个字一个字都读得到。" },
        { text: "密钥管理服务，有专人管着", to: "ok", chip: "密钥服务", why: "专门干这个的。要换，也只换一处。", no: "这可是专门放钥匙的地方。" },
        { text: "出错日志里，方便排查", to: "no", chip: "日志", why: "就是它，最容易漏。全公司都翻得到。", no: "日志谁在看？好多人都在看。" },
        { text: "工具真要用的那一刻，由代码取出来", to: "ok", chip: "用时现取", why: "用完就走，模型从头到尾没见过它。", no: "取的是代码，不是模型。" },
        { text: "agent 能读到的一个配置文件", to: "no", chip: "配置文件", why: "它能打开，就等于贴在提示里。", no: "它能读文件呀，打开就看见了。" }
      ]} end={<>它没见过的钥匙，<br />才不会说出去。</>} />
    </Frame>
  );
}

const ROWS: [string, string, string, string][] = [["谁", "退款 agent v14，替客户 A", "到底是谁干的？", "coral"], ["做了什么", "退款 58 元，订单 381", "他干了什么？", "sky"], ["凭什么", "审批 77 号，金额规则", "谁批的？", "sunshine"], ["结果", "拒绝：超过上限", "钱到底出去没有？", "mint"]];
function LedgerSlide() {
  const step = useStep("ledger");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null | undefined>(undefined);
  const off = own === undefined ? (isClassroom && step === 1 ? 2 : null) : own;
  return (
    <Frame slideId="ledger" eyebrow="一条日志，四行" title={off === null ? "点一条，把它撕掉" : `老板问：${ROWS[off][2]}`}>
      <div className="ledger">
        <div className="strips">{ROWS.map(([k, v, , c], i) => <button key={k} type="button" data-sweep aria-pressed={i === off} className={`t-${c} ${i === off ? "torn" : ""}`} onClick={() => setOwn(i === off ? null : i)}><b>{k}</b><span>{v}</span></button>)}</div>
        <div className={`boss ${off === null ? "" : "stuck"}`} role="status"><b>{off === null ? "问吧" : "呃……"}</b><span>{off === null ? "四条都在，不慌" : "那一行没记"}</span></div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>系统来写，只能往后加。<span className="marker">拦下的，也记</span></p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="发工牌，配钥匙，立账本" compact>
      <SheetMaker practiceId="audit" storeKey="audit" title="身份与审计" doneTitle="三个问题，都答得上" next="明天上班查一件事：你们组的 agent，现在用的是谁的账号？"
        sample={{ who: "每个 agent 一个身份，各给各的权限", behalf: "带着客户的身份去查，下游按他的权限给", cred: "身份联合换短期令牌，执行时注入", deny: "允许的、拒绝的都记，由执行层写", mask: "收件人、卡号、密钥都遮住", answer: "看“谁”那一行：退款 agent v14，替客户 A，审批 77 号" }}
        fields={[
          { id: "who", name: "工牌", ask: "四个 agent，工牌怎么发？", picks: [{ t: "共用一个管理员，省事", no: "停一个，等于停四个。" }, { t: "每个一张，各给各的权限" }] },
          { id: "behalf", name: "替客户查", ask: "替客户 A 查订单，用什么权限？", picks: [{ t: "用系统的最高权限，免得查不到", no: "查是查得到，别人的也查得到。" }, { t: "带着客户 A 的身份，按他的权限" }] },
          { id: "cred", name: "钥匙", ask: "它用的钥匙，从哪来？", picks: [{ t: "短期令牌，工具执行时才注入" }, { t: "长期 key，写在提示词里", no: "又长命，又看得见，两样全占了。" }] },
          { id: "deny", name: "记哪些", ask: "账本记哪些动作？", picks: [{ t: "只记成功的，省点地方", no: "小偷试了九十九扇门，你一条都没记。" }, { t: "允许的、拒绝的，都由系统记" }] },
          { id: "mask", name: "遮住什么", ask: "日志里，哪些要遮？", picks: [{ t: "收件人、卡号、密钥" }, { t: "都留着，查起来方便", no: "方便你查，也方便别人抄。" }] },
          { id: "answer", name: "答老板", ask: "03:12 那笔，谁退的？拿哪一行给他看？", hint: "写上日志里的哪个字段。", min: 8, place: "比如：看“谁”那一行，上面写着……" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="出事之前，大家都这么说" tone="night">
      <Traps step={step} items={[
        { say: "身份太多，共用一个吧", fix: "麻烦都攒到那天了", note: "查不出是谁，也停不掉一个" },
        { say: "问问 agent 昨晚干嘛了", fix: "嫌疑人写笔录？", note: "证据由执行层来记" },
        { say: "日志嘛，大家都能看", fix: "里面有客户的地址", note: "看日志也要权限，也要留记录" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LineupSlide key="lineup" />, <BadgeSlide key="badge" />, <LifeSlide key="life" />, <HideSlide key="hide" />,
  <Check key="check" title="一把管理员 key，贴在提示里" />, <LedgerSlide key="ledger" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
