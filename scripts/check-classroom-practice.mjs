#!/usr/bin/env node
// Release gate for AI-classroom practice specs (narration/script.json).
//
// The web classroom refuses a whole lesson when one practice spec is invalid
// (jr-academy-web-zh ClassroomMode/release-manifest.ts assertPracticeSpec), and the
// learner only sees "教室暂时进不去". The 动手区 check reports `wrong:<first failed check id>`,
// so every check needs a recorded teacher reply under that key, and the 动手区 needs the
// first message (`prompt`) to start the task. Limits follow the backend contract
// (jr-academy classroom-practice.dto.ts).
//
// Usage: node scripts/check-classroom-practice.mjs [lessons/<deck> ...]
// Without arguments every lesson with a narration/script.json is checked.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const CHECK_ID = /^[a-z0-9][a-z0-9-]{0,39}$/;
const MAX_CHECKS = 8;
const MAX_PROMPT = 6000;
const MAX_CHECK_TEXT = 300;
/** 「用今天的照片」: lesson pictures a task attaches to the 动手区's first message. */
const MAX_ATTACHMENTS = 4;
const IMAGE_PATH = /^images\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}\.(png|jpe?g|webp)$/;

const text = (line) => typeof line?.text === "string" && line.text.trim() !== "";

/** Problems of one deck's narration script; an empty list means the deck passes. */
export function practiceProblems(script, lessonDir = null) {
  const problems = [];
  for (const section of script.sections ?? []) {
    const practice = section.practice;
    if (!practice) continue;
    const where = `${section.id} (${practice.id})`;
    const feedback = practice.feedback ?? {};
    if (!text(feedback.other) || !text(feedback.revealed)) {
      problems.push(`${where}: feedback needs "other" and "revealed" lines`);
    }
    const spec = practice.spec;
    if (!spec) continue;
    if (spec.version !== 1) problems.push(`${where}: spec.version must be 1`);
    if (practice.kind !== "task") problems.push(`${where}: a spec needs practice.kind "task"`);
    if (typeof spec.task !== "string" || !spec.task.trim()) problems.push(`${where}: spec.task is empty`);
    if (typeof spec.prompt !== "string" || !spec.prompt.trim()) problems.push(`${where}: spec.prompt is empty`);
    else if (spec.prompt.length > MAX_PROMPT) problems.push(`${where}: spec.prompt is over ${MAX_PROMPT} characters`);
    if (typeof spec.reference !== "string" || !spec.reference.trim()) problems.push(`${where}: spec.reference is empty`);
    if (spec.attachments !== undefined) {
      const paths = Array.isArray(spec.attachments) ? spec.attachments : [];
      if (paths.length < 1 || paths.length > MAX_ATTACHMENTS) {
        problems.push(`${where}: spec.attachments needs 1–${MAX_ATTACHMENTS} lesson pictures`);
      }
      for (const path of paths) {
        if (typeof path !== "string" || !IMAGE_PATH.test(path)) {
          problems.push(`${where}: attachment ${JSON.stringify(path)} is not a picture in images/`);
        } else if (lessonDir && !existsSync(join(lessonDir, "public", path))) {
          problems.push(`${where}: attachment ${path} is not in public/${path}`);
        }
      }
    }
    if (!text(feedback.correct)) problems.push(`${where}: feedback needs a "correct" line`);
    const checks = Array.isArray(spec.checks) ? spec.checks : [];
    if (checks.length < 1 || checks.length > MAX_CHECKS) {
      problems.push(`${where}: spec.checks needs 1–${MAX_CHECKS} checks, has ${checks.length}`);
    }
    const seen = new Set();
    for (const check of checks) {
      const id = check?.id;
      if (typeof id !== "string" || !CHECK_ID.test(id)) {
        problems.push(`${where}: check id ${JSON.stringify(id)} is not a valid id`);
        continue;
      }
      if (seen.has(id)) problems.push(`${where}: check id "${id}" is used twice`);
      seen.add(id);
      for (const field of ["text", "good"]) {
        const value = check[field];
        if (typeof value !== "string" || !value.trim()) problems.push(`${where}: check "${id}" has no ${field}`);
        else if (value.length > MAX_CHECK_TEXT) problems.push(`${where}: check "${id}" ${field} is over ${MAX_CHECK_TEXT} characters`);
      }
      if (!text(feedback[`wrong:${id}`])) {
        problems.push(`${where}: check "${id}" has no feedback "wrong:${id}" line`);
      }
    }
  }
  return problems;
}

function lessonDirs(args) {
  if (args.length) return args.map((arg) => resolve(arg));
  const lessons = resolve("lessons");
  return readdirSync(lessons, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(lessons, entry.name))
    .sort();
}

function main(args) {
  let checked = 0;
  const failures = [];
  for (const dir of lessonDirs(args)) {
    const file = join(dir, "narration", "script.json");
    if (!existsSync(file)) continue;
    checked += 1;
    let problems;
    try {
      problems = practiceProblems(JSON.parse(readFileSync(file, "utf8")), dir);
    } catch (error) {
      problems = [`narration/script.json is not valid JSON: ${error.message}`];
    }
    if (problems.length) failures.push({ dir, problems });
  }
  for (const { dir, problems } of failures) {
    console.error(`✗ ${dir}`);
    for (const problem of problems) console.error(`  - ${problem}`);
  }
  console.log(`Checked ${checked} classroom scripts: ${checked - failures.length} passed, ${failures.length} failed`);
  return failures.length ? 1 : 0;
}

if (import.meta.url === `file://${process.argv[1]}`) process.exit(main(process.argv.slice(2)));
