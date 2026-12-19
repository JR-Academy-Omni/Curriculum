#!/usr/bin/env node
// Browser QA for one built release, run against `vite preview`: a parent page iframes the deck in
// classroom mode, loads every slide through the bridge at several viewports, and checks the fixed
// 1600x900 canvas, the slide the bridge asked for, the lesson frame (logo, course chip, eyebrow)
// and that nothing overflows. Writes qa-results.json; exits non-zero when anything fails.

import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
if (!executablePath) throw new Error("PUPPETEER_EXECUTABLE_PATH is required");

const deckUrl = (process.env.CLASSROOM_QA_DECK_URL || "http://127.0.0.1:4173").replace(/\/$/, "");
const deckOrigin = new URL(deckUrl).origin;
const manifest = await (await fetch(`${deckUrl}/manifest.json`)).json();
const narration = JSON.parse(await readFile("narration/script.json", "utf8"));
if (manifest.deckId !== narration.deckId || manifest.slides.length !== narration.sections.length) throw new Error("Served manifest is not this deck's build");

const parentPort = Number(process.env.CLASSROOM_QA_PARENT_PORT || 4175);
const parentOrigin = `http://127.0.0.1:${parentPort}`;
const harness = createServer((_req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(`<!doctype html><html><body style="margin:0;overflow:hidden"><iframe id="deck" style="border:0;width:100vw;height:100vh;display:block"></iframe><script>
    const frame = document.getElementById('deck');
    const envelope = { bridgeVersion: 1, deckId: ${JSON.stringify(manifest.deckId)}, releaseId: ${JSON.stringify(manifest.releaseId)} };
    window.deckMessages = [];
    window.addEventListener('message', event => { if (event.origin === ${JSON.stringify(deckOrigin)}) window.deckMessages.push(event.data); });
    frame.src = ${JSON.stringify(deckUrl)} + '/?mode=classroom&deckId=' + encodeURIComponent(envelope.deckId) + '&releaseId=' + encodeURIComponent(envelope.releaseId) + '&parentOrigin=' + encodeURIComponent(location.origin);
    window.loadSlide = (slideId, slideIndex) => frame.contentWindow.postMessage({ ...envelope, type: 'JR_CLASSROOM_LOAD', slideId, slideIndex }, ${JSON.stringify(deckOrigin)});
  </script></body></html>`);
});
await new Promise((resolve) => harness.listen(parentPort, "127.0.0.1", resolve));

