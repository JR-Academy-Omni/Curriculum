import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { ADDRESS, BEFORE_UPLOAD, FILES, GITHUB_STEPS, type Check, type Inspection, inspectIndex } from "./day10";
import { CodeView, LivePage, PhoneFrame, pageDoc } from "./homekit";
import { DAY9_CSS, DAY9_HTML } from "./homepageCode";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

const PAGE = pageDoc(DAY9_HTML, { css: DAY9_CSS });
/** The same page with a photo the browser cannot decode: what a wrong file name looks like online. */
const BROKEN_PHOTO = pageDoc(DAY9_HTML, { css: DAY9_CSS, photo: "data:image/jpeg;base64,AAAA" });
const LIVE = "https://你的用户名.github.io/homepage/";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "GitHub Pages" },
  { text: "github.io", code: true },
  { text: "Public", code: true },
  { text: "index.html", code: true },
  { text: "404", code: true },
  { text: "部署" }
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
          <div className={`cover-result cover-devices float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="小飞的个人主页" address={LIVE} tilt="right">
              <LivePage html={PAGE} device={1200} width={518} height={268} title="放到网上的个人主页" />
            </BrowserWindow>
            <PhoneFrame className="cover-phone">
              <LivePage html={PAGE} device={375} width={168} height={318} title="朋友在手机上打开" />
            </PhoneFrame>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">把个人主页<br />放到网上</h1>
        <p className="lead cover-in">用 GitHub Pages 免费放好你的主页，拿到一个能发给别人的网址。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>文件夹</b>第 9 天的 homepage，5 个文件都在</p>
          <p><b>邮箱</b>用来注册 GitHub</p>
        </div>
        <div className="cover-result-phone">
          <PhoneFrame>
            <LivePage html={PAGE} device={375} width={200} height={300} title="朋友在手机上打开" />
          </PhoneFrame>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：电脑上 → 网址 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="部署：从你的电脑到一个网址">
      <div className="deploy-idea">
        <div className={`deploy-side ${lift(step, 0)}`}>
          <span className="task-label">你的电脑上</span>
          <BrowserWindow tab="index.html" address="/Users/me/homepage/index.html">
            <LivePage html={PAGE} device={1200} width={500} height={250} title="双击打开的主页" />
          </BrowserWindow>
          <p className="art-caption">只有你自己能打开</p>
        </div>
        <div className={`deploy-arrow ${lift(step, 1)}`}>
          <span>上传</span>
          <b>部署</b>
          <span>GitHub Pages</span>
        </div>
        <div className={`deploy-side ${lift(step, 1)}`}>
          <span className="task-label">网上</span>
          <BrowserWindow tab="小飞的个人主页" address={LIVE}>
            <LivePage html={PAGE} device={1200} width={500} height={250} title="网上的主页" />
          </BrowserWindow>
          <p className="art-caption">谁有网址谁就能打开</p>
        </div>
      </div>
      <p className={`where-ext light ${show(step, 2)}`}>
        <b>记住</b>网上的是你上传那一刻的文件，改了要重新上传
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：上传前检查 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, 4);
  const lit = (i: number) => (turn === null ? "" : (turn === 0 && i < 2) || (turn === 1 && i === 2) || (turn === 2 && i === 2) || (turn === 3 && i >= 3) ? "on" : "");
  return (
    <Frame slideId="read" eyebrow="讲解" title="上传前检查，一共五条" tone="night" compact>
      <div className="read read-css">
        <ol className="upload-list">
          <li className="list-head">before-upload.md</li>
          {BEFORE_UPLOAD.map((item, i) => (
            <li key={item} className={lit(i)}><span className="flow-no">{i + 1}</span><p>{item}</p></li>
          ))}
        </ol>
        <div className="read-right">
          <CodeView code={DAY9_HTML} show={[[7, 7], [20, 20], [32, 32]]} marked={turn !== null && turn >= 1 ? [7, 20, 32] : []} label="index.html：只写文件名" className="code-compact code-small" />
          <div className={`path-fix ${show(step, 2)}`}>
            <code className="bad">src="/Users/me/homepage/photo.jpg"</code>
            <span aria-hidden>→</span>
            <code className="good">src="photo.jpg"</code>
          </div>
          <div className={`path-fix ${show(step, 3)}`}>
            <code className="bad">Photo.JPG</code>
            <span aria-hidden>→</span>
            <code className="good">photo.jpg</code>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="photo-case"
          question={inLang("电脑上照片好好的，网上是裂图。文件叫 Photo.JPG，代码写的是 photo.jpg。怎么办？", "The photo works on your computer but is broken online. The file is Photo.JPG; the code says photo.jpg. What do you do?")}
          options={[
            { label: inLang("把文件改名成 photo.jpg，重新上传", "Rename the file to photo.jpg and upload it again"), outcome: "correct" },
            { label: inLang("等几分钟再刷新", "Wait a few minutes and refresh"), outcome: "wrong:wait" },
            { label: inLang("代码里写完整路径 /Users/me/homepage/Photo.JPG", "Write the full path /Users/me/homepage/Photo.JPG in the code"), outcome: "wrong:path" }
          ]}
          rightNote="对：网上的服务器分大小写，改名后重新上传"
          retryNote="电脑上能看、网上裂图，先比一比文件名的大小写"
        />
        <div className="check-art rise">
          <div className="case-pair">
            <div className="snippet-card"><span className="task-label">仓库里的文件</span><code className="snippet">Photo.JPG</code></div>
            <div className="snippet-card"><span className="task-label">index.html 里</span><code className="snippet">{"src=\""}<mark>photo.jpg</mark>{"\""}</code></div>
          </div>
          <BrowserWindow tab="小飞的个人主页" address={LIVE}>
            <LivePage html={BROKEN_PHOTO} device={1000} width={600} height={200} title="网上照片成了裂图" />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：四步上线 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const turn = useTurn(step, GITHUB_STEPS.length);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="四步上线" compact>
      <div className="demo gh-demo">
        <ol className="gh-steps">
          {GITHUB_STEPS.map((item, i) => (
            <li key={item.title} className={`gh-step ${lift(step, i, "flip")} ${turn === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div>
                <strong>{item.title}</strong>
                <span className="key-row">
                  {item.path.map((key, k) => (
                    <span key={key} className="path-key">{k > 0 && <em aria-hidden>→</em>}<kbd>{key}</kbd></span>
                  ))}
                </span>
                <p>{item.result}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="demo-right">
          <ul className="folder-row tight">
            {FILES.map((file) => <li key={file} className={step >= 1 ? "on" : ""}>{file}</li>)}
          </ul>
          <div className={lift(step, 3)}>
            <BrowserWindow tab="小飞的个人主页" address={LIVE}>
              <LivePage html={PAGE} device={1200} width={560} height={330} title="点 Visit site 打开的主页" />
            </BrowserWindow>
          </div>
          <p className={`art-caption ${show(step, 4)}`}>按钮名字以后可能稍有变化，找意思相近的那个</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS: { id: Check | "address" | "open"; text: string }[] = [
  { id: "local", text: "index.html 里没有 C:\\、/Users/、file://" },
  { id: "names", text: "引用的文件只写文件名，全是小写" },
  { id: "address", text: "网址是 https://用户名.github.io/仓库名/" },
  { id: "open", text: "无痕窗口和手机上打开：照片、颜色、3 张卡片都在，第 1 张能点开" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("go-live");
  const [code, setCode] = useState("");
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<Inspection>(null);
  const [notHtml, setNotHtml] = useState(false);
  const [addressOk, setAddressOk] = useState<boolean | null>(null);
  const [zip, setZip] = useState(false);
  const [opened, setOpened] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const htmlOk = Boolean(result?.ok.local && result.ok.names);
  const live = addressOk === true || zip;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(DAY9_HTML);
    setResult(inspectIndex(DAY9_HTML));
    setAddress(LIVE);
  }, [revealed, outcome]);

  // Report once every step the learner has done is in: the first failing one, or success.
  const settle = (next: { html?: boolean; live?: boolean; opened?: boolean | null }) => {
    const h = next.html ?? htmlOk;
    const l = next.live ?? live;
    const o = next.opened === undefined ? opened : next.opened;
    if (h && l && o) submit("correct");
  };

  const checkHtml = () => {
    const found = inspectIndex(code);
    setResult(found);
    setNotHtml(!found);
    if (!found) { submit("error"); return; }
    if (!found.ok.local) { submit("wrong:local"); return; }
    if (!found.ok.names) { submit("wrong:names"); return; }
    settle({ html: true });
  };
  const checkAddress = () => {
    const ok = ADDRESS.test(address.trim());
    setAddressOk(ok);
    if (!ok) { submit("wrong:address"); return; }
    settle({ live: true });
  };
  const useZip = () => { setZip(true); setAddressOk(null); settle({ live: true }); };
  const confirm = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) { submit("wrong:open"); return; }
    settle({ opened: true });
  };

  const stateOf = (id: Check | "address" | "open") => {
    if (done) return "ticked";
    if (id === "open") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (id === "address") return live ? "ticked" : addressOk === false ? "missed" : "";
    if (!result) return "";
    return result.ok[id] ? "ticked" : "missed";
  };
  const foundOf = (id: Check | "address" | "open") => {
    if (done) return "";
    if (id === "address") return zip ? "用压缩包的办法：第 30 天的记录里写明" : addressOk === false ? `不像 GitHub Pages 网址：${address.trim().slice(0, 40)}` : "";
    if (id === "open" || !result) return "";
    return result.found[id];
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "全过了：你的主页上线了，把网址发给一个朋友吧" };
  else if (revealed) note = { tone: "right", text: "右边是一份能上线的 index.html 和网址的样子" };
  else if (notHtml) note = { tone: "wrong", text: "这段不像 index.html，全选整个文件复制过来" };
  else if (result && !htmlOk) note = { tone: "wrong", text: "红色那条先在电脑上改好，再点检查" };
  else if (addressOk === false) note = { tone: "wrong", text: "网址的样子：https://你的用户名.github.io/homepage/" };
  else if (opened === false) note = { tone: "wrong", text: "404 就等几分钟再刷新；裂图先查大小写" };
  else if (htmlOk && !live) note = { tone: "right", text: "代码可以上线了。照四步做，拿到网址贴进来" };
  else if (htmlOk && live && !opened) note = { tone: "right", text: "最后用无痕窗口和手机各打开一次" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="把你的主页放到网上" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>把 <code>index.html</code> 整个贴进 ①，点「检查」</li>
            <li>去 GitHub 照四步做，把网址贴进 ②</li>
            <li>无痕窗口（<code>Ctrl+Shift+N</code>，Mac <code>Cmd+Shift+N</code>）和手机各打开一次</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = foundOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "open" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">① 贴上你的 index.html</span>
              <button type="button" className="run-btn" onClick={checkHtml} disabled={done}>检查</button>
            </div>
            <textarea className="paste-tall" value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 <!DOCTYPE html> 开始\n到 </html> 结束"} spellCheck={false} aria-label="粘贴你的 index.html" disabled={done} />
          </div>
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 你的网址</span>
              <button type="button" className="run-btn" onClick={checkAddress} disabled={done}>检查</button>
            </div>
            <input className="address-input" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="https://你的用户名.github.io/homepage/" spellCheck={false} aria-label="你的网址" disabled={done} />
            {!done && !zip && (
              <button type="button" className="zip-link" onClick={useZip}>不注册 GitHub：把 homepage 压缩成 zip 发给朋友</button>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="打不开？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card again ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">打开是 404</span>
          <div className="fix-art code-art">
            <b className="big-404">404</b>
          </div>
          <p><b>刚保存完：等几分钟再刷新</b>10 分钟后还是 404：查分支 main、文件夹 / (root)，文件别放进子文件夹</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">线上照片是裂图</span>
          <div className="fix-art">
            <LivePage html={BROKEN_PHOTO} device={1000} width={390} height={190} title="照片成了裂图" />
          </div>
          <p><b>文件名大小写不一样</b>改成和代码一样的名字，重新上传</p>
        </article>
        <article className={`fix-card bad ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">改了线上没变</span>
          <div className="fix-art">
            <ul className="folder-row tight">
              <li className="on">style.css 已改</li>
              <li>Add file → Upload files</li>
            </ul>
          </div>
          <p><b>要重新上传</b>再等一两分钟刷新</p>
        </article>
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
