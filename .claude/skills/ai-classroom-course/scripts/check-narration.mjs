#!/usr/bin/env node
// Checks an AI 课堂 lesson script (narration/script.json) before slides are built.
// Deterministic only: no model calls. Usage: node check-narration.mjs <lesson-dir>/narration/script.json
// Exit code 1 when any check fails; warnings do not fail.

import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node check-narration.mjs <narration/script.json>");
  process.exit(2);
}
const script = JSON.parse(readFileSync(file, "utf8"));
const errors = [];
const warnings = [];

// Template phrasing that makes a teacher sound like a brochure (CLAUDE.md 禁止模版化 / AI 味).
const BANNED = [
  "在当今", "快速发展的", "数字化时代", "让我们一起", "准备好了吗", "深入探讨", "全面掌握", "至关重要",
  "无论你是", "首先", "其次", "综上所述", "总而言之", "不言而喻", "众所周知", "值得一提的是",
  "赋能", "抓手", "闭环", "底层逻辑", "打通", "颗粒度", "一站式", "助力", "干货满满", "宝子"
];
// Words that show the teacher is talking to the learner or pointing at the screen.
const ADDRESS = /你|咱们|我们|看|这里|这张|这一|右边|左边|上面|下面|黄色|这段|这句/;
const CJK = /[㐀-鿿]/;
const sentences = (text) => text.split(/[。！？!?；]/).map((s) => s.trim()).filter(Boolean);

