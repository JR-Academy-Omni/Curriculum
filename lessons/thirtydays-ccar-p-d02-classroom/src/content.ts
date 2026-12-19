import type { ExamItem } from "./components/play";

// Day 2 materials. Both traces are practice material written by JR Academy.

export type Kind = "user" | "call" | "result" | "say";
export type TraceStep = { kind: Kind; text: string; ask: string; seen: string };

/** The headphone return, read together (12 steps). */
export const HEADPHONES: TraceStep[] = [
  { kind: "user", text: "我上周买的耳机还没到，能退吗？", ask: "用户在问", seen: "第一句话，前面什么都没有" },
  { kind: "call", text: "lookup_orders  user_id=u_2071", ask: "在请求工具", seen: "没有，订单还没查过" },
  { kind: "result", text: "3 笔订单，一共 86 行：耳机、充电线……", ask: "结果送回来了", seen: "没有，第一次拿到" },
  { kind: "call", text: "track_package  order=A-118", ask: "在请求工具", seen: "没有，物流还没查过" },
  { kind: "result", text: "派送中，预计明天送达", ask: "结果送回来了", seen: "没有，第一次拿到" },
  { kind: "call", text: "lookup_orders  user_id=u_2071", ask: "在请求工具", seen: "有！第 3 步就拿到了" },
  { kind: "result", text: "3 笔订单，一共 86 行：耳机、充电线……", ask: "结果送回来了", seen: "有，和第 3 步一模一样" },
  { kind: "say", text: "包裹明天就到，建议先等等。还想退的话告诉我。", ask: "在给回答，end_turn", seen: "用的是第 5 步的物流" },
  { kind: "user", text: "好的，那我等等。", ask: "用户在回话", seen: "接着第 8 步" },
  { kind: "say", text: "好，有事随时找我。", ask: "在给回答，end_turn", seen: "不用再查什么" },
  { kind: "user", text: "谢谢！", ask: "用户在道谢", seen: "接着第 10 步" },
  { kind: "say", text: "不客气，祝你收货顺利。", ask: "在给回答，end_turn", seen: "不用再查什么" }
];
export const WHO: Record<Kind, string> = { user: "用户", call: "Claude", result: "你的代码", say: "Claude" };
/** Where the demo's playhead stops for each narration segment. */
export const DEMO_AT = [4, 5, 6, 6, 6, 6, 8];

export type Label = "想" | "调" | "回";
export const LABELS: Label[] = ["想", "调", "回"];

/** The flight change the learner labels (12 steps). Step 5 has no stop reason on purpose: read the next line. */
export const FLIGHT: { label: Label; text: string; stop?: string; userBefore?: string }[] = [
  { label: "调", text: "get_booking  ref=K7Q2LM", stop: "tool_use", userBefore: "帮我把 22 日布里斯班飞悉尼的机票，改到 23 日上午。" },
  { label: "回", text: "{\"ref\":\"K7Q2LM\",\"pax\":[…],\"seg\":[{\"from\":\"BNE\",\"to\":\"SYD\",\"rules\":[…42 条…]}]}" },
  { label: "调", text: "search_flights  BNE→SYD  12-23  上午", stop: "tool_use" },
  { label: "回", text: "3 班：07:10、09:05、11:30" },
  { label: "调", text: "get_change_fee  ref=K7Q2LM" },
  { label: "回", text: "改签费 60 澳元" },
  { label: "调", text: "get_booking  ref=K7Q2LM", stop: "tool_use" },
  { label: "回", text: "{\"ref\":\"K7Q2LM\",\"pax\":[…],\"seg\":[{\"from\":\"BNE\",\"to\":\"SYD\",\"rules\":[…42 条…]}]}" },
  { label: "想", text: "23 日上午有三班，改签费 60 澳元，你要哪一班？", stop: "end_turn" },
  { label: "调", text: "change_booking  ref=K7Q2LM  09:05", stop: "tool_use", userBefore: "09:05 那班。" },
  { label: "回", text: "已改签" },
  { label: "想", text: "改好了，23 日 09:05 起飞。" }
];

export const FLIGHT_QUESTIONS = [
  { id: "extra", text: "哪一步是多余的？", options: ["第 3 步", "第 5 步", "第 7 步", "第 10 步"], answer: 2 },
  { id: "cause", text: "为什么会多出来？", options: ["返回太长，关键字段被埋了", "模型比较笨"], answer: 0 },
  { id: "stop", text: "第 12 步为什么停？", options: ["tool_use，等工具", "end_turn，说完了"], answer: 1 }
] as const;

export const EXAM_ITEMS: ExamItem[] = [
  {
    id: "q1",
    question: "In an agent trace, Claude's response has a stop reason of tool_use with a request to call lookup_order. What has happened at this point?",
    questionZh: "trace 里，Claude 的回复停止原因是 tool_use，请求调用 lookup_order。这时发生了什么？",
    options: [
      { label: "The order has already been retrieved by Claude.", labelZh: "Claude 已经把订单查回来了。" },
      { label: "Claude has requested the tool call; the application must execute it and return a tool result.", labelZh: "Claude 请求了调用，要由应用去执行，再返回工具结果。" },
      { label: "The conversation has ended.", labelZh: "对话结束了。" },
      { label: "The tool call failed and Claude is retrying.", labelZh: "工具调用失败，Claude 正在重试。" }
    ],
    answer: 1,
    explanation: "tool_use 是模型在请求，执行在你的代码里。结果发回去以后，模型才看得到。"
  },
  {
    id: "q2",
    question: "An agent calls the same lookup tool twice with identical arguments, even though the first result is already in context. Which cause is most likely?",
    questionZh: "第一次的结果已经在上下文里，agent 却用同样的参数又查了一次。最可能的原因是什么？",
    options: [
      { label: "The model is designed to double-check every tool result.", labelZh: "模型天生会把每个工具结果复查一遍。" },
      { label: "The context window was reset between the two calls.", labelZh: "两次调用之间，上下文被清空了。" },
      { label: "The first result was long and unstructured, or the tool description did not make clear what it contains.", labelZh: "第一次的结果又长又乱，或者工具描述没说清里面有什么。" },
      { label: "The tool returned an error the first time.", labelZh: "第一次工具报错了。" }
    ],
    answer: 2,
    explanation: "东西就在上下文里，它却没认出来。把返回格式理清楚、描述写明白，比在 prompt 里叮嘱管用。"
  },
  {
    id: "q3",
    question: "Why might an orchestrator hand a long, noisy research task to a subagent?",
    questionZh: "为什么主 agent 会把又长又乱的调研活交给 subagent？",
    options: [
      { label: "The subagent works in its own context and returns only the conclusion, keeping the orchestrator's context clean.", labelZh: "subagent 在自己的上下文里干活，只交回结论，主 agent 的上下文保持干净。" },
      { label: "Subagents can execute tools directly without the application.", labelZh: "subagent 不用经过应用就能直接执行工具。" },
      { label: "Subagents never consume tokens.", labelZh: "subagent 不消耗 token。" },
      { label: "Subagents are required for any tool use.", labelZh: "只要用工具，就必须有 subagent。" }
    ],
    answer: 0,
    explanation: "脏活在它自己的桌子上干完，只把结论交回来，主 agent 的桌子就不会堆满。"
  }
];
export const EXAM_HINTS: Record<string, string> = {
  q1: "想想刚才那个圈。停在 tool_use 的时候，轮到谁干活？",
  q2: "第一次的结果就在那儿。它为什么没认出来？",
  q3: "想想那张桌子。subagent 用的是谁的桌子？"
};
