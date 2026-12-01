import { colors } from '../styles/theme';

// 全课的部分（来源：PRD.md，讲师 2026-12-01 确认）。时间不上页面，见讲师备注。
export interface Part { id: string; tag: string; color: string }

export const parts: Part[] = [
	{ id: 'frame', tag: '开场 · 我们走到哪了', color: colors.purple },
	{ id: 'review', tag: 'W7–W9 复习', color: colors.blue },
	{ id: 'p1', tag: 'PART 1 · 四个词与六条规矩', color: colors.orange },
	{ id: 'p2', tag: 'PART 2 · LOOP & LIFECYCLE', color: colors.blue },
	{ id: 'p3', tag: 'PART 3 · CONTEXT LIFECYCLE', color: colors.green },
	{ id: 'p4', tag: 'PART 4 · REGISTRY & HOOKS', color: colors.purple },
	{ id: 'p5', tag: 'PART 5 · PERMISSION & APPROVAL', color: colors.red },
	{ id: 'p6', tag: 'PART 6 · BUDGET & TERMINATION', color: colors.orange },
	{ id: 'p7', tag: 'PART 7 · CHECKPOINT & IDEMPOTENCY', color: colors.blue },
	{ id: 'p8', tag: 'PART 8 · TRACE & EVAL HOOKS', color: colors.green },
	{ id: 'p9', tag: 'PART 9 · REVIEW & 面试', color: colors.purple },
];

export function partById(id: string): Part {
	const p = parts.find((x) => x.id === id);
	if (!p) throw new Error(`unknown part ${id}`);
	return p;
}
