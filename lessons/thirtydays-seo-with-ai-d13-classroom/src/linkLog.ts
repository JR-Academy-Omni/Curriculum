// Day 13's own material: the practice site's pages, the link log the learner fills in on the slide,
// the lesson's reference log, and the checks. Deterministic only.

/** Pages a new link can start from: the four practice pages the lesson edits. */
export const SOURCES = ["index.html", "services.html", "pricing.html", "guide-1.html"] as const;

/** Pages a link can point to. The last three exist on the full site, not in the practice pack. */
export const TARGETS = [
  { file: "index.html", full: false },
  { file: "services.html", full: false },
  { file: "pricing.html", full: false },
  { file: "guide-1.html", full: false },
  { file: "booking.html", full: true },
  { file: "brake-pads-guide.html", full: true },
  { file: "winter-bike-storage.html", full: true }
] as const;

export const PLACES = [
  { id: "body", label: "正文句子里" },
  { id: "footer", label: "页脚" },
  { id: "nav", label: "导航" }
] as const;

export type Place = (typeof PLACES)[number]["id"];
export type LinkRow = { source: string; target: string; text: string; place: Place | "" };

export const emptyRow = (): LinkRow => ({ source: "", target: "", text: "", place: "" });

/** The lesson's reference log (7 links). */
export const REFERENCE: LinkRow[] = [
  { source: "index.html", target: "guide-1.html", text: "自行车多久保养一次", place: "body" },
  { source: "index.html", target: "pricing.html", text: "服务价格", place: "footer" },
  { source: "services.html", target: "pricing.html", text: "每项服务的价格", place: "body" },
  { source: "services.html", target: "brake-pads-guide.html", text: "刹车片什么时候该换", place: "body" },
  { source: "services.html", target: "winter-bike-storage.html", text: "冬天怎么存放自行车", place: "body" },
  { source: "guide-1.html", target: "booking.html", text: "预约常规保养", place: "body" },
  { source: "guide-1.html", target: "winter-bike-storage.html", text: "冬天怎么存放自行车", place: "body" }
];

/** Pages no link pointed to before (reference "改前" table). */
export const ORPHANS = ["guide-1.html", "winter-bike-storage.html"] as const;

/** Link text that says how to click, not where it goes. */
const VAGUE = ["点击这里", "了解更多", "点这里", "更多", "这里", "click here", "read more", "learn more", "here"];

export type LinkCheck = "count" | "anchor" | "footer" | "orphan" | "dupe";
export type Inspection = { complete: number; incoming: Record<string, number>; passed: LinkCheck[]; failed: LinkCheck | null };

const isComplete = (row: LinkRow) => Boolean(row.source && row.target && row.text.trim() && row.place);

export function inspectLog(rows: LinkRow[]): Inspection {
  const filled = rows.filter((row) => row.source || row.target || row.text.trim() || row.place);
  const complete = filled.filter(isComplete);
  const incoming = Object.fromEntries(ORPHANS.map((page) => [page, complete.filter((row) => row.target === page).length]));
  const keys = complete.map((row) => `${row.source}>${row.target}@${row.place}`);
  const ok: Record<LinkCheck, boolean> = {
    count: complete.length >= 6 && complete.length === filled.length,
    anchor: complete.length > 0 && complete.every((row) => {
      const text = row.text.trim().toLowerCase();
      return [...text].length >= 2 && !VAGUE.includes(text);
    }),
    footer: complete.length > 0 && complete.filter((row) => row.place === "body").length * 2 >= complete.length,
    orphan: ORPHANS.every((page) => incoming[page] > 0),
    dupe: complete.length > 0 && new Set(keys).size === keys.length && complete.every((row) => row.source !== row.target)
  };
  const order: LinkCheck[] = ["count", "anchor", "footer", "orphan", "dupe"];
  return { complete: complete.length, incoming, passed: order.filter((key) => ok[key]), failed: order.find((key) => !ok[key]) ?? null };
}
