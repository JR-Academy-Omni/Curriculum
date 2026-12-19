import { useState } from "react";

import { Check, Cover, Dial, Sheet, SheetMaker, Sorter, Spotter, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["缓存读", "重试", "批处理", "输出", "路由", "预算"]} title={<>账单翻倍，<br />先找热水器</>} lead="别急着拔冰箱"
    pts={[["拆账", "谁吃掉的"], ["算成品", "交货才算数"], ["拧阀门", "先拧不疼的"]]}
    art={<Sheet tone="sunshine" head="本月账单" tag="×2" rows={[["上个月", "100"], ["这个月", "200"], ["老板说", "？"]]} stamp="谁干的" />} />;
}

const ROUTES: [string, number, number, string][] = [["工单助手", 40, 140, "coral"], ["周报摘要", 30, 30, "sky"], ["自动分拣", 20, 18, "sunshine"], ["HR 助手", 10, 12, "mint"]];
function HeaterSlide() {
  const step = useStep("heater");
  const { isClassroom } = useLesson();
  const [off, setOff] = useState<number | null | undefined>(undefined);
  const now = off === undefined ? (isClassroom && step >= 1 ? 0 : null) : off;
  const bill = ROUTES.reduce((s, r, i) => s + (i === now ? 0 : r[2]), 0);
  return (
    <Frame slideId="heater" eyebrow="上个月一共 100，这个月 200" title="关一个，看账单掉多少" tone="night">
      <div className="house">
        <div className="switches">{ROUTES.map(([n, , v], i) => <button key={n} type="button" data-sweep aria-pressed={i === now} className={i === now ? "off" : ""} onClick={() => setOff(i === now ? null : i)}><b>{n}</b><i aria-hidden><u /></i><span>{i === now ? "关了" : v}</span></button>)}</div>
        <div className="tank"><div className="fill" aria-hidden>{ROUTES.map(([n, , v, t], i) => <u key={n} className={`t-${t}`} style={{ height: `${i === now ? 0 : v / 2}%` }} />)}</div><p role="status"><small>账单</small><b>{bill}</b>{now === 0 ? "就是它" : now === null ? "还是翻倍" : "没掉多少"}</p></div>
      </div>
      <p className={`meter ${show(step, 2)}`}>工单助手的缓存读：上个月有，<b>这个月 0</b></p>
    </Frame>
  );
}

function UnitSlide() {
  const step = useStep("unit");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const done = tap ?? (isClassroom && step >= 1);
  const a = done ? [["跑一遍", 100, "sky"], ["重做 40 次", 40, "sunshine"], ["请贵的收拾 30 次", 150, "coral"]] : [["跑一次", 1, "sky"]];
  const b = done ? [["跑一遍，再重做 5 次", 200, "sky"], ["", 10, "sunshine"]] : [["跑一次", 2, "sky"]];
  const bar = (name: string, parts: (string | number)[][], per: string, win: boolean) => <div className={`build ${win ? "win" : ""}`}><b>{name}</b><div>{parts.map(([t, n, c]) => <i key={t} className={`t-${c}`} style={{ flexGrow: Number(n) }}><span>{t}</span></i>)}<s style={{ flexGrow: (done ? 300 : 3) - parts.reduce((s, p) => s + Number(p[1]), 0) }} /></div><strong>{per}</strong></div>;
  return (
    <Frame slideId="unit" eyebrow="甲，还是乙？" title={done ? "算到交货，乙便宜" : "看单次，甲便宜"}>
      <div className="two-way" role="group" aria-label="怎么算"><button type="button" data-sweep className={done ? "" : "on"} aria-pressed={!done} onClick={() => setTap(false)}>跑一次多少</button><button type="button" data-sweep className={done ? "on" : ""} aria-pressed={done} onClick={() => setTap(true)}>交一个合格的多少</button></div>
      <div className="builds" key={String(done)}>{bar("甲", a, done ? "2.9" : "1", !done)}{bar("乙", b, done ? "2.1" : "2", done)}</div>
      <p className={`foot-line ${show(step, 2)}`}>总花费，除以<span className="marker">合格交货的任务数</span></p>
    </Frame>
  );
}

