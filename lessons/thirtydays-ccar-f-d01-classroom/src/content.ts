// Day 1 facts. Exam numbers: CLAUDE_CERT_FAMILY.md; day titles: cca-f-cert-pack/thirty-days/outline.md.

/** The 30 days: title and the block it belongs to. */
export const BLOCKS = [
  { id: "start", name: "考试和报名", from: 1, to: 1 },
  { id: "d1", name: "第一域", from: 2, to: 7 },
  { id: "d2", name: "第二域", from: 8, to: 11 },
  { id: "d3", name: "第三域", from: 12, to: 15 },
  { id: "d4", name: "第四域", from: 16, to: 20 },
  { id: "d5", name: "第五域", from: 21, to: 23 },
  { id: "scene", name: "场景题", from: 24, to: 25 },
  { id: "mock", name: "模考和冲刺", from: 26, to: 30 }
] as const;
export const blockOf = (day: number) => BLOCKS.find((block) => day >= block.from && day <= block.to)!;

export const DAYS = [
  "这张证考什么、怎么报上名", "Agentic loop：一个循环，一个信号", "单 agent 还是多 agent", "派 subagent：上下文要显式交给它",
  "多步流程：哪些步骤必须强制", "Hook：确定性拦截", "拆任务，管会话", "工具描述：模型靠它选工具", "工具报错：让 agent 知道下一步怎么办",
  "工具怎么分给 agent", "接 MCP server，选对内置工具", "CLAUDE.md 层级", "自定义命令、skill 和按路径生效的规则", "先出计划还是直接改",
  "把 Claude Code 放进 CI/CD", "写明判据，误报才会降", "Few-shot：用例子教一致", "结构化输出：保证格式", "校验、重试，和批量处理", "多实例、多轮 review",
  "上下文是预算", "什么时候交给人，人怎么复审", "出错怎么传，信息从哪来", "场景题怎么做：四步法", "六个场景走一遍", "模考 A", "模考 A 复盘",
  "模考 B", "约考和考前 48 小时", "考场上的 120 分钟"
];

export const DOMAINS = [
  { id: "d1", weight: 27, name: "Agentic Architecture & Orchestration", zh: "搭 agent 的骨架" },
  { id: "d2", weight: 18, name: "Tool Design & MCP Integration", zh: "设计工具，接 MCP" },
  { id: "d3", weight: 20, name: "Claude Code Configuration & Workflows", zh: "配好 Claude Code" },
  { id: "d4", weight: 20, name: "Prompt Engineering & Structured Output", zh: "写 prompt，管输出格式" },
  { id: "d5", weight: 15, name: "Context Management & Reliability", zh: "管上下文，管可靠性" }
] as const;

export const SCENES = [
  { id: "support", name: "客服工单处理 agent", icon: "M8 34v-8a16 16 0 0 1 32 0v8M8 32h6v10H8zM34 32h6v10h-6zM40 42c0 4-6 5-12 5" },
  { id: "code", name: "用 Claude Code 写代码", icon: "M16 14 6 24l10 10M32 14l10 10-10 10M27 10l-6 28" },
  { id: "research", name: "多 agent 研究系统", icon: "M24 16a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM10 42a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM38 42a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM21 15l-8 17M27 15l8 17M15 37h18" },
  { id: "devtools", name: "开发者生产力工具", icon: "M30 8a10 10 0 0 0-9 14L7 36l5 5 14-14a10 10 0 0 0 13-13l-6 6-6-2-2-6z" },
  { id: "ci", name: "Claude Code 接进 CI/CD", icon: "M8 24a16 16 0 0 1 27-11l5 5M40 8v10H30M40 24a16 16 0 0 1-27 11l-5-5M8 40V30h10" },
  { id: "extract", name: "结构化数据抽取", icon: "M10 6h18l10 10v26H10zM28 6v10h10M17 24h14M17 31h14M17 38h8" }
] as const;

export const MAILBOXES = [
  { id: "gmail", text: "you@gmail.com", ok: false },
  { id: "qq", text: "you@qq.com", ok: false },
  { id: "163", text: "you@163.com", ok: false },
  { id: "outlook", text: "you@outlook.com", ok: false },
  { id: "company", text: "伙伴公司的邮箱", ok: true },
  { id: "jr", text: "匠人给你开的邮箱", ok: true }
] as const;

export const PATH = [
  { where: "Partner Academy", title: "读完两份文件", text: "考试指南和考试政策，先读完再往下点。" },
  { where: "Partner Academy", title: "点 Register", text: "看清名字：Claude Certified Architect – Foundations，别报成另一门。" },
  { where: "Partner Academy", title: "Continue to Pearson", text: "这一下点完，你就到了 Pearson 那边。" },
  { where: "Pearson", title: "选地点和时间", text: "线上监考，或者去考场。日期和时间也在这里选。" },
  { where: "Pearson", title: "你本人付考试费", text: "不在课程包价里，金额以结账页面为准。匠人不能替你买。" }
] as const;

/** The name on the ID, and three ways someone may type it when registering. */
export const ID_NAME = "CHEN JIAYI";
export const TYPED = [
  { text: "JIAYI CHEN", note: "顺序反了。证件上姓在前，你也要姓在前。" },
  { text: "CHEN JIAYE", note: "最后一个字母错了。只差一个，也是对不上。" },
  { text: "CHEN JIAYI", note: "一个字母不差，这样才对得上。" }
] as const;

export const PITS = [
  { wrong: "挑几个简单的场景准备就行", short: "押题", right: "六个都要熟", why: "四个是随机抽的。押错一个，四分之一的场景你没底。" },
  { wrong: "考过了，就一劳永逸", short: "忘了续证", right: "十二个月内回来续", why: "到期前续证免费、不监考。过期了，全价重考。" },
  { wrong: "等我学完三十天再报名", short: "拖着不报", right: "今天就把报名理清楚", why: "开通账号要时间。到时候一急，就会乱。" }
] as const;

export const LINKS = [
  { kind: "官方页面", title: "认证常见问题", why: "报名资格、公司域名邮箱、续证，都能对到原话", time: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
  { kind: "官方页面", title: "Pearson VUE 上的 Claude 考试页", why: "线上监考和考场的入口，先认个门", time: "5 分钟", url: "https://www.pearsonvue.com/us/en/anthropic.html" },
  { kind: "推荐观看", title: "How Claude Code Works", why: "Anthropic 官方 YouTube，讲的就是明天那个循环，选看", time: "2:50", url: "https://www.youtube.com/watch?v=6bs5b4FltCU", pick: true }
];
