import { createHash } from "node:crypto";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { classroomConfig } from "./classroom.config";
function manifestPlugin(base: string): Plugin { return { name: "jr-classroom-manifest", generateBundle(_options, bundle) {
  const releaseId = process.env.CLASSROOM_RELEASE_ID || `source-${classroomConfig.sourceVersion}`;
  const sourceCommit = process.env.CLASSROOM_SOURCE_COMMIT || "0000000";
  // The curriculum build is served by jracademy.ai behind the sign-in check; absolute URLs let the classroom trust it.
  const origin = process.env.CLASSROOM_RELEASE_ORIGIN || (process.env.NODE_ENV === "production" ? "https://jracademy.ai" : undefined);
  const audioBase = process.env.CLASSROOM_AUDIO_BASE_URL?.replace(/\/$/, "");
  const audioUrlOf = (audioKey: string) => (audioBase ? `${audioBase}/${audioKey}` : `${origin ?? ""}${base}audio/${audioKey}`);
  const entryUrl = origin ? `${origin}${base}index.html` : `${base}index.html`;
  const checksum = createHash("sha256");
  for (const fileName of Object.keys(bundle).sort()) { const output = bundle[fileName]; checksum.update(fileName); checksum.update(output.type === "asset" ? (typeof output.source === "string" ? output.source : Buffer.from(output.source)) : output.code); }
  this.emitFile({ type: "asset", fileName: "manifest.json", source: JSON.stringify({ schemaVersion: 1, bridgeVersion: classroomConfig.bridgeVersion, nativeSlidesVersion: classroomConfig.nativeSlidesVersion, deckId: classroomConfig.deckId, releaseId, sourceCommit, checksum: checksum.digest("hex"), title: classroomConfig.title, status: classroomConfig.status, lesson: classroomConfig.lesson, entryPath: `${base}index.html`, entryUrl, slideCount: classroomConfig.slides.length, slides: classroomConfig.slides.map(({ thumbnailPath, ...slide }, index) => ({ ...slide, thumbnailUrl: origin ? `${origin}${base}${thumbnailPath}` : `${base}${thumbnailPath}`, actions: slide.actions.map((action) => { if ("feedback" in action) return { ...action, feedback: Object.fromEntries(Object.entries(action.feedback).map(([outcome, { audioKey, ...line }]) => [outcome, { ...line, audioUrl: audioUrlOf(audioKey) }])) }; if (!("audioKey" in action)) return action; const { audioKey, ...rest } = action; return { ...rest, audioUrl: audioUrlOf(audioKey) }; }), index })) }, null, 2) });
} }; }
const configuredBase = process.env.CLASSROOM_RELEASE_BASE || (process.env.NODE_ENV === "production" ? "/curriculum/lessons/thirtydays-ai-d18-classroom/" : "/");
const base = configuredBase.endsWith("/") ? configuredBase : `${configuredBase}/`;
export default defineConfig({ plugins: [react(), manifestPlugin(base)], base });
