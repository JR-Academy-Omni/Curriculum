// Day 9 lesson text from jr-ai-learning (ai-knowledge-base, "superseded-rules"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。"};
/** The empty work file the learner fills. */
export const STARTER = "# 规则冲突\n\n| 候选 | 版本状态 | 条款 | 是否用于现行 | 理由 |\n| --- | --- | --- | --- | --- |\n| | | | | |";
/** The completed work file. */
export const REFERENCE = "# 取消预约冲突记录\n\n| 候选 | 状态 | 时间规则 | 当前用途 | 理由 |\n| --- | --- | --- | --- | --- |\n| BOOK-02 | 2.1 现行 | 至少 2 小时可自助，不足找服务台 | 支持现行答复 | 现行手册已替代旧规则 |\n| BOOK-OLD-02 | 1.6 历史 | 至少 24 小时可自助 | 仅核查历史 | 旧版正文指向 2.1 |\n\n核对：预约开始前 1 小时联系服务台，点击 BOOK-02 可查；24 小时在历史资料中。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「2 小时与 24 小时」。检查「记录各自段落编号」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「现行 2.1、历史 1.6」。检查「旧版条款有替代说明」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「BOOK-02 是唯一现行出处」。检查「24 小时不进入当前结果」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「每行有理由和用途」。检查「历史原文仍可查」。只列能定位到材料的依据，缺项请指出。"] as const;
