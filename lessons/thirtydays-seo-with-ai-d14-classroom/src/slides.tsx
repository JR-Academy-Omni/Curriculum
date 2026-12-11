import { type ChangeEvent, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { type Compressed, IMAGES, type ImageCheck, type ImageRow, type Inspection, REFERENCE, TOTAL_BEFORE, compressPhoto, emptyRows, inspectSheet } from "./images";
import { ChoiceQuestion, Frame, asset, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 14 (series seo-with-ai, day seo-images).
 * Source: jr-ai-learning seo-with-ai-days-3.ts Day 14 (why, prepare, five steps, mistakes, reference)
 * and the practice pack's image-list.csv and guide-1.html. Visual: talk-deck-3d (dark cover, 3D size
 * columns, lifted step nodes); the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const TOTAL_AFTER = REFERENCE.reduce((sum, row) => sum + Number(row.after), 0);

/** The day's result: the before / after sheet. */
function ResultCard({ rows = 3 }: { rows?: number }) {
  return (
    <div className="record">
      <span className="record-title">图片优化前后 · guide-1</span>
      <table className="sheet-mini">
        <thead><tr><th>新文件名</th><th>替代文字</th><th>KB</th></tr></thead>
        <tbody>
          {REFERENCE.slice(0, rows).map((row) => (
            <tr key={row.name}><td lang="en">{row.name}</td><td>{row.alt}</td><td className="num">{row.before} → {row.after}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="sheet-total">5 张合计 <b>{TOTAL_BEFORE} KB → {TOTAL_AFTER} KB</b></p>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">整理 5 张图</span><br />改名·替代文字·压缩</h1>
          <p className="lead cover-in">guide-1 里的 5 张图是手机原图，合计约 10 MB。今天一张一张收拾干净。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>在这页上压缩</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>5 张原图在练习包的 images 文件夹里，练习页上点文件名就能下载，下载后直接在这页上压</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["文件名", "替代文字", "KB", "width", "height"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard rows={3} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (three flip cards: one image, three things) ───────────── */

const THINGS = [
  { tone: "coral", head: "文件名", from: "IMG_4821.jpg", to: "brake-pad-thickness-check.jpg", note: "小写英文、短横线连接，说出图里是什么", en: true },
  { tone: "sky", head: "替代文字", from: "（无）", to: "师傅用卡尺量刹车片还剩多厚", note: "写在图片标签里，给看不到图的人和搜索引擎读的一句话", en: false },
  { tone: "mint", head: "体积", from: "3870 KB", to: "310 KB", note: "宽度缩到 1200 像素左右，再调低质量", en: false }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="同一张刹车片照片，要管三件事">
      <div className="things">
        {THINGS.map((item, i) => (
          <article key={item.head} className={`thing wash-${item.tone} flip3d${at(step, i)}`}>
            <span className="thing-head">{item.head}</span>
            <span className={`thing-from${item.en ? " mono" : ""}`} lang={item.en ? "en" : undefined}>{item.from}</span>
            <span className="thing-arrow" aria-hidden>↓</span>
            <strong className={item.en ? "mono thing-to" : "thing-to"} lang={item.en ? "en" : undefined}>{item.to}</strong>
            <p>{item.note}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look (image-list.csv + 3D size columns) ───────────── */

function LookSlide() {
  const step = useStep("look");
  const max = Math.max(...IMAGES.map((image) => image.kb));
  const altMark = (alt: string) => (alt === "（无）" || alt === "图片" ? step >= 1 : alt.includes("便宜") ? step >= 2 : false);
  return (
    <Frame slideId="look" eyebrow="讲解 · 改前" title="5 张手机原图，合计约 10 MB" tone="night">
      <div className="look14">
        <table className="csv-table">
          <caption className="mono" lang="en">image-list.csv</caption>
          <thead><tr><th>文件</th><th>KB</th><th>照片里是什么</th><th>现在的替代文字</th></tr></thead>
          <tbody>
            {IMAGES.map((image) => (
              <tr key={image.file}>
                <td className="mono" lang="en">{image.file}</td>
                <td className="num">{image.kb}</td>
                <td>{image.shows}</td>
                <td className={altMark(image.alt) ? "bad-alt" : ""}>{image.alt}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="columns-wrap">
          <div className={`columns${at(step, 3)}`}>
            {IMAGES.map((image, i) => (
              <div key={image.file} className="column" style={{ ["--h" as string]: `${Math.round((image.kb / max) * 300)}px`, transitionDelay: `${i * 80}ms` }}>
                <span className="column-kb">{image.kb}</span>
                <span className="column-bar" />
                <span className="column-name mono" lang="en">{image.file.replace(/\.(jpg|png)$/, "")}</span>
              </div>
            ))}
          </div>
          <p className={`total-chip ${show(step, 3)}`}>合计 {TOTAL_BEFORE} KB · 第 4 天手机端 LCP 4.6 秒的主要原因</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-alt"
          question={inLang("这张图的替代文字，选哪句最好？", "Which alt text is best for this image?")}
          options={[
            { label: inLang("自行车 自行车维修 自行车保养 便宜 最好", "bike bike repair bike service cheap best"), outcome: "wrong:stuffing" },
            { label: inLang("公路车轮胎上的气压表，读数 80 psi", "A pressure gauge on a road bike tyre reading 80 psi"), outcome: "correct" },
            { label: inLang("新买的公路车轮胎，气压 80 psi", "A brand-new road tyre at 80 psi"), outcome: "wrong:invented" },
            { label: inLang("图片：轮胎", "Picture: tyre"), outcome: "wrong:picture" }
          ]}
          rightNote="图里是什么就写什么，关键数字也写上"
          retryNote="看不到图的人听到这句，能知道图里是什么吗？"
        />
        <div className="stack">
          <span className="task-label">image-list.csv 第 3 行</span>
          <div className="photo-card">
            <span className="mono" lang="en">IMG_4840.jpg · 1640 KB</span>
            <p>照片里是什么：<b>公路车轮胎上的气压表，读数 80 psi</b></p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "列图片", body: "文件名、体积、图里是什么、替代文字", out: "合计 10190 KB" },
  { no: 2, head: "起文件名", body: "小写英文、短横线、3–5 个词", out: "5 个名字互不相同" },
  { no: 3, head: "写替代文字", body: "一句话，图里有数字写出关键那个", out: "不塞词、不写“图片”" },
  { no: 4, head: "压缩", body: "宽 1200 像素左右，调低质量", out: "放大看不出明显变糊" },
  { no: 5, head: "改标签上线", body: "上传新图，改 src 和 alt，加宽和高", out: "5 张图都显示" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步整理图片" tone="night">
      <ol className="flow3d five">
        {STEPS.map((s, i) => (
          <li key={s.no} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{s.no}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <div className={`tag-compare ${show(step, 4)}`}>
        <div className="tag-row"><b>改前</b><code className="mono">&lt;img src="images/<s>IMG_4840.jpg</s>" alt="<s className="cjk">自行车 自行车维修 自行车保养 便宜 最好</s>"&gt;</code></div>
        <div className="tag-row after"><b>改后</b><code className="mono">&lt;img src="images/<em>road-tyre-pressure-80-psi.jpg</em>" alt="<em className="cjk">公路车轮胎上的气压表，读数 80 psi</em>" <em>width</em>="…" <em>height</em>="…"&gt;</code></div>
        <p className="tag-tip">width 和 height 填压缩后图片的实际宽和高：图片没加载出来时，页面先留好位置，不会跳</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): fill the sheet, compress real photos here ───────────── */

const CHECKS: { id: ImageCheck | "publish"; text: string }[] = [
  { id: "name", text: "5 个新文件名：小写英文、短横线、3–5 个词" },
  { id: "alt", text: "5 句替代文字：写图里是什么，不塞词" },
  { id: "kb", text: "每张都记了前后体积，压缩后更小" },
  { id: "publish", text: "新图已上传，img 改好并加了宽和高，发布后都显示" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("image-sheet");
  const [rows, setRows] = useState<ImageRow[]>(emptyRows);
  const [files, setFiles] = useState<(Compressed | null)[]>(() => IMAGES.map(() => null));
  const [busy, setBusy] = useState<number | null>(null);
  const [result, setResult] = useState<Inspection | null>(null);
  const [published, setPublished] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result !== null && result.failed === null;
  const live = inspectSheet(rows);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setRows(REFERENCE);
    setResult(inspectSheet(REFERENCE));
  }, [revealed, outcome]);

  const edit = (index: number, patch: Partial<ImageRow>) => setRows((previous) => previous.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  const pick = async (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(index);
    try {
      const out = await compressPhoto(file);
      setFiles((previous) => previous.map((item, i) => (i === index ? out : item)));
      edit(index, { before: String(out.before), after: String(out.after) });
    } finally {
      setBusy(null);
    }
  };
  const check = () => {
    const next = inspectSheet(rows);
    setResult(next);
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (published) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setPublished(yes);
    if (!yes) submit("wrong:publish");
    else if (allPassed) submit("correct");
  };
  const stateOf = (id: ImageCheck | "publish") => {
    if (done) return "ticked";
    if (id === "publish") return published === true ? "ticked" : published === false ? "missed" : "";
    if (!result) return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：这一页的图轻了，也说得清了" };
  else if (revealed) note = { tone: "right", text: "表里是课程的参考，压缩后的体积以你实际压出来的为准" };
  else if (result?.failed) note = { tone: "wrong", text: "标黄的那条按老师说的改，改好再点检查" };
  else if (published === false) note = { tone: "wrong", text: "新图上传、img 改好、发布后，再点“都显示了”" };
  else if (allPassed && !published) note = { tone: "right", text: "表填对了。改到页面上发布后，点“都显示了”" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice14">
        <div className="editor-card">
          <div className="editor-head">
            <span className="task-label">图片优化前后表：每张图一行</span>
            <span className="editor-actions-row">
              <span className="kb-total">合计 <b>{live.before || "—"}</b> KB → <b>{live.after || "—"}</b> KB</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </span>
          </div>
          <table className="sheet-form">
            <thead><tr><th>旧文件名 · 图里是什么</th><th>新文件名</th><th>新替代文字</th><th>压缩前 KB</th><th>压缩后 KB</th><th>在这页压缩</th></tr></thead>
            <tbody>
              {IMAGES.map((image, i) => {
                const out = files[i];
                return (
                  <tr key={image.file}>
                    <td className="old"><a className="mono" lang="en" href={asset(`practice/${image.file}`)} download={image.file}>{image.file}</a><small>{image.shows}</small></td>
                    <td><input lang="en" value={rows[i].name} onChange={(e) => edit(i, { name: e.target.value })} disabled={done} placeholder="xxx-xxx-xxx.jpg" aria-label={`第 ${i + 1} 张新文件名`} /></td>
                    <td><input value={rows[i].alt} onChange={(e) => edit(i, { alt: e.target.value })} disabled={done} placeholder="图里是什么" aria-label={`第 ${i + 1} 张替代文字`} /></td>
                    <td><input inputMode="numeric" value={rows[i].before} onChange={(e) => edit(i, { before: e.target.value })} disabled={done} aria-label={`第 ${i + 1} 张压缩前 KB`} /></td>
                    <td><input inputMode="numeric" value={rows[i].after} onChange={(e) => edit(i, { after: e.target.value })} disabled={done} aria-label={`第 ${i + 1} 张压缩后 KB`} /></td>
                    <td className="press">
                      {out && rows[i].name ? (
                        <a className="save-link" href={out.url} download={rows[i].name.replace(/\.(png|webp|avif)$/, ".jpg")}>存下 {out.width}×{out.height}</a>
                      ) : (
                        <label className={`pick-btn${done ? " off" : ""}`}>
                          {busy === i ? "压缩中…" : out ? `已压 ${out.width}×${out.height}` : "选照片压缩"}
                          <input type="file" accept="image/*" onChange={(e) => void pick(i, e)} disabled={done} />
                        </label>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="practice14-foot">
          <p className="form-note">点旧文件名下载原图。照片只在你的浏览器里压缩，不会上传。宽度缩到 1200 像素，质量调低；填好新文件名后点“存下”，文件就用新名字保存。也可以用 squoosh.app 压好，再把两个体积填进来。</p>
          <div className="stack">
            <ul className="checklist compact" aria-label="检查">
              {CHECKS.map((item) => {
                const state = stateOf(item.id);
                return (
                  <li key={item.id} className={state}>
                    <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                    <span>{item.text}</span>
                    {item.id === "publish" && !done && (
                      <span className="self-check">
                        <button type="button" className="tick-btn" onClick={() => confirm(true)}>都显示了</button>
                        <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "塞一串词", body: "替代文字写成“自行车 自行车维修 自行车保养 便宜 最好”", fix: "写图里是什么：“读数 80 psi”" },
  { tone: "sky", big: "只改文件名", body: "页面里的 src 没改，图一下子全显示不出来", fix: "改名、上传、改 src 一起做" },
  { tone: "mint", big: "原图直接上", body: "3 MB 的原图放上去，觉得“看起来没问题”就算了", fix: "记下前后体积，一张图用不着几 MB" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，收拾之前先认一认" tone="night">
      <div className="pitfalls">
        {PITS.map((pit, i) => (
          <article key={pit.big} className={`pit tone-${pit.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{pit.big}</span>
            <p>{pit.body}</p>
            <span className="pit-chip">{pit.fix}</span>
          </article>
        ))}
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><ResultCard rows={3} /></div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">明天：{narration.summary.next}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <WhatSlide key="what" />,
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
