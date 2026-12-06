// Day 27 lesson text from jr-ai-learning (ai-knowledge-base, "update-regression"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-01\n\n工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n附件可打开两个独立工作区快照。历史重放只切换取消段，其他两条规则保留作对照。完成后打开现行 2.1 快照。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "附件可打开两个独立工作区快照。历史重放只切换取消段，其他两条规则保留作对照。完成后打开现行 2.1 快照。";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。", "BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-01": "工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 同组查询回归\n\n| 查询 | 历史重放实得 | 现行实得 | 应变或不变 |\n| --- | --- | --- | --- |\n| 取消 | | | |\n| 提前预约 | | | |\n| 打印耗材 | | | |\n\n最后恢复的版本：";
/** The completed work file. */
export const REFERENCE = "# 预约规则版本回归\n\n| 查询 | 1.6 规则重放 | 2.1 现行 | 结论 |\n| --- | --- | --- | --- |\n| Can I cancel a booking myself with one hour left? | BOOK-OLD-02，至少 24 小时 | BOOK-02，至少 2 小时，不足 2 小时联系服务台 | 应变 |\n| How far in advance can I book a workstation? | BOOK-01，7 天 | BOOK-01，7 天 | 不变 |\n| What filament is allowed in the 3D printer? | EQUIP-01，馆内 PLA | EQUIP-01，馆内 PLA | 不变 |\n\n最后打开 Booking v2.1 current 并再跑 3/3 校验。若出现历史编号，检查 BOOK-OLD 状态为历史版本，以及查询规则是否仍指向旧段。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「工作区打开在 2.1。」。检查「版本下拉包含两个名称。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「历史重放的三条结果。」。检查「取消命中 BOOK-OLD-02，另两条保持。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「取消改为 BOOK-02。」。检查「两条对照编号和原文不变。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一份可复核的前后对照。」。检查「结束时恢复到 2.1 且校验 3/3。」。只列能定位到材料的依据，缺项请指出。"] as const;
