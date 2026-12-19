import { useState } from "react";

import { Cases, Check, Cover, Order, Sheet, SheetMaker, Sorter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["降级", "熔断", "备用模型", "缓存", "排队", "演练"]} title={<>变差，<br />但别倒下</>} lead="上游真的挂了，你的系统怎么办"
    pts={[["降级阶梯", "一档一档往下走"], ["熔断器", "替你忍住手"], ["演练计划", "没练过，等于没有"]]}
    art={<Sheet tone="bubblegum" head="降级方案" tag="半夜照着做" rows={[["第一档", "切到备用模型"], ["第二档", "停掉自动打标签"], ["跟用户说", "主流程不受影响"]]} />} />;
}

function LadderSlide() {
  return (
    <Frame slideId="ladder" eyebrow="从最轻的一档开始点" title="变差，也要一档一档来" compact>
      <Order top="用户几乎没感觉" bottom="用户明显在等" deal={[2, 0, 3, 1]} end="大部分故障，最好停在前两档。" items={[
        { text: "切到备用模型或备用区域" },
        { text: "停掉打标签、写摘要", no: "这一档用户已经看得出少了东西，还有更轻的没用。" },
        { text: "给缓存的旧答案，并说明白", no: "给旧答案挺重的了，先看看有没有不伤主流程的办法。" },
        { text: "排队，稍后处理", no: "让人等是最后一招，前面还有路。" }
      ]} />
    </Frame>
  );
}

type Fuse = { s: "closed" | "open" | "half"; fails: number; ok: number; log: string };
function BreakerSlide() {
  const step = useStep("breaker");
  const [up, setUp] = useState(false);
  const [f, setF] = useState<Fuse>({ s: "closed", fails: 0, ok: 0, log: "开关合着，请求正常往上走" });
  const send = () => {
    if (f.s === "open") { setF({ ...f, log: "没去敲门，直接走降级。用户马上有回应" }); return; }
    if (up) {
      if (f.s === "half") { const ok = f.ok + 1; setF(ok >= 3 ? { s: "closed", fails: 0, ok: 0, log: "3 个都成功，开关合上，恢复正常" } : { ...f, ok, log: `试探成功 ${ok} 个，还差 ${3 - ok} 个` }); }
      else setF({ ...f, fails: 0, log: "成功，一切正常" });
      return;
    }
    if (f.s === "half") { setF({ s: "open", fails: 5, ok: 0, log: "试探失败，再断开 30 秒" }); return; }
    const fails = f.fails + 1;
    setF(fails >= 5 ? { s: "open", fails, ok: 0, log: "连着失败 5 次，啪，断开" } : { ...f, fails, log: `敲门没人应，失败 ${fails} 次` });
  };
  const name = { closed: "合着", open: "断开", half: "半开" }[f.s];
  return (
    <Frame slideId="breaker" eyebrow="老师演示 · 你来按" title="熔断器，替你忍住手" tone="night">
      <div className="fuse">
        <div className="fuse-box you">你的系统</div>
        <div className={`wire ${f.s}`} aria-hidden><i /><u /><i /></div>
        <div className={`fuse-box ${up ? "up" : "down"}`}>上游<small>{up ? "好了" : "躺着呢"}</small></div>
      </div>
      <div className="fuse-read" role="status"><b className={f.s}>{name}</b><p>{f.log}</p><div className="dots" aria-hidden>{Array.from({ length: 5 }, (_, i) => <i key={i} className={i < f.fails ? "on" : ""} />)}</div></div>
      <div className="fuse-keys">
        <button type="button" className="big-btn" data-sweep onClick={send}>发一个请求</button>
        <button type="button" data-sweep disabled={f.s !== "open"} onClick={() => setF({ ...f, s: "half", ok: 0, log: "30 秒到了，放 3 个请求去试试" })}>等 30 秒</button>
        <button type="button" data-sweep aria-pressed={up} onClick={() => setUp(!up)}>{up ? "让上游再挂一次" : "把上游修好"}</button>
      </div>
      <p className={`fuse-foot ${show(step, 2)}`}>5 次、30 秒、3 个，都要写进方案里</p>
    </Frame>
  );
}

