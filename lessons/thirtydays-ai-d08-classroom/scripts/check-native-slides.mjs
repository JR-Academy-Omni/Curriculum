#!/usr/bin/env node
// Native slides check (schema v1 and v2): the slides the AI 匠人 iOS app draws itself, without a web view.
// ONE shared copy: lessons/_template/scripts/check-native-slides.mjs. Every lesson copies this file byte for byte
// into its own scripts/ (cp lessons/_template/scripts/check-native-slides.mjs lessons/<deck>/scripts/); fix it here,
// then copy it again to every lesson that has native/slides.json. The rules mirror the app's validator
// (jr-academy-mobile src/components/classroom/nativeSlides.ts); change both together.
//
// Source of truth for the words is the deck (src/slides.tsx plus the other src/*.ts(x) files it imports, such as
// kit.tsx or draftSvg.ts) and narration/script.json; native/slides.json is a faithful transcription of them, so
// every piece of text must be found there. Run alone (`node scripts/check-native-slides.mjs`) or through
// verify-classroom-manifest.mjs.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const TONES = new Set(["plain", "coral", "sky", "mint", "sunshine", "bubblegum", "night"]);
const V1_BLOCKS = ["text", "chips", "card", "compare", "fields", "table", "copy", "typewriter", "list", "callout", "image", "choice", "people", "checklist"];
const V2_BLOCKS = ["images", "tiles", "barChart", "mockPage", "calculator", "stepFlow", "statusPanel", "code", "svgPaste", "buttons"];
const BLOCK_TYPES = new Set([...V1_BLOCKS, ...V2_BLOCKS]);
const TEXT_STYLES = new Set(["hero", "lead", "body", "note"]);
const LIST_STYLES = new Set(["bullet", "numbered", "timeline"]);
const SPAN_STYLES = new Set(["mark", "strike", "good", "bad", "bold"]);
const PILL_TONES = new Set(["ok", "bad", "idle", "warn", "info"]);
const ROW_STATES = new Set(["plain", "highlight", "kept", "missing", "faded"]);
const FIELD_STATES = new Set(["plain", "open", "bad"]);
const STEP_STATES = new Set(["normal", "highlighted", "failed", "disabled", "ok"]);
const STATUS_TONES = new Set(["plain", "ok", "bad", "muted"]);
const TAG_TONES = new Set(["plain", "warn", "ask"]);
const OUTCOME = /^(correct|other|wrong:[a-z0-9-]{1,40})$/;
const IMAGE_V1 = /^(assets|images|brand)\/[A-Za-z0-9._-]+\.(png|jpe?g|webp)$/;
const IMAGE_V2 = /^(assets|images|brand)\/[A-Za-z0-9._-]+\.(png|jpe?g|webp|svg)$/;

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
  const optText = (where, value) => { if (value !== undefined) text(where, value); };

  if (!doc || (doc.schemaVersion !== 1 && doc.schemaVersion !== 2)) return { problems: ["native/slides.json: schemaVersion must be 1 or 2"], checked: 0 };
  const version = doc.schemaVersion;
  // A v2 way of writing in a v1 file: old app builds only understand v1, so the file must say 2.
  const v2 = (where, what) => { if (version < 2) fail(where, `${what} needs "schemaVersion": 2`); };
  if (doc.deckId !== deckId) fail("native/slides.json", `deckId must be ${deckId}`);
  if (!Array.isArray(doc.slides)) return { problems: [...problems, "native/slides.json: slides must be a list"], checked: 0 };
  const ids = doc.slides.map((s) => s?.id);
  if (ids.join() !== slideIds.join()) fail("native/slides.json", `slide ids ${ids.join()} must match the narration sections ${slideIds.join()}`);

  const checkWhen = (where, when) => {
    if (!when || !isText(when.practiceId)) return fail(where, "when needs practiceId");
    if (!practices.has(when.practiceId)) fail(where, `when.practiceId ${when.practiceId} is not a practice of this lesson`);
    if ("answered" in when) {
      v2(where, "when.answered");
      if (typeof when.answered !== "boolean" || "answerShown" in when) fail(where, "when needs answered (true/false) or answerShown, not both");
    } else if (typeof when.answerShown !== "boolean") fail(where, "when needs answerShown or answered");
  };
  const checkSpan = (where, span) => {
    if (!isStep(span.at) || !isStep(span.hideAt)) fail(where, "at/hideAt must be step numbers");
    if (span.hideAt !== undefined && span.hideAt <= (span.at ?? 0)) fail(where, "hideAt must come after at");
    if (span.when !== undefined) checkWhen(where, span.when);
  };
  // changes: [{ at?, hideAt?, when?, <field>: value }] — `fields` maps each field that may change to its check.
  const checkChanges = (where, changes, fields) => {
    if (changes === undefined) return;
    v2(where, "changes");
    if (!Array.isArray(changes) || changes.length === 0) return fail(where, "changes must be a list");
    changes.forEach((change, i) => {
      const at = `${where}.changes[${i}]`;
      if (!change || typeof change !== "object") return fail(at, "change is invalid");
      checkSpan(at, change);
      const keys = Object.keys(change).filter((k) => !["at", "hideAt", "when"].includes(k));
      if (!keys.length) fail(at, "a change changes nothing");
      keys.forEach((k) => (fields[k] ? fields[k](`${at}.${k}`, change[k]) : fail(at, `${k} cannot change here`)));
    });
  };
  const checkSpans = (where, spans, inTexts) => {
    if (spans === undefined) return;
    v2(where, "spans");
    if (!Array.isArray(spans) || spans.length === 0) return fail(where, "spans must be a list");
    spans.forEach((span, i) => {
      const at = `${where}.spans[${i}]`;
      if (!isText(span?.text) || !SPAN_STYLES.has(span?.style)) return fail(at, `span needs text and style ${[...SPAN_STYLES].join("/")}`);
      checkSpan(at, span);
      if (!inTexts.some((t) => typeof t === "string" && t.includes(span.text))) fail(at, `"${span.text}" is not in the block's text`);
    });
  };
  const pill = (where, value) => {
    if (!value || !PILL_TONES.has(value.tone)) fail(where, `pill needs text and tone ${[...PILL_TONES].join("/")}`);
    text(`${where}.text`, value?.text);
  };
  const oneOf = (set, name) => (where, value) => { if (!set.has(value)) fail(where, `${name} must be one of ${[...set].join("/")}`); };
  const anyString = (where, value) => { if (typeof value !== "string") fail(where, "must be a string"); };
  const image = (where, img) => {
    const re = version >= 2 ? IMAGE_V2 : IMAGE_V1;
    if (!re.test(img?.src ?? "")) fail(where, `src must be a ${version >= 2 ? "png/jpg/webp/svg" : "png/jpg/webp"} under public/assets, public/images or public/brand`);
    if (img?.src?.endsWith(".svg")) v2(where, "an SVG image");
    text(`${where}.alt`, img?.alt);
    if (!(img?.aspect > 0)) fail(where, "aspect (width / height) is missing");
    if (img?.caption !== undefined) { v2(where, "caption"); text(`${where}.caption`, img.caption); }
  };

  const answered = new Set();
  for (const slide of doc.slides) {
    const at = `slide ${slide?.id}`;
    text(`${at}.eyebrow`, slide.eyebrow);
    optText(`${at}.title`, slide.title);
    if (slide.tone !== undefined && !TONES.has(slide.tone)) fail(at, `tone ${slide.tone} is unknown`);
    if (!Array.isArray(slide.columns) || slide.columns.length < 1 || slide.columns.length > 2) { fail(at, "columns must hold 1 or 2 lists of blocks"); continue; }
    slide.columns.forEach((column, c) => {
      if (!Array.isArray(column) || column.length === 0) { fail(`${at}.columns[${c}]`, "column is empty"); return; }
      column.forEach((block, b) => {
        const where = `${at}.columns[${c}][${b}] (${block?.type})`;
        if (!block || !BLOCK_TYPES.has(block.type)) { fail(where, "unknown block type"); return; }
        if (V2_BLOCKS.includes(block.type)) v2(where, `block ${block.type}`);
        if (!isStep(block.revealAt)) fail(where, "revealAt must be a step number (0 = first line of the slide)");
        if (block.hideAt !== undefined) {
          v2(where, "hideAt");
          if (!isStep(block.hideAt) || block.hideAt <= (block.revealAt ?? 0)) fail(where, "hideAt must be a step after revealAt");
        }
        if (block.during !== undefined) {
          v2(where, "during");
          if (!Array.isArray(block.during) || !block.during.length || block.hideAt !== undefined) fail(where, "during must be a list of { at?, hideAt?, when? } (and not used with hideAt)");
          else block.during.forEach((span, i) => checkSpan(`${where}.during[${i}]`, span ?? {}));
        }
        if (block.tone !== undefined && !TONES.has(block.tone)) fail(where, `tone ${block.tone} is unknown`);
        if (block.when !== undefined) checkWhen(where, block.when);
        const items = Array.isArray(block.items) ? block.items : [];
        switch (block.type) {
          case "text":
            if (!TEXT_STYLES.has(block.style)) fail(where, `style must be one of ${[...TEXT_STYLES].join("/")}`);
            text(where, block.text);
            (block.marks ?? []).forEach((m) => { if (!block.text?.includes(m)) fail(where, `mark "${m}" is not in the text`); });
            if (block.marksAt !== undefined) { v2(where, "marksAt"); if (!isStep(block.marksAt) || !block.marks) fail(where, "marksAt needs marks and a step number"); }
            checkSpans(where, block.spans, [block.text]);
            break;
          case "chips":
            if (!items.length) fail(where, "items are missing");
            items.forEach((item, i) => text(`${where}.items[${i}]`, item));
            break;
          case "card":
            optText(`${where}.label`, block.label);
            optText(`${where}.title`, block.title);
            optText(`${where}.text`, block.text);
            optText(`${where}.footer`, block.footer);
            items.forEach((item, i) => { optText(`${where}.items[${i}].term`, item.term); text(`${where}.items[${i}].text`, item.text); });
            if (!block.text && !items.length && !block.title) fail(where, "card has nothing to show");
            checkSpans(where, block.spans, [block.title, block.text, block.footer, ...items.map((i) => i.text)]);
            if (block.pill !== undefined) { v2(where, "pill"); pill(`${where}.pill`, block.pill); }
            break;
          case "compare":
            if (items.length < 2) fail(where, "compare needs at least two sides");
            items.forEach((item, i) => {
              text(`${where}.items[${i}].who`, item.who);
              text(`${where}.items[${i}].text`, item.text);
              if (!isStep(item.revealAt)) fail(`${where}.items[${i}]`, "revealAt must be a step number");
              if (item.tone !== undefined && !TONES.has(item.tone)) fail(`${where}.items[${i}]`, "tone is unknown");
              (item.notes ?? []).forEach((note, n) => text(`${where}.items[${i}].notes[${n}]`, note));
            });
            break;
          case "fields":
            if (!isStep(block.valuesAt) || !isStep(block.openAt)) fail(where, "valuesAt/openAt must be step numbers");
            if (!items.length) fail(where, "items are missing");
            items.forEach((item, i) => {
              const w = `${where}.items[${i}]`;
              text(`${w}.label`, item.label);
              if (["revealAt", "state", "box", "changes"].some((k) => item[k] !== undefined)) v2(w, "revealAt / state / box / changes on a field");
              if (item.box !== undefined) { if (typeof item.box !== "boolean") fail(w, "box must be true/false"); optText(`${w}.value`, item.value); }
              else text(`${w}.value`, item.value);
              if (!isStep(item.revealAt)) fail(w, "revealAt must be a step number");
              if (item.state !== undefined) oneOf(FIELD_STATES, "state")(w, item.state);
              checkChanges(w, item.changes, { value: text, state: oneOf(FIELD_STATES, "state"), box: (x, v) => typeof v === "boolean" || fail(x, "box must be true/false") });
            });
            break;
          case "table": {
            optText(`${where}.label`, block.label);
            if (!Array.isArray(block.columns) || block.columns.length < 2) fail(where, "columns are missing");
            (block.columns ?? []).forEach((col, i) => text(`${where}.columns[${i}]`, col));
            const width = block.columns?.length ?? 0;
            const cellsOf = (row) => (Array.isArray(row) ? row : row?.cells);
            (block.rows ?? []).forEach((row, r) => {
              const w = `${where}.rows[${r}]`;
              if (!Array.isArray(row)) {
                v2(w, "a row written as { cells, … }");
                if (!row || !Array.isArray(row.cells)) return fail(w, "row needs cells");
                if (!isStep(row.revealAt)) fail(w, "revealAt must be a step number");
                if (row.state !== undefined) oneOf(ROW_STATES, "state")(w, row.state);
                checkChanges(w, row.changes, { state: oneOf(ROW_STATES, "state") });
              }
              const cells = cellsOf(row);
              if (cells.length !== width) fail(w, "row width does not match the columns");
              cells.forEach((cell, i) => (typeof cell === "number" ? (i === width - 1 || fail(w, "only the last column may be an amount")) : text(`${w}[${i}]`, cell)));
            });
            if (!block.rows?.length) fail(where, "rows are missing");
            if (block.totalLabel !== undefined) {
              text(`${where}.totalLabel`, block.totalLabel);
              if (!block.rows?.every((row) => typeof cellsOf(row)?.at(-1) === "number")) fail(where, "a total needs an amount in the last column of every row");
            }
            optText(`${where}.unit`, block.unit);
            if (block.countAt !== undefined && (!isStep(block.countAt) || !(block.countEveryMs > 0))) fail(where, "countAt needs a step number and countEveryMs");
            optText(`${where}.sumLine`, block.sumLine);
            break;
          }
          case "copy":
            text(`${where}.label`, block.label);
            text(`${where}.text`, block.text);
            if (block.clampLines !== undefined) { v2(where, "clampLines"); if (!(Number.isInteger(block.clampLines) && block.clampLines >= 2)) fail(where, "clampLines must be 2 or more"); }
            break;
          case "typewriter":
            ["label", "typingStatus", "doneStatus"].forEach((k) => text(`${where}.${k}`, block[k]));
            if (block.waitingStatus !== undefined) { v2(where, "waitingStatus"); text(`${where}.waitingStatus`, block.waitingStatus); }
            text(`${where}.text`, block.text);
            if (!isStep(block.doneAt) || block.doneAt < 1) fail(where, "doneAt must be a step after the first line");
            (block.marks ?? []).forEach((m) => { if (!block.text?.includes(m)) fail(where, `mark "${m}" is not in the text`); });
            break;
          case "list":
            if (!LIST_STYLES.has(block.style)) fail(where, `style must be one of ${[...LIST_STYLES].join("/")}`);
            optText(`${where}.label`, block.label);
            items.forEach((item, i) => {
              const w = `${where}.items[${i}]`;
              optText(`${w}.term`, item.term);
              text(`${w}.text`, item.text);
              if (item.revealAt !== undefined) { v2(w, "revealAt on a list item"); if (!isStep(item.revealAt)) fail(w, "revealAt must be a step number"); }
              checkChanges(w, item.changes, { emphasis: (x, v) => typeof v === "boolean" || fail(x, "emphasis must be true/false") });
            });
            if (!items.length) fail(where, "items are missing");
            break;
          case "callout":
            text(where, block.text);
            checkSpans(where, block.spans, [block.text]);
            break;
          case "image":
            image(where, block);
            break;
          case "images":
            if (items.length < 2) fail(where, "images need two or more pictures");
            items.forEach((item, i) => image(`${where}.items[${i}]`, item));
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
            items.forEach((item, i) => text(`${where}.items[${i}].label`, item.label));
            break;
          case "checklist": {
            const outcomes = practices.get(block.practiceId);
            if (!outcomes) { fail(where, `practiceId ${block.practiceId} is not a practice of this lesson`); break; }
            answered.add(block.practiceId);
            ["notYetLabel", "missedText", "passedText", "revealedText"].forEach((k) => text(`${where}.${k}`, block[k]));
            items.forEach((item, i) => {
              text(`${where}.items[${i}].text`, item.text);
              if (!outcomes.has(`wrong:${item.id}`)) fail(`${where}.items[${i}]`, `"没做到" on ${item.id} has no teacher reply (wrong:${item.id}) in the script`);
            });
            if (!items.length) fail(where, "items are missing");
            if (!outcomes.has("correct")) fail(where, "the script has no reply for a finished checklist (correct)");
            break;
          }
          case "tiles":
            if (!items.length) fail(where, "items are missing");
            items.forEach((item, i) => {
              text(`${where}.items[${i}].label`, item.label);
              optText(`${where}.items[${i}].sub`, item.sub);
              if (!isText(item.value)) fail(`${where}.items[${i}]`, "value is missing");
              else texts.push({ where: `${where}.items[${i}].value`, value: item.value });
            });
            break;
          case "barChart": {
            if (!(Number.isInteger(block.max) && block.max >= 1)) fail(where, "max must be a whole number ≥ 1 (the axis goes 0…max)");
            if (!Array.isArray(block.bars) || !block.bars.length) fail(where, "bars are missing");
            (block.bars ?? []).forEach((bar, i) => {
              const w = `${where}.bars[${i}]`;
              text(`${w}.label`, bar.label);
              optText(`${w}.sub`, bar.sub);
              if (!isStep(bar.revealAt)) fail(w, "revealAt must be a step number");
              if (bar.value !== null && !(typeof bar.value === "number" && bar.value >= 0 && bar.value <= block.max)) fail(w, "value must be 0…max, or null for no record");
            });
            if (block.bars?.some((bar) => bar.value === null)) text(`${where}.missingLabel`, block.missingLabel);
            optText(`${where}.caption`, block.caption);
            break;
          }
          case "mockPage":
            text(`${where}.title`, block.title);
            optText(`${where}.subtitle`, block.subtitle);
            (block.chips ?? []).forEach((chip, i) => text(`${where}.chips[${i}]`, chip));
            if (block.section !== undefined) { text(`${where}.section.title`, block.section?.title); text(`${where}.section.text`, block.section?.text); }
            if (block.link !== undefined) { text(`${where}.link.label`, block.link?.label); if (!block.section) fail(where, "a link needs the section it jumps to"); }
            if (block.narrow !== undefined && typeof block.narrow !== "boolean") fail(where, "narrow must be true/false");
            (block.tags ?? []).forEach((tag, i) => {
              const w = `${where}.tags[${i}]`;
              text(`${w}.text`, tag.text);
              oneOf(TAG_TONES, "tone")(w, tag.tone);
              checkChanges(w, tag.changes, { text, tone: oneOf(TAG_TONES, "tone") });
            });
            break;
          case "calculator": {
            optText(`${where}.label`, block.label);
            text(`${where}.people.label`, block.people?.label);
            optText(`${where}.people.unit`, block.people?.unit);
            text(`${where}.cost.label`, block.cost?.label);
            optText(`${where}.cost.unit`, block.cost?.unit);
            if (block.currency !== undefined) { text(`${where}.currency.label`, block.currency?.label); text(`${where}.currency.value`, block.currency?.value); }
            ["totalLabel", "totalUnit", "errorSuffix", "emptyText"].forEach((k) => optText(`${where}.${k}`, block[k]));
            ["peopleEmpty", "peopleInvalid", "costEmpty", "costInvalid", "costDecimals"].forEach((k) => text(`${where}.messages.${k}`, block.messages?.[k]));
            if (typeof block.values?.people !== "string" || typeof block.values?.cost !== "string") fail(where, "values needs people and cost (as typed, e.g. \"6\" and \"15\")");
            optText(`${where}.values.result`, block.values?.result);
            checkChanges(where, block.changes, { people: anyString, cost: anyString, result: text });
            if (block.interactive !== undefined && typeof block.interactive !== "boolean") fail(where, "interactive must be true/false");
            break;
          }
          case "stepFlow":
            if (!["row", "column", "cards"].includes(block.layout)) fail(where, "layout must be row/column/cards");
            if (block.size !== undefined && block.size !== "small") fail(where, "size can only be small");
            if (!Array.isArray(block.steps) || block.steps.length < 2) fail(where, "a flow needs two or more steps");
            (block.steps ?? []).forEach((step, i) => {
              const w = `${where}.steps[${i}]`;
              text(`${w}.label`, step.label);
              optText(`${w}.note`, step.note);
              if (step.no !== undefined && !isText(step.no)) fail(w, "no is invalid");
              if (step.state !== undefined) oneOf(STEP_STATES, "state")(w, step.state);
              checkChanges(w, step.changes, { state: oneOf(STEP_STATES, "state") });
            });
            break;
          case "statusPanel":
            optText(`${where}.title`, block.title);
            if (block.pillSide !== undefined && !["start", "end"].includes(block.pillSide)) fail(where, "pillSide must be start/end");
            if (!Array.isArray(block.rows) || !block.rows.length) fail(where, "rows are missing");
            (block.rows ?? []).forEach((row, i) => {
              const w = `${where}.rows[${i}]`;
              text(`${w}.label`, row.label);
              optText(`${w}.note`, row.note);
              if (row.pill !== undefined) pill(`${w}.pill`, row.pill);
              if (row.tone !== undefined) oneOf(STATUS_TONES, "tone")(w, row.tone);
              if (!isStep(row.revealAt) || !isStep(row.hideAt) || (row.hideAt !== undefined && row.hideAt <= (row.revealAt ?? 0))) fail(w, "revealAt/hideAt are invalid");
              checkChanges(w, row.changes, { note: text, pill, tone: oneOf(STATUS_TONES, "tone") });
            });
            break;
          case "code":
            optText(`${where}.label`, block.label);
            text(`${where}.code`, block.code);
            break;
          case "svgPaste":
            ["label", "placeholder", "emptyText", "invalidText", "alt"].forEach((k) => text(`${where}.${k}`, block[k]));
            break;
          case "buttons":
            if (!items.length) fail(where, "items are missing");
            items.forEach((item, i) => {
              text(`${where}.items[${i}].label`, item.label);
              if (!["primary", "secondary", "disabled"].includes(item.style)) fail(`${where}.items[${i}]`, "style must be primary/secondary/disabled");
            });
            break;
        }
      });
    });
  }
  for (const practiceId of practices.keys()) if (!answered.has(practiceId)) fail("native/slides.json", `practice ${practiceId} has no choice or checklist block, so it cannot be answered in the app`);

  // Words come from the deck and the script, never made up for the app.
  // - Numbers may be written out (the deck builds "约 {durationMin} 分钟" from the script): each run between numbers is checked.
  // - A run may be two found pieces joined (the deck writes "明天：{summary.next}").
  // - A multi-line text (a hero with <br />, a message the deck joins from a list of lines) is checked line by line.
  // - Inline tags are dropped too (the deck writes "重新打开，<span>读回</span>存下来的内容").
  const corpus = sources.replace(/\s+/g, "");
  const found = (p) => corpus.includes(p) || [...p].some((_, k) => k > 0 && corpus.includes(p.slice(0, k)) && corpus.includes(p.slice(k)));
  for (const { where, value } of texts) {
    const pieces = value.split(/\n|\d+/).map((p) => p.replace(/\s+/g, "")).filter(Boolean);
    const missing = pieces.filter((p) => !found(p));
    if (missing.length) fail(where, `text is not in the deck (src/) or narration/script.json: "${missing.join("…")}"`);
  }
  return { problems, checked: texts.length };
}

