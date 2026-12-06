// Day 22 lesson text from jr-ai-learning (ai-knowledge-base, "check-retrieval"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "| 验收问法 | 预期编号 | 部分有依据 |\n| --- | --- | --- |\n| When do late workstation bookings go to the waitlist? | BOOK-03 | 否 |\n| Can a 15-year-old enter, and does a first-time 3D printer user need training? | VISIT-02, EQUIP-01 | 否 |\n| Can I call off my reservation with three hours left? | BOOK-02 | 否 |\n| What is the price of PLA filament? | 无 | 否 |\n| What are Saturday library hours, and is parking free? | VISIT-01 | 是 |\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "| 验收问法 | 预期编号 | 部分有依据 |\n| --- | --- | --- |\n| When do late workstation bookings go to the waitlist? | BOOK-03 | 否 |\n| Can a 15-year-old enter, and does a first-time 3D printer user need training? | VISIT-02, EQUIP-01 | 否 |\n| Can I call off my reservation with three hours left? | BOOK-02 | 否 |\n| What is the price of PLA filament? | 无 | 否 |\n| What are Saturday library hours, and is parking free? | VISIT-01 | 是 |";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。", "VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。"};
/** The empty work file the learner fills. */
export const STARTER = "# 校验报告\n\n运行版本：\n\n| 问法 | 预期 | 实际 | 失败类型 | 下一步 |\n| --- | --- | --- | --- | --- |\n| | | | | |\n\n内置通过数：\n\n自定义通过数：";
/** The completed work file. */
export const REFERENCE = "# 纸港基线校验\n\n预置纸港资料和规则，未新增别名。内置校验与自定义分开记。\n\n| 验收问法 | 预期编号 | 部分有依据 | 实际 | 判定 |\n| --- | --- | --- | --- | --- |\n| When do late workstation bookings go to the waitlist? | BOOK-03 | 否 | BOOK-03 | 通过 |\n| Can a 15-year-old enter, and does a first-time 3D printer user need training? | VISIT-02, EQUIP-01 | 否 | VISIT-02, EQUIP-01 | 通过 |\n| Can I call off my reservation with three hours left? | BOOK-02 | 否 | BOOK-02, VISIT-01 | 多出处 |\n| What is the price of PLA filament? | 无 | 否 | 无 | 通过 |\n| What are Saturday library hours, and is parking free? | VISIT-01 | 是 | VISIT-01 | 通过 |\n\n自定义 4/5 通过。第三条因 hours 同时触发开放时间规则，多返 VISIT-01；BOOK-02 本身正确，历史 BOOK-OLD-02 未出现。保留该失败。需要复核修法时，先另存版本，再到查询规则把第三条完整问法关联 BOOK-02。此精确问法应只返回 BOOK-02。最后一条仍只返回 VISIT-01 并提示部分有依据。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「一份内置结果记录。」。检查「内置通过数与自定义分开。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「五条固定预期。」。检查「停车合问勾选部分有依据，价格问题留空。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「4/5 通过，第三条多出 VISIT-01。」。检查「不能只看第一条引用是否正确。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「保留额外来源及触发线索。」。检查「未出现历史编号，不记错版本。」。只列能定位到材料的依据，缺项请指出。"] as const;
