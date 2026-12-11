// Checks the learner's wrap-up.md against the lesson's completion checks.
// Deterministic only: the text is read line by line, nothing is sent anywhere.

export type WrapCheck = "urls" | "fixes" | "roles" | "next";
export type WrapFail = WrapCheck | "local" | "vague" | "overclaim";
export type WrapInspection =
  | { kind: "empty" }
  | { kind: "record"; passed: WrapCheck[]; failed: WrapFail | null; hint: string };

const sectionOf = (text: string, heading: RegExp) => {
  const match = heading.exec(text);
  if (!match) return "";
  const rest = text.slice(match.index + match[0].length);
  const next = rest.search(/\n##\s/);
  return next < 0 ? rest : rest.slice(0, next);
};
/** "- 个人主页：https://…" → the part after the first "：". */
const valueOf = (part: string, label: string) => {
  const line = part.split("\n").find((l) => l.replace(/^\s*[-*\d.]+\s*/, "").startsWith(label));
  if (!line) return "";
  const at = line.search(/[：:]/);
  return at < 0 ? "" : line.slice(at + 1).trim();
};
const plain = (s: string) => s.replace(/\s/g, "");
const PUBLIC = /^https:\/\/[A-Za-z0-9-]+\.github\.io\/\S*$/;
/** Lines that name no day, no symptom and no change. */
const VAGUE = /学会了|遇到了一些|一些\s*bug|各种问题|很多问题|都修好了|继续努力|好好学习/i;
const OVERCLAIM = /全部(是)?(我|自己)|都是我|全是我|独立(开发|完成)/;

const HINTS: Record<WrapFail, string> = {
  urls: "两个网址都要填，用 https 开头、能发给别人的地址",
  local: "file:// 是你电脑上的文件，换成 github.io 的网址",
  fixes: "修好的问题至少 3 条，每条写上第几天",
  vague: "每条写具体：第几天、看到了什么、改了哪里",
  roles: "AI 一行、你自己一行、拒绝过的那一处各写一句",
  overclaim: "AI 那一行照实写它做了什么，别写全是自己做的",
  next: "下一步写一两件能做的小事，一条一行"
};

export function inspectWrapUp(text: string): WrapInspection {
  const urls = sectionOf(text, /^##\s*两个网址.*$/m);
  const home = valueOf(urls, "个人主页");
  const tracker = valueOf(urls, "记账小工具");
  const fixLines = sectionOf(text, /^##\s*亲手修好的问题.*$/m)
    .split("\n")
    .filter((l) => /^\s*\d+[.、]/.test(l) && plain(l.replace(/^\s*\d+[.、]/, "")).replace("第几天·现象·怎么修好的：", "").length > 0);
  const roles = sectionOf(text, /^##\s*AI\s*做了什么.*$/m);
  const ai = valueOf(roles, "AI");
  const me = valueOf(roles, "我：") || valueOf(roles, "我:") || valueOf(roles, "我");
  const rejected = valueOf(roles, "我拒绝过");
  const nextLines = sectionOf(text, /^##\s*下一步.*$/m).split("\n").filter((l) => plain(l.replace(/^\s*[-*\d.、]+/, "")).length > 0);

  if (!home && !tracker && fixLines.length === 0 && !ai && !me && nextLines.length === 0) return { kind: "empty" };

  const isPublic = (u: string) => PUBLIC.test(u) && !/你的用户名|YOUR-USERNAME/i.test(u);
  const concrete = (l: string) => /第\s*\d+(\s*[–-]\s*\d+)?\s*天/.test(l) && plain(l).length >= 16 && !VAGUE.test(l);
  const ok: Record<WrapCheck, boolean> = {
    urls: isPublic(home) && isPublic(tracker),
    fixes: fixLines.length >= 3 && fixLines.every(concrete),
    roles: plain(ai).length >= 4 && plain(me).length >= 4 && plain(rejected).length >= 4 && !OVERCLAIM.test(ai + me),
    next: nextLines.length >= 1 && nextLines.every((l) => !VAGUE.test(l))
  };
  const passed = (Object.keys(ok) as WrapCheck[]).filter((key) => ok[key]);
  const first = (Object.keys(ok) as WrapCheck[]).find((key) => !ok[key]) ?? null;
  let failed: WrapFail | null = first;
  if (first === "urls" && /file:\/\//i.test(home + tracker)) failed = "local";
  if (first === "fixes" && fixLines.length >= 3) failed = "vague";
  if (first === "roles" && OVERCLAIM.test(ai + me)) failed = "overclaim";
  return { kind: "record", passed, failed, hint: failed ? HINTS[failed] : "" };
}
