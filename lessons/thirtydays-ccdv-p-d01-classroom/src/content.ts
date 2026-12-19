// The 25 exam objectives (ccdv-p-cert-pack/SYLLABUS_OFFICIAL.md) for the self-check board.

export type Mark = "lived" | "read" | "new";
export const STATES: { id: Mark; label: string }[] = [
  { id: "lived", label: "线上做过" }, { id: "read", label: "读过没做过" }, { id: "new", label: "没接触过" }
];
export const LIVED = "遇到 429 会按间隔重试，参数真调过两次，拿得出那份配置";
export const READ = "提示注入读过文章，红队演练还没真做过";

type Topic = { id: string; en: string; zh: string };
type Domain = { zh: string; weight: number; topics: Topic[] };
const domain = (no: number, zh: string, weight: number, topics: [string, string][]): Domain => ({ zh, weight, topics: topics.map(([en, name], i) => ({ id: `${no}.${i + 1}`, en, zh: name })) });

export const DOMAINS: Domain[] = [
  domain(1, "架构与编排", 17, [["Multi-Agent Orchestration", "多 agent 编排"], ["Durable Execution and State Management", "中断能续跑，状态管得住"], ["Architecture Selection at Scale", "规模大了，架构怎么选"], ["Context and Memory Architecture", "上下文和记忆怎么放"]]),
  domain(2, "集成与可靠性", 20, [["Reliability Engineering for Claude Services", "Claude 服务的可靠性工程"], ["Scale and Throughput Management", "扩容和吞吐管理"], ["Production MCP and Change Management", "生产环境的 MCP 和变更管理"], ["Retrieval and Knowledge Grounding at Scale", "大规模检索，回答有依据"]]),
  domain(3, "可观测与监控", 12, [["Telemetry and Instrumentation", "埋点和遥测"], ["Production Monitoring and Alerting", "线上监控和告警"], ["Trace Analysis at Scale", "大量 trace 怎么分析"]]),
  domain(4, "调试与事故响应", 10, [["Complex Failure Diagnosis", "复杂故障诊断"], ["Incident Response and Learning Loops", "事故响应和复盘改进"]]),
  domain(5, "评估与质量", 12, [["Evaluation System Design", "评估系统设计"], ["LLM-as-Judge Engineering", "让模型当评审"], ["Online Quality Measurement", "线上质量测量"]]),
  domain(6, "成本与延迟", 8, [["Cost Architecture at Scale", "规模化的成本架构"], ["Latency Engineering", "延迟优化"]]),
  domain(7, "护栏与安全", 11, [["Runtime Guardrail Systems", "运行时护栏"], ["Threat Defense and Adversarial Testing for Agentic Systems", "威胁防御和红队测试"], ["Identity, Secrets, and Audit at Scale", "身份、密钥和审计"]]),
  domain(8, "带一队编码 agent", 10, [["Parallel Agent Orchestration for Engineering Work", "多个 agent 并行干工程活"], ["Verification and AI Code Review Operations", "验证和 AI 代码评审"], ["Unattended and Event-Driven Agent Operations", "无人值守、事件触发的 agent"], ["Organization-Wide Coding Agent Configuration", "全组织的编码 agent 配置"]])
];
export const TOPIC_COUNT = DOMAINS.reduce((sum, d) => sum + d.topics.length, 0);

/** The two weakest domains: most "没接触过" first, then most "读过没做过", then the heavier exam weight. */
export function weakest(marks: Record<string, Mark>): Domain[] {
  const count = (d: Domain, mark: Mark) => d.topics.filter((t) => marks[t.id] === mark).length;
  return [...DOMAINS].sort((a, b) => count(b, "new") - count(a, "new") || count(b, "read") - count(a, "read") || b.weight - a.weight).slice(0, 2);
}
