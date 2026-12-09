#!/usr/bin/env node
// Native slides check (schema v1): the slides the AI 匠人 iOS app draws itself, without a web view.
// Source of truth for the words is src/slides.tsx + narration/script.json; native/slides.json is a
// faithful transcription of them, so every piece of text must be found in them (plus the deck's shared src/kit.tsx).
// Run alone (`node scripts/check-native-slides.mjs`) or through verify-classroom-manifest.mjs.

import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const TONES = new Set(["plain", "coral", "sky", "mint", "sunshine", "bubblegum", "night"]);
const BLOCK_TYPES = new Set(["text", "chips", "card", "compare", "fields", "table", "copy", "typewriter", "list", "callout", "image", "choice", "people", "checklist"]);
const TEXT_STYLES = new Set(["hero", "lead", "body", "note"]);
const LIST_STYLES = new Set(["bullet", "numbered", "timeline"]);
const OUTCOME = /^(correct|other|wrong:[a-z0-9-]{1,40})$/;

const isText = (v) => typeof v === "string" && v.trim().length > 0;
const isStep = (v) => v === undefined || (Number.isInteger(v) && v >= 0);

/**
 * Checks one lesson's native slides. `slideIds` are the narration sections in order; `practices`
 * maps practiceId → its feedback outcomes; `sources` is the text the words must come from.
 * Returns the list of problems (empty = good) and the number of text pieces checked.
 */
