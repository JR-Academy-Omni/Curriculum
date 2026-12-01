import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Side, card } from './_shared';

// 面试怎么答
const steps = ['一句边界：SDK 给机制，harness 给策略', '挑三条规矩，各讲一个机制', '讲一个真实的失败：崩溃窗口', '讲取舍：延迟、成本、复杂度'];

export default function S50_Interview() {
	return (
		<PartFrame part="p9" title="面试：“你怎么让 Agent 上生产？”" subtitle="四步，60 秒。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 10 }}>
					{steps.map((s, i) => (
						<motion.div key={s} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
							style={{ ...card, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'center', borderLeft: `10px solid ${colors.purple}` }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 24, fontWeight: 700 }}>{i + 1}</span>
							<span style={{ fontSize: 25, fontWeight: 900, lineHeight: 1.35 }}>{s}</span>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 12 }}>
					<Side label="追问：用了 LangGraph 还要 harness 吗？" labelBg={colors.yellow} delay={0.6}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>要。框架给 checkpoint 和 interrupt；副作用幂等、审批规则、预算账本还是你的。恢复时节点会从头再跑。</span>
					</Side>
					<Side label="追问：幂等 key 谁生成？" labelBg={colors.yellow} delay={0.75}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>harness，用 run_id + step；先写意图再执行，恢复时对账。不交给模型。</span>
					</Side>
				</div>
			</div>
		</PartFrame>
	);
}
