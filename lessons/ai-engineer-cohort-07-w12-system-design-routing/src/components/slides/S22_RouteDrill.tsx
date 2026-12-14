import { motion } from 'framer-motion';
import { colors } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, card, muted, Reveal, Table, Punch } from './_shared';

const tasks = [
	'A　“12 号房 Mrs Lee 早餐吃了一半”',
	'B　Mrs Smith 跌倒的 incident 草稿',
	'C　家属问：周末探视要不要预约？',
	'D　草稿里的“37.8 度”和原话一致吗？',
];

// 练习：四个任务交给谁
export default function S22_RouteDrill() {
	return (
		<PartFrame part="route" title="练一下：这四件事，各交给谁？" titleSize={52} subtitle="在聊天框写，比如“A 小 B 高 C 小 D 代码”。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 12 }}>
					{tasks.map((t, i) => (
						<motion.div key={t} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
							style={{ ...card, display: 'flex', gap: 14, alignItems: 'center', padding: '14px 18px' }}>
							<NumberBadge bg={colors.yellow}>{String.fromCharCode(65 + i)}</NumberBadge>
							<span style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.4 }}>{t.slice(2)}</span>
						</motion.div>
					))}
					<div style={{ fontSize: 19, fontWeight: 700, color: muted }}>选项：小档 · 中档 · 最高档 · 代码 / 规则</div>
				</div>
				<Reveal label="看答案">
					<Table cols="50px 160px 1fr" fontSize={20} head={['', '交给', '为什么']} rows={[
						['A', '小档', 'Tier 1，格式固定，PCW 可以确认'],
						['B', '最高档', 'Tier 3，不降级；挂了交给人，不换小档'],
						['C', '小档 + RAG', '没有住户信息，答案在政策里'],
						['D', '代码', '逐字比对，不需要“理解”'],
					]} />
					<Punch delay={0.2} size={26} mt={14}>风险定地板，预算定天花板。</Punch>
				</Reveal>
			</div>
		</PartFrame>
	);
}
