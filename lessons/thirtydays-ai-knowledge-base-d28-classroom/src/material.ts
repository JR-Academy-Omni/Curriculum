// Day 28 lesson text from jr-ai-learning (ai-knowledge-base, "feedback-triage"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "记录一：What are Saturday library hours, and is parking free? 只得 VISIT-01 与部分依据。记录二：Drop my slot 在未加别名的基线无出处，预期 BOOK-02。记录三：版本回归中，现行路径预期 BOOK-02，但有人把 BOOK-OLD-02 留作现行。\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "记录一：What are Saturday library hours, and is parking free? 只得 VISIT-01 与部分依据。记录二：Drop my slot 在未加别名的基线无出处，预期 BOOK-02。记录三：版本回归中，现行路径预期 BOOK-02，但有人把 BOOK-OLD-02 留作现行。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。", "BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。"};
/** The empty work file the learner fills. */
export const STARTER = "# 维护工单\n\n| 意图 | 版本 | 预期 | 实际 | 分类及负责角色 | 验收条件 |\n| --- | --- | --- | --- | --- | --- |\n| | | | | | |";
/** The completed work file. */
export const REFERENCE = "# 纸港维护工单\n\n| 意图 | 版本 | 预期与实际 | 分类与负责角色 | 关闭条件 |\n| --- | --- | --- | --- | --- |\n| 停车收费 | 现行 VISIT 1.4 | 目前仅 VISIT-01，停车无依据 | 补资料，馆务负责人 | 审批停车规则并建稳定编号；生效后停车查询点得开该原文 |\n| 取消口语 Drop my slot | 现行 BOOK 2.1，未加别名 | 预期 BOOK-02，实际无 | 检索漏检，知识库维护者 | 加完整问法后返回 BOOK-02；迟到和费用对照不变 |\n| 现行取消 | 回归发现 BOOK-OLD 1.6 状态错 | 预期 BOOK-02，误得 BOOK-OLD-02 | 版本过滤，发布维护者 | BOOK-OLD 历史状态，重跑现行取消只得 BOOK-02，历史仍可打开 |\n\n工单不记录来访者姓名、账号、电话或私人对话。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「三条最小记录。」。检查「保留可重复查询，不保留身份信息。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「部分、漏检、错版本三个结果。」。检查「停车无现行出处属于材料缺口。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「补资料、检索、版本三条路径。」。检查「不拿新增别名修复材料缺口。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「三个可重复检查。」。检查「现行与历史能同时通过独立核对。」。只列能定位到材料的依据，缺项请指出。"] as const;
