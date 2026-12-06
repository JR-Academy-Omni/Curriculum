// Day 16 lesson text from jr-ai-learning (ai-knowledge-base, "answer-from-source"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "访客：预约 14:00 开始，现在 13:00。希望自行取消。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "访客：预约 14:00 开始，现在 13:00。希望自行取消。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。"};
/** The empty work file the learner fills. */
export const STARTER = "# 客服答复\n\n离开始还有：\n\n当前下一步：\n\n时限边界：\n\n出处：";
/** The completed work file. */
export const REFERENCE = "# 预约还有一小时的答复\n\n你的预约 14:00 开始，目前 13:00，距离开始 1 小时。请联系服务台处理取消。\n\n只有距离开始至少 2 小时才可自行取消。是否已经取消，需要服务台确认。出处：BOOK-02。\n\n边界对照：若现在正好 12:00，仍有 2 小时，可自行取消。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「1 小时」。检查「14:00 减 13:00」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「至少 2 小时自助，不足联系服务台」。检查「恰好 2 小时属自助」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「建议联系服务台」。检查「不承诺服务台处理结果」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「短答复有可查出处和恰好 2 小时对照」。检查「出处两句与改写条件一致」。只列能定位到材料的依据，缺项请指出。"] as const;
