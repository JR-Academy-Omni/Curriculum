// Day 7 lesson text from jr-ai-learning (ai-knowledge-base, "chunk-boundaries"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "预约手册 2.1 的连续正文，段落次序保持。\n\n### BOOK-01\n\n工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "预约手册 2.1 的连续正文，段落次序保持。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-01": "工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。", "BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"};
/** The empty work file the learner fills. */
export const STARTER = "# 预约切段\n\n## 主题一\n\n编号、来源、完整规则：\n\n## 主题二\n\n编号、来源、完整规则：\n\n## 主题三\n\n编号、来源、完整规则：";
/** The completed work file. */
export const REFERENCE = "# 预约手册 2.1 切段\n\n### BOOK-01\n\n工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。\n\nBOOK-01 为额度。BOOK-02 为取消，两句分别给边界和例外，需要一起读。BOOK-03 为迟到，超过 10 分钟且未签到才放位。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「三个主题边界」。检查「不按固定字数截断」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「BOOK-02 两句完整」。检查「联系服务台条件在块里」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「三个稳定引用」。检查「预约手册 2.1 作为共同来源」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「只需读 BOOK-02 就能判断两种情况」。检查「不会顺带引用候补规则」。只列能定位到材料的依据，缺项请指出。"] as const;
