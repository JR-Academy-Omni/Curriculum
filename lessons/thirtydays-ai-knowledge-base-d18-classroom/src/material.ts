// Day 18 lesson text from jr-ai-learning (ai-knowledge-base, "partial-answer"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "访客问：周六几点开门，可以免费停车吗？资料目录没有交通或停车指南。\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "访客问：周六几点开门，可以免费停车吗？资料目录没有交通或停车指南。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。"};
/** The empty work file the learner fills. */
export const STARTER = "# 复合问题答复\n\n| 子问题 | 已知或缺口 | 答复 | 依据 |\n| --- | --- | --- | --- |\n| 开放 | | | |\n| 停车 | | | |\n\n## 合并答复";
/** The completed work file. */
export const REFERENCE = "# 周六开放与停车\n\n| 子问题 | 状态 | 回复 | 依据 |\n| --- | --- | --- | --- |\n| 开放 | 有依据 | 周六 10:00–18:00 AEST | VISIT-01 |\n| 免费停车 | 资料不足 | 现有资料没有停车位置或收费信息 | 需到访交通指南 |\n\n给访客：周六 10:00–18:00 开放（AEST，VISIT-01）。停车是否免费需要另查到访交通指南。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「两个可独立判断的子问题」。检查「开放日期不能推出停车信息」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「部分有依据，含开放时段」。检查「停车没有无依据的价格」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「第一句答时间，第二句保留停车缺口」。检查「时间含 AEST」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「合问预期 VISIT-01 并勾选部分有依据」。检查「运行后通过」。只列能定位到材料的依据，缺项请指出。"] as const;
