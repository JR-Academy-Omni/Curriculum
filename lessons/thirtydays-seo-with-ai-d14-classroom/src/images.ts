// Day 14's own material: image-list.csv from the practice pack (jr-ai-learning
// apps/app/public/jr/thirty-days/seo-with-ai/zh/data/image-list.csv), the lesson's reference sheet, an
// in-browser compressor for the learner's own photos, and the checks. Deterministic only.

/** image-list.csv, as shipped: file, size (KB), what the photo shows, current alt text. */
export const IMAGES = [
  { file: "IMG_4821.jpg", kb: 3870, shows: "师傅用卡尺量刹车片还剩多厚", alt: "（无）" },
  { file: "IMG_4835.jpg", kb: 2210, shows: "用刷子和清洁剂刷链条", alt: "（无）" },
  { file: "IMG_4840.jpg", kb: 1640, shows: "公路车轮胎上的气压表，读数 80 psi", alt: "自行车 自行车维修 自行车保养 便宜 最好" },
  { file: "DSC00912.jpg", kb: 1150, shows: "变速线和后拨的近景", alt: "图片" },
  { file: "screenshot-2026-07-02.png", kb: 1320, shows: "店里的保养清单卡，勾了 12 项", alt: "（无）" }
] as const;

export const TOTAL_BEFORE = IMAGES.reduce((sum, image) => sum + image.kb, 0);

export type ImageRow = { name: string; alt: string; before: string; after: string };

export const emptyRows = (): ImageRow[] => IMAGES.map(() => ({ name: "", alt: "", before: "", after: "" }));

/** The lesson's reference sheet. */
export const REFERENCE: ImageRow[] = [
  { name: "brake-pad-thickness-check.jpg", alt: "师傅用卡尺量刹车片还剩多厚", before: "3870", after: "310" },
  { name: "chain-cleaning-brush.jpg", alt: "用刷子和清洁剂刷洗自行车链条", before: "2210", after: "240" },
  { name: "road-tyre-pressure-80-psi.jpg", alt: "公路车轮胎上的气压表，读数 80 psi", before: "1640", after: "180" },
  { name: "rear-derailleur-gear-cables.jpg", alt: "后拨链器和变速线的近景", before: "1150", after: "130" },
  { name: "service-checklist-card.png", alt: "店里的保养清单卡，12 项都已勾选", before: "1320", after: "210" }
];

export type ImageCheck = "name" | "alt" | "kb";
export type Inspection = { passed: ImageCheck[]; failed: ImageCheck | null; before: number; after: number };

const kb = (value: string) => (/^\d+(\.\d+)?$/.test(value.trim()) ? Number(value) : NaN);

/** Lower-case words joined by hyphens, 3–5 words, an image extension; no camera or screenshot prefix. */
export function nameOk(name: string) {
  const value = name.trim();
  const match = /^([a-z0-9]+(?:-[a-z0-9]+){2,4})\.(jpg|jpeg|png|webp|avif)$/.exec(value);
  if (!match) return false;
  return !/^(img|dsc|screenshot|photo|image)\b/.test(match[1]) && !/\b(best|cheap)\b/.test(match[1].replace(/-/g, " "));
}

/** One sentence about the picture: not empty, not "图片…", not a string of keywords. */
export function altOk(alt: string) {
  const value = alt.trim();
  if ([...value].length < 4) return false;
  if (/^(图片|照片|图|picture|image|photo)/i.test(value)) return false;
  if (/便宜|最好|cheap|best/i.test(value)) return false;
  const words = value.split(/\s+/);
  const cjkWords = words.filter((word) => /[一-鿿]/.test(word));
  return cjkWords.length < 3 && new Set(words).size === words.length;
}

export function inspectSheet(rows: ImageRow[]): Inspection {
  const names = rows.map((row) => row.name.trim());
  const sizes = rows.map((row) => [kb(row.before), kb(row.after)] as const);
  const ok: Record<ImageCheck, boolean> = {
    name: names.every(nameOk) && new Set(names).size === names.length,
    alt: rows.every((row) => altOk(row.alt)),
    kb: sizes.every(([before, after]) => Number.isFinite(before) && Number.isFinite(after) && after > 0 && after < before)
  };
  const order: ImageCheck[] = ["name", "alt", "kb"];
  const sum = (index: 0 | 1) => sizes.reduce((total, pair) => total + (Number.isFinite(pair[index]) ? pair[index] : 0), 0);
  return { passed: order.filter((key) => ok[key]), failed: order.find((key) => !ok[key]) ?? null, before: sum(0), after: sum(1) };
}

export type Compressed = { before: number; after: number; width: number; height: number; url: string };

/** Shrinks a photo in the browser: about 1200 px wide, JPEG at a lower quality. Nothing leaves the device. */
export async function compressPhoto(file: File): Promise<Compressed> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / bitmap.width);
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode failed"))), "image/jpeg", 0.75));
  return { before: Math.round(file.size / 1024), after: Math.max(1, Math.round(blob.size / 1024)), width, height, url: URL.createObjectURL(blob) };
}
