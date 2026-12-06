// Day 3 lesson text from jr-ai-learning (ai-knowledge-base, "question-bank"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "### BOOK-01\n\n工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-01": "工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。", "BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"};
/** The empty work file the learner fills. */
export const STARTER = "# 调试查询\n\n| 意图 | 问法 | 预期出处 | 实际出处 |\n| --- | --- | --- | --- |\n| 预约 | | | |\n| 取消 | | | |\n| 迟到 | | | |";
/** The completed work file. */
export const REFERENCE = "# 预约查询清单\n\n| 意图 | 问法 | 预期出处 |\n| --- | --- | --- |\n| 提前预约 | 工位可以提前几天预约？ | BOOK-01 |\n| 预约时长 | 工位可以预约多久？ | BOOK-01 |\n| 取消 | 怎么取消预约？ | BOOK-02 |\n| 取消 | 预约开始还有一小时，可以自行取消吗？ | BOOK-02 |\n| 迟到 | 迟到多久会释放给候补？ | BOOK-03 |\n| 迟到 | 工位什么时候放位？ | BOOK-03 |\n\n先固定上述预期，再运行并记录实得编号。额外段落也记为需检查。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「三种意图」。检查「额度、取消和迟到各自独立」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「六条可运行的问法」。检查「改写保持原来的意图」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「六个出处预期」。检查「BOOK-03 只回答迟到和放位」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「带实际编号的调试清单」。检查「多出处和无出处都保留」。只列能定位到材料的依据，缺项请指出。"] as const;