export function checkNativeSlides(doc, { deckId, slideIds, practices, sources }) {
  const problems = [];
  const texts = [];
  const fail = (where, message) => problems.push(`${where}: ${message}`);
  const text = (where, value) => {
    if (!isText(value)) fail(where, "text is missing");
    else texts.push({ where, value });
  };

  if (!doc || doc.schemaVersion !== 1) return { problems: ["native/slides.json: schemaVersion must be 1"], checked: 0 };
  if (doc.deckId !== deckId) fail("native/slides.json", `deckId must be ${deckId}`);
  if (!Array.isArray(doc.slides)) return { problems: [...problems, "native/slides.json: slides must be a list"], checked: 0 };
  const ids = doc.slides.map((s) => s?.id);
  if (ids.join() !== slideIds.join()) fail("native/slides.json", `slide ids ${ids.join()} must match the narration sections ${slideIds.join()}`);

  const answered = new Set();
  for (const slide of doc.slides) {
    const at = `slide ${slide?.id}`;
    text(`${at}.eyebrow`, slide.eyebrow);
    if (slide.title !== undefined) text(`${at}.title`, slide.title);
    if (slide.tone !== undefined && !TONES.has(slide.tone)) fail(at, `tone ${slide.tone} is unknown`);
    if (!Array.isArray(slide.columns) || slide.columns.length < 1 || slide.columns.length > 2) { fail(at, "columns must hold 1 or 2 lists of blocks"); continue; }
    slide.columns.forEach((column, c) => {
      if (!Array.isArray(column) || column.length === 0) { fail(`${at}.columns[${c}]`, "column is empty"); return; }
      column.forEach((block, b) => {
        const where = `${at}.columns[${c}][${b}] (${block?.type})`;
        if (!block || !BLOCK_TYPES.has(block.type)) { fail(where, "unknown block type"); return; }
        if (!isStep(block.revealAt)) fail(where, "revealAt must be a step number (0 = first line of the slide)");
        if (block.tone !== undefined && !TONES.has(block.tone)) fail(where, `tone ${block.tone} is unknown`);
        if (block.when !== undefined) {
          if (!isText(block.when.practiceId) || typeof block.when.answerShown !== "boolean") fail(where, "when needs practiceId and answerShown");
          else if (!practices.has(block.when.practiceId)) fail(where, `when.practiceId ${block.when.practiceId} is not a practice of this lesson`);
        }
        switch (block.type) {
          case "text":
            if (!TEXT_STYLES.has(block.style)) fail(where, `style must be one of ${[...TEXT_STYLES].join("/")}`);
            text(where, block.text);
            (block.marks ?? []).forEach((m) => { if (!block.text?.includes(m)) fail(where, `mark "${m}" is not in the text`); });
            break;
          case "chips":
            if (!Array.isArray(block.items) || block.items.length === 0) fail(where, "items are missing");
            (block.items ?? []).forEach((item, i) => text(`${where}.items[${i}]`, item));
            break;
          case "card":
            if (block.label !== undefined) text(`${where}.label`, block.label);
            if (block.title !== undefined) text(`${where}.title`, block.title);
            if (block.text !== undefined) text(`${where}.text`, block.text);
            if (block.footer !== undefined) text(`${where}.footer`, block.footer);
            (block.items ?? []).forEach((item, i) => {
              if (item.term !== undefined) text(`${where}.items[${i}].term`, item.term);
              text(`${where}.items[${i}].text`, item.text);
            });
            if (!block.text && !block.items?.length && !block.title) fail(where, "card has nothing to show");
            break;
          case "compare":
            if (!Array.isArray(block.items) || block.items.length < 2) fail(where, "compare needs at least two sides");
            (block.items ?? []).forEach((item, i) => {
              text(`${where}.items[${i}].who`, item.who);
              text(`${where}.items[${i}].text`, item.text);
              if (!isStep(item.revealAt)) fail(`${where}.items[${i}]`, "revealAt must be a step number");
              if (item.tone !== undefined && !TONES.has(item.tone)) fail(`${where}.items[${i}]`, "tone is unknown");
              (item.notes ?? []).forEach((note, n) => text(`${where}.items[${i}].notes[${n}]`, note));
            });
            break;
          case "fields":
            if (!isStep(block.valuesAt) || !isStep(block.openAt)) fail(where, "valuesAt/openAt must be step numbers");
            (block.items ?? []).forEach((item, i) => { text(`${where}.items[${i}].label`, item.label); text(`${where}.items[${i}].value`, item.value); });
            if (!block.items?.length) fail(where, "items are missing");
            break;
          case "table": {
            if (block.label !== undefined) text(`${where}.label`, block.label);
            if (!Array.isArray(block.columns) || block.columns.length < 2) fail(where, "columns are missing");
            (block.columns ?? []).forEach((col, i) => text(`${where}.columns[${i}]`, col));
            const width = block.columns?.length ?? 0;
            (block.rows ?? []).forEach((row, r) => {
              if (!Array.isArray(row) || row.length !== width) fail(`${where}.rows[${r}]`, "row width does not match the columns");
              row?.forEach((cell, i) => (typeof cell === "number" ? (i === width - 1 || fail(`${where}.rows[${r}]`, "only the last column may be an amount")) : text(`${where}.rows[${r}][${i}]`, cell)));
            });
            if (!block.rows?.length) fail(where, "rows are missing");
            if (block.totalLabel !== undefined) {
              text(`${where}.totalLabel`, block.totalLabel);
              if (!block.rows?.every((row) => typeof row.at(-1) === "number")) fail(where, "a total needs an amount in the last column of every row");
            }
            if (block.unit !== undefined) text(`${where}.unit`, block.unit);
            if (block.countAt !== undefined && (!isStep(block.countAt) || !(block.countEveryMs > 0))) fail(where, "countAt needs a step number and countEveryMs");
            if (block.sumLine !== undefined) text(`${where}.sumLine`, block.sumLine);
            break;
          }
          case "copy":
            text(`${where}.label`, block.label);
            text(`${where}.text`, block.text);
            break;
          case "typewriter":
            ["label", "typingStatus", "doneStatus"].forEach((k) => text(`${where}.${k}`, block[k]));
            text(`${where}.text`, block.text);
            if (!isStep(block.doneAt) || block.doneAt < 1) fail(where, "doneAt must be a step after the first line");
            (block.marks ?? []).forEach((m) => { if (!block.text?.includes(m)) fail(where, `mark "${m}" is not in the text`); });
            break;
          case "list":
            if (!LIST_STYLES.has(block.style)) fail(where, `style must be one of ${[...LIST_STYLES].join("/")}`);
            if (block.label !== undefined) text(`${where}.label`, block.label);
            (block.items ?? []).forEach((item, i) => { if (item.term !== undefined) text(`${where}.items[${i}].term`, item.term); text(`${where}.items[${i}].text`, item.text); });
            if (!block.items?.length) fail(where, "items are missing");
            break;
          case "callout":
            text(where, block.text);
            break;
          case "image":
            if (!/^(assets|images|brand)\/[A-Za-z0-9._-]+\.(png|jpe?g|webp)$/.test(block.src ?? "")) fail(where, "src must be a png/jpg/webp under public/assets, public/images or public/brand");
            text(`${where}.alt`, block.alt);
            if (!(block.aspect > 0)) fail(where, "aspect (width / height) is missing");
            break;
          case "choice": {
            const outcomes = practices.get(block.practiceId);
            if (!outcomes) { fail(where, `practiceId ${block.practiceId} is not a practice of this lesson`); break; }
            answered.add(block.practiceId);
            text(`${where}.question`, block.question);
            text(`${where}.retryText`, block.retryText);
            text(`${where}.doneText`, block.doneText);
            if (!Array.isArray(block.options) || block.options.length < 2) fail(where, "a choice needs at least two options");
            (block.options ?? []).forEach((o, i) => {
              text(`${where}.options[${i}].label`, o.label);
              if (!OUTCOME.test(o.outcome ?? "") || !outcomes.has(o.outcome)) fail(`${where}.options[${i}]`, `outcome ${o.outcome} has no teacher reply in the script`);
            });
            if (!block.options?.some((o) => o.outcome === "correct")) fail(where, "no option is correct");
            break;
          }
          case "people":
            if (!practices.has(block.practiceId)) fail(where, `practiceId ${block.practiceId} is not a practice of this lesson`);
            (block.items ?? []).forEach((item, i) => text(`${where}.items[${i}].label`, item.label));
            break;
          case "checklist": {
            const outcomes = practices.get(block.practiceId);
            if (!outcomes) { fail(where, `practiceId ${block.practiceId} is not a practice of this lesson`); break; }
            answered.add(block.practiceId);
            ["notYetLabel", "missedText", "passedText", "revealedText"].forEach((k) => text(`${where}.${k}`, block[k]));
            (block.items ?? []).forEach((item, i) => {
              text(`${where}.items[${i}].text`, item.text);
              if (!outcomes.has(`wrong:${item.id}`)) fail(`${where}.items[${i}]`, `"没做到" on ${item.id} has no teacher reply (wrong:${item.id}) in the script`);
            });
            if (!block.items?.length) fail(where, "items are missing");
            if (!outcomes.has("correct")) fail(where, "the script has no reply for a finished checklist (correct)");
            break;
          }
        }
      });
    });
  }
  for (const practiceId of practices.keys()) if (!answered.has(practiceId)) fail("native/slides.json", `practice ${practiceId} has no choice or checklist block, so it cannot be answered in the app`);

  // Words come from the deck and the script, never made up for the app. Numbers may be written out
  // (the deck builds "约 {durationMin} 分钟" from the script), so each run between numbers must be found;
  // a run may also be two found pieces joined (the deck writes "明天：{summary.next}"). Inline tags are
  // dropped too (the deck writes "重新打开，<span>读回</span>存下来的内容"), and a multi-line text (a material
  // the deck joins from a list of lines) is checked line by line.
  const corpus = (sources + sources.replace(/<\/?[A-Za-z][^<>{}]*>/g, "")).replace(/\s+/g, "");
  const found = (p) => corpus.includes(p) || [...p].some((_, k) => k > 0 && corpus.includes(p.slice(0, k)) && corpus.includes(p.slice(k)));
  for (const { where, value } of texts) {
    const pieces = value.split(/\n|\d+/).map((p) => p.replace(/\s+/g, "")).filter(Boolean);
    const missing = pieces.filter((p) => !found(p));
    if (missing.length) fail(where, `text is not in src/slides.tsx or narration/script.json: "${missing.join("…")}"`);
  }
  return { problems, checked: texts.length };
}

/** Reads this lesson's files and checks native/slides.json. */
export function checkLessonNativeSlides(dir = ".") {
  const narration = JSON.parse(readFileSync(`${dir}/narration/script.json`, "utf8"));
  const doc = JSON.parse(readFileSync(`${dir}/native/slides.json`, "utf8"));
  const practices = new Map(
    narration.sections.filter((s) => s.practice).map((s) => [s.practice.id, new Set(Object.keys(s.practice.feedback))])
  );
  // The deck's shared parts (src/kit.tsx: checklist and choice verdicts) are part of the deck's words.
  const kit = existsSync(`${dir}/src/kit.tsx`) ? readFileSync(`${dir}/src/kit.tsx`, "utf8") : "";
  const sources = readFileSync(`${dir}/src/slides.tsx`, "utf8") + kit + readFileSync(`${dir}/narration/script.json`, "utf8");
  return { doc, ...checkNativeSlides(doc, { deckId: narration.deckId, slideIds: narration.sections.map((s) => s.id), practices, sources }) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { problems, checked, doc } = checkLessonNativeSlides();
  if (problems.length) {
    console.error(`native/slides.json has ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`Native slides OK: ${doc.slides.length} slides, ${checked} pieces of text found in the deck/script`);
}
