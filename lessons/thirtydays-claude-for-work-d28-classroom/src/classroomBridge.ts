import { useCallback, useEffect, useMemo, useState } from "react";

import { classroomConfig } from "../classroom.config";

/**
 * Where the lesson is shown. `?mode=classroom` = the website's classroom (an iframe, 16:9 slides with
 * the deck's own header). `?mode=classroom&shell=app` = the AI 匠人 iPhone app (the deck is the
 * WebView's page; `shell` is a separate parameter so a lesson published before app mode still opens
 * in the app as an ordinary classroom deck):
 * the app owns voice, captions, paging, practice feedback and the quiz, so the deck hides its web
 * chrome and lays the slide out for a phone (`phone`), or as the 16:9 slide when the learner turns
 * the phone sideways (`wide`, sent by the app with JR_CLASSROOM_LAYOUT).
 */
export type DeckLayout = "phone" | "wide";

type Runtime = { deckId: string; releaseId: string; parentOrigin: string; app: boolean };
type Envelope = { bridgeVersion: 1; deckId: string; releaseId: string };

/** The phone layout's preferred width ÷ height, told to the app with JR_DECK_LAYOUT. */
export const PHONE_ASPECT = 1;

/** Learner-side result of an in-class exercise; the shell picks the teacher's reply from `outcome`. */
export type PracticeOutcome =
  | "correct"
  | "error"
  | "other"
  | `wrong:${string}`;

/** What the shell says about an exercise: the teacher is waiting, or chose to show the answer. */
export type PracticeCommand = { practiceId: string; state: "waiting" | "revealed" };

function runtimeFromUrl(): Runtime | null {
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") !== "classroom") return null;
  const deckId = params.get("deckId");
  const releaseId = params.get("releaseId");
  const parentOrigin = params.get("parentOrigin");
  if (!deckId || !releaseId || !parentOrigin) throw new Error("Classroom identity is incomplete");
  if (deckId !== classroomConfig.deckId) throw new Error(`Deck identity mismatch: ${deckId}`);
  if (new URL(parentOrigin).origin !== parentOrigin) throw new Error("parentOrigin must be an origin");
  return { deckId, releaseId, parentOrigin, app: params.get("shell") === "app" };
}

export function useClassroomBridge(onLoadSlide: (index: number) => void, slideCount: number) {
  const runtime = useMemo(runtimeFromUrl, []);
  /** The narration line the teacher is speaking now; slides reveal their parts in step with it. */
  const [activeActionId, setActiveActionId] = useState<string | null>(null);
  const [practiceCommand, setPracticeCommand] = useState<PracticeCommand | null>(null);
  const [layout, setLayout] = useState<DeckLayout>("phone");

  const post = useCallback((message: Record<string, unknown>) => {
    if (!runtime) return;
    const envelope: Envelope = { bridgeVersion: 1, deckId: runtime.deckId, releaseId: runtime.releaseId };
    window.parent.postMessage({ ...envelope, ...message }, runtime.parentOrigin);
  }, [runtime]);

  useEffect(() => {
    if (!runtime) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== runtime.parentOrigin || event.source !== window.parent) return;
      const data = event.data as Record<string, unknown>;
      if (data?.bridgeVersion !== 1 || data.deckId !== runtime.deckId || data.releaseId !== runtime.releaseId) return;
      if (data.type === "JR_CLASSROOM_LOAD" && Number.isInteger(data.slideIndex)) {
        const index = data.slideIndex as number;
        if (index < 0 || index >= slideCount) {
          post({ type: "JR_DECK_ERROR", code: "INVALID_SLIDE_INDEX", message: `Slide ${index} is outside this release` });
          return;
        }
        onLoadSlide(index);
      } else if (data.type === "JR_CLASSROOM_PLAY") {
        if (typeof data.actionId === "string") setActiveActionId(data.actionId);
      } else if (data.type === "JR_CLASSROOM_PRACTICE") {
        if (typeof data.practiceId === "string" && (data.state === "waiting" || data.state === "revealed")) {
          setPracticeCommand({ practiceId: data.practiceId, state: data.state });
        }
      } else if (data.type === "JR_CLASSROOM_LAYOUT") {
        // Only the app lays the deck out for a phone; the website always shows the 16:9 slide.
        if (runtime.app && (data.layout === "phone" || data.layout === "wide")) setLayout(data.layout);
      } else if (data.type === "JR_CLASSROOM_CUE") {
        window.dispatchEvent(new CustomEvent("jr-classroom-cue", { detail: data }));
        post({ type: "JR_DECK_CUE_DONE", actionId: data.target || data.command });
      }
    };
    window.addEventListener("message", onMessage);
    post({ type: "JR_DECK_READY", slideCount });
    if (runtime.app) post({ type: "JR_DECK_LAYOUT", layout: "phone", aspect: PHONE_ASPECT });
    return () => window.removeEventListener("message", onMessage);
  }, [onLoadSlide, post, runtime, slideCount]);

  const notifySlideReady = useCallback((index: number) => post({
    type: "JR_DECK_SLIDE_READY",
    slideId: classroomConfig.slides[index].id,
    slideIndex: index
  }), [post]);

  const reportPractice = useCallback(
    (practiceId: string, outcome: PracticeOutcome, attempt: number) =>
      post({ type: "JR_DECK_PRACTICE_RESULT", practiceId, outcome, attempt }),
    [post]
  );

  return {
    isClassroom: Boolean(runtime),
    /** Opened by the AI 匠人 app (`?shell=app`). */
    isApp: Boolean(runtime?.app),
    /** In the app: the phone layout or the 16:9 slide (sideways). The website is always 16:9. */
    layout: runtime?.app ? layout : ("wide" as DeckLayout),
    activeActionId,
    practiceCommand,
    notifySlideReady,
    reportPractice
  };
}
