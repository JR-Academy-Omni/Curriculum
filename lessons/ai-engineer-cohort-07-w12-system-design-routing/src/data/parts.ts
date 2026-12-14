import { colors } from '../styles/theme';

// 全课的环节（来源：2026-12-13 与讲师确认的“精简版”大纲，见 PRD.md）。时间不上页面，见 RUNSHEET / 逐字稿。
export interface Part { id: string; tag: string; color: string }

export const parts: Part[] = [
	{ id: 'open', tag: '开场 · 项目深挖面试', color: colors.purple },
	{ id: 'know', tag: 'PROJECT · 先懂你的项目', color: colors.blue },
	{ id: 'pitch', tag: '第 1 段 · 项目介绍 + 架构', color: colors.orange },
	{ id: 'route', tag: '第 2 段 · MODEL ROUTING', color: colors.red },
	{ id: 'gate', tag: '第 3 段 · 凭什么能上线', color: colors.green },
	{ id: 'tools', tag: '第 4 段 · 为什么不微调', color: colors.purple },
	{ id: 'mock', tag: '完整模拟 · 收尾', color: colors.red },
];

export function partById(id: string): Part {
	const p = parts.find((x) => x.id === id);
	if (!p) throw new Error(`unknown part ${id}`);
	return p;
}
