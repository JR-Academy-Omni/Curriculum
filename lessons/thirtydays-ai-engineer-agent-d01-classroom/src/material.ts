// Day 1 · 读懂一次 Agent 运行记录. Everything is copied from the lesson (ai-engineer-agent-days-1.ts, day 1)
// and its practice files (qingyou-run-log.md, qingyou-returns-policy.md); nothing is retyped.


/** The finished annotation table (reference). */
export const TABLE = "| 步骤 | 这一步是谁做的 | 标成 |\n| --- | --- | --- |\n| 1 | 客户 | 收到问题 |\n| 2 | 模型 | 模型决定调工具（lookup_order，订单号 QY-1041） |\n| 3 | 程序运行工具 | 工具返回（订单 12 月 2 日送达，A$129.00） |\n| 4 | 模型 | 模型决定调工具（search_policy，查床品和质量问题） |\n| 5 | 程序运行工具 | 工具返回（规则第 2 条和第 3 条） |\n| 6 | 模型 | 模型回答 |";

/** Run log step 1 on one line: first sentence, or the start of its JSON. */
export const LOG_1 = "陈小姐：我 11 月底买的那套亚麻四件套，洗了一次就起球了，能退吗？";

/** Run log step 2 on one line: first sentence, or the start of its JSON. */
export const LOG_2 = "我需要先看这张订单。 工具调用： {\"name\": \"lookup_order\",…}";

/** Run log step 3 on one line: first sentence, or the start of its JSON. */
export const LOG_3 = "{\"order_id\": \"QY-1041\",…}";

/** Run log step 4 on one line: first sentence, or the start of its JSON. */
export const LOG_4 = "订单已送达，我再看一下床品和质量问题的规则。 工具调用： {\"name\": \"search_policy\",…}";

/** Run log step 5 on one line: first sentence, or the start of its JSON. */
export const LOG_5 = "{\"matches\": […]}";

/** Run log step 6 on one line: first sentence, or the start of its JSON. */
export const LOG_6 = "陈小姐您好，您的订单 QY-1041 是 12 月 2 日送达的，到今天 12 月 15 日是 13 天，在 30 天的申请期内。";

/** The JSON the model wrote in step 2. */
export const LOG_2_CALL = "{\"name\": \"lookup_order\", \"input\": {\"order_id\": \"QY-1041\"}}";

/** The tool result in step 3. */
export const LOG_3_RESULT = "{\"order_id\": \"QY-1041\", \"customer\": \"陈小姐\", \"placed\": \"2026-11-28\", \"item\": \"亚麻四件套（双人）\", \"amount_aud_incl_gst\": 129.00, \"status\": \"已送达\", \"delivered\": \"2026-12-02\"}";

/** Run log step 4, whole. */
export const STEP4_FULL = "订单已送达，我再看一下床品和质量问题的规则。\n\n工具调用：\n{\"name\": \"search_policy\", \"input\": {\"query\": \"床品 拆封 质量问题 起球\"}}";

/** The last line of the log. */
export const LOG_STOP = "停止原因：end_turn（模型这一轮没有再要工具，直接回答了）";

/** The day count from the reference. */
export const DAYS = "送达日期：2026-12-02\n申请日期：2026-12-15\n相差：13 天\n规则第几条、多少天：第 1 条，送达后 30 天内。13 天，在期限内，模型说得对。";

/** The three sentences from the reference. */
export const THREE = "1. 它为什么要查订单：客户只给了订单号和“洗一次就起球”，模型不知道这单哪天送达、花了多少钱，没有这些就没法判断还在不在 30 天内，所以先查订单。\n2. 它为什么停下来：第 6 步它已经有了送达日期和规则第 2、3 条，不再需要新信息，就没有再要工具，直接回答，这一轮到这里结束（停止原因 end_turn）。\n3. 哪一步最容易出错：第 4 步。查询词写成什么，决定能不能查到第 2、3 条；“洗一次就起球算不算质量问题”也是判断，不是查出来的事实。它这次没有直接说“可以退”，而是说要先看照片再定，这样是对的。";

/** Step 2's request as the lesson gives it (the log is pasted where the placeholder stands). */
export const ASK_CHECK_SHOWN = "下面是一次客服 Agent 的运行记录，和我给 6 个步骤标的名字。请逐步检查我标得对不对，只指出标错的，并说明理由。不要重写整份记录。\n\n（这里贴上运行记录）\n\n我的标注：\n1 收到问题\n2 模型决定调工具\n3 工具返回\n4 模型决定调工具\n5 工具返回\n6 模型回答";

