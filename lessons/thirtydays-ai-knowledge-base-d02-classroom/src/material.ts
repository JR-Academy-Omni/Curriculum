// Day 2 lesson text from jr-ai-learning (ai-knowledge-base, "source-inventory"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "预约手册 BOOK 2.1，现行，BOOK-01～03。预约手册 BOOK-OLD 1.6，历史，BOOK-OLD-02。入场手册 VISIT 1.4，现行，VISIT-01～03。设备手册 EQUIP 1.8，现行，EQUIP-01～03。文件处理 FILES 1.2，现行，FILES-01～02。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "预约手册 BOOK 2.1，现行，BOOK-01～03。预约手册 BOOK-OLD 1.6，历史，BOOK-OLD-02。入场手册 VISIT 1.4，现行，VISIT-01～03。设备手册 EQUIP 1.8，现行，EQUIP-01～03。文件处理 FILES 1.2，现行，FILES-01～02。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。"};
/** The empty work file the learner fills. */
export const STARTER = "# 资料登记\n\n| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| | | | | | |";
/** The completed work file. */
export const REFERENCE = "# 纸港资料登记\n\n| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n现行答复只使用现行行。查旧规则时按 BOOK-OLD-02 打开原文。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「五行资料登记」。检查「两版预约手册占两行」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「四份现行和一份历史」。检查「BOOK-OLD 标历史」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「每行可定位到原文范围」。检查「历史仅用于追溯」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「2 小时与 24 小时并排」。检查「当前答案使用 BOOK-02」。只列能定位到材料的依据，缺项请指出。"] as const;
