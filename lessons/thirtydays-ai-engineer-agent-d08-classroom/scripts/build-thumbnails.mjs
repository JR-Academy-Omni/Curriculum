#!/usr/bin/env node
// Renders public/thumbnails/NN-<slide id>.png (1600x900) for every slide, as classroom.config
// names them. Serve the deck first (`bun run build && bunx vite preview --port 4174`), then run with
// PUPPETEER_EXECUTABLE_PATH (and CLASSROOM_THUMBNAIL_URL if the deck is not on 4174).

import { mkdir, readFile } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
if (!executablePath) throw new Error("PUPPETEER_EXECUTABLE_PATH is required");

const deckUrl = (process.env.CLASSROOM_THUMBNAIL_URL || "http://127.0.0.1:4174").replace(/\/$/, "");
const narration = JSON.parse(await readFile("narration/script.json", "utf8"));

await mkdir("public/thumbnails", { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
  for (const [index, section] of narration.sections.entries()) {
    const number = index + 1;
    // Review mode (no classroom bridge): the slide shows every part, as the learner sees it once taught.
    await page.goto(`${deckUrl}/?slide=${number}`, { waitUntil: "networkidle0" });
    await page.addStyleTag({ content: ".review-nav { display: none !important; } .reveal { transition: none !important; }" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.complete ? null : new Promise((resolve) => { image.onload = image.onerror = resolve; })));
    });
    await page.waitForFunction((id) => {
      const visible = [...document.querySelectorAll("[data-deck-page]")].find((element) => element.offsetParent !== null);
      return visible?.getAttribute("data-slide") === id;
    }, {}, section.id);
    await new Promise((resolve) => setTimeout(resolve, 700));
    await page.screenshot({ path: `public/thumbnails/${String(number).padStart(2, "0")}-${section.id}.png`, fullPage: false });
  }
} finally {
  await browser.close();
}

console.log(`Generated ${narration.sections.length} thumbnails for ${narration.deckId}`);