/** The same request with the real log pasted in. */
export const ASK_CHECK = "下面是一次客服 Agent 的运行记录，和我给 6 个步骤标的名字。请逐步检查我标得对不对，只指出标错的，并说明理由。不要重写整份记录。\n\n# 青柚客服 Agent 的一次运行记录（2026-12-15）\n\n系统提示（开头一直带着）：你是青柚家居的客服助手。你有两个工具：lookup_order（按订单号查订单）和 search_policy（按关键词查退货规则）。不要编造订单信息和规则。\n\n## 1. 客户来信\n\n陈小姐：\n我 11 月底买的那套亚麻四件套，洗了一次就起球了，能退吗？订单号 QY-1041\n\n## 2. 模型的输出\n\n我需要先看这张订单。\n\n工具调用：\n{\"name\": \"lookup_order\", \"input\": {\"order_id\": \"QY-1041\"}}\n\n## 3. 程序运行工具，把结果交回给模型\n\n{\"order_id\": \"QY-1041\", \"customer\": \"陈小姐\", \"placed\": \"2026-11-28\", \"item\": \"亚麻四件套（双人）\", \"amount_aud_incl_gst\": 129.00, \"status\": \"已送达\", \"delivered\": \"2026-12-02\"}\n\n## 4. 模型的输出\n\n订单已送达，我再看一下床品和质量问题的规则。\n\n工具调用：\n{\"name\": \"search_policy\", \"input\": {\"query\": \"床品 拆封 质量问题 起球\"}}\n\n## 5. 程序运行工具，把结果交回给模型\n\n{\"matches\": [\n  {\"clause\": 2, \"text\": \"退货商品要没用过、带原包装；床品拆封后不能退，有质量问题除外。\"},\n  {\"clause\": 3, \"text\": \"质量问题（破损、做工问题）：送达后 30 天内可以退款或换货，来回运费由青柚承担，客户要提供照片。\"}\n]}\n\n## 6. 模型的输出\n\n陈小姐您好，您的订单 QY-1041 是 12 月 2 日送达的，到今天 12 月 15 日是 13 天，在 30 天的申请期内。\n\n床品拆封后本来不能退，但有质量问题除外。洗一次就起球，可能算做工问题，所以您可以按质量问题申请。请先发几张起球的照片给我们，包括整体和近照。\n\n如果确认是质量问题，您可以选退款或换货，来回运费由青柚承担。现在还不能下结论，要等看过照片才定。\n\n停止原因：end_turn（模型这一轮没有再要工具，直接回答了）\n\n我的标注：\n1 收到问题\n2 模型决定调工具\n3 工具返回\n4 模型决定调工具\n5 工具返回\n6 模型回答";

/** Step 5's request. */
export const ASK_KINDS = "用青柚家居的客服场景，各用两三句话讲清这三种东西的区别：\n1. 聊天机器人（问一句答一句，只靠自己知道的）\n2. 固定流程（步骤事先写死，比如永远先查订单、再查规则）\n3. Agent（模型自己决定下一步做什么，要不要调工具）\n最后判断：我给你的这次运行记录属于哪一种，依据是记录里的哪一步。";
export const STARTER = "# Day 1 作业\n\n## 逐步标注\n| 步骤 | 这一步是谁做的 | 标成 |\n| --- | --- | --- |\n| 1 |  |  |\n| 2 |  |  |\n| 3 |  |  |\n| 4 |  |  |\n| 5 |  |  |\n| 6 |  |  |\n\n## 我核对的天数\n送达日期：\n申请日期：\n相差：\n规则第几条、多少天：\n\n## 三句话\n1. 它为什么要查订单：\n2. 它为什么停下来：\n3. 哪一步最容易出错：";
export const REFERENCE = "# Day 1 作业\n\n## 逐步标注\n| 步骤 | 这一步是谁做的 | 标成 |\n| --- | --- | --- |\n| 1 | 客户 | 收到问题 |\n| 2 | 模型 | 模型决定调工具（lookup_order，订单号 QY-1041） |\n| 3 | 程序运行工具 | 工具返回（订单 12 月 2 日送达，A$129.00） |\n| 4 | 模型 | 模型决定调工具（search_policy，查床品和质量问题） |\n| 5 | 程序运行工具 | 工具返回（规则第 2 条和第 3 条） |\n| 6 | 模型 | 模型回答 |\n\n## 我核对的天数\n送达日期：2026-12-02\n申请日期：2026-12-15\n相差：13 天\n规则第几条、多少天：第 1 条，送达后 30 天内。13 天，在期限内，模型说得对。\n\n## 三句话\n1. 它为什么要查订单：客户只给了订单号和“洗一次就起球”，模型不知道这单哪天送达、花了多少钱，没有这些就没法判断还在不在 30 天内，所以先查订单。\n2. 它为什么停下来：第 6 步它已经有了送达日期和规则第 2、3 条，不再需要新信息，就没有再要工具，直接回答，这一轮到这里结束（停止原因 end_turn）。\n3. 哪一步最容易出错：第 4 步。查询词写成什么，决定能不能查到第 2、3 条；“洗一次就起球算不算质量问题”也是判断，不是查出来的事实。它这次没有直接说“可以退”，而是说要先看照片再定，这样是对的。";
export const TRANSFER = "青柚的另一位客户赵先生问：“QY-1047 那张实木边桌，我想退。”这张单是 11 月 14 日送达的。照今天的方法，写出这次运行会有哪几步、每一步标成什么，再判断它最后应该怎么答（提示：算一算过了多少天）。";
