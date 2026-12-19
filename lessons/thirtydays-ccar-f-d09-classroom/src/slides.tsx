import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 9 facts: cca-f-cert-pack/thirty-days/day-09.md, Claude docs "Handle tool calls" (Handling errors with is_error).

/* ───────────── 抽屉 ───────────── */

function Drawer({ open, locked, label }: { open?: boolean; locked?: boolean; label?: string }) {
  return (
    <div className={`cabinet${open ? " open" : ""}${locked ? " locked" : ""}`} data-free>
      <span className="slot" /><span className="tray"><i className="knob" aria-hidden />{label && <b>{label}</b>}</span>
    </div>
  );
}
function DrawerSlide() {
  const step = useStep("drawer");
  const [at, setAt] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setAt(step === 2 ? 1 : 0); }, [step]);
  const items = [{ name: "拉开了，是空的", big: "这是答案", text: "查成功了，里面没有。别标 is_error。" }, { name: "锁着，打不开", big: "这才是失败", text: "有没有，你不知道。标 is_error。" }];
  return (
    <Frame slideId="drawer" eyebrow="讲解" title="哪个抽屉，才算失败？">
      <div className="cabinets">{items.map((one, i) => <button key={one.name} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setAt(i)}><Drawer open={i === 0} locked={i === 1} /><b>{one.name}</b></button>)}</div>
      <div className={`cab-say k${at}`} key={at}><b>{items[at].big}</b><span>{items[at].text}</span></div>
    </Frame>
  );
}

/* ───────────── 回执 ───────────── */

function FailedSlide() {
  const step = useStep("failed");
  const [mode, setMode] = useState("bad");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "good" : "bad"); }, [step]);
  const ok = mode === "good";
  return (
    <Frame slideId="failed" eyebrow="讲解" title="一句 failed，等于没说">
      <div className="duo even">
        <div className="receipt" key={mode}><p>工具回执</p><b>{ok ? "访问太频繁" : "failed"}</b><span>{ok ? "60 秒以后再试" : " "}</span><em>is_error: true</em></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "bad", label: "只说 failed", good: false }, { id: "good", label: "说清下一步", good: true }]} /><ol className="think">{(ok ? ["哦，太频繁了。", "等 60 秒。", "再来一次，通了。"] : ["再试一次……", "还是不行，再试……", "再试……"]).map((t, i) => <li key={mode + i} className={ok ? "good" : "bad"}>{t}</li>)}</ol></div>
      </div>
    </Frame>
  );
}

/* ───────────── 按一按重试 ───────────── */

const KINDS = [{ name: "超时", ok: 3, done: "通了！一时的毛病，值得再试。" }, { name: "邮箱格式错", ok: 0, done: "少了一个 @，改了再来。" }, { name: "过了退款期", ok: 0, done: "还是过期。给他一句解释。" }, { name: "没有权限", ok: 0, done: "还是不行。换有权限的人。" }];
function RetrySlide() {
  const step = useStep("retry");
  const [at, setAt] = useState(0);
  const [hits, setHits] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) { setAt(step >= 2 ? 2 : 0); setHits(step <= 0 ? 0 : step === 1 ? 3 : 6); } }, [step]);
  const now = KINDS[at], through = now.ok > 0 && hits >= now.ok;
  return (
    <Frame slideId="retry" eyebrow="讲解" title="再试一次，会好吗？" tone="night">
      <div className="exit-row">{KINDS.map((one, i) => <button key={one.name} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => { setAt(i); setHits(0); }}>{one.name}</button>)}</div>
      <div className="machine">
        <button type="button" className="big-key" disabled={through} onClick={() => setHits((n) => Math.min(n + 1, 8))}>重试</button>
        <div className="lamps">{range(8).map((i) => <i key={i} className={i < hits ? (through && i === hits - 1 ? "pass" : "miss") : ""}>{i < hits ? (through && i === hits - 1 ? "✓" : "×") : ""}</i>)}</div>
      </div>
      <p className="big-say" key={`${at}-${hits > 0}-${through}`}>{through ? now.done : hits === 0 ? "按一下试试。" : now.ok ? "还没好，再按。" : hits < 3 ? "没变化。再按几下？" : now.done}</p>
    </Frame>
  );
}

