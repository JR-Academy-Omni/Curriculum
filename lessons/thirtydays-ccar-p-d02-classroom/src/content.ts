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
export const DEMO_AT = [1, 5, 6, 12, 6];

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
    question: "An agent loop stops because the application's own step limit was reached. Claude's last stop reason in that loop was tool_use. How should this be read?",
    questionZh: "agent 循环是因为应用自己设的步数上限才停的，Claude 最后一条的停止原因是 tool_use。该怎么理解？",
    options: [
      { label: "Claude refused the request.", labelZh: "Claude 拒绝了这个请求。" },
      { label: "The context window overflowed.", labelZh: "上下文窗口溢出了。" },
      { label: "The task is complete, because the loop ended.", labelZh: "循环结束了，说明任务完成了。" },
      { label: "The application stopped the loop; Claude was still waiting for a tool result.", labelZh: "是应用叫停了循环，Claude 还在等工具结果。" }
    ],
    answer: 3,
    explanation: "停止原因 tool_use 说明 Claude 还在等工具结果，任务没做完。循环是你的代码掐断的，不是 Claude 自己结束的。"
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
  q1: "步数上限是谁设的？Claude 最后一条的停止原因，说明它做完了吗？",
  q2: "第一次的结果就在那儿。它为什么没认出来？",
  q3: "想想那张桌子。subagent 用的是谁的桌子？"
};

/* ───────────── pages added in the full version (all on the headphone case) ───────────── */

/** 2 · What one request carries. */
export const REQUEST_TABS = [
  { key: "system", name: "system prompt", note: "规则和角色", body: ["你是耳机店的客服。", "退货要先查订单，再查物流，按退货政策办。"] },
  { key: "history", name: "对话历史", note: "到目前为止的对话", body: ["用户：我上周买的耳机还没到，能退吗？"] },
  { key: "tools", name: "工具清单", note: "名字、说明、参数格式", body: ["lookup_orders　说明：查询数据　参数：user_id", "track_package　说明：查询数据　参数：order"] }
];
/** The reply that asks for the order tool. */
export const REPLY_ROWS: [string, string][] = [["id", "toolu_01…"], ["name", "lookup_orders"], ["input", "user_id = u_2071"]];

/** 5 · What Claude gets with and without the history. */
export const MEMORY_FULL: { kind: Kind; who: string; text: string }[] = [
  { kind: "say", who: "system", text: "你是耳机店的客服，退货要先查订单……" },
  { kind: "user", who: "用户", text: "我上周买的耳机还没到，能退吗？" },
  { kind: "call", who: "Claude", text: "请求订单工具  user_id=u_2071" },
  { kind: "result", who: "你的代码", text: "订单结果：3 笔订单，86 行" }
];
export const MEMORY_REPLY = {
  full: "收到，3 笔订单。耳机是 A-118，我接着去查它的物流。",
  bare: "这份订单数据是做什么用的？请问你想让我帮你做什么？"
};

/** 6 · A reply cut off by the output cap. 0.6 characters per cap unit is only a drawing scale. */
export const CUT_TEXT = "退货分三步。第一步，在订单页点“申请退货”。第二步，选好退货原因。第三步，把耳机寄回，收到后三个工作日内退款。";
export const CUT_SCALE = 0.6;
export const CUT_PART = "退货分三步。第一步，在订单页点“申请退货”。第二步，";
export const STOP_CHIPS = [
  { name: "end_turn", what: "话说完了", todo: "把回复交给用户" },
  { name: "tool_use", what: "在等工具", todo: "去执行工具，把 tool_result 发回去" },
  { name: "max_tokens", what: "被截断了", todo: "调大上限，或让它接着写，别当成做完" },
  { name: "步数上限", what: "你的代码叫停", todo: "任务可能没做完，别当成做完" }
];

/** 8 · The refund that was requested once and executed twice. */
export type Lane = "claude" | "code" | "pay";
export const LANE_NAME: Record<Lane, string> = { claude: "Claude", code: "你的代码", pay: "支付系统" };
export const REFUND_STEPS: { lane: Lane; text: string }[] = [
  { lane: "claude", text: "请求：给订单 A-118 退款" },
  { lane: "code", text: "把退款请求发给支付系统" },
  { lane: "pay", text: "退款成功，回复在路上丢了" },
  { lane: "code", text: "等了 10 秒没回音，自动重试一次" },
  { lane: "pay", text: "收到第二次请求，又退了一笔" },
  { lane: "code", text: "只送回一条 tool_result：已退款" }
];
export const REFUND_SPOKEN = [2, 5, 6, 6];

