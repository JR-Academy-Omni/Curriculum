// Day 26's own material (course text cfz-publish-tool): the learner's GitHub Pages address, checked
// by its form and then by really opening it (GitHub Pages answers other sites' requests), plus the
// two entries from the course's publish-record.md.

import { HTML25, JS25 } from "./tracker";
import type { Entry } from "./trackerLab";

export { HTML25, JS25 };

/** The two entries of the reference record: one added on the computer, one on the phone. */
export const COMPUTER_ENTRY: Entry = { date: "2026-12-04", amount: "32.00", category: "餐饮", note: "午饭" };
export const PHONE_ENTRY: Entry = { date: "2026-12-04", amount: "4.50", category: "交通", note: "公交" };

export function storageWith(entry: Entry): Record<string, string> {
  return { "expense-entries": JSON.stringify([{ id: 1764806400000, date: entry.date, amount: Number(entry.amount), category: entry.category, note: entry.note }]) };
}

export type AddressCheck =
  | { kind: "empty" }
  | { kind: "github-com" }
  | { kind: "format" }
  | { kind: "path"; user: string; path: string }
  | { kind: "ok"; user: string; url: string };

/** Reads what the learner pasted: https://<user>.github.io/expense-tracker/ */
export function checkAddress(raw: string): AddressCheck {
  const text = raw.trim();
  if (!text) return { kind: "empty" };
  let url: URL;
  try { url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`); } catch { return { kind: "format" }; }
  const host = url.hostname.toLowerCase();
  if (host === "github.com" || host === "www.github.com") return { kind: "github-com" };
  const m = host.match(/^([a-z0-9-]+)\.github\.io$/);
  if (!m) return { kind: "format" };
  const path = url.pathname.replace(/\/index\.html$/i, "/");
  if (!/^\/expense-tracker\/?$/i.test(path)) return { kind: "path", user: m[1], path: url.pathname };
  return { kind: "ok", user: m[1], url: `https://${host}/expense-tracker/` };
}

export type Opened =
  | { kind: "page"; tracker: boolean; exportButton: boolean; appJs: boolean }
  | { kind: "404" }
  | { kind: "unreachable" };

/** Really opens the address and its app.js. */
export async function openAddress(url: string): Promise<Opened> {
  try {
    const page = await fetch(url, { cache: "no-store" });
    if (page.status === 404) return { kind: "404" };
    if (!page.ok) return { kind: "unreachable" };
    const html = await page.text();
    const app = await fetch(new URL("app.js", url).href, { cache: "no-store" }).catch(() => null);
    const appText = app && app.ok ? await app.text() : "";
    return {
      kind: "page",
      tracker: html.includes("entry-form") && html.includes("记账小工具"),
      exportButton: /id=["']export["']/.test(html),
      appJs: appText.includes("localStorage") && appText.includes("addEventListener")
    };
  } catch {
    return { kind: "unreachable" };
  }
}

/** publish-record.md with the learner's address filled in. */
export function publishRecord(url: string): string {
  return `# 记账小工具上线记录\n\n仓库名：expense-tracker（Public）\n网址：${url}\n\n## 电脑无痕窗口\n\n- 能打开吗：\n- 记一笔、刷新后还在吗：\n\n## 手机\n\n- 能打开吗：\n- 表单和按钮好点吗：\n- 记一笔、刷新后还在吗：\n\n## 别人能看到我记的账吗？为什么？\n\n`;
}
