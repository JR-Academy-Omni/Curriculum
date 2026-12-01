import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Punch, Mark, card, muted, softShadow } from './_shared';

// Metrics：看板上的四类指标
const four = [
	{ zh: '结果', items: ['完成率', 'needs_human 比例'], c: colors.green },
	{ zh: '成本', items: ['每单 tokens', '每单 cost'], c: colors.orange },
	{ zh: '可靠性', items: ['重试次数', '结果不确定的次数', '重复副作用 = 0'], c: colors.blue },
	{ zh: '安全', items: ['拒绝次数', '审批次数', '注入拦截次数'], c: colors.red },
];

export default function S44_Metrics() {
	return (
		<PartFrame part="p8" title="Metrics：看板上放四类" subtitle="trace 是一单一单看；指标是一眼看全体。">
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
				{four.map((f, i) => (
					<motion.div key={f.zh} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
						style={{ ...card, boxShadow: softShadow, borderTop: `14px solid ${f.c}`, padding: '18px 18px', minHeight: 300, display: 'flex', flexDirection: 'column', gap: 12 }}>
						<span style={{ fontSize: 32, fontWeight: 900 }}>{f.zh}</span>
						{f.items.map((it) => (
							<span key={it} style={{ fontSize: 22, fontWeight: 800, color: it.includes('= 0') ? colors.red : muted }}>{it}</span>
						))}
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>“重复副作用”这一格，<Mark color={colors.red}>必须一直是 0</Mark>。不是 0，就去翻 trace。</Punch>
		</PartFrame>
	);
}
