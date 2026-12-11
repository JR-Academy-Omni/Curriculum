// Checks the learner's user-test-notes.md against the lesson's completion checks.
// Deterministic only: the text is read line by line, nothing is sent anywhere.

export type NoteCheck = "testers" | "concrete" | "quote" | "common";
export type NoteFail = NoteCheck | "privacy";
export type NotesInspection =
  | { kind: "empty" }
  | { kind: "notes"; passed: NoteCheck[]; failed: NoteFail | null; hint: string };

const WHO = ["A", "B", "C"] as const;
/** Lines like "- 卡在哪里（哪一步、做了什么、页面怎么反应）：……" → the part after the first "：". */
const valueOf = (part: string, label: string) => {
  const line = part.split("\n").find((l) => l.replace(/^\s*[-*]\s*/, "").startsWith(label));
  if (!line) return "";
  const at = line.search(/[：:]/);
  return at < 0 ? "" : line.slice(at + 1).trim();
};
const sectionOf = (text: string, heading: RegExp) => {
  const match = heading.exec(text);
  if (!match) return null;
  const rest = text.slice(match.index + match[0].length);
  const next = rest.search(/\n##\s/);
  return next < 0 ? rest : rest.slice(0, next);
};
const plain = (s: string) => s.replace(/\s/g, "");
/** Notes that say nothing a person could act on. */
const VAGUE = /^(整体)?(还行|还可以|挺好|挺好的|没问题|不太会用|有点不好用|不好用|不错)[。，,.!！]*$/;
const QUOTED = /[“"「『][^”"」』]{2,}[”"」』]/;
/** A phone number (0412 345 678, 13812345678); dates like 2026-12-01 do not match. */
const PHONE = /(?<![\d-])\+?\d{3,4}[ -]?\d{3,4}[ -]?\d{3,4}(?![\d-])/;

const HINTS: Record<NoteFail, string> = {
  testers: "试用者 A、B、C 每人一节，卡点和原话都要填",
  privacy: "记录里不写手机号，名字用 A、B、C 代替",
  concrete: "卡点写具体：哪一步、做了什么、页面怎么反应",
  quote: "每人的原话放进引号里，一字不改",
  common: "共同问题写 2 到 3 条，每条后面标上（A）（B）或（C）"
};

export function inspectNotes(text: string): NotesInspection {
  const sections = WHO.map((who) => sectionOf(text, new RegExp(`^##\\s*试用者\\s*${who}\\b.*$`, "m")));
  const stuck = sections.map((s) => (s === null ? "" : valueOf(s, "卡在哪里")));
  const words = sections.map((s) => (s === null ? "" : valueOf(s, "原话")));
  const common = sectionOf(text, /^##\s*我看到的共同问题.*$/m) ?? "";
  const commonLines = common.split("\n").filter((l) => /[（(]\s*[ABC]/.test(l) && plain(l).length > 6);

  if (stuck.every((s) => !s) && words.every((w) => !w) && commonLines.length === 0) return { kind: "empty" };

  const ok: Record<NoteCheck, boolean> = {
    testers: sections.every((s, i) => s !== null && (stuck[i] || words[i])) && !PHONE.test(text),
    concrete: stuck.every((s) => plain(s).length >= 12 && !VAGUE.test(plain(s))),
    quote: words.every((w) => QUOTED.test(w)),
    common: commonLines.length >= 2
  };
  const passed = (Object.keys(ok) as NoteCheck[]).filter((key) => ok[key]);
  const firstFail = (Object.keys(ok) as NoteCheck[]).find((key) => !ok[key]) ?? null;
  // A phone number is its own mistake: the teacher's reply says so.
  const failed: NoteFail | null = firstFail === "testers" && PHONE.test(text) && sections.every((s) => s !== null) ? "privacy" : firstFail;
  return { kind: "notes", passed, failed, hint: failed ? HINTS[failed] : "" };
}
