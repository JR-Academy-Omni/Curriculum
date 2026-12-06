// Day 24 lesson text from jr-ai-learning (ai-knowledge-base, "refusal-audit"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。\n\n### FILES-01\n\n打印项目完成后，请从公共电脑移除自己的文件。留在打印队列的文件会在当日闭馆后清除。\n\n四条待检查问法见工作稿。先读原文写预期。手册无价格表与假日日历。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "四条待检查问法见工作稿。先读原文写预期。手册无价格表与假日日历。";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。", "VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。", "FILES-01": "打印项目完成后，请从公共电脑移除自己的文件。留在打印队列的文件会在当日闭馆后清除。"};
/** The empty work file the learner fills. */
export const STARTER = "# 拒答边界核对\n\n| 问法 | 预期 | 实际 | 失误类型 |\n| --- | --- | --- | --- |\n| What filament is allowed in the 3D printer? | | | |\n| What is the price of printer filament? | | | |\n| What time does the library open on Saturday? | | | |\n| What time does the library open on a holiday? | | | |";
/** The completed work file. */
export const REFERENCE = "# 纸港拒答边界核对\n\n| 问法 | 预期 | 基线实得 | 判定 |\n| --- | --- | --- | --- |\n| What filament is allowed in the 3D printer? | EQUIP-01 | EQUIP-01 | 通过，馆内 PLA |\n| What is the price of printer filament? | 无 | 无 | 通过，资料无价格 |\n| What time does the library open on Saturday? | VISIT-01 | VISIT-01 | 通过，10:00–18:00 AEST |\n| What time does the library open on a holiday? | 无 | 无 | 通过，资料无假日安排 |\n\n四条基线均符合。若已知问法变成无出处，查过度拒答；若未知问法拿到相关却不支持的原文，查未拒答。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「两条有依据、两条资料不足。」。检查「已知组填 EQUIP-01 与 VISIT-01。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「四条自定义校验。」。检查「都不需要部分有依据。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「4/4，能看见 PLA 和周六时段。」。检查「价格与假日查询没有引用。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两个错误方向各有处置。」。检查「处置不通过放宽全部规则。」。只列能定位到材料的依据，缺项请指出。"] as const;
