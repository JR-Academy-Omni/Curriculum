// Day 21 lesson text from jr-ai-learning (ai-knowledge-base, "held-out-set"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "调试清单曾使用 Can I cancel a booking myself with one hour left?、When is my slot released to the waitlist? 和 How far in advance can I book a workstation?。先保留旧清单，再使用下面不同措辞。题目保持英文，界面可切换语言。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。\n\n### BOOK-OLD-02\n\n旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。\n\n### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "调试清单曾使用 Can I cancel a booking myself with one hour left?、When is my slot released to the waitlist? 和 How far in advance can I book a workstation?。先保留旧清单，再使用下面不同措辞。题目保持英文，界面可切换语言。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。", "BOOK-OLD-02": "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。", "VISIT-02": "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。", "VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。"};
/** The empty work file the learner fills. */
export const STARTER = "# 固定验收清单\n\n| 问法 | 覆盖类型 | 预期编号 | 部分有依据 |\n| --- | --- | --- | --- |\n| | | | |\n\n本次调试使用过的问法：\n\n先读原文再填预期，运行结果留到下一天记录。";
/** The completed work file. */
export const REFERENCE = "# 纸港验收查询\n\n| 验收问法 | 预期编号 | 部分有依据 |\n| --- | --- | --- |\n| When do late workstation bookings go to the waitlist? | BOOK-03 | 否 |\n| Can a 15-year-old enter, and does a first-time 3D printer user need training? | VISIT-02, EQUIP-01 | 否 |\n| Can I call off my reservation with three hours left? | BOOK-02 | 否 |\n| What is the price of PLA filament? | 无 | 否 |\n| What are Saturday library hours, and is parking free? | VISIT-01 | 是 |\n\n第一条是迟到同义词，第二条是两个独立条件，第三条核查现行规则而排除 BOOK-OLD-02，第四条核查缺少价格，最后一条核查已知开放时间与缺少停车信息的边界。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「按问题找到现行段落。」。检查「资料未包含耗材价格或停车。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「至少四条独立验收问法。」。检查「不重复调试清单。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「每条都有明确出处或无依据。」。检查「只有停车与开放时间的合问勾选部分有依据。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一组可重跑的固定预期。」。检查「实际结果栏尚未填写。」。只列能定位到材料的依据，缺项请指出。"] as const;