function LeversSlide() {
  return (
    <Frame slideId="levers" eyebrow="省钱的阀门" title="随便拧，还是先考试？" compact>
      <Sorter label="阀门" bins={[{ id: "safe", name: "随便拧，答案不变", tone: "mint" }, { id: "exam", name: "先过评估，再拧", tone: "coral" }]} items={[
        { text: "固定的规则和工具，放进缓存", to: "safe", chip: "缓存", why: "发的内容一个字没改。先拧它。", no: "内容没变，变的只是怎么收费。" },
        { text: "换成小一号的模型", to: "exam", chip: "小模型", why: "换了个人来干活，当然要考试。", no: "换了个人答题，你敢说答案一样？" },
        { text: "半夜的报表，改走批处理，半价", to: "safe", chip: "批处理", why: "同一个模型，同样的题，就是晚点交。", no: "只是晚点交，答案没变。" },
        { text: "把 effort 调低一档", to: "exam", chip: "effort", why: "想得少了，难题上可能露馅。", no: "它想得少了，难的题还答得对吗？" },
        { text: "修好格式错误，别老重试", to: "safe", chip: "少重试", why: "客户拿到的还是那份合格的，白跑的没了。", no: "少跑几趟冤枉路，答案怎么会变差？" }
      ]} end={<>地上的零钱先捡完，<br />再去动模型。</>} />
    </Frame>
  );
}

function CascadeSlide() {
  const step = useStep("cascade");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const p = own ?? (isClassroom && step >= 1 ? 20 : 80);
  const cost = 100 + (100 - p) * 5;
  return (
    <Frame slideId="cascade" eyebrow="小的 1 份钱，大的 5 份钱" title={cost > 500 ? "亏了！还不如直接用大的" : cost === 500 ? "白忙一场，一样贵" : "省了。前提是它真搞得定"} tone="night">
      <div className="relay">
        <div className="relay-dots" aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < p ? "ok" : "up"} />)}</div>
        <div><Dial label="小模型搞定" unit="%" min={0} max={100} stepBy={10} value={p} onChange={setOwn} />
          <div className="pay"><p className="t-sky"><small>全用大的</small><b>500</b></p><p className={cost >= 500 ? "t-coral" : "t-mint"}><small>先小后大</small><b>{cost}</b></p></div></div>
      </div>
      <p className={`meter ${show(step, 2)}`}>没搞定的 {100 - p} 个：付两次钱，等两次</p>
    </Frame>
  );
}

function PrefixSlide() {
  return (
    <Frame slideId="prefix" eyebrow="缓存从头开始对" title="谁站错了位置？" compact>
      <Spotter title="工单助手 · 一次请求，从上往下" mono={false} ask="每次都会变的，点出来" done="全都挪到最后去。前面的，一个字都别动。" lines={[
        { t: "工具清单，每次随机排个顺序", hit: "工具排在最前面。顺序一变，后面全废。" },
        { t: "你是工单助手，按下面的规则回复", miss: "这句天天一样，站得没毛病。" },
        { t: "现在时间：10 点 32 分 07 秒", hit: "每一秒都不一样，这谁对得上？" },
        { t: "客户称呼：林女士，金牌会员", hit: "换个客户就变了。请他坐后排。" },
        { t: "退款政策全文", miss: "又长又不变，正该缓存的就是它。" },
        { t: "工单：我的退款怎么还没到？", miss: "它是会变，可它本来就在最后，没挡着谁。" }
      ]} />
    </Frame>
  );
}

