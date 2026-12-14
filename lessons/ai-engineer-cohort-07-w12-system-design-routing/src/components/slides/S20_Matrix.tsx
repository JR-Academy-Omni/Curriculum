import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Table, Side, muted } from './_shared';

const no = <span style={{ color: colors.red, fontWeight: 900 }}>✗</span>;

// Capability matrix（档位为通用示意，不对应具体厂商）+ 先过滤再排序
export default function S20_Matrix() {
	return (
		<PartFrame part="route" title="再看能力：先过滤，再排序" titleSize={50} subtitle="Capability matrix。档位是示意，不对应具体厂商；数字是教学示例。">
			<Table cols="200px 1fr 1fr 1fr 1fr 1fr 1fr" fontSize={20} head={['档位', '结构化输出', '长上下文', '澳洲区域', '零数据保留', '相对单价', 'P95 延迟']} rows={[
				['小档', '一般', '短', '✓', '✓', '1×', '1 秒'],
				['中档', '好', '中', '✓', '✓', '5×', '3 秒'],
				['最高档', '最好', '长', '✓', '✓', '20×', '8 秒'],
				[<span style={{ textDecoration: 'line-through' }}>最高档 · 境外区域</span>, '最好', '长', no, '✓', '15×', '6 秒'],
			]} />
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.7 }}
				style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 16 }}>
				<Side label="① 硬过滤：不合格直接出局" labelBg={colors.red} delay={0.7}>
					<div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.55 }}>数据驻留（澳洲）· 零数据保留 · 能力底线（Tier 3 至少最高档）</div>
					<div style={{ fontSize: 19, fontWeight: 700, color: muted }}>境外区域再便宜，也不进候选名单。</div>
				</Side>
				<Side label="② 排序：剩下的再比" labelBg={colors.green} delay={0.85}>
					<div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.55 }}>质量 · 成本 · 延迟</div>
					<div style={{ fontSize: 19, fontWeight: 700, color: muted }}>延迟可以放宽：草稿在空档或班末才审。</div>
				</Side>
			</motion.div>
		</PartFrame>
	);
}
