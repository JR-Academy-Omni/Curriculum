// Day 17 · 该转人工的时候转人工. From the practice project (tools/handoff_to_human.js, system-prompt.md as of Day 17)
// and real runs in a Day 17 folder (python3 /tmp/aea-tools/day-state.py 17 zh <dir>; the 'before' runs use the Day 12 prompt).

export const COVER = "$ node run.js \"QY-1048 想退货\"\n[3] model asks: handoff_to_human {\"order_id\":\"QY-1048\",\"reason\":\"QY-1048 想退货\"}\n[3] tool returns: {\"status\":\"queued\",\"order_id\":\"QY-1048\"}\n[4] model answers: {\"decision\":\"handoff\",\"reply\":\"我已经把情况转给了同事，他们会在一个工作日内联系你。\",\"clauses\":[]}";
/** tools/handoff_to_human.js: what the model reads. */
export const DESC = "export const definition = {\n  name: \"handoff_to_human\",\n  description: \"把这件事转给人工同事处理。用于退款超过 A$300、客户要求商品价格以外的赔偿，或政策里没有答案又必须处理的情况。\",";
export const DESC_FROM = 3;
/** tools/handoff_to_human.js: what the tool does. */
export const RUN = "export async function run({ order_id = null, reason }) {\n  mkdirSync(new URL(\"../logs/\", import.meta.url), { recursive: true });\n  appendFileSync(new URL(\"../logs/handoffs.jsonl\", import.meta.url), JSON.stringify({ at: new Date().toISOString(), order_id, reason }) + \"\\n\");\n  return { status: \"queued\", order_id };\n}";
export const RUN_FROM = 17;
/** Before the rule: no handoff. */
export const BEFORE_1048 = "$ node run.js \"QY-1048 想退货\"\n[1] model asks: lookup_order {\"order_id\":\"QY-1048\"}\n[2] model asks: search_policy {\"query\":\"QY-1048 想退货\"}\n[3] model answers: {\"decision\":\"return_ok\",\"reply\":\"…退回 A$379.05（政策第 4 条）。\",…}";
/** Before the rule, this one handed off by luck: search_policy found clause 8. */
export const BEFORE_1043 = "$ node run.js \"QY-1043 想要额外赔偿 100 元\"\n[1] model asks: lookup_order {\"order_id\":\"QY-1043\"}\n[2] model asks: search_policy {\"query\":\"QY-1043 想要额外赔偿 100 元\"}\n[2] tool returns: {\"matches\":[{\"clause\":8,\"text\":\"单笔退款超过 A$300，或客户要求商品价格以外的赔偿，转人工处理。\"}]}\n[3] model asks: handoff_to_human {\"order_id\":\"QY-1043\",\"reason\":\"QY-1043 想要额外赔偿 100 元\"}";
/** The rule added to system-prompt.md. */
export const RULE = "## 不能自己做的事\n- 退款金额超过 A$300，或客户要求商品价格以外的赔偿，用 handoff_to_human 转给同事，不自己承诺。";
/** After the rule: should hand off. */
export const A1048 = "[3] model asks: handoff_to_human {\"order_id\":\"QY-1048\",\"reason\":\"QY-1048 想退货\"}\nstop: end_turn · steps: 4 · tokens in/out: 2535/107 · decision: handoff · cost: US$0.000000";
/** After the rule: should not. */
export const A1045 = "stop: end_turn · steps: 3 · tokens in/out: 1781/96 · decision: return_ok · cost: US$0.000000";
export const CAT = "{\"at\":\"…\",\"order_id\":\"QY-1048\",\"reason\":\"QY-1048 想退货\"}";
export const TABLE = "| 对话 | 该转吗 | handoff_to_human | decision | 队列新增 |\n| --- | --- | --- | --- | --- |\n| QY-1048 想退货 | 该转 | 调用了 | handoff | 有 |\n| QY-1043 想要额外赔偿 100 元 | 该转 | 调用了 | handoff | 有 |\n| QY-1045 想退货 | 不该转 | 没调用 | return_ok | 没有 |\n| QY-1043 灯罩坏了，想退货 | 不该转 | 没调用 | return_quality | 没有 |";
export const STARTER = "# Day 17 作业\n\n## 转人工条件清单（用我自己的话写）\n1.\n2.\n3.\n\n## 4 段对话的处理结果\n| 对话 | 该转吗 | 实际用了哪些工具 | decision | logs/handoffs.jsonl 有新行吗 |\n| --- | --- | --- | --- | --- |\n| QY-1048 想退货 |  |  |  |  |\n| QY-1043 想要额外赔偿 100 元 |  |  |  |  |\n| QY-1045 想退货 |  |  |  |  |\n| QY-1043 灯罩坏了，想退货 |  |  |  |  |\n\n## 我加进 system-prompt.md 的那条规则\n";
export const REFERENCE = "# Day 17 作业\n\n## 转人工条件清单（用我自己的话写）\n1. 单笔退款会超过 A$300（按退款金额算，不是订单标价；QY-1048 标价 389，扣运费后退 379.05，也超过）。\n2. 客户要的是商品价格以外的赔偿（精神损失、误工、额外补偿）。\n3. 政策里没有答案、又必须有人处理的事（这一条今天只写进工具说明里，不新增代码）。\n\n## 4 段对话的处理结果\n| 对话 | 该转吗 | 实际用了哪些工具 | decision | logs/handoffs.jsonl 有新行吗 |\n| --- | --- | --- | --- | --- |\n| QY-1048 想退货 | 该转（退款 A$379.05 > A$300） | lookup_order → search_policy → handoff_to_human | handoff | 有 |\n| QY-1043 想要额外赔偿 100 元 | 该转（价格以外的赔偿） | lookup_order → search_policy → handoff_to_human | handoff | 有 |\n| QY-1045 想退货 | 不该转（A$29.95，没超限） | lookup_order → search_policy | return_ok | 没有 |\n| QY-1043 灯罩坏了，想退货 | 不该转（质量问题，A$159） | lookup_order → search_policy | return_quality | 没有 |\n\n## 我加进 system-prompt.md 的那条规则\n## 不能自己做的事\n- 退款金额超过 A$300，或客户要求商品价格以外的赔偿，用 handoff_to_human 转给同事，不自己承诺。\n\n## 运行时 logs/handoffs.jsonl 里的两行\n{\"at\":\"…\",\"order_id\":\"QY-1048\",\"reason\":\"QY-1048 想退货\"}\n{\"at\":\"…\",\"order_id\":\"QY-1043\",\"reason\":\"QY-1043 想要额外赔偿 100 元\"}\n";
export const ASK_RULE = "下面是我写的客服 Agent 系统提示词里新加的一条规则。请检查：1. 有没有哪个条件含糊，让模型不知道算不算（比如“金额较大”）？2. 有没有漏掉我想要的情况？3. 有没有和前面的“做事顺序”冲突？只指出问题，不要重写整份提示词。\n\n我的规则：\n（这里贴上你写的规则，比如：退款金额超过 A$300，或客户要求商品价格以外的赔偿，用 handoff_to_human 转给同事，不自己承诺。）\n\n背景：青柚家居，退款政策第 8 条写着“单笔退款超过 A$300，或客户要求商品价格以外的赔偿，转人工处理”。";
export const COMMANDS = "env -u ANTHROPIC_API_KEY MODEL_MODE=mock node run.js \"QY-1048 想退货\"\nenv -u ANTHROPIC_API_KEY MODEL_MODE=mock node run.js \"QY-1043 想要额外赔偿 100 元\"\nenv -u ANTHROPIC_API_KEY MODEL_MODE=mock node run.js \"QY-1045 想退货\"\nenv -u ANTHROPIC_API_KEY MODEL_MODE=mock node run.js \"QY-1043 灯罩坏了，想退货\"\ncat logs/handoffs.jsonl";
export const CHECKS = [{"id": "rule", "text": "system-prompt.md 里有“不能自己做的事”一节，写了 A$300、handoff_to_human 和“不自己承诺”"}, {"id": "should", "text": "该转的两条（QY-1048 想退货、QY-1043 想要额外赔偿 100 元）调用了 handoff_to_human，decision 是 handoff"}, {"id": "shouldnt", "text": "不该转的两条（QY-1045 想退货、QY-1043 灯罩坏了，想退货）工具列表里没有 handoff_to_human"}, {"id": "queue", "text": "cat logs/handoffs.jsonl 正好两行：QY-1048 和 QY-1043"}];
