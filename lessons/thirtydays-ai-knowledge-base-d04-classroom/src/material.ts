// Day 4 lesson text from jr-ai-learning (ai-knowledge-base, "admission-boundary"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "访客 15 岁，由 19 岁成人全程陪同。尚未完成打印培训。\n\n### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "访客 15 岁，由 19 岁成人全程陪同。尚未完成打印培训。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-02": "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 决策表\n\n| 判断 | 条件 | 情境证据 | 结论 | 出处 |\n| --- | --- | --- | --- | --- |\n| 入场陪同 | | | | |\n| 首次打印 | | | | |";
/** The completed work file. */
export const REFERENCE = "# 15 岁访客决策表\n\n| 判断 | 条件 | 情境证据 | 结论 | 出处 |\n| --- | --- | --- | --- | --- |\n| 入场陪同 | 未满 16 岁由 18 岁以上成人全程陪同 | 15 岁，19 岁同行者全程在场 | 陪同条件满足 | VISIT-02 |\n| 首次打印 | 首次使用前完成培训 | 尚未培训 | 先完成培训再用打印机 | EQUIP-01 |\n\n可用耗材只限馆内提供的 PLA（EQUIP-01）。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「15 岁与 19 岁全程陪同」。检查「别把成人陪同简写成任意同行」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「陪同条件满足」。检查「19 岁达到 18 岁门槛」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「首次打印前需完成培训」。检查「培训尚未完成」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两条条件各有出处」。检查「未承诺能立即操作」。只列能定位到材料的依据，缺项请指出。"] as const;
