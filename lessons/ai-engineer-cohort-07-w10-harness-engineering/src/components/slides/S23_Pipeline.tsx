import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Side, Punch, Mark, card, muted } from './_shared';

// 一次工具调用的检查流水线
const steps = [
	{ zh: '登记了吗', en: 'registry', d: '没登记 → 拒绝', gate: true },
	{ zh: '参数对吗', en: 'schema', d: '"129元" 不是数字 → 拒绝', gate: true },
	{ zh: '有权限吗', en: 'permission', d: '不是他的单 → 拒绝', gate: true },
	{ zh: '调用前检查', en: 'pre-hooks', d: '策略 · 审批 · 预算预检 · 注入 key', gate: true },
	{ zh: '执行', en: 'execute', d: 'timeout · 沙箱' },
	{ zh: '调用后处理', en: 'post-hooks', d: '核对回执 · 截断 · 脱敏 · 标成数据' },
	{ zh: '记录', en: 'trace', d: '每一关的决定和原因' },
];

export default function S23_Pipeline() {
	return (
		<PartFrame part="p4" title="一次工具调用，过七关" subtitle="前四关任何一关说“不”，工具就不会被执行。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 7 }}>
					{steps.map((s, i) => (
						<motion.div key={s.en} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.12 + i * 0.08 }}
							style={{ ...card, display: 'grid', gridTemplateColumns: '40px 170px 160px 1fr', alignItems: 'center', gap: 12, padding: '8px 18px', borderLeft: `10px solid ${s.gate ? colors.red : colors.purple}` }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 21, fontWeight: 700 }}>{i + 1}</span>
							<span style={{ fontSize: 24, fontWeight: 900 }}>{s.zh}</span>
							<span style={{ fontFamily: fonts.mono, fontSize: 17, fontWeight: 700 }}>{s.en}</span>
							<span style={{ fontSize: 19, fontWeight: 700, color: muted }}>{s.d}</span>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 14 }}>
					<Side label="fail closed" labelBg={colors.red} delay={0.7}>
						<span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>任何一关自己出了错（超时、报异常），也算“不”。</span>
					</Side>
					<Side label="对照 W7" labelBg={colors.yellow} delay={0.8}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>W7 的 guards.py 做了其中几关：schema 校验、hook 判断、循环检测。</span>
					</Side>
				</div>
			</div>
			<Punch delay={1}>七关都在模型外面。模型只能<Mark>提议</Mark>，过不过关由代码说了算。</Punch>
		</PartFrame>
	);
}