/** 9 · The order tool's description, sentence by sentence. */
export const DOC_LINES = [
  { line: "查某个用户的全部订单，返回订单号、商品和下单时间。", stops: "不知道能拿到什么", why: "返回里有什么写明白了，Claude 拿到结果就敢直接用。" },
  { line: "一次返回所有订单，不分页。", stops: "怀疑还有下一页", why: "知道已经拿全了，就不会为了确认再查一遍，第 6 步的重复查询可能就是这么来的。" },
  { line: "用户问买过什么、哪天下的单时用。", stops: "该用的时候想不到它", why: "使用时机写明白，用户一问买过什么，它就知道该找这个工具。" },
  { line: "问包裹到哪儿了，用物流工具，别用这个。", stops: "在相近的工具之间选错", why: "两个工具各管一摊，用户问物流，就不会误选订单工具。" },
  { line: "用户编号是 u 开头的字符串，不是邮箱。", stops: "把参数填错", why: "格式写明白，就不会把邮箱填进去，被你的代码拒绝后白转一圈。" }
];

/** 10 · What sits on the table in the headphone trace (sizes are assumed, round numbers). */
export const DESK_PAPERS = [
  { text: "规则和角色", slim: "规则和角色", n: 1200 },
  { text: "工具清单", slim: "工具清单", n: 400 },
  { text: "用户：耳机还没到", slim: "用户：耳机还没到", n: 30 },
  { text: "订单结果 86 行", slim: "订单：A-118 一行", n: 3000 },
  { text: "物流结果", slim: "物流结果", n: 150 },
  { text: "订单结果 86 行", slim: "订单：A-118 一行", n: 3000 },
  { text: "Claude：明天就到", slim: "Claude：明天就到", n: 80 },
  { text: "用户：好的，谢谢", slim: "用户：好的，谢谢", n: 40 }
];
export const DESK_SLIM_N = 100;
export const DESK_SPOKEN = [0, 3, 5, 6, 8, 8];

/** 11 · Letting a subagent run the lookups. */
export const SUB_BASE = 1630;
export const SUB_SELF_ADDS = 3150;
export const SUB_SUMMARY_ADDS = 100;

/** 14 · Two reasons for the repeated lookup. */
export const CAUSES = [
  {
    name: "原因一：结果被埋住了",
    rows: ["1　A-102　键盘　已签收", "……", "71　A-118　耳机　派送中", "……", "86　A-121　充电线　已签收"],
    hit: 2,
    doc: "一次返回这个用户的全部订单。",
    judge: "结果又长又乱，关键行淹没在 86 行里；说明书是清楚的。",
    fix: "改工具的返回：只给需要的字段，订单号和状态放最前面，或加参数先筛一遍。",
    patch: "在 prompt 里加一句别重复调用：下次返回照旧 86 行，关键行照旧找不到，只是它不敢再查了。"
  },
  {
    name: "原因二：拿不准是不是全部",
    rows: ["A-102　键盘　已签收", "A-118　耳机　派送中", "A-121　充电线　已签收"],
    hit: 1,
    doc: "查询数据。",
    judge: "结果很短很清楚，可说明书没说一次返回全部订单。",
    fix: "改说明书：写明一次返回全部订单，不分页。",
    patch: "在 prompt 里加一句别重复调用：它还是拿不准有没有拿全，只是被你拦住，不敢再确认了。"
  }
];

/** 15 · Reading backwards, the two ways it can go. */
export const BACK_PATHS = [
  {
    name: "信息是对的",
    steps: [
      { head: "① 最后哪里不对？", text: "第 8 步，Claude 说包裹已经送到了。" },
      { head: "② 第一次不对劲的一步", text: "就是第 8 步。" },
      { head: "③ 它拿到的信息对吗？", text: "第 5 步给它的是：派送中，预计明天送达。信息没错。" }
    ],
    verdict: "信息对，它读错了：才去看 prompt 和模型。"
  },
  {
    name: "信息就错了",
    steps: [
      { head: "① 最后哪里不对？", text: "第 8 步，Claude 说已签收，用户说根本没收到。" },
      { head: "② 第一次不对劲的一步", text: "第 5 步：物流工具返回的是订单 A-117，已签收。" },
      { head: "③ 它拿到的信息对吗？", text: "不对。给它的就是另一笔订单的状态。" }
    ],
    verdict: "信息就错了：去查工具、检索和你的代码，改 prompt 没用。"
  }
];

/** 16 · Who said it. */
export const BLAME_LINES: { text: string; who: "user" | "claude" | "code" }[] = [
  { text: "我上周买的耳机还没到，能退吗？", who: "user" },
  { text: "请求物流工具  order=A-118", who: "claude" },
  { text: "订单 A-117，已签收", who: "code" },
  { text: "您的包裹已经签收了。", who: "claude" }
];