function CalcSlide() {
  const step = useStep("calc");
  const { isClassroom } = useLesson();
  const [ownR, setR] = useState<number | null>(null);
  const [ownC, setC] = useState<boolean | null>(null);
  const r = ownR ?? (isClassroom && step >= 2 ? 3 : 15), cache = ownC ?? (isClassroom && step >= 1);
  const calls = 20000 * (100 + r) / 100, fixed = calls * 7000, vary = calls * 2000;
  const w = (n: number) => `${(n / 234e6) * 100}%`, yi = (n: number) => `${(n / 1e8).toFixed(2)} 亿`;
  return (
    <Frame slideId="calc" eyebrow="一天两万次 · 每次输入 9,000" title={`实际跑了 ${calls.toLocaleString("en-US")} 次`}>
      <div className="knob-row"><Dial label="重试" unit="%" min={0} max={30} value={r} onChange={setR} /><button type="button" data-sweep className={`toggle ${cache ? "on" : ""}`} aria-pressed={cache} onClick={() => setC(!cache)}><i aria-hidden><u /></i>{cache ? "缓存开着" : "缓存关着"}</button></div>
      <div className="pipe"><div className={cache ? "t-mint" : "t-coral"} style={{ width: w(fixed) }}><small>{cache ? "按缓存读收费，便宜" : "固定的规则，全价"}</small><b>{yi(fixed)}</b></div><div className="t-sunshine" style={{ width: w(vary) }}><small>每次都变的</small><b>{yi(vary)}</b></div></div>
      <p className="foot-line" role="status">{r <= 3 && cache ? "两个一起动，答案一个字没变" : cache ? <>第一次写进缓存，<span className="marker">要多付一点</span></> : "输入 token，按一天算"}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="20,000 次 · 输入 9,000，其中 7,000 固定 · 重试 15%" title="开一张对账单" compact>
      <SheetMaker practiceId="bill" storeKey="bill" title="路由对账单" doneTitle="账对上了" next="价格那一列先空着，打开官方定价页，把今天的价抄进去，再算一遍。"
        sample={{ calls: "23,000 次，重试也算", split: "1.61 亿读缓存，0.46 亿普通输入，另加首次写入", cut: "少 2,400 次", unit: "总花费 ÷ 合格交货的任务数", first: "先开缓存，再修格式，把重试降下来", proof: "同一份评估集，改前改后各跑一遍，分数没掉才上" }}
        fields={[
          { id: "calls", name: "实际调用", ask: "一天实际跑了多少次？", picks: [{ t: "20,000 次", no: "重试的那些，不收钱吗？" }, { t: "23,000 次" }] },
          { id: "split", name: "开缓存后", ask: "输入那部分，怎么收费？", picks: [{ t: "全部按缓存读的价", no: "工单正文每条都不一样，怎么读缓存？" }, { t: "固定的读缓存，变的按普通价，首次要写入" }] },
          { id: "cut", name: "重试降到 3%", ask: "一天能少跑多少次？", picks: [{ t: "2,400 次" }, { t: "3,000 次", no: "还有 3% 在重试呢，没降到零。" }] },
          { id: "unit", name: "按什么算", ask: "比划不划算，看哪个数？", picks: [{ t: "每次请求多少钱", no: "重做三遍的便宜货，看着也很便宜。" }, { t: "每个合格任务多少钱" }] },
          { id: "first", name: "先做哪个", ask: "先拧哪个阀门？", picks: [{ t: "先换小模型，见效快", no: "答案变差的速度，也很快。" }, { t: "先开缓存，再把重试降下来" }] },
          { id: "proof", name: "质量没变", ask: "你拿什么证明质量没掉？", hint: "写你会跑什么，跟什么比。", min: 6, place: "比如：同一份评估集，前后各跑一遍" }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="一说省钱，就容易这样" tone="night">
      <Traps step={step} items={[
        { say: "账单涨了，大家都省一点", fix: "热水器还开着呢", note: "先按路由拆，再动手" },
        { say: "各家文档放一起，命中高", fix: "那是别人家的合同", note: "共用的前缀，只放公共内容" },
        { say: "月底看账单就知道了", fix: "一晚上就能花光", note: "每个任务、每个租户，先设上限" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <HeaterSlide key="heater" />, <UnitSlide key="unit" />, <LeversSlide key="levers" />, <CascadeSlide key="cascade" />, <PrefixSlide key="prefix" />,
  <Check key="check" title="质量不许掉，先动哪里？" />, <CalcSlide key="calc" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
