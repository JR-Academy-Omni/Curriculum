// Day 8 lesson text from jr-ai-learning (ai-knowledge-base, "stable-citations"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "设备使用手册 1.8，现行。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n### EQUIP-02\n\n激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。\n\n### EQUIP-03\n\n遇到设备异常，立即停止当前操作，通知现场工作人员。设备故障由工作人员登记。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "设备使用手册 1.8，现行。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。", "EQUIP-02": "激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。", "EQUIP-03": "遇到设备异常，立即停止当前操作，通知现场工作人员。设备故障由工作人员登记。"};
/** The empty work file the learner fills. */
export const STARTER = "# 引用记录\n\n| 主题 | 资料 | 版本 | 段落编号 | 原文 |\n| --- | --- | --- | --- | --- |\n| | | | | |";
/** The completed work file. */
export const REFERENCE = "# 设备引用记录（按故障、打印、切割排列）\n\n设备使用手册 1.8，现行。\n\n### EQUIP-03\n\n遇到设备异常，立即停止当前操作，通知现场工作人员。设备故障由工作人员登记。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n### EQUIP-02\n\n激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。\n\n查激光材料时按 EQUIP-02 定位，引用仍能对应工作人员确认材料和 PVC 禁用。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「可独立核对的元数据」。检查「同属设备手册 1.8」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「故障、打印、切割各有全文」。检查「包含激光材料批准和 PVC 条件」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「故障在第一行」。检查「EQUIP-03 仍指故障」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「EQUIP-02 高亮原文」。检查「编号不依赖展示顺序」。只列能定位到材料的依据，缺项请指出。"] as const;
