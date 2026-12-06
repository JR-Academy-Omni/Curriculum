// Day 25 lesson text from jr-ai-learning (ai-knowledge-base, "grade-the-answer"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "访客还剩一小时。A：现在请联系服务台处理。至少提前 2 小时才可自行取消。〔BOOK-02〕 B：你可以自行取消。〔BOOK-02〕\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### EQUIP-02\n\n激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "访客还剩一小时。A：现在请联系服务台处理。至少提前 2 小时才可自行取消。〔BOOK-02〕 B：你可以自行取消。〔BOOK-02〕";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "EQUIP-02": "激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。"};
/** The empty work file the learner fills. */
export const STARTER = "# 回答审核\n\n| 项目 | A | B | 修改动作 |\n| --- | --- | --- | --- |\n| 来源 | | | |\n| 条件 | | | |\n| 行动 | | | |\n| 边界 | | | |";
/** The completed work file. */
export const REFERENCE = "# 取消答复审核\n\n| 项目 | A | B | 修改动作 |\n| --- | --- | --- | --- |\n| 来源 | BOOK-02 可打开 | BOOK-02 可打开 | 两条检索均通过 |\n| 条件 | 保留至少 2 小时 | 漏掉时限 | 加上至少 2 小时 |\n| 行动 | 一小时联系服务台 | 错说自行取消 | 改为联系服务台 |\n| 边界 | 没承诺取消结果 | 对不足 2 小时给出无条件许可 | 删无条件许可 |\n\n最终答复：距开始只有一小时，请联系服务台处理。预约开始前至少 2 小时才可自行取消。〔BOOK-02〕";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「两条链接均可读。」。检查「来源正确与内容正确分开。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「至少 2 小时、不足 2 小时两个分支。」。检查「恰好 2 小时走自行取消。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「A 可用，B 需要改。」。检查「不能因有引用就保留自行取消。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「下一步明确为联系服务台。」。检查「没有声称取消已成功。」。只列能定位到材料的依据，缺项请指出。"] as const;
