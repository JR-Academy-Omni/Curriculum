#!/usr/bin/env node
// Builds public/local-classroom.json: the deck as the classroom shell loads it (steps, speech,
// in-class exercises with the teacher's reply per outcome, and the end-of-lesson card).
// Formal narration is not recorded yet (voiceStatus script-only). For local preview only, clips made
// with the macOS voice in public/audio-local/ are attached when present; without them the shell
// paces each line by reading time with captions. These clips are never published as lesson audio.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const narration = JSON.parse(readFileSync("narration/script.json", "utf8"));
const deckOrigin = process.env.LOCAL_DECK_ORIGIN || "http://127.0.0.1:4174";
const localClip = (name) =>
  existsSync(`public/audio-local/${name}.m4a`) ? `${deckOrigin}/audio-local/${name}.m4a` : undefined;
const withClips = (practiceId, feedback) =>
  Object.fromEntries(
    Object.entries(feedback).map(([outcome, line]) => [
      outcome,
      { ...line, audioUrl: localClip(`${practiceId}--${outcome.replace(":", "-")}`) }
    ])
  );
const fixture = {
  questGoalId: "local-thirtydays-ai-d02-classroom",
  lesson: {
    course: narration.course,
    title: narration.lesson,
    durationMin: narration.durationMin,
    takeaways: narration.summary.takeaways,
    quiz: narration.summary.quiz,
    next: narration.summary.next
  },
  presentation: {
    renderMode: "react-deck-release",
    deckId: narration.deckId,
    releaseId: "local-thirtydays-ai-d02-classroom",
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
