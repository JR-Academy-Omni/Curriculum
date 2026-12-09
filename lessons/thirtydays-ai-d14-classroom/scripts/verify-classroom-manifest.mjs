#!/usr/bin/env node
// Release gate for this AI-classroom deck: checks dist/manifest.json against the lesson script
// (narration/script.json), the recorded clips (public/audio + public/audio/manifest.json) and the
// slide thumbnails, so a release only ships when every line the teacher says has its recorded voice.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

import { checkLessonNativeSlides } from "./check-native-slides.mjs";

const fail = (message) => { throw new Error(message); };
const sha256 = (data) => createHash("sha256").update(data).digest("hex");

const manifest = JSON.parse(readFileSync("dist/manifest.json", "utf8"));
const narration = JSON.parse(readFileSync("narration/script.json", "utf8"));
const recorded = JSON.parse(readFileSync("public/audio/manifest.json", "utf8"));
const configDeckId = readFileSync("classroom.config.ts", "utf8").match(/deckId:\s*"([^"]+)"/)?.[1];
const audioBase = process.env.CLASSROOM_AUDIO_BASE_URL?.replace(/\/$/, "");

if (manifest.schemaVersion !== 1 || manifest.bridgeVersion !== 1) fail("Unsupported Classroom contract");
if (!configDeckId || manifest.deckId !== configDeckId || narration.deckId !== configDeckId) fail(`deckId mismatch: manifest ${manifest.deckId}, config ${configDeckId}, script ${narration.deckId}`);
if (!manifest.releaseId) fail("releaseId is missing");

// The app draws every slide natively from `native` (native/slides.json); a release without it cannot be taught in the app.
const native = checkLessonNativeSlides();
if (native.problems.length) fail(`native/slides.json:\n- ${native.problems.join("\n- ")}`);
if (manifest.nativeSlidesVersion !== native.doc.schemaVersion) fail(`nativeSlidesVersion must be ${native.doc.schemaVersion} (native/slides.json schemaVersion; native slides missing from the manifest?)`);
manifest.slides.forEach((slide) => {
  const source = native.doc.slides.find((s) => s.id === slide.id);
  if (!slide.native || !isDeepStrictEqual(slide.native, source)) fail(`${slide.id}: native slide is missing or differs from native/slides.json`);
});
if (manifest.slideCount !== narration.sections.length || manifest.slides.length !== narration.sections.length) fail("Slide count does not match narration sections");
if (!/^[a-f0-9]{7,40}$/i.test(manifest.sourceCommit)) fail("sourceCommit must be a git commit");
if (!/^[a-f0-9]{64}$/i.test(manifest.checksum)) fail("checksum must be SHA-256");
if (!manifest.entryPath?.endsWith("/index.html") || !manifest.entryUrl?.endsWith(manifest.entryPath)) fail("entryUrl must end with entryPath (…/index.html)");
if (process.env.CLASSROOM_RELEASE_BASE && manifest.entryPath !== `${process.env.CLASSROOM_RELEASE_BASE.replace(/\/?$/, "/")}index.html`) fail("entryPath does not match CLASSROOM_RELEASE_BASE");
if (process.env.CLASSROOM_RELEASE_ID && manifest.releaseId !== process.env.CLASSROOM_RELEASE_ID) fail("releaseId does not match CLASSROOM_RELEASE_ID");

// Recorded voice: 刘飞 2.0 for every clip of this lesson.
if (narration.voiceStatus !== "recorded") fail(`voiceStatus must be recorded, got ${narration.voiceStatus}`);
if (narration.voice?.voice !== "liufei-2" || narration.voice?.provider !== "volcengine-doubao-tts-2") fail("Lesson voice must be 刘飞 2.0 (volcengine-doubao-tts-2 / liufei-2)");
if (recorded.voice !== narration.voice.voice || recorded.provider !== narration.voice.provider) fail("public/audio/manifest.json voice does not match the lesson voice");
if (manifest.lesson?.teacher !== "xiaofei") fail("lesson.teacher must be xiaofei (the teacher of the 刘飞 2.0 voice)");
if (!manifest.lesson?.title || !Array.isArray(manifest.lesson.takeaways) || !Array.isArray(manifest.lesson.quiz) || manifest.lesson.quiz.length === 0) fail("lesson summary is incomplete");

const slideIds = new Set(manifest.slides.map((slide) => slide.id));
for (const question of manifest.lesson.quiz) {
  const optionIds = question.options?.map((option) => option.id) ?? [];
  if (!question.id || !question.question || !question.questionZh || !question.explanation || !question.explanationEn || optionIds.length < 2 || question.options.some((option) => !option.label || !option.labelZh) || !optionIds.includes(question.answer) || !slideIds.has(question.slideId)) fail(`Quiz question ${question.id || "?"} is incomplete`);
}

