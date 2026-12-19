// Day 2 facts: cca-f-cert-pack/thirty-days/day-02.md and Claude docs "Stop reasons and fallback".

/** The refund conversation, one tap per entry. `node` is where the loop is. */
export const WALK = [
  { node: 0, round: 1, signal: "", say: "把客户的话发给模型", log: null },
  { node: 1, round: 1, signal: "tool_use", say: "模型想调工具，还没完", log: null },
  { node: 2, round: 1, signal: "tool_use", say: "执行工具，结果追加回对话", log: "查订单" },
  { node: 1, round: 2, signal: "tool_use", say: "带着结果再发一次，它还要调工具", log: null },
  { node: 2, round: 2, signal: "tool_use", say: "执行工具，结果追加回对话", log: "查退款资格" },
  { node: 1, round: 3, signal: "end_turn", say: "这次它自然说完了", log: null },
  { node: 3, round: 3, signal: "end_turn", say: "把答复交出去，循环结束", log: "可以退，我帮你办好了" }
] as const;

export const VALUES = [
  { id: "tool_use", mean: "模型想调工具", todo: "执行工具，结果追加回对话，再发下一轮。", drive: true },
  { id: "end_turn", mean: "模型自然说完了", todo: "把答复交出去，循环结束。", drive: true },
  { id: "max_tokens", mean: "撞到 token 上限，回答被截断", todo: "半截话不能当结果交出去，要单独处理。" },
  { id: "stop_sequence", mean: "命中你自己设的停止串", todo: "按你当初设它的用意来处理。" },
  { id: "pause_turn", mean: "服务端工具的循环到了迭代上限", todo: "还没做完，把对话接着发回去。" },
  { id: "refusal", mean: "模型拒绝回答", todo: "走拒答的路，别当成正常答复。" },
  { id: "model_context_window_exceeded", mean: "上下文窗口被填满了", todo: "回答可能不完整，要单独处理。" }
] as const;

export const MARKER_CASES = [
  { id: "ok", tab: "它记得写", reply: "退款已经办好了。TASK_COMPLETE", hit: "TASK_COMPLETE", result: "这次停对了", why: "可你只能指望它每次都记得。", tone: "ok" },
  { id: "forgot", tab: "它忘了写", reply: "退款已经办好了，祝你生活愉快。", hit: "", result: "停不下来", why: "活干完了，循环还在等那个词。", tone: "bad" },
  { id: "early", tab: "碰巧写出来", reply: "等订单查完，我会写上 TASK_COMPLETE。", hit: "TASK_COMPLETE", result: "提前停了", why: "订单还没查，循环已经收工。", tone: "bad" }
] as const;

/** The loop with the two faults the teacher points out. */
export const BAD_LOOP = [
  { code: "每一轮：发请求，拿到响应", fault: null },
  { code: "content[0] 是 text  →  返回这段文字", fault: { at: 1, name: "只看第一个块", text: "模型先说一句再调工具，这一轮就被当成结束。" } },
  { code: "content[0] 是 tool_use  →  执行，下一轮", fault: null },
  { code: "超过 15 轮  →  强制退出", fault: { at: 2, name: "上限成了唯一的出口", text: "上限本身不算错，错在整段代码全靠它撑着。" } }
] as const;

export const GOOD_LOOP = [
  { signal: "每一轮", act: "发请求，只读 stop_reason", tone: "start" },
  { signal: "tool_use", act: "执行所有工具，追加结果，下一轮", tone: "go" },
  { signal: "end_turn", act: "交出答复，结束", tone: "end" },
  { signal: "其余的值", act: "单独处理，不直接交出去", tone: "other" },
  { signal: "跑满 15 轮", act: "记成异常，去查为什么", tone: "net" }
] as const;

/** The learner's loop: which lines are wrong. */
export const FAULTY = [
  { id: "send", code: "发请求，拿到响应" },
  { id: "marker", code: "在文本里搜“DONE”，搜到就返回", fault: true },
  { id: "tool", code: "有工具调用，就执行" },
  { id: "append", code: "把工具结果追加回对话" },
  { id: "cap", code: "跑满 25 轮，当正常结果返回", fault: true }
] as const;

export const SIGNALS = [
  { id: "tool", name: "tool_use", answer: "run" },
  { id: "end", name: "end_turn", answer: "finish" },
  { id: "other", name: "其余五个值", answer: "branch" },
  { id: "cap", name: "跑满 25 轮", answer: "alarm" }
] as const;
export const ACTIONS = [
  { id: "finish", text: "交出答复，结束" },
  { id: "alarm", text: "停下，记成异常去查" },
  { id: "run", text: "执行工具，追加结果，下一轮" },
  { id: "branch", text: "单独处理，不当正常结果" }
] as const;

export const PITS = [
  { wrong: "看到文字，就是做完了", short: "老习惯", right: "只看 stop_reason", why: "到了 agent 里，文字和工具调用放在一起是常态。" },
  { wrong: "老是提前退出？把上限加大", short: "方向反了", right: "去修终止判断", why: "“提前”查判断。“停不下来”，才看上限和 tool_choice。" },
  { wrong: "tool_choice 能管什么时候停", short: "用错开关", right: "它只管这一轮", why: "它决定这一轮怎么调工具，不决定整个 agent 什么时候收工。" }
] as const;

export const LINKS = [
  { kind: "官方文档", title: "How tool use works", why: "看 The agentic loop 那一节，讲的就是今天这个循环", time: "10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works" },
  { kind: "官方文档", title: "Stop reasons and fallback", why: "七个值一张表看完，做练习时放在旁边查", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
  { kind: "Notebook", title: "Customer Service Agent", why: "看 Step 4，找出哪一行决定继续，哪一行决定停", time: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb" }
];
