// Exam-change rules (CLAUDE_CERT_FAMILY.md §2) and the date arithmetic for the learner's own calendar.

export type Mode = "online" | "centre";
/** Latest change before the exam, in hours. */
export const LIMIT: Record<Mode, number> = { online: 1, centre: 48 };
/** Waiting days after the first, second and third failed attempt. */
export const RETAKE = [14, 30, 90];

// Wall-clock arithmetic: the dates are the learner's local ones, so they are handled as UTC to keep them fixed.
const at = (date: string, time = "00:00") => new Date(`${date}T${time}:00Z`);
const split = (stamp: Date) => ({ date: stamp.toISOString().slice(0, 10), time: stamp.toISOString().slice(11, 16) });

export const deadlineOf = (mode: Mode, date: string, time: string) => split(new Date(at(date, time).getTime() - LIMIT[mode] * 3600_000));
export const addDays = (date: string, days: number) => split(new Date(at(date).getTime() + days * 86_400_000)).date;
export const dayLabel = (date: string) => `${at(date).getUTCMonth() + 1} 月 ${at(date).getUTCDate()} 日`;
export const stampLabel = (date: string, time: string) => `${dayLabel(date)} 周${"日一二三四五六"[at(date).getUTCDay()]} ${time}`;