// A lesson written as a conversation (Seed Audio 1.5): "cast" plus "lines" on every segment and reply.
const PEOPLE = new Set(["xiaofei", "xiaohua", "xiaolin"]);
const spokenParts = (script.sections ?? []).flatMap((section) => [
  ...(section.segments ?? []).map((seg) => ({ where: seg.id, ...seg })),
  ...Object.entries(section.practice?.feedback ?? {}).map(([outcome, line]) => ({ where: `${section.practice.id}/${outcome}`, reply: true, ...line }))
]);
const dialogue = Boolean(script.cast) || spokenParts.some((part) => part.lines);
if (dialogue) {
  const speaking = new Set();
  for (const { where, text, lines: said, reply } of spokenParts) {
    if (!Array.isArray(said) || said.length === 0) { errors.push(`${where}: no "lines" (a conversation lesson needs them everywhere)`); continue; }
    if (said.length > (reply ? 2 : 8)) errors.push(`${where}: ${said.length} lines (max ${reply ? 2 : 8})`);
    if (said.map((line) => line.text).join("") !== text) errors.push(`${where}: text is not the line texts joined`);
    said.forEach((line, i) => {
      const at = `${where} line ${i + 1}`;
      if (!PEOPLE.has(line.who)) errors.push(`${at}: who "${line.who}" is not one of ${[...PEOPLE].join(", ")}`);
      speaking.add(line.who);
      if (!line.text || !/[。！？!?…]$/.test(line.text)) errors.push(`${at}: must end with 。！？ or …`);
      if (!line.tone || [...line.tone].length > 16 || line.tone === "说") errors.push(`${at}: tone must be a short direction (max 16 characters)`);
      const parts = sentences(line.text);
      if (parts.length > 4) errors.push(`${at}: ${parts.length} sentences (max 4)`);
      if (!reply && [...line.text].length > 70) errors.push(`${at}: ${[...line.text].length} characters, too long for one turn (max 70)`);
      if (/^[（(]|哈哈/.test(line.text)) errors.push(`${at}: stage directions or written laughter in the words; use "tone"`);
      if (/[(){}<>*#_`=]/.test(line.say ?? line.text)) errors.push(`${at}: code symbols cannot be read aloud; write "say" in words`);
      if (/[A-Za-z]\.[A-Za-z]|\d\.\d/.test(line.say ?? line.text)) errors.push(`${at}: needs "say": write the dot as it is read (点)`);
      if (line.say === line.text) warnings.push(`${at}: "say" is the same as text; leave it out`);
    });
  }
  const cast = script.cast ?? [];
  if ([...speaking].sort().join() !== [...cast].sort().join()) errors.push(`cast [${cast}] is not who speaks [${[...speaking]}]`);
}

const lines = [];
// A conversation lesson lists who says what in "lines"; "text" must stay the same words joined.
const CAST = new Set(["xiaofei", "xiaohua", "xiaolin"]);
const heard = new Set();
function addSpoken(where, entry) {
  const humor = entry.tone === "humor";
  if (!entry.lines) {
    lines.push({ where, text: entry.text, humor });
    return;
  }
  if (entry.lines.length === 0) errors.push(`${where}: "lines" is empty`);
  if (entry.lines.map((line) => line.text).join("") !== entry.text) errors.push(`${where}: text is not its lines joined`);
  entry.lines.forEach((line, i) => {
    heard.add(line.who);
    if (!CAST.has(line.who)) errors.push(`${where}: unknown speaker "${line.who}"`);
    if (!line.text?.trim() || !line.tone?.trim()) errors.push(`${where}: line ${i + 1} needs text and tone`);
    lines.push({ where: `${where} ${line.who}`, text: line.text ?? "", humor: humor && i === 0 });
  });
}
for (const section of script.sections ?? []) {
  const segs = section.segments ?? [];
  if (segs.length === 0) errors.push(`${section.id}: no segments`);
  if (!segs.some((seg) => ADDRESS.test(seg.text))) {
    errors.push(`${section.id}: no line talks to the learner or points at the slide`);
  }
  for (const seg of segs) addSpoken(seg.id, seg);
  const practice = section.practice;
  if (practice) {
    for (const key of ["other", "revealed"]) {
      if (!practice.feedback?.[key]?.text) errors.push(`${section.id}: practice ${practice.id} has no "${key}" feedback`);
    }
    for (const [outcome, line] of Object.entries(practice.feedback ?? {})) {
      addSpoken(`${practice.id}/${outcome}`, line);
    }
  }
}

for (const { where, text } of lines) {
  for (const phrase of BANNED) if (text.includes(phrase)) errors.push(`${where}: template phrase "${phrase}"`);
  const parts = sentences(text);
  if (!dialogue && parts.length > 4) errors.push(`${where}: ${parts.length} sentences in one segment (max 4)`);
  for (const sentence of parts) {
    const length = [...sentence.replace(/[，、：“”‘’（）\s]/g, "")].length;
    if (length > 45) errors.push(`${where}: sentence of ${length} characters, too long to say in one breath: "${sentence.slice(0, 24)}…"`);
  }
}

if (heard.size && [...heard].sort().join() !== [...(script.cast ?? [])].sort().join()) {
  errors.push(`"cast" must list exactly who speaks: ${[...heard].join(", ")}`);
}

const humor = lines.filter((line) => line.humor).length;
if (humor === 0) warnings.push('no line marked "tone": "humor" (aim for 1–3 per lesson)');
if (humor > 3) warnings.push(`${humor} lines marked humor (aim for 1–3 per lesson)`);

// Quiz: exactly five, English stems and options, answers that exist, real slides, not the class question.
const quiz = script.summary?.quiz ?? [];
const slideIds = new Set((script.sections ?? []).map((section) => section.id));
const classQuestions = (script.sections ?? []).filter((s) => s.practice?.kind === "choice").map((s) => s.id);
if (quiz.length !== 5) errors.push(`quiz has ${quiz.length} questions (needs exactly 5)`);
{
  // Learners must not be able to pass by always picking the same position.
  const positions = quiz.map((q) => q.options?.findIndex((o) => o.id === q.answer));
  const most = Math.max(...[0, 1, 2, 3].map((i) => positions.filter((p) => p === i).length));
  if (quiz.length === 5 && most > 3) errors.push(`quiz answers sit in the same option position ${most} times out of 5; spread them out`);
}
for (const q of quiz) {
  if (CJK.test(q.question) || q.options?.some((o) => CJK.test(o.label))) errors.push(`quiz ${q.id}: stem and options must be English`);
  if (!q.options?.some((o) => o.id === q.answer)) errors.push(`quiz ${q.id}: answer "${q.answer}" is not an option`);
  if (!slideIds.has(q.slideId)) errors.push(`quiz ${q.id}: slide "${q.slideId}" does not exist`);
  if (!q.explanation || !CJK.test(q.explanation)) errors.push(`quiz ${q.id}: explanation must be written in Chinese`);
  // Both languages ship; the classroom shows the one matching the site language (Owner 2026-12-05).
  if (!q.questionZh || !CJK.test(q.questionZh) || q.options?.some((o) => !o.labelZh)) errors.push(`quiz ${q.id}: needs questionZh and labelZh on every option`);
  if (!q.explanationEn || CJK.test(q.explanationEn)) errors.push(`quiz ${q.id}: needs an English explanationEn`);
  if (classQuestions.includes(q.slideId)) warnings.push(`quiz ${q.id} points at the class-question slide; make sure it is not the same question`);
}
if ((script.summary?.takeaways ?? []).length < 2) errors.push("summary needs at least 2 takeaways");

// Every number the teacher says, for checking against the source lesson by hand.
const numbers = new Set();
for (const { text } of lines) for (const n of text.match(/\d+(?:[.:：]\d+)?/g) ?? []) numbers.add(n);

const minutes = Math.round(lines.reduce((sum, line) => sum + [...line.text].length, 0) / 260);
console.log(`${script.deckId}: ${script.sections?.length ?? 0} slides, ${lines.length} clips, about ${minutes} min of speech, ${humor} humor line(s)`);
if (numbers.size) console.log(`numbers to check against the lesson: ${[...numbers].join(", ")}`);
for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`FAIL  ${e}`);
console.log(errors.length ? `✗ ${errors.length} problem(s)` : "✓ narration passes");
process.exit(errors.length ? 1 : 0);