function SpareSlide() {
  return (
    <Frame slideId="spare" eyebrow="听着像保险，其实是另一套" title="换过去以前，先对四样">
      <Cases step={useStep("spare")} ask="主路上有的，备用有吗？" items={[
        { tab: "提示词", tag: "要重新评估", big: "格式可能变，下游就卡住", text: "主路上调好的提示词，换个模型，先跑一遍评估。", tone: "sky" },
        { tab: "缓存和额度", tag: "要提前算", big: "缓存是空的，额度可能更小", text: "第一批请求全要重新处理。流量一转过来，又撞上 429。", tone: "sunshine" },
        { tab: "功能", tag: "要列对照表", big: "你依赖的那项，可能没有", text: "各平台的功能、区域、模型标识都不完全一样。缺一项，就要先想好怎么办。", tone: "coral" }
      ]} />
    </Frame>
  );
}

function RouteSlide() {
  return (
    <Frame slideId="route" eyebrow="你来当调度" title="这个失败，送去备用吗？" compact>
      <Sorter label="主路径回来的是" bins={[{ id: "go", name: "送去备用", tone: "mint" }, { id: "self", name: "自己修", tone: "coral" }, { id: "look", name: "先看类别", tone: "bubblegum" }]} items={[
        { text: "一直是 529，主路径太忙了", to: "go", chip: "过载", why: "忙的是主路径，换条路可能就通了。", no: "毛病在主路径那一头，跟请求没关系。" },
        { text: "max_tokens，写到一半断了", to: "self", chip: "截断", why: "上限是你给的，去加上限，或者接着写。", no: "换个模型，纸还是那么长。" },
        { text: "refusal，模型不答应", to: "look", chip: "拒绝", why: "先读 stop_details，再决定换备用模型还是转给人。", no: "它不是坏了。先看看它为什么不答应。" },
        { text: "主路径 429，备用还有额度", to: "go", chip: "限流", why: "那边还有空位，送过去正好。", no: "额度是各算各的，备用那边还空着呢。" },
        { text: "400，参数名写错了", to: "self", chip: "写错了", why: "改代码。送到哪儿都会被退回来。", no: "地址写错的信，换个邮局也寄不到。" },
        { text: "500，服务端连着出错", to: "go", chip: "服务端出错", why: "主路径那边的故障，换条路值得一试。", no: "这是那一头出的错，跟你的请求没关系。" }
      ]} end={<>对面的毛病，换条路。<br />自己的毛病，自己修。拒绝，先看类别。</>} />
    </Frame>
  );
}

const SAY = [
  { t: "什么都不写", mood: "昨天的价格？我刚照这个答应客户了！", ok: false, tip: "旧答案被当成新的，比挂掉还麻烦。" },
  { t: "Error 529 upstream overloaded, retry later", mood: "……这是在骂我吗？", ok: false, tip: "说的是实话，可惜没人听得懂。" },
  { t: "这是之前的答复，系统恢复后会更新", mood: "行，那我先参考，晚点再看一眼。", ok: true, tip: "一句人话，用户就知道该怎么用它了。" }
];
function TellSlide() {
  const step = useStep("tell");
  const [at, setAt] = useState<number | null>(null);
  return (
    <Frame slideId="tell" eyebrow="页面上正显示昨天的答案" title="旁边该写哪句话？">
      <div className="tell"><div className="tell-picks" role="group" aria-label="写哪句">{SAY.map((s, i) => <button key={s.t} type="button" data-sweep className={at === i ? (s.ok ? "good" : "bad") : ""} aria-pressed={at === i} onClick={() => setAt(i)}>{s.t}</button>)}</div>
        <div className={`face ${at === null ? "" : SAY[at].ok ? "happy" : "upset"}`} role="status"><i aria-hidden><u /><u /><s /></i><p>{at === null ? "用户正看着屏幕" : SAY[at].mood}</p></div></div>
      <p className="tell-tip">{at === null ? "点一句，看看他的反应" : SAY[at].tip}</p>
      <p className={`foot-line ${show(step, 2)}`}>还要写好：<span className="marker">什么时候退回上一档，谁确认</span></p>
    </Frame>
  );
}

