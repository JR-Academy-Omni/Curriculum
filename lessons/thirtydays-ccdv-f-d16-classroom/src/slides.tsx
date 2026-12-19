import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverStack, Say, Sorter, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 16 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["裁剪", "压缩", "交出去", "重新开始"].map((text) => ({ text }))}><CoverStack items={["第 20 页网页", "第 2 页网页", "你的要求"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">聊着聊着，<br />把你忘了</h1>
        <p className="lead cover-in">长会话，<br />先裁，再压</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>瘦了身的工具</b></p>
      </div>
    </Frame>
  );
}

const SPREAD = [[-190, -70, -8], [120, -90, 6], [-60, 40, 4], [170, 60, -7], [-210, 80, 9], [20, -30, -3], [60, 90, 7], [-120, -10, -5]];

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ slim: boolean; n: number } | null>(null);
  const { slim, n } = own ?? (isClassroom && Number.isFinite(step) ? { slim: step >= 2, n: [1, 8, 8, 8][Math.min(step, 3)] } : { slim: false, n: 0 });
  const lost = !slim && n >= 5;
  return (
    <Frame slideId="desk" eyebrow="盯着那张便签" title="它的桌子" compact>
      <div className="split mid wide-r">
        <div className="col"><Tabs names={["整页拿回来", "只带要点"]} now={slim ? 1 : 0} pick={(i) => setOwn({ slim: i === 1, n: 0 })} /><div className="row"><button type="button" className="big-btn run-btn" disabled={n >= 8} onClick={() => setOwn({ slim, n: n + 1 })}>再搜一次</button><b className="read-n">{n} 次</b></div><p className={`pitch ${lost ? "bad" : ""}`} key={String(lost)}>{lost ? "“推荐这台二手的，800 块！”" : n ? "“这台新的，480，没超预算。”" : "“我这就去找。”"}</p></div>
        <div className="desk"><div className="sticky">预算不超过 500<br />不要二手</div>{SPREAD.slice(0, n).map(([x, y, r], i) => slim ? <i key={i} className="chip" style={{ left: 30 + i * 84, transform: `rotate(${r}deg)` }} /> : <i key={i} className="page" style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${r}deg)` }}><u /><u /><u /><u /></i>)}</div>
      </div>
      <Say>{lost ? "便签压在底下，它看不见你的要求了" : n >= 8 ? "同样搜了八次，便签还在" : "每搜一次，桌上多一张纸"}</Say>
    </Frame>
  );
}

function WaysSlide() {
  return (
    <Frame slideId="ways" eyebrow="先裁，再压" title="这种情况，用哪一招？" compact>
      <Sorter slideId="ways" at={2} bins={[{ id: "cut", name: "裁剪", note: "少拿进来" }, { id: "sum", name: "压缩", note: "旧的变摘要" }, { id: "sub", name: "交给 subagent", note: "只要结论" }, { id: "new", name: "开新会话", note: "带着交接走" }]} items={[
        { text: "一个工具每次返回两万 token，只用得上三行", bin: "cut", why: "让工具少返回，最治本" },
        { text: "客服聊了两小时，还得接着聊", bin: "sum", why: "不能断，就把旧的变成摘要" },
        { text: "读完 40 份日志，只想知道哪天出的错", bin: "sub", why: "读很多，要很少" },
        { text: "资料收集完了，现在开始写报告", bin: "new", why: "换阶段了，带着结论重新开始" },
        { text: "上周的搜索结果，用过一次还留着", bin: "cut", why: "用过的旧结果，清掉" }
      ]} done="先问一句：这东西，该进来吗？" />
    </Frame>
  );
}

const PIECES = [{ n: "标题", t: 20, keep: true }, { n: "脚本", t: 5200 }, { n: "发布日期", t: 12, keep: true }, { n: "样式", t: 3600 }, { n: "导航菜单", t: 1400 }, { n: "网址", t: 30, keep: true }, { n: "广告", t: 2100 }, { n: "相关的三段", t: 520, keep: true }, { n: "用户评论", t: 2300 }];

function SlimSlide() {
  const step = useStep("slim");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<string[] | null>(null);
  const junk = PIECES.filter((p) => !p.keep).map((p) => p.n);
  const off = own ?? (isClassroom && Number.isFinite(step) ? [[], junk, junk][Math.min(step, 2)] : []);
  const total = PIECES.filter((p) => !off.includes(p.n)).reduce((a, p) => a + p.t, 0);
  const lostGood = PIECES.some((p) => p.keep && off.includes(p.n));
  const clean = junk.every((j) => off.includes(j));
  return (
    <Frame slideId="slim" eyebrow="fetch_page 返回的东西" title="用户问：多少钱？什么时候出的？" tone="night" compact>
      <div className="split mid wide-l">
        <div className="pieces">{PIECES.map((p) => <button key={p.n} type="button" aria-pressed={!off.includes(p.n)} className={off.includes(p.n) ? "gone" : ""} onClick={() => setOwn(off.includes(p.n) ? off.filter((x) => x !== p.n) : [...off, p.n])}>{p.n}</button>)}</div>
        <div className="col center"><p className="big-num weight">{total.toLocaleString("en-US")}<small>token</small></p><div className="scale"><i className={clean ? "g-mint" : "g-coral"} style={{ width: `${Math.max(total / 152, 3)}%` }} /></div></div>
      </div>
      <Say>{lostGood ? "这个要留着，不然答不上来" : clean ? "剩下的，正好够回答" : off.length ? "接着点，还有用不上的" : "点掉用不上的"}</Say>
    </Frame>
  );
}

const TALK = ["订单 A-2093，杯子碎了", "在布里斯班，周末都在家", "说好了：退 38 元，不用寄回"];

function SqueezeSlide() {
  const step = useStep("squeeze");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ rule: boolean; done: boolean } | null>(null);
  const { rule, done } = own ?? (isClassroom && Number.isFinite(step) ? { rule: step >= 2, done: step >= 1 } : { rule: false, done: false });
  return (
    <Frame slideId="squeeze" eyebrow="前面聊了四十轮" title="压成一小段，丢了什么？" compact>
      <div className="split">
        <div className={`talk ${done ? "pressed" : ""}`}>{TALK.map((t) => <p key={t}>{t}</p>)}<p className="dots-line">……还有三十多句</p></div>
        <div className="col center"><Switch on={rule} onChange={(v) => setOwn({ rule: v, done: false })}>点名：编号、金额、决定都留下</Switch><div className="row"><button type="button" className="big-btn run-btn" onClick={() => setOwn({ rule, done: !done })}>{done ? "恢复原文" : "压缩"}</button></div>
          <div className={`digest ${done ? (rule ? "ok" : "bad") : ""}`} key={`${rule}${done}`}>{!done ? "摘要会出现在这儿" : rule ? <>订单 <b>A-2093</b>，杯子碎了。已定：退 <b>38 元</b>，不用寄回。</> : "客户反映商品破损，双方已友好协商处理方案。"}</div></div>
      </div>
      <Say>{!done ? "压一下，看看剩什么" : rule ? "编号、金额、决定，都在" : "读着挺顺。订单号呢？退多少呢？"}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="搜了二十次以后" compact>
      <ExamQuestion practiceId="html"
        en="A research agent's search tool returns whole pages of HTML, often over 15,000 tokens each. After about twenty calls it ignores the user's original limits. Which change addresses the cause?"
        zh="研究 agent 的搜索工具返回整页 HTML，一次常超过 15,000 token。大约二十次后，它就不管用户最初的限制了。哪个改法治到根上？"
        options={[
          { en: "Return only the relevant text, and clear old tool results.", zh: "只返回相关文字，并清掉旧的工具结果。", outcome: "correct" },
          { en: "Repeat the user's limits at the end of every tool result.", zh: "每个工具结果末尾，重复一遍用户的限制。", outcome: "wrong:repeat" },
          { en: "Switch to a model that is better at following instructions.", zh: "换一个更听指令的模型。", outcome: "wrong:model" },
          { en: "Increase max_tokens so that the agent has more room to reply.", zh: "调高 max_tokens，给它更多回答空间。", outcome: "wrong:limit" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师写给你看" title="先裁，再清，最后压" tone="night" compact>
      <CodeLens slideId="demo" lines={[
        { t: "def fetch_page(url, question):", k: 0 },
        { t: "    page = extract_text(get(url))", k: 0 },
        { t: "    return {\"title\", \"date\", \"url\",", k: 0 },
        { t: "            \"passages\": top3(page)}", k: 0 },
        { t: "" },
        { t: "edits = [{", k: 1 },
        { t: "  \"type\": \"clear_tool_uses_20250919\",", k: 1 },
        { t: "  \"clear_at_least\": ENOUGH}]", k: 2 },
        { t: "" },
        { t: "KEEP = \"用户的限制原话、已定的事、", k: 3 },
        { t: "        编号、网址，必须保留\"", k: 3 }
      ]} notes={[
        { title: "工具里先抽好", text: "只返回标题、日期、网址、三段相关的" },
        { title: "旧结果换成占位", text: "平台自带，超过一个量就从最早的清起" },
        { title: "攒够一批再清", text: "一清，前缀就变，缓存要重写" },
        { title: "点名留下", text: "写进压缩要求里，不靠运气" }
      ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="slim-list" title="你的瘦身单" file="CCDV-F Day 16 · 工具瘦身和压缩清单"
    teacher={["先让工具少返回", "标题、日期、网址、相关的三段", "预算上限、订单号、已经说好的退款金额", "带一份交接摘要，开新会话"]}
    foot="改之前先记一个数"
    steps={[
      { kind: "pick", label: "第一步做什么", ask: "上下文太长了，第一步做什么？", outcome: "wrong:first", hint: "它当初该进来吗？", options: [{ text: "马上压缩", ok: false }, { text: "先让工具少返回", ok: true }, { text: "多提醒它几遍", ok: false }] },
      { kind: "write", label: "工具只返回", ask: "你的工具，只该返回哪几个字段？", outcome: "wrong:fields", like: "比如：标题、日期、网址、相关的三段", hint: "写出字段名", min: 6 },
      { kind: "write", label: "压缩时留下", ask: "压缩的时候，哪三样绝不能丢？", outcome: "wrong:keep", like: "比如：预算上限、订单号、说好的退款金额", hint: "写具体的，别写“重要信息”", min: 8, mustNot: ["重要信息", "所有重要信息"] },
      { kind: "pick", label: "换阶段时", ask: "资料收集完，要开始写报告了？", outcome: "wrong:phase", hint: "原文还用得上吗？", options: [{ text: "让它忽略前面的消息", ok: false }, { text: "全留着，以防万一", ok: false }, { text: "带一份交接摘要，开新会话", ok: true }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["别塞满", "先裁", "点名留"]} links={[
    { name: "Automatic Context Compaction", from: "官方 Notebook", note: "看摘要怎么定制，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb" },
    { name: "Context editing", from: "Claude 文档", note: "看 Tool result clearing", url: "https://platform.claude.com/docs/en/build-with-claude/context-editing" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <DeskSlide key="desk" />, <WaysSlide key="ways" />, <SlimSlide key="slim" />, <SqueezeSlide key="squeeze" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="下意识的反应" title="三个念头，翻过来看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "sum", front: "太长了？加个总结", back: "先问该不该进来", more: "不该进来的，就别让它进来" },
      { id: "auto", front: "压缩会自己挑重点", back: "它挑的不是你要的", more: "编号、金额、决定，点名留下" },
      { id: "nag", front: "怕它忘，每次提醒一遍", back: "越提醒越挤", more: "把旧的清走，要求自然露出来" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
