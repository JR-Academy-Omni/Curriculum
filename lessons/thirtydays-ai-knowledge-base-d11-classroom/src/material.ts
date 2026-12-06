// Day 11 lesson text from jr-ai-learning (ai-knowledge-base, "topic-and-intent"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "三个问题：工位可以预约多久？怎么取消预约？工位什么时候放位？\n\n### BOOK-01\n\n工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "三个问题：工位可以预约多久？怎么取消预约？工位什么时候放位？";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-01": "工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。", "BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"};
/** The empty work file the learner fills. */
export const STARTER = "# 查询规则\n\n| 问法 | 对象 | 动作 | 段落 | 实际结果 |\n| --- | --- | --- | --- | --- |\n| | | | | |";
/** The completed work file. */
export const REFERENCE = "# 工位查询规则\n\n| 问法 | 对象 | 动作 | 期望段落 |\n| --- | --- | --- | --- |\n| 工位可以预约多久？ | 工位 | 查使用时长 | BOOK-01 |\n| 怎么取消预约？ | 预约 | 自助取消 | BOOK-02 |\n| 工位什么时候放位？ | 工位 | 查迟到释放 | BOOK-03 |\n\n若只按资料主题预约筛选，三段都是候选。加入时长、取消、放位后各只保留匹配规则。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「三段同属预约主题」。检查「候选清单保留三种意图」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「时长、取消和放位」。检查「取消与迟到不会共享同一动作」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「BOOK-01、BOOK-02、BOOK-03 各出现一次」。检查「每条只有正确编号」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「新增一条指向 BOOK-02 的规则」。检查「原三条仍命中原段落」。只列能定位到材料的依据，缺项请指出。"] as const;
