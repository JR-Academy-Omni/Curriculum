// Day 1 material, from ccdv-f-cert-pack/thirty-days/day-01.md. Weights: CCDV-F exam guide v1.1.

export type Domain = { id: number; en: string; zh: string; short: string; weight: number; about: string; ask: string; sees: string; old?: number };

/** `old`: the weight the v1.0 guide gave it (3.1% and 2.6%), which older study guides still quote. */
export const DOMAINS: Domain[] = [
  { id: 1, en: "Agents and Workflows", zh: "Agent 与工作流", short: "Agents", weight: 17, about: "循环怎么转，什么时候该停", ask: "你写过会自己调工具的循环吗？做到哪一步？", sees: "一段 trace：同一个工具被反复调用，没有人喊停" },
  { id: 2, en: "Applications and Integration", zh: "应用与集成", short: "Integration", weight: 20, about: "把 Claude 接进真实产品，全卷最重", ask: "你把 Claude 接进过什么产品？哪里没处理好？", sees: "一次断流的日志，一段不分错误类型的重试代码" },
  { id: 3, en: "Claude Code", zh: "Claude Code", short: "Claude Code", weight: 8, about: "配置、权限、怎么用在团队里", ask: "你用 Claude Code 干过什么活？配过权限吗？", old: 3.1, sees: "一份 settings.json，权限放得太宽或太窄" },
  { id: 4, en: "Eval, Testing, and Debugging", zh: "评估、测试与调试", short: "Eval", weight: 10, about: "怎么知道它变好了，坏了怎么查", ask: "你怎么证明过一次改动真的变好了？", old: 2.6, sees: "几条失败的输出，要你判断问题出在哪一层" },
  { id: 5, en: "Model Selection and Optimization", zh: "模型选择与优化", short: "Model", weight: 12, about: "选哪个模型，怎么更快更省", ask: "你为了省钱或提速，换过什么、改过什么？", sees: "一组 usage 数据：缓存命中是 0，成本大头在哪" },
  { id: 6, en: "Prompt and Context Engineering", zh: "Prompt 与上下文", short: "Prompt", weight: 15, about: "给它看什么，怎么说清楚", ask: "你改过哪一段 prompt，结果差很多？", sees: "一段效果变差的 prompt，和评估里失败的用例" },
  { id: 7, en: "Security and Safety", zh: "安全", short: "Security", weight: 8, about: "防注入、管权限、守住密钥", ask: "你拦过什么危险的输入或操作？", sees: "一个会读外部网页的 agent，权限一路开到底" },
  { id: 8, en: "Tools and MCP", zh: "工具与 MCP", short: "Tools · MCP", weight: 10, about: "工具怎么写，Claude 才会用对", ask: "你给 Claude 写过什么工具，或接过什么 MCP？", sees: "两个名字相近的工具，Claude 总是调错" }
];

type Row = { text: string; key?: boolean };

/** The four kinds of evidence the exam hands you. Field names are the real ones. */
export const MATERIALS: { id: string; tab: string; symptom: string; code: Row[] }[] = [
  { id: "trace", tab: "trace", symptom: "agent 停不下来", code: [
    { text: "tool_use     search_orders" }, { text: "tool_result  []" },
    { text: "tool_use     search_orders", key: true }, { text: "tool_result  []", key: true }
  ] },
  { id: "error", tab: "报错", symptom: "请求一发出去就被退回", code: [
    { text: "HTTP 400" }, { text: "type: invalid_request_error", key: true }, { text: "This model does not support" , key: true }, { text: "assistant message prefill." , key: true }
  ] },
  { id: "usage", tab: "用量", symptom: "开了缓存，账单没降", code: [
    { text: "input_tokens                 9840" }, { text: "cache_creation_input_tokens  0", key: true }, { text: "cache_read_input_tokens      0", key: true }, { text: "output_tokens                312" }
  ] },
  { id: "settings", tab: "配置", symptom: "它读了不该读的文件", code: [
    { text: "\"permissions\": {" }, { text: "  \"allow\": [\"Read\"],", key: true }, { text: "  \"deny\": []", key: true }, { text: "}" }
  ] }
];

/** Xiaolin's sheet (a made-up engineer the teacher fills in for); an empty string is a row left blank. */
export const TEACHER_ROWS = [
  "给客服机器人写过查订单的调用循环",
  "接过流式回答，没认真处理过断流",
  "天天用，权限模式没搞明白",
  "",
  "为了省钱，把简单问题换到小一点的模型",
  "重写过一次客服的 system prompt",
  "",
  "写过两个查数据库的工具"
];
/** Indexes of the three weakest: Claude Code, Eval, Security. */
export const TEACHER_WEAK = [2, 3, 6];
