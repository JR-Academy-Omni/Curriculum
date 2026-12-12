#!/usr/bin/env node
// Builds public/local-classroom.json: the deck as the classroom shell loads it (steps, speech,
// in-class exercises with the teacher's reply per outcome, and the end-of-lesson card).
// Each line's clip: the recorded lesson voice in public/audio/<clip>.mp3 (see narration.voice) when it
// exists; otherwise a local-preview clip made with the macOS voice in public/audio-local/ (never
// published); otherwise none, and the shell paces the line by reading time with captions.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const narration = JSON.parse(readFileSync("narration/script.json", "utf8"));
const deckOrigin = process.env.LOCAL_DECK_ORIGIN || "http://127.0.0.1:4174";
const localClip = (name) =>
  existsSync(`public/audio/${name}.mp3`)
    ? `${deckOrigin}/audio/${name}.mp3`
    : existsSync(`public/audio-local/${name}.m4a`)
      ? `${deckOrigin}/audio-local/${name}.m4a`
      : undefined;
const recorded = existsSync("public/audio/manifest.json") ? JSON.parse(readFileSync("public/audio/manifest.json", "utf8")) : {};
/** Conversation lessons: who says each line, the subtitle, and when it starts in the recorded clip. */
const linesOf = (name, { lines }) =>
  lines ? { lines: lines.map(({ who, text }, i) => ({ who, text, startMs: recorded.clips?.[name]?.lines?.[i]?.startMs })) } : {};
const withClips = (practiceId, feedback) =>
  Object.fromEntries(
    Object.entries(feedback).map(([outcome, line]) => [
      outcome,
      { ...line, ...linesOf(`${practiceId}--${outcome.replace(":", "-")}`, line), audioUrl: localClip(`${practiceId}--${outcome.replace(":", "-")}`) }
    ])
  );
const fixture = {
  questGoalId: `local-${narration.deckId}`,
  lesson: {
    course: narration.course,
    ...(narration.teacher ? { teacher: narration.teacher } : {}),
    ...(narration.cast ? { cast: narration.cast } : {}),
    title: narration.lesson,
    durationMin: narration.durationMin,
    takeaways: narration.summary.takeaways,
    quiz: narration.summary.quiz,
    next: narration.summary.next
  },
  presentation: {
    renderMode: "react-deck-release",
    deckId: narration.deckId,
    releaseId: `local-${narration.deckId}`,
    entryUrl: `${deckOrigin}/`,
    manifestUrl: `${deckOrigin}/manifest.json`,
    allowedOrigin: deckOrigin,
    bridgeVersion: 1,
    slideCount: narration.sections.length
  },
  steps: narration.sections.map((section, stepIndex) => ({
    id: section.id,
    stepIndex,
    title: section.title,
    stepType: "slide",
    stepContent: { type: "react-deck-release", phase: section.phase },
    actions: [
      ...section.segments.map((segment) => ({
        id: segment.id,
        type: "speech",
        text: segment.text,
        ...linesOf(segment.id, segment),
        audioUrl: localClip(segment.id)
      })),
      ...(section.practice
        ? [{
            id: `${section.id}-practice`,
            type: "practice",
            practiceId: section.practice.id,
            practiceKind: section.practice.kind,
            feedback: withClips(section.practice.id, section.practice.feedback)
          }]
        : [])
    ],
    audioUrls: []
  }))
};

writeFileSync("public/local-classroom.json", `${JSON.stringify(fixture, null, 2)}\n`);
console.log(`Local classroom fixture: ${fixture.steps.length} slides / ${fixture.steps.flatMap((step) => step.actions).length} actions`);