/** The deck's words: every src/*.ts(x) file (slides.tsx, kit.tsx, draftSvg.ts…) as written, with inline tags removed and with JS string escapes undone, plus the script. */
export function lessonSources(dir = ".") {
  const deck = readdirSync(`${dir}/src`)
    .filter((f) => /\.(tsx?|mts)$/.test(f) && !f.endsWith(".d.ts"))
    .sort()
    .map((f) => readFileSync(`${dir}/src/${f}`, "utf8"))
    .join("\n");
  const untagged = deck.replace(/<\/?[a-zA-Z][^{}<>]*(?:\{[^{}]*\}[^{}<>]*)*\/?>/g, "");
  // Text inside JS strings as it reads once unescaped (Day 3's DRAFT_SVG writes \" and \n), for code and copy blocks.
  const unescaped = deck.replace(/\\"/g, '"').replace(/\\n/g, "\n");
  return deck + untagged + unescaped + readFileSync(`${dir}/narration/script.json`, "utf8");
}

/** Reads this lesson's files and checks native/slides.json. */
export function checkLessonNativeSlides(dir = ".") {
  const narration = JSON.parse(readFileSync(`${dir}/narration/script.json`, "utf8"));
  if (!existsSync(`${dir}/native/slides.json`)) return { doc: null, problems: ["native/slides.json is missing"], checked: 0 };
  const doc = JSON.parse(readFileSync(`${dir}/native/slides.json`, "utf8"));
  const practices = new Map(
    narration.sections.filter((s) => s.practice).map((s) => [s.practice.id, new Set(Object.keys(s.practice.feedback))])
  );
  return { doc, ...checkNativeSlides(doc, { deckId: narration.deckId, slideIds: narration.sections.map((s) => s.id), practices, sources: lessonSources(dir) }) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { problems, checked, doc } = checkLessonNativeSlides();
  if (problems.length) {
    console.error(`native/slides.json has ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`Native slides OK (schema v${doc.schemaVersion}): ${doc.slides.length} slides, ${checked} pieces of text found in the deck/script`);
}
