import narration from "./narration/script.json";

/** A line of a lesson recorded as a conversation: who says it and the subtitle. Lessons with one teacher have none. */
type Line = { who: string; text: string };
type Spoken = { text: string; lines?: Line[] };
type Feedback = Record<string, Spoken & { tone?: string }>;
/** A task's machine-readable practice: what to make, the first message, the checks, the finished example. */
type PracticeSpec = {
  version: 1;
  task: string;
  prompt: string;
  checks: { id: string; text: string; good: string }[];
  reference: string;
};
type Section = (typeof narration.sections)[number] & {
  segments: (Spoken & { id: string })[];
  practice?: { id: string; kind: "task" | "choice"; feedback: Feedback; spec?: PracticeSpec };
};

/** The manifest carries who speaks and the subtitle; `say` and `tone` are only for recording. */
const linesOf = ({ lines }: Spoken) => (lines ? { lines: lines.map(({ who, text }) => ({ who, text })) } : {});

/**
 * One slide per narration section. Speech actions come from the segments; a section with
 * `practice` ends with a practice action: the shell stops there, waits for the learner's
 * result from the deck, and plays the matching feedback line (teacher voice) before going on.
 */
export const classroomConfig = {
  bridgeVersion: 1,
  deckId: "thirtydays-ai-engineer-agent-d05-classroom",
  title: `${narration.course} · ${narration.lesson}`,
  sourceVersion: "0.1.0",
  status: "draft",
  /** The end-of-lesson card: what was learned, the 5-question quiz, and the next lesson. */
  lesson: {
    course: narration.course,
    /** The teacher whose recorded voice this lesson uses; the classroom shows her photo and name. */
    teacher: narration.teacher,
    /** Who appears in a lesson recorded as a conversation. */
    ...("cast" in narration ? { cast: narration.cast } : {}),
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
    actions: [
      ...section.segments.map((segment) => ({
        id: segment.id,
        type: "speech" as const,
        text: segment.text,
        ...linesOf(segment),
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
                { ...line, ...linesOf(line), audioKey: `${section.practice!.id}--${outcome.replace(":", "-")}.mp3` }
              ])
            )
          }]
        : [])
    ]
  }))
} as const;
