import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Side, Checklist, Flow, card } from './_shared';

// fallback 四条规则 + 升级阶梯；#15 的正确做法
export default function S27_Fallback() {
	return (
		<PartFrame part="gate" title="Fallback 的四条规矩" titleSize={52}>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, alignItems: 'start' }}>
				<Side label="规矩" labelBg={colors.red}>
					<Checklist color={colors.yellow} fontSize={22} items={[
						{ t: '替补也要过同一套硬过滤（驻留、零保留）' },
						{ t: '可以降档，不能降标准：Tier 3 不降档' },
						{ t: '结果标上 degraded，审核的人看得见' },
						{ t: '重试带同一个幂等 key（W10）' },
					]} />
				</Side>
				<Side label="升级阶梯" labelBg={colors.green} delay={0.3}>
					<Flow color={colors.green} minHeight={130} zhSize={23} steps={[
						{ en: '1', zh: '主路' },
						{ en: '2', zh: '同等替补' },
						{ en: '3', zh: '交给人' },
					]} />
					<div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>交给人 = 退回手动记录，草稿和音频不丢（CareKind 的“安全失败”）。</div>
				</Side>
			</div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.9 }}
				style={{ ...card, marginTop: 18, padding: '12px 20px', borderLeft: `12px solid ${colors.red}`, fontSize: 23, fontWeight: 800, lineHeight: 1.5 }}>
				#15 的正确做法：境外端点根本不该进替补名单。澳洲区域没有同等替补时，Tier 3 退回手动记录。
			</motion.div>
		</PartFrame>
	);
}
