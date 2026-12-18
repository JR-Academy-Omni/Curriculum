import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { classroomConfig } from "./classroom.config";
type Line = { who: string; text: string };
type Recorded = { clips?: Record<string, { textHash: string; lines?: { who: string; startMs: number }[] }> };
/** Adds when each line starts in its recorded clip; lines stay as they are until that text is recorded. */
function withStarts(recorded: Recorded, audioKey: string, spoken: { text: string; lines?: Line[] }) {
  if (!spoken.lines) return {};
  const clip = recorded.clips?.[audioKey.replace(/\.mp3$/, "")];
  const fresh = clip?.textHash === createHash("sha256").update(spoken.text).digest("hex") && clip.lines?.length === spoken.lines.length;
  return { lines: fresh ? spoken.lines.map((line, i) => ({ ...line, startMs: clip.lines![i].startMs })) : spoken.lines };
}
function manifestPlugin(base: string): Plugin { return { name: "jr-classroom-manifest", generateBundle(_options, bundle) {
  const releaseId = process.env.CLASSROOM_RELEASE_ID || `source-${classroomConfig.sourceVersion}`;
  const sourceCommit = process.env.CLASSROOM_SOURCE_COMMIT || "0000000";
  // The curriculum build is served by jracademy.ai behind the sign-in check; absolute URLs let the classroom trust it.
  const origin = process.env.CLASSROOM_RELEASE_ORIGIN || (process.env.NODE_ENV === "production" ? "https://jracademy.ai" : undefined);
  const audioBase = process.env.CLASSROOM_AUDIO_BASE_URL?.replace(/\/$/, "");
  const audioUrlOf = (audioKey: string) => (audioBase ? `${audioBase}/${audioKey}` : `${origin ?? ""}${base}audio/${audioKey}`);
  const entryUrl = origin ? `${origin}${base}index.html` : `${base}index.html`;
  const recorded: Recorded = existsSync("public/audio/manifest.json") ? JSON.parse(readFileSync("public/audio/manifest.json", "utf8")) : {};
  const checksum = createHash("sha256");
  for (const fileName of Object.keys(bundle).sort()) { const output = bundle[fileName]; checksum.update(fileName); checksum.update(output.type === "asset" ? (typeof output.source === "string" ? output.source : Buffer.from(output.source)) : output.code); }
  this.emitFile({ type: "asset", fileName: "manifest.json", source: JSON.stringify({ schemaVersion: 1, bridgeVersion: classroomConfig.bridgeVersion, deckId: classroomConfig.deckId, releaseId, sourceCommit, checksum: checksum.digest("hex"), title: classroomConfig.title, status: classroomConfig.status, lesson: classroomConfig.lesson, entryPath: `${base}index.html`, entryUrl, slideCount: classroomConfig.slides.length, slides: classroomConfig.slides.map(({ thumbnailPath, ...slide }, index) => ({ ...slide, thumbnailUrl: origin ? `${origin}${base}${thumbnailPath}` : `${base}${thumbnailPath}`, actions: slide.actions.map((action) => { if ("feedback" in action) return { ...action, feedback: Object.fromEntries(Object.entries(action.feedback).map(([outcome, { audioKey, ...line }]) => [outcome, { ...line, ...withStarts(recorded, audioKey, line), audioUrl: audioUrlOf(audioKey) }])) }; if (!("audioKey" in action)) return action; const { audioKey, ...rest } = action; return { ...rest, ...withStarts(recorded, audioKey, rest), audioUrl: audioUrlOf(audioKey) }; }), index })) }, null, 2) });
} }; }
// Shared by every day of the series: the release path and the page title come from this day's deckId and script.
const configuredBase = process.env.CLASSROOM_RELEASE_BASE || (process.env.NODE_ENV === "production" ? `/curriculum/lessons/${classroomConfig.deckId}/` : "/");
const base = configuredBase.endsWith("/") ? configuredBase : `${configuredBase}/`;
const pageTitle: Plugin = { name: "jr-lesson-title", transformIndexHtml: (html) => html.replace(/<title>[^<]*<\/title>/, `<title>${classroomConfig.title} · 匠人学院</title>`) };
export default defineConfig({ plugins: [react(), manifestPlugin(base), pageTitle], base });