function RateSlide() {
  const [open, setOpen] = useState(false);
  const step = useStep("rate");
  return (
    <Frame slideId="rate" eyebrow="看板上写着 73%" title="备用是不是不行？" tone="night">
      <div className={`rate ${open ? "open" : ""}`}>
        <div className="rate-a"><b>{open ? "100%" : "73%"}</b><span>{open ? "800 次限流和过载，全成功" : "1,100 次里，成功 800 次"}</span></div>
        <div className="rate-b"><b>0%</b><span>300 次截断，送过去也没用</span></div>
      </div>
      <button type="button" className="big-btn" data-sweep aria-pressed={open} onClick={() => setOpen(!open)}>{open ? "合起来看" : "拆开看"}</button>
      <p className={`tank-say ${show(step, 2)}`}>备用好好的，是我们送错了人</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="工单助手的降级方案" compact>
      <SheetMaker practiceId="degrade" storeKey="degrade" title="降级方案 · 一页纸" doneTitle="半夜照着做就行" next="再写一份演练单：哪天切、切多少流量、查哪几项，查完更新哪张对照表。"
        sample={{ switch: "主路径连续几分钟 529 或 429，才切备用", off: "先停自动打标签和摘要，起草回复不动", tell: "这是之前的答复，恢复后会更新", fuse: "连续失败 5 次断开，30 秒后放 3 个试探", back: "主路径稳定 10 分钟，值班负责人确认后退回", drill: "每月一次，切一小部分流量，查功能、额度和质量" }}
        fields={[
          { id: "switch", name: "什么时候切", ask: "什么情况下切到备用？", picks: [{ t: "失败一次就切", no: "网络抖一下就跳过去，又跳回来，两边都不安稳。" }, { t: "持续 529 或 429，几分钟不见好" }, { t: "等老板说切再切", no: "半夜老板在睡觉。条件要写死在这页上。" }] },
          { id: "off", name: "先停什么", ask: "额度紧张，先停哪个功能？", picks: [{ t: "起草回复", no: "客户等的就是它，停了这个助手就没用了。" }, { t: "自动打标签和写摘要" }] },
          { id: "tell", name: "怎么说", ask: "给了缓存的旧答案，页面上写什么？", picks: [{ t: "不写，别让用户担心", no: "他会把昨天的价格当成今天的。" }, { t: "这是之前的答复，恢复后会更新" }] },
          { id: "fuse", name: "熔断参数", ask: "熔断器怎么设？", picks: [{ t: "断开以后，等人手动打开", no: "没人醒着的时候，它就一直断着。" }, { t: "连着失败 5 次断开，30 秒后放 3 个试探" }, { t: "不断开，多重试几次就好", no: "重试是再来一次，熔断是先别碰它。上游都躺下了。" }] },
          { id: "back", name: "怎么回来", ask: "恢复以后，谁来确认退回上一档？", hint: "写一个条件，再写一个人。", min: 5, place: "比如：稳定 10 分钟，值班的人确认" },
          { id: "drill", name: "演练", ask: "多久练一次？", picks: [{ t: "有空的时候练", no: "有空的那天永远不会来。" }, { t: "每月一次，切一小部分流量，查功能、额度和质量" }] }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="出事以后，最后悔说过的" tone="night">
      <Traps step={step} items={[
        { say: "我们有备用平台，稳的", fix: "上次切过去是哪天", note: "没演练过的备用，等于没有" },
        { say: "先给旧答案，别让用户发现", fix: "发现那天更难收场", note: "一句话说清楚就行" },
        { say: "连着失败，那就多试几次", fix: "先别碰它", note: "连续失败该熔断，不是加重试" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <LadderSlide key="ladder" />, <BreakerSlide key="breaker" />, <SpareSlide key="spare" />, <RouteSlide key="route" />, <TellSlide key="tell" />,
  <Check key="check" title="失败的全送去备用，行吗？" />, <RateSlide key="rate" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
