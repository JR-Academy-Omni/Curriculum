import { motion } from 'framer-motion';
import { colors } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, card, muted, Punch } from './_shared';

const items = [
	{ t: '分得对不对', d: '误路由率，按 Tier 切片看。Tier 3 误路由 = 0 是硬门槛', color: colors.red },
	{ t: '每条路线单独评', d: '小档那条只拿 Tier 1 的 case 评；别让平均分把它藏起来', color: colors.orange },
	{ t: '成本-质量曲线', d: '阈值每动一格：省了多少钱，哪个切片先掉分', color: colors.blue },
	{ t: '上线前先影子跑', d: 'Shadow traffic：新规则只算不执行，和旧规则对比', color: colors.green },
];

// Router 评测四件事
export default function S29_RouterEval() {
	return (
		<PartFrame part="gate" title="证据 ③④ Router 本身也要评测" titleSize={52} subtitle="门槛在跑之前定好（W11）。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
				{items.map((it, i) => (
					<motion.div key={it.t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
						style={{ ...card, borderLeft: `14px solid ${it.color}`, padding: '18px 22px', display: 'flex', gap: 16, alignItems: 'flex-start', minHeight: 150 }}>
						<NumberBadge bg={it.color}>{i + 1}</NumberBadge>
						<div style={{ display: 'grid', gap: 8 }}>
							<span style={{ fontSize: 31, fontWeight: 900 }}>{it.t}</span>
							<span style={{ fontSize: 22, fontWeight: 700, color: muted, lineHeight: 1.5 }}>{it.d}</span>
						</div>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9} size={27} mt={18}>#16 只要做了第 1 件，上线前就会被拦下。</Punch>
		</PartFrame>
	);
}
