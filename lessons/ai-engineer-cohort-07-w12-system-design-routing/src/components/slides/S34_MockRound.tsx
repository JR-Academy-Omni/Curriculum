import { motion } from 'framer-motion';
import { colors } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, Side, Checklist, card, muted } from './_shared';

const rules = [
	'候选人讲 2 分钟（五格模板）',
	'面试官只挑一句，追三层',
	'不给提示，限时 6 分钟',
	'其他人按右边打勾，发在聊天框',
];

// 完整模拟：真实条件 + 评分卡
export default function S34_MockRound() {
	return (
		<PartFrame part="mock" title="完整模拟：这次按真实条件来" titleSize={52}>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 12 }}>
					{rules.map((r, i) => (
						<motion.div key={r} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
							style={{ ...card, display: 'flex', gap: 14, alignItems: 'center', padding: '14px 18px' }}>
							<NumberBadge bg={colors.yellow}>{i + 1}</NumberBadge>
							<span style={{ fontSize: 27, fontWeight: 800 }}>{r}</span>
						</motion.div>
					))}
					<div style={{ fontSize: 20, fontWeight: 700, color: muted }}>面试官可以挑任何一句：架构、routing、出故障、评测、为什么不微调。</div>
				</div>
				<Side label="评分卡：每做到一项打一个勾" labelBg={colors.green} delay={0.3}>
					<Checklist color={colors.green} fontSize={23} items={[
						{ t: '角色说清楚了' },
						{ t: '做了 / 设计了 / 计划中分开说' },
						{ t: '数字有来源' },
						{ t: '讲了一次失败，和系统怎么兜' },
						{ t: '讲了取舍：哪些没做，为什么' },
					]} />
				</Side>
			</div>
		</PartFrame>
	);
}
