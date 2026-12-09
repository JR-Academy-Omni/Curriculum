import nativeSlides from "./native/slides.json";
import narration from "./narration/script.json";

type Feedback = Record<string, { text: string; tone?: string }>;
/** A task's machine-readable practice: what to make, the first message, the checks, the finished example. */
type PracticeSpec = {
  version: 1;
  task: string;
  prompt: string;
  checks: { id: string; text: string; good: string }[];
  reference: string;
};
type Section = (typeof narration.sections)[number] & {
  practice?: { id: string; kind: "task" | "choice"; feedback: Feedback; spec?: PracticeSpec };
};

/**
 * The slides the AI 匠人 iOS app draws natively (native/slides.json, schema v1 or v2): a transcription of
 * src/slides.tsx. Each manifest slide carries its own `native` part; a slide without one stops the build.
 */
const nativeById = new Map(nativeSlides.slides.map((slide) => [slide.id, slide]));
function nativeOf(slideId: string) {
  const slide = nativeById.get(slideId);
  if (!slide || (nativeSlides.schemaVersion !== 1 && nativeSlides.schemaVersion !== 2)) throw new Error(`native/slides.json has no slide ${slideId}`);
  return slide;
}

/**
 * One slide per narration section. Speech actions come from the segments; a section with
 * `practice` ends with a practice action: the shell stops there, waits for the learner's
 * result from the deck, and plays the matching feedback line (teacher voice) before going on.
 */
export const classroomConfig = {
  bridgeVersion: 1,
  /** Version of the native slide schema in each slide's `native` (native/slides.json schemaVersion). */
  nativeSlidesVersion: nativeSlides.schemaVersion,
  deckId: "thirtydays-ai-d03-classroom",
  title: `${narration.course} · ${narration.lesson}`,
  sourceVersion: "0.1.0",
  status: "draft",
  /** The end-of-lesson card: what was learned, the 5-question quiz, and the next lesson. */
  lesson: {
    course: narration.course,
    /** The teacher whose recorded voice this lesson uses; the classroom shows her photo and name. */
    teacher: narration.teacher,
    title: narration.lesson,
    durationMin: narration.durationMin,
    takeaways: narration.summary.takeaways,
    quiz: narration.summary.quiz,
    next: narration.summary.next
  },
  slides: (narration.sections as Section[]).map((section, index) => ({
    id: section.id,
    title: section.title,
    phase: section.phase,
    thumbnailPath: `thumbnails/${String(index + 1).padStart(2, "0")}-${section.id}.png`,
    /** What the app renders for this slide, step by step (see native/README.md). */
    native: nativeOf(section.id),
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
            /** Lets a "can do" host open the hands-on area and check the result against the same checks. */
            ...(section.practice.spec ? { spec: section.practice.spec } : {}),
            /** Each reply carries its recorded clip: `<practiceId>--<outcome, ":" as "-">.mp3`. */
            feedback: Object.fromEntries(
              Object.entries(section.practice.feedback).map(([outcome, line]) => [
                outcome,
                { ...line, audioKey: `${section.practice!.id}--${outcome.replace(":", "-")}.mp3` }
              ])
            )
          }]
        : [])
    ]
  }))
} as const;
