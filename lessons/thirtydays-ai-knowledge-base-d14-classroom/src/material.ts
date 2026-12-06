// Day 14 lesson text from jr-ai-learning (ai-knowledge-base, "separate-evidence"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "情境：访客 15 岁，第一次操作 3D 打印机。陪同者年龄及培训状态未知。\n\n### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "情境：访客 15 岁，第一次操作 3D 打印机。陪同者年龄及培训状态未知。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-02": "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 复合问题证据包\n\n原问题：\n\n| 子问题 | 段落编号 | 完整规则 | 未知 |\n| --- | --- | --- | --- |\n| 入场 | | | |\n| 首次打印 | | | |";
/** The completed work file. */
export const REFERENCE = "# 15 岁首次打印的证据包\n\n| 子问题 | 依据 | 规则 | 未知 |\n| --- | --- | --- | --- |\n| 入场陪同 | VISIT-02 | 18 岁以上成人全程陪同未满 16 岁访客 | 陪同者年龄和是否全程 |\n| 首次打印 | EQUIP-01 | 首次前需培训，仅可用馆内 PLA | 培训是否完成 |\n\n合问：15 岁第一次用 3D 打印机，需要成人陪同和培训吗？期望两个出处。两项均需单独核对。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「两个可独立核对的子问题」。检查「不把入场与设备混为一个许可」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「VISIT-02、EQUIP-01」。检查「保留全程和首次两个条件」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两个源编号出现在合问结果」。检查「若少一个，查漏的是哪个条件」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「陪同情况、培训状态待核对」。检查「没有默认已经完成」。只列能定位到材料的依据，缺项请指出。"] as const;
