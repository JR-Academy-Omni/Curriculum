// Exports one 30 days series' lesson text from CareerOS (jr-ai-learning) to one JSON file per day.
// Usage (bun, from a jr-ai-learning checkout at origin/main):
//   bun run export-thirty-days.ts <jr-ai-learning dir> <series id, e.g. general-ai> <out dir>
// Reads the series' day list (thirty-days/<series>.ts) for day numbers and lesson ids, and the
// walkthroughs (learning-lesson-walkthroughs.ts) for each lesson's full text in zh and en.
// If bun cannot resolve @openwork/types or zod, stub/link them into <checkout>/node_modules first
// (see references/thirty-days-series.md).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [repo, seriesId, outDir] = process.argv.slice(2);
const app = resolve(repo, "apps/app/src/react-app/domains");
const { lessonWalkthroughs } = await import(join(app, "session/chat/learning-lesson-walkthroughs.ts"));
const seriesModule = await import(join(app, `career/content/thirty-days/${seriesId}.ts`));
const series = Object.values(seriesModule).find((value: any) => value && value.id === seriesId) as any;
if (!series) throw new Error(`series ${seriesId} not found`);
mkdirSync(outDir, { recursive: true });
for (const day of series.days ?? series.lessons) {
  const text = lessonWalkthroughs[day.id];
  if (!text) throw new Error(`no walkthrough for ${day.id}`);
  const file = join(outDir, `day${String(day.day).padStart(2, "0")}.json`);
  writeFileSync(file, JSON.stringify({ series: seriesId, day: day.day, lessonId: day.id, title: day.title, chapter: series.chapters?.find((c: any) => day.day >= c.fromDay && day.day <= c.toDay)?.title, zh: text.zh, en: text.en }, null, 1));
}
console.log(`${seriesId}: exported to ${outDir}`);
