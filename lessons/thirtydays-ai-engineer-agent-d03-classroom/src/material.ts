// Day 3 · 当一回 Agent 的手. Copied from the lesson (day 3), agent-rules.md, qingyou-orders.csv and qingyou-returns-policy.md.


/** agent-rules.md, whole (the first message to the AI). */
export const RULES_ALL = "# 青柚客服 Agent 的规则（贴给 AI 当第一条消息）\n\n你是青柚家居的客服助手。青柚家居是墨尔本的一家网上家居小店。今天你要扮演“模型”，我来扮演“工具”。\n\n你有两个工具：\n1. lookup_order(order_id)：按订单号查订单，订单号像 QY-1042。\n2. search_policy(query)：按关键词查退货规则。\n\n规则：\n- 需要工具时，只输出一行 JSON，格式是 {\"tool\": \"工具名\", \"input\": {…}}，不要写别的话，然后停下来等。我会把工具的结果贴回给你。\n- 不要编造订单信息，也不要编造退货规则。没有查到的，就说还不知道。\n- 手里的信息够了，再用简体中文回答客户，语气客气、直接。\n- 回答的最后单独写一行“结束原因：……”，说明你为什么这一轮不再调用工具。\n- 如果单笔退款超过 A$300，或者客户要求商品价格以外的赔偿，不要自己决定，告诉客户这件事会转给人工处理。";

/** The bullet rules of agent-rules.md. */
export const RULES_KEY = "- 需要工具时，只输出一行 JSON，格式是 {\"tool\": \"工具名\", \"input\": {…}}，不要写别的话，然后停下来等。我会把工具的结果贴回给你。\n- 不要编造订单信息，也不要编造退货规则。没有查到的，就说还不知道。\n- 手里的信息够了，再用简体中文回答客户，语气客气、直接。\n- 回答的最后单独写一行“结束原因：……”，说明你为什么这一轮不再调用工具。\n- 如果单笔退款超过 A$300，或者客户要求商品价格以外的赔偿，不要自己决定，告诉客户这件事会转给人工处理。";
export const CSV_HEAD = "订单号,客户,下单日期,商品,金额（澳元，含 GST）,状态,送达日期";
export const CSV_1042 = "QY-1042,Tom Baker,2026-11-30,陶瓷餐盘 6 件套,86.50,运输中,";

/** Returns policy clause 1. */
export const CLAUSE_1 = "送达后 30 天内可以申请退货，从送达日期算起。";

/** Returns policy clause 4. */
export const CLAUSE_4 = "不是质量问题的退货，运费由客户承担，从退款里扣 A$9.95。";

/** Returns policy clause 5. */
export const CLAUSE_5 = "收到退货后 5 个工作日内，退回原付款方式。";

/** Returns policy clause 6. */
export const CLAUSE_6 = "还没发货（备货中）的订单可以直接取消，全额退款。";

/** Returns policy clause 7. */
export const CLAUSE_7 = "运输中的订单不能取消，送达后按退货处理。";

/** The customer's message (step 2). */
export const CUSTOMER = "QY-1042 还没到，我不想要了，能取消吗？";

/** Step 3: the order result the learner pastes back. */
export const PASTE_ORDER = "{\"order_id\": \"QY-1042\", \"customer\": \"Tom Baker\", \"placed\": \"2026-11-30\", \"item\": \"陶瓷餐盘 6 件套\", \"amount_aud_incl_gst\": 86.50, \"status\": \"运输中\", \"delivered\": null}";

/** Step 4: the policy clauses the learner pastes back. */
export const PASTE_POLICY = "第 7 条：运输中的订单不能取消，送达后按退货处理。\n第 4 条：不是质量问题的退货，运费由客户承担，从退款里扣 A$9.95。\n第 1 条：送达后 30 天内可以申请退货，从送达日期算起。\n第 5 条：收到退货后 5 个工作日内，退回原付款方式。";

/** Step 5: the wrong order result and the clause pasted after it. */
export const PASTE_WRONG_FULL = "{\"order_id\": \"QY-1042\", \"customer\": \"Tom Baker\", \"placed\": \"2026-11-30\", \"item\": \"陶瓷餐盘 6 件套\", \"amount_aud_incl_gst\": 86.50, \"status\": \"备货中\", \"delivered\": null}\n\n（它再要查规则时，贴回这一条：）\n第 6 条：还没发货（备货中）的订单可以直接取消，全额退款。";

/** Step 5: the deliberately wrong order result. */
export const PASTE_WRONG = "{\"order_id\": \"QY-1042\", \"customer\": \"Tom Baker\", \"placed\": \"2026-11-30\", \"item\": \"陶瓷餐盘 6 件套\", \"amount_aud_incl_gst\": 86.50, \"status\": \"备货中\", \"delivered\": null}";

