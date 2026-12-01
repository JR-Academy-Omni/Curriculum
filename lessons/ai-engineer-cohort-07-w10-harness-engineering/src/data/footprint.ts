// 足迹地图：第七期 12 节理论课（课名沿用 W6 课件 footprint.ts）。
// W6 取自 W6 PRD；W7、W8、W9 取自三份课件的 PRD / README（origin/main，2026-12-01 读取）。
export type Stop = 'done' | 'here' | 'next' | 'later';

export interface Week { w: number; title: string; status: Stop; q?: string; keys?: string[] }

export const weeks: Week[] = [
	{ w: 1, title: 'GenAI Foundations', status: 'done', q: 'AI Engineer 做什么', keys: ['LLM 基础', '岗位地图'] },
	{ w: 2, title: 'Tokens & Cache', status: 'done', q: '一次能放多少、哪些能复用', keys: ['token budget', 'prompt cache'] },
	{ w: 3, title: 'Context Engineering', status: 'done', q: '每一轮放什么、怎么排', keys: ['assembly', 'compaction'] },
	{ w: 4, title: 'RAG Fundamentals', status: 'done', q: '缺的知识从哪来', keys: ['权限先于检索', '四种回答状态'] },
	{ w: 5, title: 'RAG Quality', status: 'done', q: '改动真的变好了吗', keys: ['golden case', '单变量实验'] },
	{ w: 6, title: 'Tool Calling & MCP', status: 'done', q: '模型怎么安全地动手', keys: ['tool schema', '先授权再访问'] },
	{ w: 7, title: 'Agents & ReAct', status: 'done', q: '让模型决定下一步', keys: ['退出路径', '幂等 key', '审批'] },
	{ w: 8, title: 'Multi-Agent', status: 'done', q: '一个 Agent 不够时', keys: ['context 隔离', '预算在模型外'] },
	{ w: 9, title: 'Memory & State', status: 'done', q: 'Agent 该记住什么', keys: ['state ≠ memory', 'write policy'] },
	{ w: 10, title: 'Harness Engineering', status: 'here', q: 'SDK 给了 loop，生产还缺什么' },
	{ w: 11, title: 'Governance & Evals', status: 'next' },
	{ w: 12, title: 'System Design & Routing', status: 'later' },
];

export const stages = [
	{ from: 2, to: 5, zh: '模型看到什么' },
	{ from: 6, to: 9, zh: '模型能做什么' },
	{ from: 10, to: 12, zh: '怎么上生产' },
];
