import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Punch, card, muted, softShadow } from './_shared';

// 接下来
const next = [
	{ k: '本周实践', t: 'C7P10 · 长期 Memory', d: '给 CareKind Agent 加有 write gate 的长期 Memory', c: colors.green },
	{ k: '下周理论', t: 'W11 · Governance', d: '能不能上线；出了事，谁负责', c: colors.blue },
	{ k: '下周实践', t: 'C7P11 · 实现 harness', d: 'run lifecycle、hooks、预算、checkpoint、幂等、审批、trace', c: colors.purple },
];

export default function S52_Next() {
	return (
		<PartFrame part="p9" title="接下来" subtitle="今天画的设计图，下周实践课写成代码。">
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
				{next.map((n, i) => (
					<motion.div key={n.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
						style={{ ...card, boxShadow: softShadow, borderTop: `14px solid ${n.c}`, padding: '18px 20px', minHeight: 250, display: 'flex', flexDirection: 'column', gap: 10 }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700 }}>{n.k}</span>
						<span style={{ fontSize: 30, fontWeight: 900 }}>{n.t}</span>
						<span style={{ fontSize: 21, fontWeight: 700, color: muted, lineHeight: 1.5 }}>{n.d}</span>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>讲义里有：登记簿完整字段、状态转换表、意图记录字段、OpenTelemetry 属性名、六问清单和一手资料。</Punch>
		</PartFrame>
	);
}
