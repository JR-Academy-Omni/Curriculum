import { useState } from "react";

import { Check, Cover, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["worktree", "基线", "合并", "影子", "验收", "冲突"]} title={<>六个人，<br />一口锅</>} lead="今天你升职了，带一队写代码的 agent"
    pts={[["派工单", "五行，少一行就猜"], ["隔开", "不只隔文件"], ["把关", "它们写得比你看得快"]]}
    art={<Sheet tone="mint" head="今天开工" tag="6 个" rows={[["任务", "换日志库"], ["都要改", "同一个文件"], ["合并", "全红了"]]} stamp="抢锅" />} />;
}

const MODS = ["账单", "登录", "搜索", "消息", "报表", "客服"];
function ClashSlide() {
  const step = useStep("clash");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"rush" | "first" | null>(null);
  const v = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? "rush" : "first");
  return (
    <Frame slideId="clash" eyebrow="六个模块，都要用中间那块" title={v === null ? "一起上，还是先做一块？" : v === "rush" ? "六个人改一个文件，全红" : "中间先合并，六个再铺开"} tone="night">
      <div className={`kitchen ${v ?? ""}`}>{MODS.slice(0, 3).map((m, i) => <div key={m} className={`mod m${i}`}><small>agent {i + 1}</small><b>{m}</b></div>)}
        <div className="pot" role="status"><small>封装层</small><b>{v === "rush" ? "冲突 ×6" : v === "first" ? "已合并" : "六家共用"}</b></div>
        {MODS.slice(3).map((m, i) => <div key={m} className={`mod m${i + 3}`}><small>agent {i + 4}</small><b>{m}</b></div>)}</div>
      <div className="act-row"><button type="button" data-sweep className={`tick ${v === "rush" ? "on" : ""}`} aria-pressed={v === "rush"} onClick={() => setTap("rush")}>六个一起上</button><button type="button" data-sweep className={`tick ${v === "first" ? "on" : ""}`} aria-pressed={v === "first"} onClick={() => setTap("first")}>先把中间那块做完</button></div>
    </Frame>
  );
}

function SplitSlide() {
  return (
    <Frame slideId="split" eyebrow="派活之前，问两句" title="这两件事，能一起上吗？" compact>
      <Sorter label="两件事" bins={[{ id: "go", name: "一起上", tone: "mint" }, { id: "wait", name: "排个先后", tone: "coral" }]} items={[
        { text: "账单模块换日志，搜索模块换日志", to: "go", chip: "账单和搜索", why: "两个目录，谁也不碰谁。", no: "它俩要改的文件，有一个重的吗？" },
        { text: "两个任务，都要改同一个接口定义", to: "wait", chip: "同一个接口", why: "先把接口定下来，再让它们各写各的。", no: "两个人同时改一扇门，装哪边？" },
        { text: "一个加字段，另一个正好要读这个字段", to: "wait", chip: "加字段", why: "文件没重叠，约定重叠了。这种最隐蔽。", no: "文件是不一样。可那个字段叫什么，说好了吗？" },
        { text: "一个改帮助文档，一个修图片压缩", to: "go", chip: "文档和图片", why: "互不相干，放心一起上。", no: "这两件事，有哪里碰到一起了？" }
      ]} end={<>文件不重叠，<br />约定也写下来了，再一起上。</>} />
    </Frame>
  );
}

function BriefSlide() {
  return (
    <Frame slideId="brief" eyebrow="它只看得见这张纸" title="少写一行，它就自己猜">
      <Track step={useStep("brief") * 2} items={[
        { short: "目标", big: "少了它，顺手把别的也改了", list: [["这样写", "账单模块的日志，换到新封装层"]] },
        { short: "范围", big: "少了它，跑到隔壁目录去", list: [["这样写", "只改账单目录，封装层别碰"]] },
        { short: "基线", big: "少了它，从旧代码开始改", list: [["这样写", "从封装层合并后的那个提交开始"]] },
        { short: "验收", big: "少了它，“应该没问题”", list: [["这样写", "跑这两条命令，把输出贴上来"]] },
        { short: "何时停", big: "少了它，一条道走到黑", list: [["这样写", "要动封装层，或者要改断言，停下问我"]] }
      ]} />
    </Frame>
  );
}

