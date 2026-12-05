import puppeteer from "puppeteer-core";
// Attends a whole lesson in the website classroom (CLASSROOM_URL, default http://localhost:8000/dev/classroom/ccdv-f, which loads the lesson served on 127.0.0.1:4174).
// usage: node walk-lesson.mjs <prefix> <wrongChoice> <rightChoice> <missIndex> <quizPicks a|b|c...> [w] [h]
const [,, prefix, wrongChoice, rightChoice, missIndex, picks, w = "1440", h = "900"] = process.argv;
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: Number(w), height: Number(h) });
const logs = [];
page.on("pageerror", e => logs.push(`pageerror: ${e.message}`.slice(0, 300)));
page.on("console", m => { if (m.type() === "error" && !/ERR_CONNECTION_REFUSED|\[request\]/.test(m.text())) logs.push(`console: ${m.text()}`.slice(0, 300)); });
const wait = ms => new Promise(r => setTimeout(r, ms));
const shot = async name => page.screenshot({ path: `${prefix}-${name}.png` });
const clickText = (t) => page.evaluate(t => { const el = [...document.querySelectorAll("button")].find(b => b.textContent.trim().includes(t) && !b.disabled); if (el) { el.click(); return true; } return false; }, t);
const deck = () => page.frames().find(f => f.url().includes("127.0.0.1:4174"));
const slide = async () => deck().evaluate(() => document.querySelector(".slide-slot:not([hidden]) [data-slide]")?.getAttribute("data-slide"));
const status = () => page.evaluate(() => document.querySelector('[role="status"]')?.textContent?.trim() || "");
const caption = () => page.evaluate(() => document.querySelector('p[aria-live="polite"]')?.textContent?.trim().slice(0, 60));
const waiting = async () => /在等你/.test(await status());
const dialog = () => page.evaluate(() => !!document.querySelector('[role="dialog"]'));
// Skip ahead until the teacher waits for the learner or the lesson ends.
const untilWaiting = async () => { for (let i = 0; i < 40; i++) { if (await waiting() || await dialog()) return; await clickText("我懂了，下一段"); await wait(900); } };
const seen = new Set();
const track = async () => { const s = await slide(); if (s && !seen.has(s)) { seen.add(s); await wait(1200); await shot(`slide-${s}`); } };

await page.goto((process.env.CLASSROOM_URL || "http://localhost:8000/dev/classroom/ccdv-f"), { waitUntil: "networkidle2", timeout: 180000 });
for (let i = 0; i < 20; i++) { await wait(500); if (await clickText("简体中文")) { await wait(800); if (!(await page.evaluate(() => document.body.innerText.includes("选择你的语言")))) break; } }
await wait(1500);
console.log("lesson title:", await page.evaluate(() => document.querySelector("header")?.innerText.replace(/\n+/g, " ").slice(0, 80)));
await clickText("开始上课"); await wait(2500); await track();
// class question
for (let i = 0; i < 40 && !(await waiting()); i++) { await clickText("我懂了，下一段"); await wait(900); await track(); }
const pick = (t) => deck().evaluate(t => [...document.querySelectorAll(".slide-slot:not([hidden]) .choice")].find(b => b.textContent.includes(t))?.click(), t);
await pick(wrongChoice); await wait(1500); console.log("question wrong →", await caption()); await shot("q-wrong");
await wait(8000); await pick(rightChoice); await wait(1500); console.log("question right →", await caption());
// task practice
for (let i = 0; i < 40 && !(await waiting()); i++) { await clickText("我懂了，下一段"); await wait(900); await track(); }
console.log("at practice:", await slide(), "| status:", await status());
await deck().evaluate(k => [...document.querySelectorAll(".slide-slot:not([hidden]) .checklist li")][k].querySelector(".not-yet").click(), Number(missIndex));
await wait(1500); console.log("missed one →", await caption()); await shot("practice-missed");
await wait(9000);
const n = await deck().evaluate(() => document.querySelectorAll(".slide-slot:not([hidden]) .checklist .tick").length);
for (let k = 0; k < n; k++) { await deck().evaluate(k => document.querySelectorAll(".slide-slot:not([hidden]) .checklist .tick")[k].click(), k); await wait(300); }
await wait(1500); console.log("all ticked →", await caption()); await shot("practice-done");
await untilWaiting(); await track();
for (let i = 0; i < 30 && !(await dialog()); i++) { await clickText("我懂了，下一段"); await wait(1100); await track(); }
await wait(800); await shot("quiz");
const letters = picks.split("");
for (let q = 0; q < letters.length; q++) {
  await page.evaluate(i => document.querySelectorAll('[role="radio"]')[i]?.click(), "abcd".indexOf(letters[q]));
  await wait(400); await clickText(q === letters.length - 1 ? "看结果" : "下一题"); await wait(400);
}
await wait(600); await shot("complete");
console.log("slides seen:", [...seen].join(" → "));
console.log("card:", (await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || "")).replace(/\n+/g, " | ").slice(0, 600));
console.log(logs.length ? logs.join("\n") : "no page errors");
await browser.close();
