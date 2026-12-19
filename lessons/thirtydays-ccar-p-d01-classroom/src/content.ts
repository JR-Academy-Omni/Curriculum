import type { ExamItem } from "./components/play";

// Facts: CLAUDE_CERT_FAMILY.md and ccar-p-cert-pack/SYLLABUS_OFFICIAL.md (Exam Guide v1.1).
// What each domain covers is our own wording; the questions are written by JR Academy.

export type DomainTone = "coral" | "sky" | "mint" | "sunshine" | "bubblegum" | "steel" | "cream";
export type Domain = { no: number; zh: string; short: string; en: string; weight: number; days: string; dayCount: number; tone: DomainTone; about: string; ask: string };

/** Heaviest first: the order of the bars and of the self-rating sheet. */
export const DOMAINS: Domain[] = [
  { no: 3, zh: "集成", short: "集成", en: "Integration", weight: 21, days: "Day 11–16", dayCount: 6, tone: "coral",
    about: "工具给多大权限、检索怎么选、超时和重试怎么扛。", ask: "看一份 agent 的工具配置，能说出哪几个权限给多了吗？" },
  { no: 1, zh: "方案设计与架构", short: "方案设计", en: "Solution Design and Architecture", weight: 18, days: "Day 3–6", dayCount: 4, tone: "sky",
    about: "哪些交给 Claude，哪些留给人；一张架构图，谁先撑不住。", ask: "能讲清一条流程里，哪一步必须留给人吗？" },
  { no: 4, zh: "评估、测试与优化", short: "评估优化", en: "Evaluation, Testing, and Optimization", weight: 17, days: "Day 17–20", dayCount: 4, tone: "mint",
    about: "怎么证明它变好了；从日志里找出真正的原因。", ask: "能说清两个配置，到底哪个更好吗？" },
  { no: 5, zh: "治理、安全与风险", short: "治理风险", en: "Governance, Safety, and Risk Management", weight: 16, days: "Day 21–24", dayCount: 4, tone: "sunshine",
    about: "护栏和人工审批放哪儿；合规要求怎么落到架构上。", ask: "能指出哪一步出手前，要有人点头吗？" },
  { no: 2, zh: "模型、提示与上下文", short: "模型提示", en: "Claude Models, Prompting, and Context Engineering", weight: 13, days: "Day 7–10", dayCount: 4, tone: "bubblegum",
    about: "选哪一档模型，提示哪里没写清，上下文怎么排。", ask: "能说清为什么选这一档模型吗？" },
  { no: 7, zh: "开发效率与运维落地", short: "团队落地", en: "Developer Productivity and Operational Enablement", weight: 8, days: "Day 26", dayCount: 1, tone: "steel",
    about: "把一个团队用顺的 Claude Code 做法，推给整个组织。", ask: "知道哪些设置该统一管、哪些留给团队吗？" },
  { no: 6, zh: "干系人沟通与生命周期", short: "沟通交付", en: "Stakeholder Communication and Lifecycle Management", weight: 7, days: "Day 25", dayCount: 1, tone: "cream",
    about: "需求里有没有做不到的承诺，交接包里缺了什么。", ask: "能从一份需求里挑出做不到的承诺吗？" }
];

/** The refund log of the worked question. */
export const REFUND_LOG = [
  { at: "10:02:11", text: "refund_payment  order=8841", note: "发出退款" },
  { at: "10:02:41", text: "timeout after 30s", note: "等不到回应", hot: true },
  { at: "10:02:41", text: "auto retry  refund_payment  order=8841", note: "系统自动重试", hot: true },
  { at: "10:02:43", text: "refund #1  completed", note: "第一次其实成功了" },
  { at: "10:02:44", text: "refund #2  completed", note: "又退了一次" }
];

export const CONTROLS = [
  { en: "Increase the tool call timeout", zh: "把超时时间调长", why: "网络照样会抖，只是晚一点出事。" },
  { en: "Limit retries to one attempt", zh: "把重试降到一次", why: "这次出事，就是重试了一次。" },
  { en: "Tell the model in the prompt not to refund twice", zh: "在 prompt 里叮嘱模型别重复退款", why: "重试发生在你的代码里，模型不知道有这回事。" },
  { en: "Add an idempotency key to the refund tool", zh: "给退款工具加幂等键", why: "同一个键只执行一次。重试多少回，钱只退一次。", right: true }
];

/** Email domains tried at the Partner Academy door. */
export const MAILBOXES = [
  { label: "@gmail.com", open: false },
  { label: "@qq.com", open: false },
  { label: "@163.com", open: false },
  { label: "已登记的公司域名", open: true }
];

export const REG_STEPS = [
  { title: "用公司域名邮箱注册", text: "Partner Academy 账号" },
  { title: "点 Register，确认考试", text: "在 Partner Academy 的认证页" },
  { title: "点 Continue to Pearson", text: "跳到 Pearson VUE" },
  { title: "选地点和时间", text: "线上监考，或者去考场" },
  { title: "自己结账", text: "官方考试费，金额以结账页为准" }
];

