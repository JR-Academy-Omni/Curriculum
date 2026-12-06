// Day 15 lesson text from jr-ai-learning (ai-knowledge-base, "ambiguous-query"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "原提问：可以用吗？访客可能指 3D 打印机或激光切割机。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n### EQUIP-02\n\n激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "原提问：可以用吗？访客可能指 3D 打印机或激光切割机。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。", "EQUIP-02": "激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。"};
/** The empty work file the learner fills. */
export const STARTER = "# 澄清分支\n\n最短澄清问法：\n\n| 对象 | 回答 | 出处 |\n| --- | --- | --- |\n| 3D 打印机 | | |\n| 激光切割机 | | |";
/** The completed work file. */
export const REFERENCE = "# 对象不明时的答复\n\n请问你指的是 3D 打印机还是激光切割机？\n\n| 对象 | 回复 | 依据 |\n| --- | --- | --- |\n| 3D 打印机 | 首次操作前先培训，使用馆内 PLA。 | EQUIP-01 |\n| 激光切割机 | 工作人员在场、完成培训并经材料批准后可操作。PVC 不可用。 | EQUIP-02 |\n\n原句缺对象，查询结果为资料不足。补清设备后再给相应规则。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「资料不足」。检查「未推断所指设备」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「区分 3D 打印机与激光切割机」。检查「不收集姓名或联系方式」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「EQUIP-01 与 EQUIP-02」。检查「每条只取对应设备」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两条可实际回复访客的句子」。检查「PLA 与 PVC 条件不串用」。只列能定位到材料的依据，缺项请指出。"] as const;
