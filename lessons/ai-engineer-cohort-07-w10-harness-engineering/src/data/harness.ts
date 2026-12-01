import { colors } from '../styles/theme';

// 六条不变量（全课骨架，PRD「六条不变量」表）
export interface Rule { n: string; zh: string; say: string; color: string }

export const rules: Rule[] = [
	{ n: '①', zh: '状态在模型外面', say: '进程随时可以死，工单进度表还在', color: colors.blue },
	{ n: '②', zh: '模型只看到它该看到的', say: '桌上只摊这单要用的资料；资料不是命令', color: colors.green },
	{ n: '③', zh: '先批准后执行，批的就是执行的', say: '主管签哪张单，就只办哪张单', color: colors.red },
	{ n: '④', zh: '每一步都有上限', say: '限时、限额、限次数，到了就体面收手', color: colors.orange },
	{ n: '⑤', zh: '副作用最多发生一次', say: '崩溃、重试、恢复之后，也只退一次款', color: colors.purple },
	{ n: '⑥', zh: '每一步都留下记录', say: '出事后找得到哪个 run、哪一步、哪个 key', color: colors.yellow },
];

// Harness 总图的七个方块（PRD 第 10 页）。co = 客服中心里的对应
export interface Block { id: string; en: string; zh: string; co: string; rule: string }

export const blocks: Block[] = [
	{ id: 'run', en: 'Run store', zh: '运行状态', co: '工单进度表', rule: '①' },
	{ id: 'ctx', en: 'Context assembler', zh: '组装上下文', co: '桌上摊的资料', rule: '②' },
	{ id: 'reg', en: 'Tool registry', zh: '工具登记与流水线', co: '窗口登记簿', rule: '③' },
	{ id: 'pol', en: 'Policy · Approval', zh: '权限与审批', co: '主管签字', rule: '③' },
	{ id: 'bud', en: 'Budget ledger', zh: '预算账本', co: '限时限额', rule: '④' },
	{ id: 'int', en: 'Intent log', zh: '意图记录与幂等', co: '退款单号', rule: '⑤' },
	{ id: 'trc', en: 'Trace · Eval', zh: '记录与评测', co: '录音与质检', rule: '⑥' },
];

export const ruleColor = (n: string) => rules.find((r) => r.n === n)?.color ?? colors.yellow;
