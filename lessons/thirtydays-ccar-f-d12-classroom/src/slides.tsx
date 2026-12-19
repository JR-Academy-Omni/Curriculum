import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 12 facts: cca-f-cert-pack/thirty-days/day-12.md, Claude Code docs "How Claude remembers your project" and "Settings".

/* ───────────── 四张纸 ───────────── */

const SHEETS = [
  { name: "公司", path: "managed", who: "IT 统一发，人人都有" },
  { name: "个人", path: "~/.claude/CLAUDE.md", who: "只有你，所有项目" },
  { name: "项目", path: "./CLAUDE.md", who: "全队都有，跟着仓库" },
  { name: "本地", path: "CLAUDE.local.md", who: "只有你，只这个项目" }
];
function Sheets({ at, onPick }: { at: number; onPick?: (i: number) => void }) {
  return <div className="papers" data-free>{SHEETS.map((one, i) => onPick
    ? <button key={one.name} type="button" aria-pressed={at === i} className={`p${i + 1}${at === i ? " on" : ""}`} onClick={() => onPick(i)}><b>{one.name}</b></button>
    : <span key={one.name} className={`p${i + 1}${at === i ? " on" : ""}`}><b>{one.name}</b></span>)}</div>;
}
function LayersSlide() {
  const step = useStep("layers");
  const taught = Number.isFinite(step) ? Math.max(0, Math.min(step, 3)) : 2;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="layers" eyebrow="讲解" title="四层纸，叠在一起" tone="night">
      <div className="duo even"><Sheets at={at} onPick={setAt} /><div className="side-col paper-say" key={at}><b>{SHEETS[at].name}</b><code>{SHEETS[at].path}</code><p>{SHEETS[at].who}</p></div></div>
    </Frame>
  );
}

/* ───────────── 叠着看 ───────────── */

function StackSlide() {
  const step = useStep("stack");
  const [mode, setMode] = useState("myth");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "real" : "myth"); }, [step]);
  const real = mode === "real";
  return (
    <Frame slideId="stack" eyebrow="讲解" title="是叠着看，不是盖住">
      <div className="duo even">
        <div className={`overlay ${mode}`} data-free><p><em>个人</em>只用英文回复</p><p><em>项目</em>中英双语回复</p></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "myth", label: "你以为", good: false }, { id: "real", label: "其实", good: true }]} /><Verdict good={real} big={real ? "两句都看见" : "项目的赢了"}>{real ? "打架了，它可能随便挑一句。所以别写打架的规矩。" : "没有这回事，谁也盖不掉谁。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 三台电脑 ───────────── */

function LaptopSlide() {
  const step = useStep("laptop");
  const [mode, setMode] = useState("user");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "project" : "user"); }, [step]);
  const all = mode === "project";
  return (
    <Frame slideId="laptop" eyebrow="讲解" title="为什么只有小林的听话" tone="night">
      <div className="laptops">{["小林", "阿杰", "Mia"].map((who, i) => { const ok = all || i === 0; return <div key={who} className={ok ? "good" : "bad"}><p key={String(ok)}><b>Your order has shipped.</b>{ok && <span>你的订单已经发出。</span>}</p><em>{who}</em></div>; })}</div>
      <div className="lap-foot"><span>这条规矩写在</span><Switch value={mode} onChange={setMode} options={[{ id: "user", label: "小林的用户目录", good: false }, { id: "project", label: "项目的 CLAUDE.md", good: true }]} /></div>
    </Frame>
  );
}

const Note = () => <div className="sticky"><p>请不要进来！！！</p><span>CLAUDE.md</span></div>;
const Lock = () => <div className="padlock"><i /><b>进不来</b><span>permissions.deny</span></div>;
const Bell = () => <div className="sensor"><i /><i /><b>到点就响</b><span>hook</span></div>;

