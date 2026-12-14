import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Flow, Side, muted } from './_shared';

// CareKind 是什么：一句话 + 六步流水线 + 两种角色（来源：CareKind 主 PRD §1、§5、§6.1）
export default function S07_CareKind() {
	return (
		<PartFrame part="know" title="CareKind：把一整班的口述，变成每位老人的记录"
			subtitle="澳洲养老院。护理员边干活边随口说，系统整理成规范记录，护士确认后才归档。">
			<Flow color={colors.blue} minHeight={170} zhSize={27} steps={[
				{ en: 'Capture', zh: '整班口述', d: '开一次录音' },
				{ en: 'Understand', zh: '转写、切事件、归到老人', d: '最关键的一步' },
				{ en: 'Draft', zh: '起草', d: '一个事件多份文书' },
				{ en: 'Review', zh: '按风险审核', d: '护士确认' },
				{ en: 'File', zh: '归档', d: '写进老人档案' },
				{ en: 'Hand over', zh: '交班', d: '给下一班' },
			]} />
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.9 }}
				style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20 }}>
				<Side label="PCW 护理员" labelBg={colors.yellow} delay={0.9}>
					<div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.45 }}>负责口述。很多人英语不是母语。</div>
					<div style={{ fontSize: 20, fontWeight: 700, color: muted }}>最在乎：简单、快、不怕说错</div>
				</Side>
				<Side label="RN 注册护士" labelBg={colors.blue} delay={1.0}>
					<div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.45 }}>负责把关，敏感事件只能她确认。</div>
					<div style={{ fontSize: 20, fontWeight: 700, color: muted }}>最在乎：能信任草稿，出了事不背锅</div>
				</Side>
			</motion.div>
		</PartFrame>
	);
}
