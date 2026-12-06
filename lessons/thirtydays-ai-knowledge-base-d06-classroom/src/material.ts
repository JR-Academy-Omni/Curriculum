// Day 6 lesson text from jr-ai-learning (ai-knowledge-base, "clean-source"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "来源：预约手册 2.1，现行。导入文本含额外空格和换行。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n导入文本：访客可在预约开始前  至少 2 小时\n自行取消。 距开始不足 2 小时时，请联系服务台处理。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "来源：预约手册 2.1，现行。导入文本含额外空格和换行。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "导入文本：访客可在预约开始前  至少 2 小时\n自行取消。 距开始不足 2 小时时，请联系服务台处理。";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。"};
/** The empty work file the learner fills. */
export const STARTER = "# 清理记录\n\n编号及版本：\n\n## 原文\n\n## 检索正文\n\n## 主题词\n\n## 边界核对";
/** The completed work file. */
export const REFERENCE = "# BOOK-02 清理记录\n\n预约手册 v2.1，现行。\n\n## 原文\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n## 检索正文\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n主题词：取消预约、撤销预约、服务台。\n\n边界核对：恰好 2 小时可自行取消，剩 1 小时联系服务台。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「BOOK-02 · 2.1」。检查「出处可回查」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一份可引用原文和可整理文本」。检查「原文两句话完整」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「干净的两句规则」。检查「保留至少与不足」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两个明确操作」。检查「1 小时找服务台，2 小时可自行取消」。只列能定位到材料的依据，缺项请指出。"] as const;
