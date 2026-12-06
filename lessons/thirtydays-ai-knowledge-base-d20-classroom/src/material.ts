// Day 20 lesson text from jr-ai-learning (ai-knowledge-base, "grounded-agent"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "情境：访客 15 岁，第一次操作 3D 打印机。陪同者年龄及培训状态未知。\n\n### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n要核对的答案只涉及两项条件。访客想知道下一步做什么。当前资料没有培训预约流程。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "情境：访客 15 岁，第一次操作 3D 打印机。陪同者年龄及培训状态未知。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "要核对的答案只涉及两项条件。访客想知道下一步做什么。当前资料没有培训预约流程。";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"VISIT-02": "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。", "EQUIP-01": "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"};
/** The empty work file the learner fills. */
export const STARTER = "# 证据约束要求\n\n## 问题\n\n## 选定段落与编号\n\n## 答案要求\n\n## 核对后的答复";
/** The completed work file. */
export const REFERENCE = "# 证据约束要求与核对稿\n\n问题：15 岁第一次用 3D 打印机，需要满足什么条件？\n\n证据：### VISIT-02\n\n未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。\n\n### EQUIP-01\n\n首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。\n\n要求：只基于以上段落回答。先写陪同，再写培训与耗材。每句附编号。陪同者和培训状态未知时写要核对，不补预约流程。\n\n核对后的答复：你未满 16 岁，请确认有一名年满 18 岁的成人全程陪同（VISIT-02）。首次使用前完成打印机培训，开放时段只使用馆内提供的 PLA（EQUIP-01）。资料未写如何预约培训，可向服务台查证。\n\n核对记录：两条规则分别能回到原文；培训预约方法保留未知。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「包含编号的证据块」。检查「保留整段与版本依据」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「一份可复用证据约束」。检查「要求逐句出处、未知停止推断」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「两条可核对的答复及未知项」。检查「人和工具执行分开记录」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「有原文证据的定稿」。检查「没有编培训预约流程」。只列能定位到材料的依据，缺项请指出。"] as const;