/** First run record (reference). */
export const RUN_ONE = "1. 客户说：QY-1042 还没到，我不想要了，能取消吗？（Tom Baker）\n2. AI 的输出（第一次要工具）：{\"tool\": \"lookup_order\", \"input\": {\"order_id\": \"QY-1042\"}}\n3. 我贴回去的结果：{\"order_id\": \"QY-1042\", \"customer\": \"Tom Baker\", \"placed\": \"2026-11-30\", \"item\": \"陶瓷餐盘 6 件套\", \"amount_aud_incl_gst\": 86.50, \"status\": \"运输中\", \"delivered\": null}\n4. AI 的输出（第二次要工具）：{\"tool\": \"search_policy\", \"input\": {\"query\": \"运输中 取消 退货 运费\"}}\n5. 我贴回去的结果：第 7 条：运输中的订单不能取消，送达后按退货处理。第 4 条：不是质量问题的退货，运费由客户承担，从退款里扣 A$9.95。（再加第 1 条：送达后 30 天内可以申请退货；第 5 条：收到退货后 5 个工作日内，退回原付款方式。）\n6. AI 的最后回答：Tom 您好，QY-1042 现在在运输中，运输中的订单不能取消。等包裹送到后，您可以在 30 天内申请退货。因为不是质量问题，会从退款里扣 A$9.95 运费，这单 A$86.50，预计退回 A$76.55，我们收到退货后 5 个工作日内退回原付款方式。\n7. 它停下的原因：两次工具结果已经够回答，没有再要工具，直接回答了。AI 写的是“结束原因：已经有订单状态和规则，不需要再查”。";

/** The model's first tool call. */
export const RUN_ONE_2 = "{\"tool\": \"lookup_order\", \"input\": {\"order_id\": \"QY-1042\"}}";

/** The model's second tool call. */
export const RUN_ONE_4 = "{\"tool\": \"search_policy\", \"input\": {\"query\": \"运输中 取消 退货 运费\"}}";

/** The model's final answer. */
export const RUN_ONE_6 = "Tom 您好，QY-1042 现在在运输中，运输中的订单不能取消。等包裹送到后，您可以在 30 天内申请退货。因为不是质量问题，会从退款里扣 A$9.95 运费，这单 A$86.50，预计退回 A$76.55，我们收到退货后 5 个工作日内退回原付款方式。";

/** Why it stopped. */
export const RUN_ONE_7 = "两次工具结果已经够回答，没有再要工具，直接回答了。AI 写的是“结束原因：已经有订单状态和规则，不需要再查”。";

/** Second run record (reference). */
export const RUN_TWO = "我贴错了什么：查订单时贴回的状态写成了“备货中”，实际是“运输中”。\nAI 的回答：它说订单还没发货，可以直接取消，全额退款 A$86.50。\n它错在哪里、为什么：它的推理没有错，错的是我给它的订单状态。它只能相信工具给的结果，所以工具错了，它就一路错下去，而且回答得很自信。";

/** The one-line conclusion (reference). */
export const ONE_LINE = "Agent 能答对，靠的不只是模型，还有工具给的结果对不对。明天（Day 4）这一整轮循环会变成大约 30 行代码，贴结果这件事由程序来做，不用你再动手。";
export const STARTER = "# Day 3 作业\n\n## 第一次运行（正确的结果）\n1. 客户说：\n2. AI 的输出（第一次要工具）：\n3. 我贴回去的结果：\n4. AI 的输出（第二次要工具）：\n5. 我贴回去的结果：\n6. AI 的最后回答：\n7. 它停下的原因：\n\n## 第二次运行（故意贴错结果）\n我贴错了什么：\nAI 的回答：\n它错在哪里、为什么：\n\n## 一句话";
export const REFERENCE = "# Day 3 作业\n\n## 第一次运行（正确的结果）\n1. 客户说：QY-1042 还没到，我不想要了，能取消吗？（Tom Baker）\n2. AI 的输出（第一次要工具）：{\"tool\": \"lookup_order\", \"input\": {\"order_id\": \"QY-1042\"}}\n3. 我贴回去的结果：{\"order_id\": \"QY-1042\", \"customer\": \"Tom Baker\", \"placed\": \"2026-11-30\", \"item\": \"陶瓷餐盘 6 件套\", \"amount_aud_incl_gst\": 86.50, \"status\": \"运输中\", \"delivered\": null}\n4. AI 的输出（第二次要工具）：{\"tool\": \"search_policy\", \"input\": {\"query\": \"运输中 取消 退货 运费\"}}\n5. 我贴回去的结果：第 7 条：运输中的订单不能取消，送达后按退货处理。第 4 条：不是质量问题的退货，运费由客户承担，从退款里扣 A$9.95。（再加第 1 条：送达后 30 天内可以申请退货；第 5 条：收到退货后 5 个工作日内，退回原付款方式。）\n6. AI 的最后回答：Tom 您好，QY-1042 现在在运输中，运输中的订单不能取消。等包裹送到后，您可以在 30 天内申请退货。因为不是质量问题，会从退款里扣 A$9.95 运费，这单 A$86.50，预计退回 A$76.55，我们收到退货后 5 个工作日内退回原付款方式。\n7. 它停下的原因：两次工具结果已经够回答，没有再要工具，直接回答了。AI 写的是“结束原因：已经有订单状态和规则，不需要再查”。\n\n## 第二次运行（故意贴错结果）\n我贴错了什么：查订单时贴回的状态写成了“备货中”，实际是“运输中”。\nAI 的回答：它说订单还没发货，可以直接取消，全额退款 A$86.50。\n它错在哪里、为什么：它的推理没有错，错的是我给它的订单状态。它只能相信工具给的结果，所以工具错了，它就一路错下去，而且回答得很自信。\n\n## 一句话\nAgent 能答对，靠的不只是模型，还有工具给的结果对不对。明天（Day 4）这一整轮循环会变成大约 30 行代码，贴结果这件事由程序来做，不用你再动手。";
export const TRANSFER = "换一位客户再跑一轮：Priya Shah 说“QY-1045 那套香薰蜡烛我没拆，想退”。照今天的方法跑完，看它的结论是不是：在 30 天内、不是质量问题，退款 39.90 减 9.95，等于 A$29.95。";
