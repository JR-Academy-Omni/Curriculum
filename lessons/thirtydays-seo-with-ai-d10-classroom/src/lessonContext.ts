import { createContext, useContext } from "react";

import { classroomConfig } from "../classroom.config";
import type { PracticeCommand, PracticeOutcome } from "./classroomBridge";

export type LessonRuntime = {
  isClassroom: boolean;
  /** Shown in the AI 匠人 app's phone layout (`?shell=app`, portrait): one column, no web chrome. */
  phone: boolean;
  activeActionId: string | null;
  practiceCommand: PracticeCommand | null;
  reportPractice: (practiceId: string, outcome: PracticeOutcome, attempt: number) => void;
};

export const LessonContext = createContext<LessonRuntime | null>(null);

export function useLesson(): LessonRuntime {
  const value = useContext(LessonContext);
  if (!value) throw new Error("useLesson must be used inside LessonContext");
  return value;
}

const slideOrder = classroomConfig.slides.map((slide) => slide.id as string);
const slideOfAction = (actionId: string) =>
  slideOrder.findIndex((id) => actionId === `${id}-practice` || actionId.startsWith(`${id}-`));

/**
 * How far this slide has been taught: the index of the segment the teacher is speaking
 * (segment ids are `<slideId>-NN`). A slide the teacher has already passed, a slide opened
 * outside the classroom, or a slide whose exercise has started shows every part; a slide the
 * teacher has not reached yet starts from its first part.
 */
export function useStep(slideId: string): number {
  const { isClassroom, activeActionId } = useLesson();
  if (!isClassroom) return Number.POSITIVE_INFINITY;
  if (!activeActionId) return 0;
  const here = slideOrder.indexOf(slideId);
  const speaking = slideOfAction(activeActionId);
  if (speaking !== here) return speaking > here ? Number.POSITIVE_INFINITY : 0;
  if (activeActionId === `${slideId}-practice`) return Number.POSITIVE_INFINITY;
  return Number(activeActionId.slice(slideId.length + 1)) - 1;
}
