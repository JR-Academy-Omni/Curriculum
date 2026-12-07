import { colors } from '../styles/theme';

// 全课的环节（来源：2026-12-07 与讲师确认的大纲，见 PRD.md）。时间不上页面，见 notes.ts / RUNSHEET。
export interface Part { id: string; tag: string; color: string }

export const parts: Part[] = [
	{ id: 'frame', tag: '开场 · 我们走到哪了', color: colors.purple },
	{ id: 'review', tag: 'W10 复习 · 面试官模式', color: colors.blue },
	{ id: 'basics', tag: 'BASICS · 先打基础', color: colors.orange },
	{ id: 'design', tag: 'DESIGN · 开题', color: colors.purple },
	{ id: 'intake', tag: 'INTAKE · 立项', color: colors.blue },
	{ id: 'owner', tag: 'OWNERSHIP · 谁负责', color: colors.orange },
	{ id: 'data', tag: 'DATA · 数据与供应商', color: colors.green },
	{ id: 'a2a', tag: 'A2A · 跨公司转单', color: colors.purple },
	{ id: 'gate', tag: 'RELEASE GATE · 发布门槛', color: colors.red },
	{ id: 'ops', tag: 'OPERATE · 运行与退出', color: colors.blue },
	{ id: 'wrap', tag: '收尾', color: colors.red },
];

export function partById(id: string): Part {
	const p = parts.find((x) => x.id === id);
	if (!p) throw new Error(`unknown part ${id}`);
	return p;
}
