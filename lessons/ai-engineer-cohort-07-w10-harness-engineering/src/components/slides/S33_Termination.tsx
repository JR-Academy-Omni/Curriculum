import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Punch, Mark, card, muted } from './_shared';

// Termination：结束是一个正常结果，要交得出东西
const reasons = ['completed', 'needs_human', 'budget_exhausted', 'policy_denied', 'failed', 'cancelled'];
const handoff = ['做了什么', '还没做什么', '副作用状态：已退 / 未退 / 不确定', '下一步谁来'];

export default function S33_Termination() {
	return (
		<PartFrame part="p6" title="Termination：预算用完不是报错，是交接" subtitle="六种结束方式，每一种都要交出同一张交接单（W7）。">
			<div style={{ display: 'grid', gridTemplateColumns: '.75fr 1.25fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 8 }}>
					{reasons.map((r, i) => (
						<motion.div key={r} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.12 + i * 0.07 }}
							style={{ ...card, padding: '8px 18px', fontFamily: fonts.mono, fontSize: 22, fontWeight: 700, background: i === 0 ? colors.green : colors.white }}>{r}</motion.div>
					))}
				</div>
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }}
					style={{ ...card, padding: '18px 22px', display: 'grid', gap: 12, borderTop: `12px solid ${colors.orange}` }}>
					<span style={{ fontSize: 24, fontWeight: 900 }}>交接单必须有的四样</span>
					{handoff.map((h, i) => (
						<div key={h} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 25, fontWeight: 800 }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 20, color: muted }}>{i + 1}</span>{h}
						</div>
					))}
					<div style={{ marginTop: 6, padding: '12px 16px', borderRadius: 14, background: '#fde7e7', fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>
						硬杀时正在执行的写操作，结果是<b>不确定</b>的 → 第 7 部分
					</div>
				</motion.div>
			</div>
			<Punch delay={1}>事故单 #5 的修法：账本到上限 → <Mark color={colors.orange}>budget_exhausted</Mark> → 交接单发给人工。</Punch>
		</PartFrame>
	);
}
