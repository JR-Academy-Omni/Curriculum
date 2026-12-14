import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, card, softShadow, muted, Punch, TermPill } from './_shared';

const rows = [
	{ k: '做了', color: colors.green, say: '“我实现了起草流水线和 eval pipeline，跑在合成数据上。”', d: '能讲代码、讲踩过的坑' },
	{ k: '设计了', color: colors.yellow, say: '“routing 是我设计的，还没上线；我用离线回放估过成本。”', d: '能讲为什么这么设计、怎么验证' },
	{ k: '计划中', color: colors.blue, say: '“CMS 集成还没做，计划在试点之后。”', d: '说清楚卡在哪、先后顺序' },
];

// 诚实底线：做了 / 设计了 / 计划中
export default function S06_Honest() {
	return (
		<PartFrame part="open" title="底线：做了、设计了、计划中，分开说" subtitle="说“我做过”，就得真做过。面试官最容易在这里追穿。">
			<div style={{ display: 'grid', gap: 14 }}>
				{rows.map((r, i) => (
					<motion.div key={r.k} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
						style={{ ...card, boxShadow: softShadow, borderLeft: `14px solid ${r.color}`, padding: '16px 24px', display: 'grid', gridTemplateColumns: '140px 1fr', gap: 18, alignItems: 'center' }}>
						<TermPill bg={r.color} fontSize={24}>{r.k}</TermPill>
						<div style={{ display: 'grid', gap: 6 }}>
							<span style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.4 }}>{r.say}</span>
							<span style={{ fontSize: 20, fontWeight: 700, color: muted }}>追问时你要能：{r.d}</span>
						</div>
					</motion.div>
				))}
			</div>
			<Punch delay={0.8} size={27} mt={20}>今天页面上的数字都是“教学示例”或“目标”，讲的时候也要这样说。</Punch>
		</PartFrame>
	);
}
