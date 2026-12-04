import narration from "./narration/script.json";

type Feedback = Record<string, { text: string }>;
type Section = (typeof narration.sections)[number] & {
  practice?: { id: string; kind: "sql" | "choice"; feedback: Feedback };
};

/**
 * One slide per narration section. Speech actions come from the segments; a section with
 * `practice` ends with a practice action: the shell stops there, waits for the learner's
 * result from the deck, and plays the matching feedback line (teacher voice) before going on.
 */
export const classroomConfig = {
  bridgeVersion: 1,
  deckId: "sql-l01-classroom",
  title: `${narration.course} · ${narration.lesson}`,
  sourceVersion: "0.1.0",
  status: "draft",
  lesson: {
    course: narration.course,
    lesson: narration.lesson,
    durationMin: narration.durationMin,
    summary: narration.summary
  },
  slides: (narration.sections as Section[]).map((section, index) => ({
    id: section.id,
    title: section.title,
    phase: section.phase,
    thumbnailPath: `thumbnails/${String(index + 1).padStart(2, "0")}-${section.id}.png`,
    actions: [
      ...section.segments.map((segment) => ({
        id: segment.id,
        type: "speech" as const,
        text: segment.text,
        audioKey: `${segment.id}.mp3`,
        voice: narration.voice,
        audioStatus: narration.voiceStatus
      })),
      ...(section.practice
        ? [{
            id: `${section.id}-practice`,
            type: "practice" as const,
            practiceId: section.practice.id,
            practiceKind: section.practice.kind,
            feedback: section.practice.feedback
          }]
        : [])
    ]
  }))
} as const;
