// Day 6's own material (the lesson's reference draft, privacy list and AI request, word for word)
// and the deterministic checks of the learner's draft.

export type Draft = { about: string; things: [string, string, string]; contact: string; ticks: boolean[]; truthful: boolean };

export const PRIVACY = ["没有家庭住址", "没有证件号", "没有私人手机号", "没有不想公开的工作细节", "没有没经同意的别人的照片或名字"];

/** privacy-check.md: the five things to leave out, as the material words them. */
export const PRIVACY_WHY = [
  "家庭住址，包括小区名、门牌号。写到城市就够了。",
  "证件号：身份证、护照、驾照、学生证号码。",
  "私人手机号。想让人联系你，用一个专门的邮箱，收到骚扰也好换。",
  "你不想公开的工作细节：公司内部项目名、客户名字、内部数字。",
  "别人的照片和名字，除非对方同意。"
];

export const XIAOFEI: Draft = {
  about: "我是小飞，在匠人学院教零基础编程。我喜欢把一件大事拆成一小步一小步来做，这个主页就是我跟着 30 天零基础编程一步步搭出来的。",
  things: [
    "第一个网页：用 AI 写出的自我介绍页，我给每一行都写了注释，又自己改坏、修好了 3 处。",
    "全家一周晚饭表：一张表排好每天谁做饭、要买什么，周日晚上 10 分钟就能定下一周。",
    "记账小工具：记下每一笔花费，自动算总计和每个分类花了多少。（正在做，第 26 天上线）"
  ],
  contact: "写信给我：xiaofei@example.com\n（这是专门放在主页上的邮箱，不是平时用的那个；没有放手机号。）",
  ticks: [true, true, true, true, true],
  truthful: true
};

export const EMPTY: Draft = { about: "", things: ["", "", ""], contact: "", ticks: [false, false, false, false, false], truthful: false };

export const ASK =
  "下面是我个人主页的内容草稿。请帮我：1. 删掉空泛的话（比如“热爱学习”“追求卓越”）；2. 把每句改短一点，像跟朋友说话；3. 不要加任何我没写的经历、数字或头衔；4. 如果有哪句太模糊，直接问我，不要替我编。改完把全文给我，并列出你改了哪几处。\n\n（把你的草稿贴在这里）";

export function draftMarkdown(d: Draft) {
  return [
    "# 我的主页内容草稿", "",
    "## 关于我", "", d.about.trim(), "",
    "## 做过的事", "", ...d.things.map((t, i) => `${i + 1}. ${t.trim()}`), "",
    "## 联系我", "", d.contact.trim(), "",
    "## 隐私自检", "", ...PRIVACY.map((p, i) => `- [${d.ticks[i] ? "x" : " "}] ${p}`), ""
  ].join("\n");
}
export const askWith = (d: Draft) => ASK.replace("（把你的草稿贴在这里）", draftMarkdown(d).trimEnd());

/* ───────────── checking ───────────── */

const SLOGAN = /认真负责|学习能力强|热爱(学习|编程|生活|工作)?|追求卓越|吃苦耐劳|团队合作|积极向上|善于沟通|踏实|上进|有责任心|执行力强|抗压/g;
/** A line is a slogan when, with the slogan words and punctuation taken out, almost nothing is left. */
export const isSlogan = (line: string) => line.replace(SLOGAN, "").replace(/[\s,，。、；;：:！!我是的很和也一个人]/g, "").length < 6;

const sentences = (text: string) => text.split(/[。！？!?.]+/).map((s) => s.trim()).filter((s) => s.length >= 4);
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const PHONE = /(?<!\d)(1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}|0?4\d{2}[\s-]?\d{3}[\s-]?\d{3}|\+?\d[\d\s-]{9,}\d)(?!\d)/;
const ID = /(?<!\d)(\d{17}[\dXx]|\d{15})(?!\d)|身份证号|护照号|驾照号|学生证号/;
const ADDRESS = /\d+\s*(号楼|栋|单元|室|号院|弄)|门牌|小区|\d+\s*(号)(?!码)|\b\d+\s+[A-Z][a-z]+\s+(St|Street|Rd|Road|Ave|Avenue)\b/;

export type CheckId = "about" | "things" | "contact" | "privacy";
export type Fault = "about" | "things" | "slogan" | "true" | "contact" | "phone" | "id" | "address" | "ticks";

export function inspectDraft(d: Draft) {
  const all = [d.about, ...d.things, d.contact].join("\n");
  const aboutCount = sentences(d.about).length;
  const about = aboutCount >= 2 && aboutCount <= 4 && !isSlogan(d.about);
  const filled = d.things.every((t) => t.trim().length >= 8);
  const concrete = d.things.every((t) => !isSlogan(t));
  const emails = d.contact.match(EMAIL) ?? [];
  const phone = PHONE.test(all.replace(EMAIL, ""));
  const id = ID.test(all);
  const address = ADDRESS.test(all.replace(EMAIL, ""));
  const ok: Record<CheckId, boolean> = {
    about,
    things: filled && concrete && d.truthful,
    contact: emails.length === 1 && !phone,
    privacy: d.ticks.every(Boolean) && !phone && !id && !address
  };
  const passed = (Object.keys(ok) as CheckId[]).filter((k) => ok[k]);
  let failed: Fault | null = null;
  if (phone) failed = "phone";
  else if (id) failed = "id";
  else if (address) failed = "address";
  else if (!filled) failed = "things";
  else if (!concrete) failed = "slogan";
  else if (!about) failed = "about";
  else if (emails.length !== 1) failed = "contact";
  else if (!d.truthful) failed = "true";
  else if (!d.ticks.every(Boolean)) failed = "ticks";
  return { passed, failed };
}