const viewports = [
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 1024, height: 1024 },
  { width: 2560, height: 1080 },
  { width: 390, height: 844 }
];
const LANDMARKS = [".slide-head", ".brand-logo", ".course-chip", ".slide-body", ".eyebrow"];
const failures = [];
const pageErrors = [];
const baselines = new Map();
let checks = 0;
const closeEnough = (left, right, tolerance = 0.001) => Math.abs(left - right) <= tolerance;
await mkdir("out/qa", { recursive: true });

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (error) => pageErrors.push(String(error?.message || error)));
  page.on("console", (message) => { if (message.type() === "error") pageErrors.push(message.text()); });
  page.on("requestfailed", (request) => pageErrors.push(`request failed: ${request.url()}`));
  page.on("response", (response) => { if (response.status() >= 400) pageErrors.push(`HTTP ${response.status()}: ${response.url()}`); });

  for (const viewport of viewports) {
    console.log(`QA viewport ${viewport.width}x${viewport.height}`);
    await page.setViewport(viewport);
    await page.goto(parentOrigin, { waitUntil: "networkidle0" });
    await page.waitForFunction(() => window.deckMessages.some((message) => message?.type === "JR_DECK_READY"));
    const ready = await page.evaluate(() => window.deckMessages.find((message) => message?.type === "JR_DECK_READY"));
    if (ready.slideCount !== manifest.slideCount || ready.deckId !== manifest.deckId || ready.releaseId !== manifest.releaseId || ready.bridgeVersion !== 1) {
      failures.push({ viewport, reason: ["deck-ready-identity-mismatch"], ready });
    }
    const frame = page.frames().find((candidate) => candidate.url().startsWith(deckUrl));
    if (!frame) throw new Error("Deck iframe was not created");
    await frame.evaluate(() => document.fonts.ready);

    for (const slide of manifest.slides) {
      // A slide that is already showing does not re-announce itself; the visible slide id is checked below.
      await page.evaluate(({ id, index }) => window.loadSlide(id, index), slide);
      await page.waitForFunction((id) => window.deckMessages.some((message) => message?.type === "JR_DECK_SLIDE_READY" && message.slideId === id), {}, slide.id);
      await frame.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((image) => image.complete ? null : new Promise((resolve) => { image.onload = image.onerror = resolve; })));
        await new Promise((resolve) => setTimeout(resolve, 100));
      });
      const layout = await frame.evaluate((landmarkSelectors) => {
        const stage = document.querySelector("[data-deck-stage]");
        const canvas = document.querySelector("[data-deck-canvas]");
        if (!(stage instanceof HTMLElement) || !(canvas instanceof HTMLElement)) throw new Error("Deck stage/canvas markers are missing");
        const visible = [...document.querySelectorAll("[data-deck-page]")].filter((element) => element instanceof HTMLElement && element.offsetParent !== null);
        const pageElement = visible[0];
        const stageRect = stage.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        const pageRect = pageElement?.getBoundingClientRect();
        const missing = [];
        const landmarks = pageElement ? landmarkSelectors.map((selector) => {
          const element = pageElement.querySelector(selector);
          if (!(element instanceof HTMLElement)) { missing.push(selector); return null; }
          const rect = element.getBoundingClientRect();
          return { selector, x: (rect.left - pageRect.left) / pageRect.width, y: (rect.top - pageRect.top) / pageRect.height, width: rect.width / pageRect.width, height: rect.height / pageRect.height };
        }).filter(Boolean) : [];
        const logo = pageElement?.querySelector(".brand-logo");
        const brokenImages = pageElement ? [...pageElement.querySelectorAll("img")].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.getAttribute("src")) : [];
        return {
          inClassroom: stage.classList.contains("in-classroom"),
          visiblePages: visible.length,
          visibleSlideId: pageElement?.getAttribute("data-slide") ?? null,
          horizontal: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          vertical: document.documentElement.scrollHeight > document.documentElement.clientHeight + 1,
          designWidth: canvas.offsetWidth,
          designHeight: canvas.offsetHeight,
          renderedRatio: canvasRect.width / canvasRect.height,
          scaleX: canvasRect.width / canvas.offsetWidth,
          scaleY: canvasRect.height / canvas.offsetHeight,
          insideStage: canvasRect.left >= stageRect.left - .5 && canvasRect.top >= stageRect.top - .5 && canvasRect.right <= stageRect.right + .5 && canvasRect.bottom <= stageRect.bottom + .5,
          fillsStage: closeEnoughLocal(canvasRect.width, stageRect.width) || closeEnoughLocal(canvasRect.height, stageRect.height),
          pageOverflow: pageElement ? pageElement.scrollHeight > pageElement.clientHeight + 1 || pageElement.scrollWidth > pageElement.clientWidth + 1 : null,
          logoLoaded: logo instanceof HTMLImageElement && logo.complete && logo.naturalWidth > 0,
          brokenImages,
          missing,
          landmarks
        };
        function closeEnoughLocal(a, b) { return Math.abs(a - b) <= 1; }
      }, LANDMARKS);
      checks += 1;
      const reason = [];
      if (!layout.inClassroom) reason.push("not-in-classroom-mode");
      if (layout.visiblePages !== 1) reason.push(`visible-pages:${layout.visiblePages}`);
      if (layout.visibleSlideId !== slide.id) reason.push(`wrong-slide:${layout.visibleSlideId}`);
      if (layout.horizontal || layout.vertical) reason.push("document-scrollbars");
      if (layout.designWidth !== 1600 || layout.designHeight !== 900) reason.push("design-canvas-not-1600x900");
      if (!closeEnough(layout.renderedRatio, 16 / 9)) reason.push("rendered-ratio-not-16:9");
      if (!closeEnough(layout.scaleX, layout.scaleY)) reason.push("non-uniform-scale");
      if (!layout.insideStage) reason.push("canvas-outside-stage");
      if (!layout.fillsStage) reason.push("canvas-not-fitted-to-stage");
      if (layout.pageOverflow) reason.push("slide-content-overflow");
      if (!layout.logoLoaded) reason.push("brand-logo-not-loaded");
      if (layout.brokenImages.length) reason.push(`broken-images:${layout.brokenImages.join(",")}`);
      for (const selector of layout.missing) reason.push(`missing-landmark:${selector}`);
      const baseline = baselines.get(slide.id);
      if (!baseline) baselines.set(slide.id, layout.landmarks);
      else for (const landmark of layout.landmarks) {
        const expected = baseline.find((item) => item.selector === landmark.selector);
        if (!expected || ["x", "y", "width", "height"].some((key) => !closeEnough(landmark[key], expected[key], .002))) reason.push(`landmark-reflow:${landmark.selector}`);
      }
      if (reason.length) failures.push({ viewport, slideId: slide.id, reason });
    }
    const deckErrors = await page.evaluate(() => window.deckMessages.filter((message) => message?.type === "JR_DECK_ERROR"));
    if (deckErrors.length) failures.push({ viewport, reason: ["deck-error-message"], deckErrors });
    await page.screenshot({ path: `out/qa/last-slide-${viewport.width}x${viewport.height}.png` });
  }
} finally {
  await browser.close();
  harness.closeAllConnections?.();
  await new Promise((resolve) => harness.close(resolve));
}

if (pageErrors.length) failures.push({ reason: ["page-errors"], pageErrors: [...new Set(pageErrors)] });
const results = {
  passed: failures.length === 0,
  deckId: manifest.deckId,
  releaseId: manifest.releaseId,
  checks,
  viewports,
  slidesChecked: manifest.slides.length,
  fixedCanvas: "1600x900",
  landmarks: LANDMARKS,
  failures
};
await writeFile("qa-results.json", `${JSON.stringify(results, null, 2)}\n`);
if (!results.passed) {
  console.error(JSON.stringify(failures, null, 2));
  throw new Error(`Classroom QA found ${failures.length} failures`);
}
console.log(`Classroom QA passed: ${checks} viewport/slide checks for ${manifest.deckId}@${manifest.releaseId}`);
