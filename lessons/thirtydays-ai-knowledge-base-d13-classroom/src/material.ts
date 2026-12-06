// Day 13 lesson text from jr-ai-learning (ai-knowledge-base, "source-filter"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。"};
/** The empty work file the learner fills. */
export const STARTER = "# 检索过滤记录\n\n| 段落 | 候选原因 | 状态 | 保留或排除 |\n| --- | --- | --- | --- |\n| | | | |\n\n当前结果：\n历史查阅：";
/** The completed work file. */
export const REFERENCE = "# 取消规则现行过滤\n\n| 段落 | 候选原因 | 状态 | 保留或排除 |\n| --- | --- | --- | --- |\n| BOOK-02 | 写取消条件 | 2.1 现行 | 保留，支持答复 |\n| BOOK-OLD-02 | 写旧取消条件 | 1.6 历史 | 排除现行检索，仍可查阅 |\n\n搜索怎么取消预约返回 BOOK-02 的 2 小时规则。直接展开历史手册仍能读旧版 24 小时。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「BOOK-02 和 BOOK-OLD-02」。检查「记录两条都含取消规则」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一个现行，一个历史」。检查「历史版仍可打开」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「只返回 BOOK-02」。检查「打开的正文来自 2.1」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「2.1 回答现行，1.6 用于追溯」。检查「保留历史且不会误入当前结果」。只列能定位到材料的依据，缺项请指出。"] as const;
