import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Side, HintBar, Answer4, muted, card } from './_shared';

// 两个角色的工具：面试官的六个方向 + 追三层；候选人的答题四步；提示递减
export default function S05_TwoRoles() {
	return (
		<PartFrame part="open" title="今天你一个人演两个角色" titleSize={50}>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, alignItems: 'start' }}>
				<Side label="① 先当面试官" labelBg={colors.red}>
					<div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.45 }}>圈出最含糊的那句话 → 从六个方向挑一个问 → <b>再追两层</b></div>
					<HintBar level="full" />
				</Side>
				<Side label="② 再当候选人" labelBg={colors.green} delay={0.25}>
					<div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.45 }}>每个回答走四步，每一步拿出证据</div>
					<Answer4 fontSize={20} items={[
						'一句话说清是什么、怎么做到的',
						'一个数字或一条线（说清来源）',
						'它会怎么坏，坏了系统怎么做',
						'哪些没做，为什么',
					]} />
				</Side>
			</div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.8 }}
				style={{ ...card, marginTop: 16, padding: '10px 20px', display: 'flex', gap: 22, fontSize: 21, fontWeight: 800 }}>
				<span>提示一段比一段少：</span>
				<span>第 1 段 · 方向 + 句子开头</span><span style={{ color: muted }}>→</span>
				<span>第 2 段 · 只有方向名</span><span style={{ color: muted }}>→</span>
				<span>第 3 段起 · 不给提示</span>
			</motion.div>
		</PartFrame>
	);
}
