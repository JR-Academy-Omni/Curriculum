import { useState } from "react";

// Day 22 · 知识源和连接器怎么管. One page per narration section, in the same order.

import { Ask, Cover, Judge, Series } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** A milk carton with a date on it; an old one droops and goes off-colour. */
const Milk = ({ old = false, date }: { old?: boolean; date: string }) => <svg className={`milk22${old ? " old" : ""}`} viewBox="0 0 160 240" aria-hidden><path className="roof" d="M20 78L46 20h68l26 58z" /><path className="box" d="M20 78h120v146a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z" /><rect className="band" x="20" y="116" width="120" height="56" /><text x="80" y="154" textAnchor="middle">{date}</text></svg>;

const CoverArt = () => <div className="fridge22 cover22"><div><Milk old date="三月" /><Milk date="昨天" /></div><div><Milk old date="最终版" /><Milk old date="最终版2" /></div></div>;

/* ───────────── 2 · 桶和水管 ───────────── */

const PRICES = [199, 179, 229, 159];

function Two() {
  const step = useStep("two");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom && step >= 2 ? 1 : 0);
  return (
    <Frame slideId="two" eyebrow="两条路" title="上游改了，谁知道？" tone="night">
      <div className="river22">
        <div className="src22"><span>上游的原文件</span><b key={n}>¥{PRICES[n % 4]}</b><button type="button" className="run-btn" onClick={() => setMine(n + 1)}>改个价</button></div>
        <div className="ways22">
          <div className="way22 tint-sky"><svg viewBox="0 0 120 110" aria-hidden><path d="M18 24h84l-12 78H30z" /><path className="h" d="M18 24C30-6 90-6 102 24" /></svg><div><strong>上传</strong><span>接了一桶，就停在那天</span></div><b>¥{PRICES[0]}</b>{n % 4 > 0 && <em>旧了</em>}</div>
          <div className="way22 tint-mint"><svg viewBox="0 0 120 110" aria-hidden><path d="M0 30h66a30 30 0 0 1 30 30v10H66V60H0z" /><circle className="drop" key={n} cx="81" cy="92" r="11" /></svg><div><strong>连接器</strong><span>通着源头，跟着变</span></div><b key={n}>¥{PRICES[n % 4]}</b></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 多粗 ───────────── */

const PILE = ["薪酬表", "客户合同", "本季度计划", "转来的邮件", "体检报告", "别组的预算", "离职面谈", "合影"];

function Scope() {
  const step = useStep("scope");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const wide = mine ?? !(isClassroom && step >= 2);
  return (
    <Frame slideId="scope" eyebrow="你看得到的，它就看得到" title="这根水管，开多大？">
      <div className={`pile22${wide ? " wide" : ""}`}>{PILE.map((x) => <div key={x} className={x === "本季度计划" ? "need" : wide ? "seen" : ""}><i aria-hidden />{x}</div>)}</div>
      <div className="b-row scope-end22"><div className="b-switch" role="group" aria-label="给它看多少"><button type="button" aria-pressed={wide} className={wide ? "on" : ""} onClick={() => setMine(true)}>整个网盘</button><button type="button" aria-pressed={!wide} className={wide ? "" : "on"} onClick={() => setMine(false)}>就这一份</button></div><p className="b-big" role="status">{wide ? "它够得着 8 份，你只要 1 份" : "够用了，还干净"}</p></div>
    </Frame>
  );
}

/* ───────────── 4 · 旧的更糟 ───────────── */

const KEPT = [{ k: "没放价目表", a: "资料里没写，需要你补充。", v: "老实。你去补一份就行", tint: "sky" }, { k: "放了张旧的", a: "满两百，减五十！", v: "错了，还特别自信", tint: "coral" }, { k: "旧的 + “请用最新的”", a: "满两百，减五十！", v: "它手里没有新的呀", tint: "coral" }, { k: "换成新的", a: "满两百，减三十。", v: "对了。写上谁来管", tint: "mint" }] as const;

function Stale() {
  const step = useStep("stale");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const K = KEPT[at];
  return (
    <Frame slideId="stale" eyebrow="满两百，减多少？" title="旧的，比没有更糟" tone="night">
      <div className="b-cols r shelf-row22">
        <div className="b-stack opts22" role="group" aria-label="冰箱里放了什么">{KEPT.map((x, i) => <button key={x.k} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.k}</button>)}</div>
        <div className={`reply22 tint-${K.tint}`} key={at} role="status"><p>“{K.a}”</p><strong>{K.v}</strong></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="competitor-brief" title="竞品简报，三份资料"
    scene={<div className="b-quote tint-coral three22"><div><p><b>白皮书</b>去年定稿</p><p><b>竞品价格</b>天天更新</p><p><b>发言稿</b>没写完</p></div><footer>哪份留，哪份走？</footer></div>}
    en="What should she do?" zh="她该怎么安排？"
    options={[
      { en: "Upload the white paper, link the live prices, remove the draft.", zh: "白皮书上传，价格连源头，草稿拿掉。", outcome: "correct" },
      { en: "Upload the white paper, link the prices, keep the draft just in case.", zh: "白皮书上传，价格连源头，草稿留着备用。", outcome: "wrong:draft" },
      { en: "Link all three of them, since connectors are always up to date.", zh: "三份都用连接器，反正总是最新的。", outcome: "wrong:all" },
      { en: "Upload the white paper and prices every Monday; remove the draft.", zh: "每周一上传白皮书和价格，草稿拿掉。", outcome: "wrong:weekly" }
    ]} />
);

/* ───────────── 6 · 大扫除 ───────────── */

const FILES = [
  { t: "门店服务手册", d: "定稿，没变过", act: "留着", tint: "mint" }, { t: "促销规则", d: "每周都改，这份是上个月的", act: "接源头", tint: "sky" }, { t: "退换货说明", d: "现在还在用", act: "留着", tint: "mint" },
  { t: "退换货说明 副本", d: "一模一样", act: "扔", tint: "coral" }, { t: "发布会彩排稿", d: "跟门店没关系", act: "扔", tint: "coral" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const n = FILES.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="门店冰箱，大扫除" compact>
      <div className="fridge22 shelf22" role="group" aria-label="五份文件">{FILES.map((f, i) => <button key={f.t} type="button" data-noclip aria-pressed={open(i)} className={open(i) ? `open tint-${f.tint}${f.act === "扔" ? " out" : ""}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{f.t}</strong>{open(i) ? <><span>{f.d}</span><em>{f.act}</em></> : <span>看一眼</span>}</button>)}</div>
      <p className="clean22" role="status">{n === 5 ? <>店长管，<span className="marker">每月第一周看一遍</span></> : `还有 ${5 - n} 份没看`}</p>
    </Frame>
  );
}

/* ───────────── 7 · 你的冰箱 ───────────── */

const Practice = () => (
  <Series practiceId="fridge-list" title="给你的资料，贴标签" count={3} unit="第 # 份"
    fields={[{ id: "what", label: "是什么", hint: "每周更新的报价单" }, { id: "who", label: "谁来管，多久看一次", hint: "小林，每周一看" }]}
    picks={[{ id: "go", ask: "怎么放", options: [{ name: "接源头", tint: "sky" }, { name: "上传一份", tint: "mint" }, { name: "扔掉", tint: "coral" }] }]}
    check={(all) => all.some((e) => e.pick.go !== "扔掉" && /团队|大家|相关|部门|所有人/.test(e.text.who)) ? "wrong:owner" : all.every((e) => e.pick.go !== "扔掉") ? "wrong:keep" : all.some((e) => e.pick.go !== "扔掉" && !/每|天|周|月|季|年/.test(e.text.who)) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="该这么做吗？" tone="night">
    <Judge yes="对" no="不对" items={[
      { say: "连接器更高级，全都用它", truth: false, why: "不比高级。会变的接源头，定稿的传一份就好。" },
      { say: "多传点，总没坏处", truth: false, why: "用不上的，都是噪音，它可能正好翻到那份。" },
      { say: "日历上定个日子，再看一遍", truth: true, why: "今天干净，三个月后又乱了。十分钟就够。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="看一眼日期"
    keeps={[
      { big: "会变吗？", text: "会变，接源头；定稿，传一份", tint: "sky" },
      { big: "就这一份", text: "用得着的才接，别开整个网盘", tint: "mint" },
      { big: "谁来管？", text: "旧的换，重复的删，写上名字", tint: "coral" }
    ]}
    next="昨天还好好的，今天怎么就不对了？"
    watch={{ title: "Getting started with connectors in Claude.ai", why: "连上以后是什么样子，四分钟看明白。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=_jjSS0qGFbI", length: "3 分 43 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这盒奶<br />还能喝吗？</>} lead="看看你给 Claude 的资料，过期没有" orbit={["最终版", "最终版2", "真的最终版", "谁放的？"]} art={<CoverArt />} />,
  <Two />, <Scope />, <Stale />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
