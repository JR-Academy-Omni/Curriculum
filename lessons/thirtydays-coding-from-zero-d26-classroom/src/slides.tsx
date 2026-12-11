import { useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { COMPUTER_ENTRY, HTML25, JS25, PHONE_ENTRY, type AddressCheck, type Opened, checkAddress, openAddress, publishRecord, storageWith } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { savedEntries } from "./trackerLab";
import { CodeLines, LiveTracker, showList, useTrackerRefresh } from "./trackerView";

const ADDRESS = "你的用户名.github.io/expense-tracker/";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "github.io", code: true },
  { text: "Public" },
  { text: "Upload files" },
  { text: "Pages" },
  { text: "main · / (root)" },
  { text: "手机也能开" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow className="shot" tab="记账小工具" address={`https://${ADDRESS}`}>
              <LiveTracker html={HTML25} js={JS25} storage={savedEntries()} script={showList} title="放到网上的记账小工具" zoom={0.6} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">把记账小工具<br />放到网上</h1>
        <p className="lead cover-in">拿到你第二个别人能打开的网址，再在无痕窗口和手机上各记一笔试一遍。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>上线 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用的</span>
          <p><b>expense-tracker 文件夹</b>第 25 天的 index.html 和 app.js</p>
          <p><b>GitHub 账号</b>第 10 天注册好的那个</p>
          <p><b>一部手机</b>最后在手机上打开试</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三步 + 两处试 ───────────── */

const STEPS = [
  { verb: "建", title: "公开仓库", lines: ["右上角加号 → New repository", "名字 expense-tracker", "选 Public → Create repository"] },
  { verb: "传", title: "上传两个文件", lines: ["Add file → Upload files", "只拖 index.html 和 app.js", "点 Commit changes"] },
  { verb: "开", title: "打开 Pages", lines: ["Settings → 左边栏 Pages", "Deploy from a branch", "main · / (root) → Save"] }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step + 1, STEPS.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="三步上线，两处试一遍">
      <ol className="flow">
        {STEPS.map((node, i) => (
          <li key={node.verb} className={lift(step, i, "flip")}>
            <div className={`flow-card short ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <strong className="flow-title"><em>{node.verb}</em>{node.title}</strong>
              <ul className="flow-lines">{node.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <div className={`rules ${show(step, 3)}`}>
        <p><b>电脑无痕窗口</b>Chrome、Edge 按 Ctrl+Shift+N，Mac 按 Cmd+Shift+N；记一笔，刷新还在</p>
        <p><b>手机浏览器</b>输入同一个网址，记一笔不一样的；布局不乱，按钮好点</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：网址三段 + 文件放哪 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="看懂网址，看懂仓库" tone="night">
      <div className={`url-anatomy ${lift(step, 0)}`}>
        <span className="seg muted">https://</span>
        <span className="seg user">你的用户名<em>GitHub 用户名，全小写</em></span>
        <span className="seg host">.github.io<em>GitHub Pages</em></span>
        <span className="seg repo">/expense-tracker/<em>仓库名</em></span>
      </div>
      <p className={`not-this ${show(step, 1)}`}>不是这个：<code>https://github.com/你的用户名/expense-tracker</code> 那是仓库页面，给你自己改文件用的</p>
      <div className={`trees ${show(step, 2)}`}>
        <div className="tree good">
          <span className="tree-tag">对 · 两个文件在最外层</span>
          <p className="tree-root">expense-tracker</p>
          <p className="tree-file">index.html</p>
          <p className="tree-file">app.js</p>
          <b>打开网址 → 记账小工具</b>
        </div>
        <div className="tree bad">
          <span className="tree-tag">错 · 拖了整个文件夹</span>
          <p className="tree-root">expense-tracker</p>
          <p className="tree-file folder">expense-tracker/</p>
          <p className="tree-file deep">index.html</p>
          <p className="tree-file deep">app.js</p>
          <b>打开网址 → 404</b>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：朋友能看到你的账吗 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="see-my-entries"
          question={inLang("你把网址发给朋友，朋友打开，能看到你记的账吗？", "A friend opens your address. Can they see your entries?")}
          options={[
            { label: inLang("能看到：网址是同一个", "Yes: it is the same address"), outcome: "wrong:same-url" },
            { label: inLang("能看到：数据存在 GitHub 上", "Yes: the data is on GitHub"), outcome: "wrong:github" },
            { label: inLang("看不到：记录存在各自的浏览器里", "No: entries stay in each person's own browser"), outcome: "correct" }
          ]}
          rightNote="对：同一个网址，各存各的"
          retryNote="想一想：你记的账，存在哪里？"
        />
        <div className="check-art two-devices rise">
          <div className="device">
            <span className="task-label">电脑上记了 32.00 午饭</span>
            <BrowserWindow tab="记账小工具" address={ADDRESS}>
              <LiveTracker html={HTML25} js={JS25} storage={storageWith(COMPUTER_ENTRY)} script={showList} title="电脑上的记账小工具" zoom={0.5} />
            </BrowserWindow>
          </div>
          <div className="device device-phone">
            <span className="task-label">手机上记了 4.50 公交</span>
            <div className="phone-frame">
              <LiveTracker html={HTML25} js={JS25} storage={storageWith(PHONE_ENTRY)} script={showList} title="手机上的记账小工具" zoom={0.5} />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：上线 + 无痕窗口真的刷新一次 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const result = useTrackerRefresh({ html: HTML25, js: JS25, storage: {}, steps: [{ do: "add", entry: COMPUTER_ENTRY }] });
  const after = result ? result.again.start : null;
  const cards = [
    { title: "Settings → Pages", lines: ["Source：Deploy from a branch", "Branch：main", "文件夹：/ (root)", "点 Save"] },
    { title: "马上打开：404", lines: ["第一次发布要等几分钟，最多 10 分钟左右", "参考记录里等了大约 3 分钟", "等过了还是 404：看分支和文件夹"] },
    { title: "无痕窗口打开网址", lines: ["Ctrl+Shift+N（Mac：Cmd+Shift+N）", "记一笔：32.00 餐饮 午饭", "刷新"] }
  ];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="上线，再在无痕窗口试" compact>
      <div className="demo-26">
        <div className="stack">
          {cards.map((c, i) => (
            <article key={c.title} className={`demo-note ${show(step, i)} ${Math.min(step, 2) === i ? "now" : ""}`}>
              <b>{c.title}</b>
              <ul>{c.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className={`stack ${lift(step, 2)}`}>
          <BrowserWindow tab="记账小工具 · 无痕窗口" address={`https://${ADDRESS}`}>
            <LiveTracker html={HTML25} js={JS25} storage={step >= 3 && result ? result.first.storage : {}} script={showList} title="无痕窗口里的记账小工具" zoom={0.6} />
          </BrowserWindow>
          <p className={`refresh-fact ${show(step, 3)}`}>{after ? `刷新后：${after.rows.length} 笔还在，总支出 ${after.total}` : "正在刷新…"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴网址，真的打开 ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("my-address");
  const [text, setText] = useState("");
  const [address, setAddress] = useState<AddressCheck | null>(null);
  const [opened, setOpened] = useState<Opened | null>(null);
  const [privateOk, setPrivateOk] = useState(false);
  const [phoneOk, setPhoneOk] = useState(false);
  const [running, setRunning] = useState(false);
  const done = outcome === "correct" || revealed;

  const check = async () => {
    const a = checkAddress(text);
    setAddress(a);
    setOpened(null);
    if (a.kind === "empty") { submit("other"); return; }
    if (a.kind === "github-com") { submit("wrong:github-com"); return; }
    if (a.kind === "format") { submit("wrong:format"); return; }
    if (a.kind === "path") { submit("wrong:path"); return; }
    setRunning(true);
    const o = await openAddress(a.url);
    setOpened(o);
    setRunning(false);
    if (o.kind === "404") submit("wrong:404");
    else if (o.kind === "page" && (!o.tracker || !o.exportButton || !o.appJs)) submit("wrong:files");
    else if (!privateOk) submit("wrong:private-window");
    else if (!phoneOk) submit("wrong:phone");
    else submit("correct");
  };

  const addressNote = !address ? "" : address.kind === "ok" ? `网址样子对：${address.url}`
    : address.kind === "github-com" ? "这是 github.com 的仓库页面" : address.kind === "path" ? `最后是 ${address.path}，应该是 /expense-tracker/` : address.kind === "format" ? "不是 你的用户名.github.io 的样子" : "";
  const openNote = running ? "正在打开…" : !opened ? "" : opened.kind === "404" ? "打开是 404" : opened.kind === "unreachable" ? "从这里打不开（网络或浏览器拦住了），按你自己的确认算" : !opened.tracker ? "能打开，但不是记账小工具" : !opened.exportButton ? "能打开，但没有“导出 CSV”按钮：不是第 25 天那份" : !opened.appJs ? "页面在，但 app.js 没传上去或名字不对" : "能打开，是第 25 天的记账小工具";
  const openOk = opened?.kind === "page" && opened.tracker && opened.exportButton && opened.appJs;
  const notes: Record<string, string> = {
    other: "框里还是空的",
    "wrong:github-com": "这是仓库页面，发给别人的是 github.io 那个",
    "wrong:format": "网址样子不对",
    "wrong:path": "网址最后要是 /expense-tracker/",
    "wrong:404": "现在是 404：等几分钟，或查 Pages 设置",
    "wrong:files": "传上去的不是第 25 天那份",
    "wrong:private-window": "还差：无痕窗口记一笔、刷新",
    "wrong:phone": "还差：手机打开记一笔"
  };
  const verdict = outcome === "correct" ? { tone: "right", text: "上线了！写进 publish-record.md" }
    : revealed ? { tone: "right", text: "参考：电脑 32.00 午饭，手机 4.50 公交，各看各的" }
    : outcome && notes[outcome] ? { tone: "wrong", text: notes[outcome] } : null;
  const url = address?.kind === "ok" ? address.url : `https://${ADDRESS}`;

  return (
    <Frame slideId="practice" eyebrow="你来做" title="上线，把网址贴进来" compact>
      <div className="practice address-practice">
        <div className="stack">
          <ol className="steps">
            <li>按三步上线（第 24 天在网页上建过仓库的，直接上传、打开 Pages）</li>
            <li>Pages 页面上方出现网址后，复制进右边的框</li>
            <li>无痕窗口记一笔、刷新；手机打开记一笔不一样的</li>
          </ol>
          <label className={`self-check ${privateOk ? "on" : ""}`}>
            <input type="checkbox" checked={privateOk} disabled={done} onChange={(e) => setPrivateOk(e.target.checked)} />
            <span>电脑无痕窗口：记了一笔，刷新后还在，总支出跟着变</span>
          </label>
          <label className={`self-check ${phoneOk ? "on" : ""}`}>
            <input type="checkbox" checked={phoneOk} disabled={done} onChange={(e) => setPhoneOk(e.target.checked)} />
            <span>手机：能打开，记了一笔不一样的，看不到电脑那一笔</span>
          </label>
        </div>
        <div className="stack">
          <label className="field-label" htmlFor="my-url">我的网址</label>
          <input id="my-url" className="url-input" type="url" inputMode="url" spellCheck={false} placeholder="https://你的用户名.github.io/expense-tracker/"
            value={revealed && outcome !== "correct" ? `https://${ADDRESS}` : text} disabled={done} onChange={(e) => setText(e.target.value)} />
          <button type="button" className="run-btn wide" onClick={() => void check()} disabled={done || running}>检查并打开</button>
          <ul className="checklist" aria-label="检查结果">
            <li className={address ? (address.kind === "ok" ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{address ? (address.kind === "ok" ? "✓" : "!") : ""}</span><span>网址的样子{addressNote && <em className="found">{addressNote}</em>}</span></li>
            <li className={opened || running ? (openOk ? "ticked" : opened?.kind === "unreachable" || running ? "" : "missed") : ""}><span className="tick" aria-hidden>{opened ? (openOk ? "✓" : opened.kind === "unreachable" ? "?" : "!") : ""}</span><span>真的打开{openNote && <em className="found">{openNote}</em>}</span></li>
          </ul>
          {verdict && <p className={`verdict ${verdict.tone}`}>{verdict.text}</p>}
          {done && <div className="copy-clamp"><CopyBox label="publish-record.md（填上你看到的）" text={publishRecord(url)} /></div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：数据存在哪 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="数据存在哪里，谁能看到" tone="night">
      <div className="verify-26">
        <div className={`stack ${lift(step, 0)}`}>
          <CodeLines code={JS25} from={121} to={123} marks={{ 122: "focus" }} label="app.js 第 121–123 行：存进这个浏览器" />
          <CodeLines code={JS25} from={109} to={112} marks={{ 110: "focus" }} label="app.js 第 109–112 行：从这个浏览器读" />
        </div>
        <div className={`answer-card ${lift(step, 1)}`}>
          <span className="task-label">publish-record.md 最后一题</span>
          <p className="answer-q">别人能看到我记的账吗？为什么？</p>
          <p>看不到。网址是同一个，但记录存在每个人自己的浏览器里（本地存储），不会传到 GitHub。我的手机和电脑也是两份各自的数据。清掉浏览器数据，那份记录就没了。</p>
          <em>想共享，得有服务器和账号，这不在第一版里。</em>
        </div>
        <div className="pits-row">
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">样式全没了，只剩黑字</span><p>样式写在 index.html 里：传的不是第 25 天那份，重新上传</p></article>
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">点“添加”没反应</span><p>app.js 没传上去，或者名字不是 app.js</p></article>
          <article className={`fix-card again ${lift(step, 2, "flip")}`}><span className="fix-tag">手机打不开</span><p>检查网址里的用户名有没有拼错，全部用小写</p></article>
        </div>
      </div>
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