export const slides = [
  <Cover title={["一条规矩", "写在哪"]} lead="规矩写得清清楚楚，它就是不照做。多半是你写错了地方。" chips={["2 次提问", "动手做 2 件"]} orbit={["CLAUDE.md", "deny", "hook", "settings"]} art={<Sheets at={2} />} />,
  <LayersSlide />, <StackSlide />, <LaptopSlide />,
  <Frame slideId="soft" eyebrow="讲解" title="便利贴，门锁，感应器"><Tabs slideId="soft" panels={[
    { tab: "CLAUDE.md", big: "便利贴", text: "它会看，也尽量照做。没人能保证。", tone: "sun", art: <Note /> }, { tab: "权限规则", big: "门锁", text: "它想不想进都没用，程序直接拦住。", tone: "coral", art: <Lock /> }, { tab: "hook", big: "感应器", text: "到了那个点，一定会响。", tone: "mint", art: <Bell /> }
  ]} /></Frame>,
  <Frame slideId="three" eyebrow="讲解" title="先问，它是哪一类" tone="night"><Steps slideId="three" follow={[0, 0, 1, 2]} rows={[
    { k: "偏好", v: "最好这样，偶尔没做到也行", tone: "sun", note: "CLAUDE.md" }, { k: "禁令", v: "这个动作，不许发生", tone: "coral", note: "deny" }, { k: "必跑", v: "到了那个点，每次都做", tone: "mint", note: "hook" }
  ]} says={["比如，提交信息写中文。", "比如，不许读 .env。", "比如，改完就排好格式。"]} /></Frame>,
  <Frame slideId="peek" eyebrow="讲解" title="有一种禁令，得打开看看"><Tabs slideId="peek" follow={[0, 0, 1, 1]} side panels={[
    { tab: "用 deny", big: "全拦死了", text: "它不会打开来看，只好每一个都不放行。", tone: "coral", art: <div className="boxes shut"><b>✕</b><b>✕</b><b>✕</b></div> }, { tab: "用 hook", big: "只拦有密钥的", text: "打开检查，看见密钥就 exit 2。", tone: "mint", art: <div className="boxes"><b>✓</b><b className="no">密钥</b><b>✓</b></div> }
  ]} /></Frame>,
  <Frame slideId="settings" eyebrow="讲解" title="settings 这边，有大小" tone="night"><ol className="podium">{["公司", "命令行", "本地", "项目", "个人"].map((name, i) => <li key={name}><i>{i + 1}</i><b>{name}</b></li>)}</ol><p className="big-say">任何一层写了 deny，别的层都放不开。</p></Frame>,
  <Check slideId="check" practiceId="only-me" question="You want shorter answers in this project only, without changing anything for your teammates. Where does the rule go?" options={[
    ["./CLAUDE.md", "wrong:project"], ["~/.claude/CLAUDE.md", "wrong:user"], ["CLAUDE.local.md", "correct"], ["The managed file", "wrong:managed"]
  ]} art={<Sheets at={-1} />} />,
  <Check slideId="check2" practiceId="split-files" question="You split a long CLAUDE.md into five files and pull them in with @path. How much context do they use at startup?" options={[
    ["Less, because files are smaller.", "wrong:less"], ["The same as before.", "correct"], ["None until Claude needs them.", "wrong:demand"], ["Only the first file counts.", "wrong:lost"]
  ]} art={<div className="pieces"><b>一整份</b><i>拆开</i><p><u /><u /><u /><u /><u /></p></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="双语客服团队的规矩"><Steps slideId="demo" rows={[
    { k: "提交信息写中文", v: "偶尔忘了也不要紧", tone: "sun", note: "CLAUDE.md" }, { k: "不许读客户资料", v: "一次都不行", tone: "coral", note: "deny" }, { k: "改完就排好格式", v: "到点就得跑", tone: "mint", note: "hook" }, { k: "财年从 7 月 1 日算", v: "每次都用得上的常识", tone: "sky", note: "CLAUDE.md" }
  ]} says={["偏好，写下来就好。", "禁令，得有人真的拦。", "必跑，别靠它记得。", "常识，也写在 CLAUDE.md。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="八条规矩，分三处" tone="night"><Sorter practiceId="three-homes" ask="放哪？点下面的格子。" done="每条规矩，都回家了" bins={[{ id: "md", label: "CLAUDE.md", sub: "最好这样", tone: "sun" }, { id: "deny", label: "deny", sub: "不许发生", tone: "coral" }, { id: "hook", label: "hook", sub: "到点必跑，或要打开看", tone: "mint" }]} items={[
    { id: "beside", text: "测试文件写在被测文件旁边", tag: "测试放旁边", bin: "md", why: "对，最好这样。" }, { id: "rm", text: "不许运行 rm -rf", tag: "rm -rf", bin: "deny", why: "对，一次都不行。" }, { id: "fmt", text: "每次改完文件，自动排格式", tag: "排格式", bin: "hook", why: "对，到点就跑。" }, { id: "lead", text: "回复先给结论，再讲原因", tag: "先给结论", bin: "md", why: "对，说话的习惯。" }, { id: "secrets", text: "不许读 secrets 文件夹", tag: "secrets", bin: "deny", why: "对，路径写死，直接拦。" }, { id: "unit", text: "每次提交前，必须跑单元测试", tag: "跑测试", bin: "hook", why: "对，提交前那一刻。" }, { id: "prod", text: "不许改 production 的配置文件", tag: "生产配置", bin: "deny", why: "对，又是一条不许。" }, { id: "mail", text: "可以写日志，但里面有客户邮箱就不行", tag: "客户邮箱", bin: "hook", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="哪三句，写在这里管不住？"><Spot practiceId="wrong-home" ask="点出那三句，它们该搬家。" lines={[
    { id: "ts", text: "这个项目用 TypeScript。" }, { id: "env", text: "绝对不许读 .env！！！", fault: "搬去 deny" }, { id: "gst", text: "报价写清楚含不含 GST。" }, { id: "lint", text: "每次提交前，记得一定要跑 lint。", fault: "搬去 hook" }, { id: "cn", text: "文档用中文写。" }, { id: "push", text: "任何时候都不可以 git push。", fault: "搬去 deny" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "覆盖", wrong: "项目的更具体，所以它会盖掉个人的。", right: "不对，叠着看", why: "两句打架，没有谁赢。" },
    { short: "大声", wrong: "禁令多写几个感叹号，它就不敢了。", right: "不对，还是便利贴", why: "要拦住，用 deny 或者 hook。" },
    { short: "退出码", wrong: "hook 里 exit 1，这次动作就停了。", right: "不对，要 exit 2", why: "写成 1，动作照样做。" }
  ]} />,
  <Wrap lines={[["叠着看", "几层都读进来，打架没有谁赢"], ["三个家", "偏好 CLAUDE.md，禁令 deny，必跑 hook"], ["打开看", "PreToolUse 检查内容，exit 2 拦下"]]} tomorrow="测试文件散在几十个文件夹里，规矩怎么只对它们生效？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "How Claude remembers your project", why: "看 How CLAUDE.md files load 这一节", time: "10 分钟", url: "https://code.claude.com/docs/en/memory" },
    { kind: "推荐观看", title: "Writing a CLAUDE.md That Claude Actually Follows", why: "Anthropic 官方 YouTube，哪些规矩该换地方放，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=o9-NIQF9tNw", pick: true }
  ]} />
];
