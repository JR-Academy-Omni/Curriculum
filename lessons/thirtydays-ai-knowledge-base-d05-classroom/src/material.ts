// Day 5 lesson text from jr-ai-learning (ai-knowledge-base, "missing-sources"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n访客查询：设备能否带回家？使用激光切割机怎么收费？公共假日是否开放？\n\n### VISIT-01\n\n开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。\n\n### EQUIP-02\n\n激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n访客查询：设备能否带回家？使用激光切割机怎么收费？公共假日是否开放？";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-01": "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。", "EQUIP-02": "激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。"};
/** The empty work file the learner fills. */
export const STARTER = "# 资料缺口\n\n| 提问 | 能确认的资料 | 缺少的文件 | 给访客的话 |\n| --- | --- | --- | --- |\n| | | | |";
/** The completed work file. */
export const REFERENCE = "# 三项资料缺口\n\n| 提问 | 能确认的资料 | 缺少的文件 | 给访客的话 |\n| --- | --- | --- | --- |\n| 设备外借 | EQUIP-02 是馆内使用条件 | 外借政策 | 现行资料未说明能否外借，请服务台确认。 |\n| 激光设备收费 | EQUIP-02 说明培训和材料 | 设备费用表 | 现行资料未说明收费金额。 |\n| 公共假日 | VISIT-01 说明通常开放日 | 特殊开放日历 | 常规时段为周二至周六 10:00–18:00 AEST，假日安排需另查。 |";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「三条资料不足结果」。检查「无依据不表示禁止」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「相邻来源和覆盖范围」。检查「EQUIP-02 只支持馆内设备条件」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「外借政策、费用表、假日日历」。检查「每项对应一个资料缺口」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「三条有边界的答复」。检查「不承诺免费或假日照常开放」。只列能定位到材料的依据，缺项请指出。"] as const;