const Slip = ({ lines, tone }: { lines: string[]; tone: string }) => <div className={`receipt small ${tone}`}><p>工具回执</p>{lines.map((l) => <span key={l}>{l}</span>)}</div>;

export const slides = [
  <Cover title={["空抽屉", "不算失败"]} lead="工具出错很正常。你怎么告诉 agent，才决定它下一步。" chips={["2 次提问", "动手做 2 件"]} orbit={["is_error", "transient", "retryable", "failed"]} art={<div className="two-cabs"><Drawer open label="空的" /><Drawer locked label="锁着" /></div>} />,
  <FailedSlide />,
  <Frame slideId="fields" eyebrow="讲解" title="回执上，写三样" tone="night"><Steps slideId="fields" look="code" follow={[0, 3, 3]} rows={[
    { k: "is_error: true", v: "这是一次失败", tone: "coral" }, { k: "category: \"transient\"", v: "哪一类错", tone: "sun" }, { k: "retryable: true", v: "值不值得再试", tone: "mint" }, { k: "message: \"30 秒后再试\"", v: "一句人看得懂的话", tone: "sky" }
  ]} says={["先说明，这次没成。", "它靠这个决定往哪走。", "它就不用自己猜了。", "名字你自己起，三样要带全。"]} /></Frame>,
  <Frame slideId="kinds" eyebrow="讲解" title="只问一句：再试一次，会好吗"><Tabs slideId="kinds" follow={[0, 0, 1, 2, 3]} panels={[
    { tab: "超时", big: "会，再试", text: "自己重试几次。还不行，把试过什么报上去。", tone: "mint", code: "transient" }, { tab: "参数写错", big: "不会，改了再来", text: "原样再试，一百次也是错。", tone: "sun", code: "validation" }, { tab: "违反政策", big: "不会，别试了", text: "给一句能转告学员的话。", tone: "coral", code: "business" }, { tab: "没有权限", big: "不会，换人", text: "交给有权限的人。", tone: "sky", code: "permission" }
  ]} /></Frame>,
  <RetrySlide />, <DrawerSlide />,
  <Frame slideId="wrongflag" eyebrow="讲解" title="标错了，会一路错下去" tone="night"><Steps slideId="wrongflag" look="path" rows={[
    { k: "查了，没有", v: "冷门签证类别，库里没这条", tone: "sky" }, { k: "标成失败", v: "它以为没查成，一直重试", tone: "coral", note: "is_error" }, { k: "系统坏了？", v: "它这样告诉学员", tone: "coral" }, { k: "修源头", v: "“查过了，没有这条规则”", tone: "mint", note: "不标错" }
  ]} says={["这一步，其实成功了。", "空的，查多少次都是空的。", "系统好好的。", "信号对了，后面就都对了。"]} /></Frame>,
  <Check slideId="check" practiceId="no-access" question="A tool says the support account may not view this order. What should the agent do next?" options={[
    ["Wait a minute and retry.", "wrong:wait"], ["Change the order number.", "wrong:param"], ["Pass it to someone with access.", "correct"], ["Say the order does not exist.", "wrong:empty"]
  ]} art={<Slip tone="t-sky" lines={["订单 74620", "permission", "retryable: false"]} />} />,
  <Check slideId="check2" practiceId="zero-jobs" question="A job search for data roles in Hobart runs normally and finds nothing. What should the tool return?" options={[
    ["“failed”, with is_error.", "wrong:fail"], ["“Please try again later.”", "wrong:retry"], ["An empty string.", "wrong:blank"], ["“0 data roles found in Hobart.”", "correct"]
  ]} art={<Drawer open label="0 个" />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="lookup_order，三种回执"><Tabs slideId="demo" follow={[0, 1, 2, 2]} panels={[
    { tab: "查到了", big: "正常返回", text: "只给用得上的，没有错误字段。", tone: "mint", code: "{ id: 74620, status: \"已开通\", date: \"2026-11-02\" }" }, { tab: "没查到", big: "也是正常返回", text: "写清查的是什么。它会请学员核对号码。", tone: "sky", code: "\"订单号 74620 没有对应的订单\"" }, { tab: "超时了", big: "这才标错", text: "一时的毛病，告诉它多久以后再来。", tone: "coral", code: "is_error, transient, retryable: true" }
  ]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="看完回执，下一步怎么走"><Sorter practiceId="next-move" ask="下一步怎么走？点下面的格子。" done="四条路，都认得了" bins={[{ id: "again", label: "过会儿再试", sub: "一时的毛病", tone: "mint" }, { id: "fix", label: "改了再来", sub: "参数不对", tone: "sun" }, { id: "stop", label: "别再试", sub: "解释，或换人", tone: "coral" }, { id: "fine", label: "不算错", sub: "查过了，没有", tone: "sky" }]} items={[
    { id: "email", text: "邮箱写成了 amy.gmail.com，被拒绝", tag: "邮箱格式", bin: "fix", why: "对，补上 @ 再来。" }, { id: "timeout", text: "付款服务 10 秒没有回应", tag: "付款超时", bin: "again", why: "对，多半一会儿就好。" }, { id: "coupon", text: "查询正常，没有这张优惠券", tag: "没有券", bin: "fine", why: "对，没有，也是答案。" }, { id: "window", text: "退款申请超过了政策期限", tag: "过了期限", bin: "stop", why: "对，给他一句解释。" }, { id: "access", text: "这个账号不能看别人的订单", tag: "没权限", bin: "stop", why: "对，换有权限的人。" }, { id: "none", text: "查询正常，他名下有 0 个订单", tag: "0 个订单", bin: "fine", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="付款服务超时了，写张回执"><Builder practiceId="write-the-error" name="tool_result" look="code" mono slots={[
    { id: "flag", label: "is_error", ask: "第一行：这算失败吗？", right: "true", wrong: ["false", "不写，让它自己看"], seat: 1 },
    { id: "kind", label: "category", ask: "第二行：哪一类？", right: "transient", wrong: ["business", "validation", "permission"], seat: 2 },
    { id: "retry", label: "retryable", ask: "第三行：值得再试吗？", right: "true，30 秒以后", wrong: ["false，直接放弃", "true，马上一直试"], seat: 0 },
    { id: "message", label: "message", ask: "第四行：说句人话", right: "付款服务 10 秒没有回应，30 秒后可再试", wrong: ["非常抱歉给您带来不便", "ERR_5031"], seat: 1 }
  ]} /></Frame>,
  <Pits title="三个坑，翻过来看" play="flip" pits={[
    { short: "一律标错", wrong: "没拿到数据，统一标 is_error。", right: "先分空和坏", why: "空的是答案，打不开的才是失败。" },
    { short: "只写 failed", wrong: "出错了，就回一句 failed。", right: "给它下一步", why: "哪一类，能不能再试，多久以后。" },
    { short: "都重试", wrong: "不管什么错，先重试三次。", right: "一时的才重试", why: "参数、政策、权限，试多少次都一样。" }
  ]} />,
  <Wrap lines={[["写三样", "哪一类，能不能再试，一句人话"], ["会好吗", "一时的会，其他三类都不会"], ["空不算错", "打不开的抽屉，才标 is_error"]]} tomorrow="十几个工具，该分给谁？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Handle tool calls", why: "看 Handling errors with is_error，写工具前先读一遍", time: "10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    { kind: "推荐观看", title: "Creating tools that Claude picks", why: "Anthropic 官方 YouTube，从 2:30 看到最后，选看", time: "1 分钟", url: "https://www.youtube.com/watch?v=GqHhQGou3sE&t=150s", pick: true }
  ]} />
];