/** One recorded clip: it must exist, match the line it says, and match the recorded audio hash. */
function checkClip(audioUrl, clipId, text) {
  if (!audioUrl?.endsWith(`/${clipId}.mp3`)) fail(`${clipId}: audioUrl must end with /${clipId}.mp3 (got ${audioUrl})`);
  if (audioBase && !audioUrl.startsWith(`${audioBase}/`)) fail(`${clipId}: audioUrl is outside CLASSROOM_AUDIO_BASE_URL`);
  const file = `public/audio/${clipId}.mp3`;
  if (!existsSync(file)) fail(`Recorded clip is missing: ${file}`);
  const clip = recorded.clips?.[clipId];
  if (!clip) fail(`${clipId} is not in public/audio/manifest.json`);
  if (clip.textHash !== sha256(text)) fail(`${clipId}: recorded clip is stale (text changed since recording)`);
  if (clip.audioHash !== sha256(readFileSync(file))) fail(`${clipId}: audio file does not match its recorded hash`);
  const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_name,sample_rate,channels:format=duration", "-of", "json", file], { encoding: "utf8" }));
  const stream = probe.streams?.[0];
  if (stream?.codec_name !== "mp3" || stream?.sample_rate !== "24000" || stream?.channels !== 1 || !(Number(probe.format?.duration) > 0)) fail(`${clipId}: expected 24 kHz mono mp3 with audio`);
}

const releaseBaseUrl = manifest.entryUrl.slice(0, -"index.html".length);
let speechCount = 0;
let feedbackCount = 0;
manifest.slides.forEach((slide, index) => {
  const section = narration.sections[index];
  if (slide.index !== index || slide.id !== section.id || !slide.title || !slide.actions?.length) fail(`Slide ${index + 1} is incomplete or out of order`);
  const thumbnail = `thumbnails/${String(index + 1).padStart(2, "0")}-${slide.id}.png`;
  if (slide.thumbnailUrl !== `${releaseBaseUrl}${thumbnail}`) fail(`Slide ${index + 1} thumbnailUrl must stay in this release: ${slide.thumbnailUrl}`);
  if (!existsSync(`public/${thumbnail}`) || !existsSync(`dist/${thumbnail}`)) fail(`Slide ${index + 1} thumbnail is missing: ${thumbnail}`);

  const speech = slide.actions.filter((action) => action.type === "speech");
  if (speech.length !== section.segments.length) fail(`${slide.id}: speech actions do not match its narration segments`);
  speech.forEach((action, i) => {
    const segment = section.segments[i];
    if (action.id !== segment.id || action.text !== segment.text) fail(`${action.id}: speech does not match narration`);
    if (action.audioStatus !== "recorded" || action.voice?.voice !== "liufei-2") fail(`${action.id}: speech must carry the recorded 刘飞 2.0 voice`);
    checkClip(action.audioUrl, segment.id, segment.text);
    speechCount += 1;
  });

  const practice = slide.actions.filter((action) => action.type === "practice");
  if (practice.length !== (section.practice ? 1 : 0)) fail(`${slide.id}: practice action does not match the script`);
  for (const action of practice) {
    if (slide.actions.at(-1) !== action) fail(`${slide.id}: practice must be the slide's last action`);
    if (action.practiceId !== section.practice.id || !action.practiceKind) fail(`${action.id}: practiceId/kind mismatch`);
    if (!action.feedback?.other?.text || !action.feedback?.revealed?.text) fail(`${action.id}: feedback needs other and revealed lines`);
    const outcomes = Object.keys(section.practice.feedback);
    if (Object.keys(action.feedback).sort().join() !== outcomes.sort().join()) fail(`${action.id}: feedback outcomes do not match the script`);
    for (const outcome of outcomes) {
      const line = action.feedback[outcome];
      if (line.text !== section.practice.feedback[outcome].text) fail(`${action.id}/${outcome}: feedback text mismatch`);
      checkClip(line.audioUrl, `${action.practiceId}--${outcome.replace(":", "-")}`, line.text);
      feedbackCount += 1;
    }
  }
  if (slide.actions.some((action) => !["speech", "practice"].includes(action.type))) fail(`${slide.id}: unexpected action type`);
});

console.log(`Verified ${manifest.deckId}@${manifest.releaseId}: ${manifest.slideCount} slides (native v${native.doc.schemaVersion}, ${native.checked} texts traced to the deck) / ${speechCount} speech + ${feedbackCount} feedback clips, 刘飞 2.0 recorded`);
