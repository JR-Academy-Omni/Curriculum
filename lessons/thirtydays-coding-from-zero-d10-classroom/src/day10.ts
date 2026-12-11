// Day 10's own material: the before-upload checks (from the lesson's before-upload.md), the GitHub
// steps with the button names the lesson uses, and the checks on the learner's index.html and address.

/** before-upload.md, as the lesson hands it out. */
export const BEFORE_UPLOAD = [
  "所有文件都在 homepage 文件夹的最外层：index.html、style.css、photo.jpg、first-page.html、cat.jpg。",
  "首页文件就叫 index.html，全小写。",
  "在 index.html 和 first-page.html 里搜 C:\\ 和 /Users/，一处都不能有。图片和样式只写文件名，比如 src=\"photo.jpg\"。",
  "代码里写的文件名和真实文件名大小写完全一样：photo.jpg 不是 Photo.JPG。电脑上大小写不同也能打开，网上不行。",
  "GitHub 免费账号的仓库要设成公开（Public），里面每个文件任何人都能看到。上传前再读一遍第 6 天的隐私自检。"
];

export const FILES = ["index.html", "style.css", "photo.jpg", "first-page.html", "cat.jpg"];

/** The four GitHub steps; each entry is a path of buttons and fields, named as in the lesson. */
export const GITHUB_STEPS: { title: string; path: string[]; result: string }[] = [
  { title: "建一个仓库", path: ["+", "New repository", "homepage", "Public", "Create repository"], result: "进入一个叫 homepage 的空仓库" },
  { title: "上传 5 个文件", path: ["Add file", "Upload files", "拖进 5 个文件", "Commit changes"], result: "仓库首页直接列出 5 个文件" },
  { title: "打开 Pages", path: ["Settings", "Pages", "Deploy from a branch", "main", "/ (root)", "Save"], result: "设置保存好" },
  { title: "拿到网址", path: ["Visit site"], result: "最长可能要等 10 分钟" }
];

export type Check = "local" | "names";
export type Inspection = { ok: Record<Check, boolean>; found: Record<Check, string> } | null;

const LOCAL_PATH = /[A-Za-z]:\\|\/Users\/|file:\/\//;

/** null when the paste does not look like an HTML page. */
export function inspectIndex(code: string): Inspection {
  if (!/<html|<body|<head/i.test(code)) return null;
  const local = code.match(LOCAL_PATH);
  const doc = new DOMParser().parseFromString(code, "text/html");
  const refs = [...doc.querySelectorAll("[href], [src]")]
    .map((el) => el.getAttribute("href") ?? el.getAttribute("src") ?? "")
    .filter((ref) => ref && !/^(https?:|mailto:|#|data:)/i.test(ref));
  const bad = refs.filter((ref) => !/^[a-z0-9._-]+$/.test(ref));
  return {
    ok: { local: !local, names: refs.length > 0 && bad.length === 0 },
    found: {
      local: local ? `找到了：${local[0]}` : "没有本机路径",
      names: bad.length ? `要改：${bad.slice(0, 2).join("、")}` : refs.length ? refs.join("、") : "没找到 style.css、photo.jpg 这些引用"
    }
  };
}

export const ADDRESS = /^https:\/\/[A-Za-z0-9-]+\.github\.io\/[A-Za-z0-9._-]+\/?$/;
