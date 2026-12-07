// 主画板：六道关卡 + “不采用”。卡片按部分解锁（stage），全部是教学设计，不含外部数据。
export type GateId = 'intake' | 'design' | 'build' | 'release' | 'run' | 'retire' | 'reject';
export type Stage = 'open' | 'intake' | 'owner' | 'data' | 'a2a' | 'gate' | 'ops';

export interface Gate { id: GateId; zh: string; q: string }

export const gates: Gate[] = [
	{ id: 'intake', zh: '立项', q: '该不该做，会伤到谁' },
	{ id: 'design', zh: '设计', q: '数据、供应商、谁负责' },
	{ id: 'build', zh: '开发', q: '控制做进系统' },
	{ id: 'release', zh: '发布', q: '证据够不够，谁签字' },
	{ id: 'run', zh: '运行', q: '怎么看、怎么停' },
	{ id: 'retire', zh: '退出', q: '怎么关，留什么' },
];

export const rejectZone = { id: 'reject' as const, zh: '不采用', q: '放进来反而出事' };

export interface BoardCard { id: string; zh: string; from: string; ref: GateId; stage: Stage }

export const boardCards: BoardCard[] = [
	{ id: 'registry', zh: 'tool registry + side_effect', from: 'W6·W10', ref: 'build', stage: 'open' },
	{ id: 'argshash', zh: '审批绑定参数指纹', from: 'W10', ref: 'build', stage: 'open' },
	{ id: 'idem', zh: '幂等 key + 恢复时对账', from: 'W10', ref: 'build', stage: 'open' },
	{ id: 'budget', zh: 'run 级预算账本', from: 'W10', ref: 'build', stage: 'open' },
	{ id: 'golden', zh: 'golden set + baseline', from: 'W5·W6', ref: 'build', stage: 'open' },
	{ id: 'memgate', zh: 'memory write gate', from: 'W9·W10', ref: 'build', stage: 'open' },
	{ id: 'trace', zh: '结构化 trace', from: 'W10', ref: 'run', stage: 'open' },
	{ id: 'dupzero', zh: '指标：重复副作用 = 0', from: 'W10', ref: 'run', stage: 'open' },
	{ id: 'x-selfrisk', zh: '让模型自己评估风险等级', from: '干扰', ref: 'reject', stage: 'open' },
	{ id: 'x-rawlog', zh: '全量记录客户原话备查', from: '干扰', ref: 'reject', stage: 'open' },
	{ id: 'inventory', zh: 'AI inventory 登记', from: '今天', ref: 'intake', stage: 'intake' },
	{ id: 'impact', zh: '影响评估 + 风险分级', from: '今天', ref: 'intake', stage: 'intake' },
	{ id: 'register', zh: 'risk register', from: '今天', ref: 'intake', stage: 'owner' },
	{ id: 'raci', zh: 'RACI：每个决定有名字', from: '今天', ref: 'design', stage: 'owner' },
	{ id: 'dataclass', zh: '数据分类 + 保留期', from: '今天', ref: 'design', stage: 'data' },
	{ id: 'vendor', zh: '供应商检查', from: '今天', ref: 'design', stage: 'data' },
	{ id: 'delegation', zh: 'A2A 委托书：范围 + 有效期', from: '今天', ref: 'design', stage: 'a2a' },
	{ id: 'revoke', zh: '撤销委托 + 隔离结果', from: '今天', ref: 'run', stage: 'a2a' },
	{ id: 'threshold', zh: '事先定好的发布门槛', from: '今天', ref: 'release', stage: 'gate' },
	{ id: 'residual', zh: '残余风险签字', from: '今天', ref: 'release', stage: 'gate' },
	{ id: 'kill', zh: 'kill switch', from: '今天', ref: 'run', stage: 'ops' },
	{ id: 'change', zh: '重大变更重新过门槛', from: '今天', ref: 'run', stage: 'ops' },
	{ id: 'retireplan', zh: '下线清单', from: '今天', ref: 'retire', stage: 'ops' },
];

export const stageOrder: Stage[] = ['open', 'intake', 'owner', 'data', 'a2a', 'gate', 'ops'];

// 七张新事故单贴回哪道关卡（收尾页用）
export const ticketGates: { n: number; zh: string; gate: GateId }[] = [
	{ n: 8, zh: 'Agent 说的话算不算数', gate: 'design' },
	{ n: 9, zh: '没人知道有这个 Agent', gate: 'intake' },
	{ n: 10, zh: '复盘会互相指', gate: 'release' },
	{ n: 11, zh: '工单贴给外部模型', gate: 'design' },
	{ n: 12, zh: '委托收不回来', gate: 'run' },
	{ n: 13, zh: '96 分就上线', gate: 'release' },
	{ n: 14, zh: '供应商换了模型', gate: 'run' },
];
