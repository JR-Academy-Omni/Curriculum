// Day 23 lesson text from jr-ai-learning (ai-knowledge-base, "fix-a-miss"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "目标漏检 Drop my slot。相邻查询 How long do you hold a late workstation booking? 和 How much is a workstation fee?。\n\n### BOOK-02\n\n访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。\n\n### BOOK-03\n\n预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "目标漏检 Drop my slot。相邻查询 How long do you hold a late workstation booking? 和 How much is a workstation fee?。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"BOOK-02": "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。", "BOOK-03": "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"};
/** The empty work file the learner fills. */
export const STARTER = "# 窄匹配变更\n\n规则完整问法：\n\n目标编号：\n\n| 问法 | 改动前 | 改动后 |\n| --- | --- | --- |\n| 目标 | | |\n| 迟到 | | |\n| 收费 | | |";
/** The completed work file. */
export const REFERENCE = "# 修复 Drop my slot\n\n查询规则新增完整问法 Drop my slot → BOOK-02。只覆盖该取消表达。\n\n| 问法 | 改动前 | 改动后 |\n| --- | --- | --- |\n| Drop my slot | 无 | BOOK-02 |\n| How long do you hold a late workstation booking? | BOOK-03 | BOOK-03 |\n| How much is a workstation fee? | 无 | 无 |\n\n恢复方法：在查询规则中移除这一条别名，重跑三条查询。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「记录无、BOOK-03、无。」。检查「用无表示未返回编号。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一条精确别名。」。检查「别名包含 drop my slot 全句。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「只有目标从无变 BOOK-02。」。检查「迟到和费用结果保持。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「可回溯的单规则变更。」。检查「撤回只移除新增别名。」。只列能定位到材料的依据，缺项请指出。"] as const;