const RES = ["文件", "数据库", "端口"];
function RoomsSlide() {
  const step = useStep("rooms");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? [true, isClassroom && step >= 1, isClassroom && step >= 1];
  const flaky = !on[0] ? [0, 1, 2, 3, 4, 5] : !on[1] && !on[2] ? [1, 2, 4] : !on[1] ? [1, 4] : !on[2] ? [2] : [];
  return (
    <Frame slideId="rooms" eyebrow="六个 agent 跑集成测试" title={flaky.length ? `有 ${flaky.length} 个，时好时坏` : "全绿，重跑还是绿"}>
      <div className="switch3">{RES.map((r, i) => <button key={r} type="button" data-sweep aria-pressed={on[i]} className={on[i] ? "on" : ""} onClick={() => setOwn(on.map((x, k) => (k === i ? !x : x)))}><b>{r}</b><span>{on[i] ? "各用各的" : "大家共用"}</span></button>)}</div>
      <div className="tests" aria-hidden>{MODS.map((m, i) => <div key={m} className={flaky.includes(i) ? "flaky" : "fine"}><b>{flaky.includes(i) ? "?" : "✓"}</b><span>{m}</span></div>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>worktree 隔文件，<span className="marker">钥匙、网络、数据库，它不管</span></p>
    </Frame>
  );
}

function ShadowSlide() {
  const step = useStep("shadow");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"ai" | "man" | null>(null);
  const v = tap ?? (!isClassroom || step < 1 ? null : step === 1 ? "ai" : "man");
  const kind = (i: number) => (i < 21 ? "both" : i < 45 ? "noise" : i < 54 ? "missed" : "rest");
  return (
    <Frame slideId="shadow" eyebrow="影子跑了 120 个改动，一个都没拦" title={v === "ai" ? "它喊了 45 次，24 次是瞎喊" : v === "man" ? "人发现 30 个，它漏了 9 个" : "它准不准？翻开看"} tone="night">
      <div className="review">
        <div className={`pile120 ${v ?? ""}`} aria-hidden>{Array.from({ length: 120 }, (_, i) => <i key={i} className={kind((i * 37) % 120)} />)}</div>
        <div className="review-side"><button type="button" data-sweep className={`tick ${v === "ai" ? "on" : ""}`} aria-pressed={v === "ai"} onClick={() => setTap("ai")}>看它喊的</button><button type="button" data-sweep className={`tick ${v === "man" ? "on" : ""}`} aria-pressed={v === "man"} onClick={() => setTap("man")}>看人发现的</button>
          <ul role="status">{v !== null && <li className="both"><i aria-hidden />两边都说有问题：21</li>}{v === "ai" && <li className="noise"><i aria-hidden />只有它喊：24</li>}{v === "man" && <li className="missed"><i aria-hidden />它没看见：9</li>}</ul></div>
      </div>
      <p className={`meter ${show(step, 2)}`}>先调准，再把门。登录、付款的改动，一直有人看</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="引用格式 · 语气检查 · 换重试函数（后两样都改发送文件）" title="三个 agent，你来派工" compact>
      <SheetMaker practiceId="fleet" storeKey="fleet" title="派工单" doneTitle="可以开工了" next="把这张单子给同事看，别解释。他能照着干，agent 才能照着干。"
        sample={{ order: "引用格式单独上；换重试先做，语气检查等它合并", scope: "只改自己的目录，发送文件只归换重试的那个", accept: "跑单元测试和类型检查，贴命令和输出", tests: "测试先由人确认，再让它写实现", gate: "影子跑，不拦合并，记采纳率和漏掉几个", human: "退款和登录相关的，必须有名有姓的人看" }}
        fields={[
          { id: "order", name: "怎么排", ask: "三件事，怎么排？", picks: [{ t: "三个一起上，最快", no: "后两样都要改发送那个文件，又抢锅了。" }, { t: "引用格式单独上，另两样排先后" }] },
          { id: "scope", name: "范围", ask: "范围那一行，怎么写？", picks: [{ t: "改好引用格式", no: "没说哪儿不能碰，它会很热心。" }, { t: "只改引用目录，别碰发送文件" }] },
          { id: "accept", name: "验收", ask: "干完了，它要交什么？", picks: [{ t: "跑这两条命令，贴出输出" }, { t: "确认没问题就行", no: "它一定会说，没问题。" }] },
          { id: "tests", name: "谁写测试", ask: "语气检查的测试，谁来定？", picks: [{ t: "写功能的 agent 顺手写", no: "自己出题自己答，满分。" }, { t: "人先确认测试，再让它写功能" }] },
          { id: "gate", name: "AI 审查", ask: "新来的 AI 审查，第一个月怎么用？", picks: [{ t: "影子跑，不拦，记采纳率和漏掉几个" }, { t: "马上设成必过，不过不许合", no: "瞎喊一半，谁还愿意理它？" }] },
          { id: "human", name: "必须人看", ask: "哪一块改动，再忙也得人来看？", hint: "写具体的地方，再写谁来看。", min: 6, place: "比如：退款金额的计算，支付组来看" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="带队第一周，常听见" tone="night">
      <Traps step={step} items={[
        { say: "开了 worktree，隔离好了", fix: "隔的是文件", note: "数据库、端口、钥匙，另外隔" },
        { say: "放心，测试它也写了", fix: "写答案的人出卷子", note: "测试要独立于实现" },
        { say: "六个都测过了，一起合", fix: "一个一个来", note: "合一个，跑一遍集成测试" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <ClashSlide key="clash" />, <SplitSlide key="split" />, <BriefSlide key="brief" />,
  <Check key="check" title="测试一会儿红，一会儿绿" />, <RoomsSlide key="rooms" />, <ShadowSlide key="shadow" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