export const STUDY_TIMES = ["早上出门前", "通勤路上", "午休", "晚上 9 点后"];

export const EXAM_ITEMS: ExamItem[] = [
  {
    id: "q1",
    question: "A colleague receives a CCAR-P score report showing 40% correct in Domain 6 and says the exam is certainly failed. Which statement is accurate?",
    questionZh: "同事的 CCAR-P 成绩单上，Domain 6 只答对 40%，他说这次肯定没过。哪个说法准确？",
    options: [
      { label: "Every domain must reach 72% for a pass.", labelZh: "每个 domain 都要到 72% 才能过。" },
      { label: "The pass/fail decision is based on the overall scaled score; domain percentages are diagnostic only.", labelZh: "过不过看总的量表分，各 domain 的百分比只用来诊断。" },
      { label: "Any domain below 50% causes an automatic fail.", labelZh: "任何一个 domain 低于 50% 就自动不过。" },
      { label: "Domain 6 is unscored, so it does not appear on the report.", labelZh: "Domain 6 不计分，所以不会出现在成绩单上。" }
    ],
    answer: 1,
    explanation: "过不过，只看 100–1000 的总量表分，720 及格。各 domain 答对百分之多少，只告诉你哪里弱。"
  },
  {
    id: "q2",
    question: "Which statement about the passing score of 720 is correct?",
    questionZh: "关于 720 的及格线，哪个说法对？",
    options: [
      { label: "It is a scaled score on a 100–1,000 scale, set through a standard-setting study.", labelZh: "它是 100–1000 的量表分，由标准设定研究定下来。" },
      { label: "It means answering 72% of items correctly.", labelZh: "它的意思是答对 72% 的题。" },
      { label: "It is adjusted each month based on how other candidates perform.", labelZh: "它每个月按其他考生的表现调整。" },
      { label: "It applies only to the 10 unscored items.", labelZh: "它只用在 10 道不计分的题上。" }
    ],
    answer: 0,
    explanation: "720 是量表分，跟固定的标准比，不跟其他考生比，也不等于答对 72%。"
  },
  {
    id: "q3",
    question: "A candidate tries to create a Partner Academy account with a personal Gmail address. What will happen?",
    questionZh: "考生想用个人 Gmail 注册 Partner Academy 账号，会怎么样？",
    options: [
      { label: "Registration succeeds, but the exam fee is higher.", labelZh: "能注册，只是考试费更贵。" },
      { label: "Registration succeeds after a 24-hour review.", labelZh: "审核 24 小时后能注册。" },
      { label: "Registration will not work; a partner email on a recognized company domain is required.", labelZh: "注册不了，要用已登记公司域名的伙伴邮箱。" },
      { label: "Registration succeeds only for the Foundations exam.", labelZh: "只能注册 Foundations 考试。" }
    ],
    answer: 2,
    explanation: "Partner Academy 只认挂在 Claude 合作伙伴名下的公司域名邮箱，个人邮箱注册不了。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  q1: "成绩单上有两种数：一个总的量表分，一串 domain 百分比。哪个才决定过不过？",
  q2: "720 的满分是多少？不是 100，也不是 70。",
  q3: "回想一下刚才那道门，个人邮箱推得开吗？"
};

/** Lesson titles of the 30 days, and the domain each day belongs to (0 = the exam itself). */
export const CALENDAR: { title: string; domain: number }[] = [
  ["这门考试到底考什么", 0], ["Foundations 的前提速补", 0], ["哪些交给 Claude，哪些留给人", 1], ["选模式：workflow、agent、Skills", 1], ["选部署面和 agent 运行时", 1],
  ["审一张架构图", 1], ["选模型档位", 2], ["诊断 system prompt", 2], ["上下文怎么排", 2], ["长时间运行的 agent", 2],
  ["工具最小权限", 3], ["凭证暴露和越权", 3], ["选检索架构", 3], ["选连接方式", 3], ["限流、重试、幂等、降级", 3],
  ["卡在准确率或延迟时先改哪", 3], ["从业务流程推评估", 4], ["让模型当评委，会偏在哪", 4], ["两种配置怎么比", 4], ["成本账和模型下线", 4],
  ["护栏和人工审批放在哪", 5], ["不可信内容进上下文", 5], ["风险排序", 5], ["合规义务落到架构", 5], ["审需求、ADR 和交接包", 6],
  ["把 Claude Code 推到整个组织", 7], ["第一套整卷", 0], ["按 domain 找洞", 0], ["第二套整卷", 0], ["考前 48 小时", 0]
].map(([title, domain]) => ({ title: title as string, domain: domain as number }));
/** Days that need a two-hour slot for a full mock exam. */
export const MOCK_DAYS = [27, 29];

export const OFFICIAL_LINKS = [
  { label: "认证常见问题", from: "Anthropic Partner Academy", href: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
  { label: "Claude 认证考试页", from: "Pearson VUE", href: "https://www.pearsonvue.com/us/en/anthropic.html" }
];
