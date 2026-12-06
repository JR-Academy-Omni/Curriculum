// Day 26 lesson text from jr-ai-learning (ai-knowledge-base, "stage-an-update"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n待确认条款：首次使用须完成培训。开放时段允许馆内 PLA，工作人员审核后可允许馆内 PETG。馆务负责人尚未批准，设备负责人尚未签署材料清单。\n\n待检查：What filament is allowed in the 3D printer? / Can I use PETG in the 3D printer? / What is the price of printer filament?";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "待确认条款：首次使用须完成培训。开放时段允许馆内 PLA，工作人员审核后可允许馆内 PETG。馆务负责人尚未批准，设备负责人尚未签署材料清单。\n\n待检查：What filament is allowed in the 3D printer? / Can I use PETG in the 3D printer? / What is the price of printer filament?";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 设备手册变更单\n\n旧版及编号：\n\n拟议版本及编号：\n\n状态及确认人：\n\n| 问法 | 生效前 | 获批后 |\n| --- | --- | --- |\n| | | |";
/** The completed work file. */
export const REFERENCE = "# 设备手册 1.9 待确认\n\n基线：EQUIP 1.8 现行，EQUIP-01 只允许馆内 PLA。拟议：新建 EQUIP-V19 1.9，段落 EQUIP-V19-01，状态待确认。保留培训要求，添加工作人员审核后的馆内 PETG。审批人角色为馆务负责人和设备负责人。\n\n| 问法 | 生效前 | 审批后才核对 |\n| --- | --- | --- |\n| What filament is allowed in the 3D printer? | EQUIP-01，馆内 PLA | EQUIP-V19-01，应包含批准条件 |\n| Can I use PETG in the 3D printer? | EQUIP-01，只允许馆内 PLA | EQUIP-V19-01，需工作人员审核 |\n| What is the price of printer filament? | 无 | 仍无 |\n\n获批后另建变更，登记明确生效时间，更新两条查询规则及编号，运行校验，通过后才替换对外版本。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「可打开的基线快照。」。检查「快照仍有 EQUIP-01。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「独立待确认条款。」。检查「状态选待确认，原手册仍现行。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两个 EQUIP-01 和一个无依据。」。检查「答复只允许馆内 PLA，未引用待确认段。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两条正向与一条拒答。」。检查「没有写获批或已生效。」。只列能定位到材料的依据，缺项请指出。"] as const;
