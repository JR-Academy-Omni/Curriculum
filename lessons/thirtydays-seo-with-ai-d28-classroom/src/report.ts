// Day 28 material: the report template and the finished report, verbatim from the lesson
// (seo-with-ai-days-6.ts, seo-monthly-report), and the deterministic checks a learner report has to pass.

/** The empty template the learner fills in on the page (the lesson starter). */
export const STARTER = "# SEO 月度报告（    年  月）\n网站：｜给：｜数据区间：（太平洋时间；Search Console 数据晚 2–3 天出来）\n\n一句话：\n\n1. 本月做了什么\n- \n\n2. 现在能看到的数据（同样长度的两段对比）\n- \n\n3. 还太早，不下结论\n- \n\n4. 下个月 4 周的重点\n- 第 1 周：｜第 2 周：｜第 3 周：｜第 4 周：\n";

/** The finished report (the lesson reference). */
export const REFERENCE = "# SEO 月度报告（2026 年 11 月）\n网站：https://www.example.com/｜给：店主阿森｜数据区间：改动前 2026-10-30 至 11-12，改动后 2026-11-13 至 11-26（太平洋时间；Search Console 数据晚 2–3 天出来）\n\n一句话：本月改了 5 个页面、写了 1 篇新文章，改过的页面里 4 个已经被 Google 重新读过，新文章已收录；点击率有好转的迹象，但数据太少，现在不下结论。\n\n1. 本月做了什么\n- 标题和描述：guide-1、价格页、服务页共 3 页。\n- guide-1 文章：整理标题层级、删掉 2 段套话、5 张图改了文件名并写了替代文字、加了 4 条常见问题。\n- 内链：新增 7 条（首页 2 条、服务页 3 条、guide-1 2 条），冬天存放那篇不再没人链接；新文章发布时，guide-1 和服务页又各加了 1 条指向它。\n- 新文章：《碟刹异响》（squeaky-disc-brakes.html），11 月 20 日发布，已请求收录。\n- 技术：站点地图删掉 3 个错误网址、补上漏的页面，robots.txt 里的站点地图地址改对；去掉 1 条 404 链接；old-page.html 跳转到价格页；首页和价格页的规范链接改对；3 页加了速答段。\n\n2. 现在能看到的数据（改动前后各 14 天）\n- guide-1：点击率 0.9%→1.5%，点击 14→23，平均排名 9.0→7.6。\n- 价格页：点击率 4.9%→5.5%，点击 41→47，排名 6.2→5.8。\n- 新文章：发布 7 天，46 次曝光，1 次点击，平均排名 24.3。\n- 服务页：Google 最后读它是 11 月 8 日，早于 11 月 13 日的改动，数字先不看。\n- 参考：一个没改过的页面（真空胎对比）同期排名也动了 1.1，所以 1 位以内的变化不算成果。\n\n3. 还太早，不下结论\n- guide-1 和价格页的好转能不能保持、新文章排在第几、服务页的效果，都要等 4–8 周，计划 12 月 18 日和 1 月 15 日各看一次。\n- 索引报告里“验证修复”的结果还没出来，Google 说通常最多约两周，也可能更久。\n- 本报告不预测下个月的排名或客流。\n\n4. 下个月 4 周的重点\n- 第 1 周：真空胎对比页改标题和描述，加速答段。\n- 第 2 周：12 月 18 日复查新文章；改变速调整那篇的开头。\n- 第 3 周：服务页加电动自行车保养一节，重新请求编入索引。\n- 第 4 周：做月度技术巡检，写 12 月报告。";

export type ReportCheck = "summary" | "data" | "early" | "plan";
export type ReportFailure = ReportCheck | "calc" | "promise";
export type ReportResult = { kind: "empty" } | { kind: "report"; passed: ReportCheck[]; failed: ReportFailure | null };

/** The text of numbered part 1–4 (a line starting with "1." … "4."), up to the next part. */
function part(text: string, n: number): string {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => new RegExp(`^\\s*#*\\s*${n}\\s*[.、．]`).test(line));
  if (start < 0) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => /^\s*#*\s*[1-4]\s*[.、．]/.test(line));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

const CALC = /(提升|增长|上涨|涨了|增加|下降|降了|减少)\s*了?\s*\d+(\.\d+)?\s*%/;
const PROMISE = /(预计|一定会|保证|肯定会|翻倍|大幅|显著)/;
const PAIR = /\d[\d.,]*%?\s*(→|->|到)\s*\d/g;
const DATE = /\d{1,2}\s*[月\-/]\s*\d{1,2}/;

/** Reads a report the way a careful reader would: numbers in the summary, before→after data, dated waits, four concrete weeks. */
export function checkReport(text: string): ReportResult {
  const clean = text.replace(/\r/g, "");
  if (!clean.trim() || clean.trim() === STARTER.trim()) return { kind: "empty" };
  const summary = /^\s*一句话\s*[:：](.*)$/m.exec(clean)?.[1] ?? "";
  const data = part(clean, 2), early = part(clean, 3), plan = part(clean, 4);
  const weeks = [...plan.matchAll(/第\s*([1-4一二三四])\s*周\s*[:：]\s*([^｜|\n]*)/g)].filter((m) => m[2].trim().length >= 2);
  const ok: Record<ReportCheck, boolean> = {
    summary: /\d/.test(summary) && summary.trim().length > 4,
    data: (data.match(PAIR) ?? []).length >= 2 && !CALC.test(clean),
    early: DATE.test(early) && !PROMISE.test(clean),
    plan: new Set(weeks.map((m) => m[1])).size === 4 && !/继续优化/.test(plan)
  };
  let failed: ReportFailure | null = null;
  if (!ok.summary) failed = "summary";
  else if ((data.match(PAIR) ?? []).length < 2) failed = "data";
  else if (CALC.test(clean)) failed = "calc";
  else if (PROMISE.test(clean)) failed = "promise";
  else if (!ok.early) failed = "early";
  else if (!ok.plan) failed = "plan";
  return { kind: "report", passed: (Object.keys(ok) as ReportCheck[]).filter((k) => ok[k]), failed };
}
