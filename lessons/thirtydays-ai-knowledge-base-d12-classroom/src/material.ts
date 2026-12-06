// Day 12 lesson text from jr-ai-learning (ai-knowledge-base, "query-paraphrases"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "要修的问法：撤掉工位。对照问法：工位什么时候放位？工位预约费可以退款吗？三条预期分别为 BOOK-02、BOOK-03、无。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "要修的问法：撤掉工位。对照问法：工位什么时候放位？工位预约费可以退款吗？三条预期分别为 BOOK-02、BOOK-03、无。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"};
/** The empty work file the learner fills. */
export const STARTER = "# 别名回归\n\n| 查询 | 预期 | 加规则前 | 加规则后 |\n| --- | --- | --- | --- |\n| 撤掉工位 | BOOK-02 | | |\n| 放位 | BOOK-03 | | |\n| 预约费退款 | 无 | | |";
/** The completed work file. */
export const REFERENCE = "# 撤掉工位别名修复\n\n在查询规则加入 撤掉工位 → BOOK-02。\n\n| 查询 | 加前 | 加后 |\n| --- | --- | --- |\n| 撤掉工位 | 无 | BOOK-02 |\n| 工位什么时候放位？ | BOOK-03 | BOOK-03 |\n| 工位预约费可以退款吗？ | 无 | 无 |\n\n新问法精确对应取消，保留放位和价格边界。用取消原文核对自助条件。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「一处缺口和两条对照」。检查「撤掉工位缺 BOOK-02」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「新问法撤掉工位」。检查「选择取消段而非迟到段」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「撤掉工位显示 BOOK-02」。检查「可点击核对 2 小时规则」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「BOOK-03 与资料不足保持」。检查「两个对照没有新误匹配」。只列能定位到材料的依据，缺项请指出。"] as const;
