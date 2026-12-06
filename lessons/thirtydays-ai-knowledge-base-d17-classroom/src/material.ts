// Day 17 lesson text from jr-ai-learning (ai-knowledge-base, "citation-coverage"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "待审核答复：未满 16 岁须由 18 岁以上成人全程陪同。首次用 3D 打印机前要培训，但有成人陪同就可以免培训。出处：VISIT-02、EQUIP-01。\n\n### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "待审核答复：未满 16 岁须由 18 岁以上成人全程陪同。首次用 3D 打印机前要培训，但有成人陪同就可以免培训。出处：VISIT-02、EQUIP-01。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-02": "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 逐句核对\n\n| 主张 | 段落 | 支持或矛盾 | 修正 |\n| --- | --- | --- | --- |\n| | | | |\n\n## 修正答复";
/** The completed work file. */
export const REFERENCE = "# 原文与主张核对\n\n| 主张 | 段落 | 结论 | 处理 |\n| --- | --- | --- | --- |\n| 未满 16 岁须年满 18 岁成人全程陪同 | VISIT-02 | 支持 | 保留 |\n| 首次使用 3D 打印机前培训 | EQUIP-01 | 支持 | 保留 |\n| 成人陪同可以免培训 | VISIT-02 | 与第二句矛盾 | 删除免培训说法 |\n\n修正答复：未满 16 岁需要 18 岁以上成人全程陪同（VISIT-02）。第一次使用 3D 打印机前需完成培训（EQUIP-01），成人陪同不能替代设备培训（VISIT-02）。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「陪同、培训与免培训」。检查「三项可以逐条核对」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两条支持，一条冲突」。检查「明确指出 VISIT-02 第二句」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「保留两条独立条件」。检查「逐句附正确段落」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「出处与句子一一对应」。检查「保留全程和首次」。只列能定位到材料的依据，缺项请指出。"] as const;
