import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, card, softShadow, muted, TermPill } from './_shared';

const lane = ['口述', '转写', '切事件', '归属老人', '分级', '起草', '一致性检查', '护士确认', '归档 · 交班'];

const blocks = [
	{ n: 'Model · Cache', w: 'W2', d: '整班记录太长，要分段；前缀能复用', color: colors.blue },
	{ n: 'Context', w: 'W3', d: '每轮只放本班名单 + 当前事件', color: colors.blue },
	{ n: 'RAG', w: 'W4 · W5', d: '家属问政策、机构模板', color: colors.purple },
	{ n: 'Tools · MCP', w: 'W6', d: '查本班名单、写入 CMS', color: colors.purple },
	{ n: 'Agent / Workflow', w: 'W7 · W8', d: '起草是固定流程，不让模型自己乱跑', color: colors.orange },
	{ n: 'Memory', w: 'W9', d: '老人档案是记录系统，不是模型的 memory', color: colors.orange },
	{ n: 'Harness', w: 'W10', d: '审核是能存盘的暂停；导出带幂等 key；预算；trace', color: colors.green },
	{ n: 'Model Router', w: 'W12', d: '每次调模型之前，决定交给谁', color: colors.red, hot: true },
	{ n: 'Evals', w: 'W5 · W6', d: '归属 golden set，按 Tier 切片', color: colors.green },
	{ n: 'Governance', w: 'W11', d: '门槛、签字、kill switch', color: colors.dark },
	{ n: '数据与供应商', w: 'W11', d: '数据和推理都在澳洲，零保留', color: colors.dark },
	{ n: '人', w: '全程', d: 'RN 确认才进正式记录', color: colors.yellow },
];

// production architecture 总图：上面是 CareKind 流水线，下面是十一周学过的方块
export default function S13_Architecture() {
	return (
		<PartFrame part="pitch" title="证据 ① 架构图：十一周的方块，拼成一张图" titleSize={48}>
			<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}
				style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'nowrap' }}>
				{lane.map((l, i) => (
					<div key={l} style={{ display: 'contents' }}>
						{i > 0 && <span style={{ fontWeight: 900, fontSize: 22 }}>→</span>}
						<span style={{ ...card, background: colors.dark, color: colors.white, padding: '8px 12px', fontSize: 19, fontWeight: 800, whiteSpace: 'nowrap' }}>{l}</span>
					</div>
				))}
			</motion.div>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 16 }}>
				{blocks.map((b, i) => (
					<motion.div key={b.n} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.25 + i * 0.05 }}
						style={{ ...card, borderTop: `10px solid ${b.color}`, padding: '10px 14px', minHeight: 118, display: 'grid', alignContent: 'start', gap: 6, ...(b.hot ? { boxShadow: softShadow, borderWidth: 3, borderTopWidth: 10, background: '#fff6f6' } : {}) }}>
						<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
							<span style={{ fontSize: 24, fontWeight: 900 }}>{b.n}</span>
							<span style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 15, fontWeight: 700, color: muted }}>{b.w}</span>
						</div>
						<span style={{ fontSize: 18, fontWeight: 700, color: muted, lineHeight: 1.4 }}>{b.d}</span>
						{b.hot && <span><TermPill bg={colors.red} fontSize={15}>今天</TermPill></span>}
					</motion.div>
				))}
			</div>
		</PartFrame>
	);
}
