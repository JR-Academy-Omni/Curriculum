import { motion } from 'framer-motion';
import { PartFrame, RuleBadge, Punch, card, muted, softShadow } from './_shared';
import { rules } from '../../data/harness';

// 六条不变量：全课骨架
export default function S11_SixRules() {
	return (
		<PartFrame part="p1" title="六条规矩：不管发生什么都不能破" subtitle="模型说错话、进程中途死掉、主管明天才回来，这六条都要成立。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
				{rules.map((r, i) => (
					<motion.div key={r.n} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.09 }}
						style={{ ...card, boxShadow: softShadow, padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center' }}>
						<RuleBadge n={r.n} size={52} />
						<div style={{ display: 'grid', gap: 4 }}>
							<span style={{ fontSize: 28, fontWeight: 900 }}>{r.zh}</span>
							<span style={{ fontSize: 21, fontWeight: 700, color: muted }}>{r.say}</span>
						</div>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>后面每部分只回答一件事：这一条怎么守。</Punch>
		</PartFrame>
	);
}
