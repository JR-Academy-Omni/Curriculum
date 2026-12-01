import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Side, SourceLine, Mark, card, muted, softShadow } from './_shared';

// 四种 budget；谁来执行；SDK 上限的边界
const four = [
	{ en: 'Token', zh: '读了多少、写了多少' },
	{ en: 'Cost', zh: '花了多少钱' },
	{ en: 'Time', zh: '跑了多久（墙钟时间）' },
	{ en: 'Step', zh: '走了几步、调了几次工具' },
];

export default function S32_FourBudgets() {
	return (
		<PartFrame part="p6" title="四种 budget，一本 run 级账本" subtitle="调用前先查够不够，调用后马上记账。">
			<div style={{ display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
					{four.map((f, i) => (
						<motion.div key={f.en} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
							style={{ ...card, boxShadow: softShadow, borderTop: `12px solid ${colors.orange}`, padding: '14px 16px', display: 'grid', gap: 6, minHeight: 130 }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 26, fontWeight: 700 }}>{f.en}</span>
							<span style={{ fontSize: 21, fontWeight: 800, color: muted, lineHeight: 1.4 }}>{f.zh}</span>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 12 }}>
					<Side label="harness 的账本" labelBg={colors.orange} delay={0.5}>
						<span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>存在 Run store，跨 resume、retry、subagent <Mark>一直累计</Mark>。</span>
						<span style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.5, color: muted }}>墙钟时间只算运行时间；等审批的时间归审批有效期管。</span>
					</Side>
					<Side label="SDK 的 max_budget_usd" labelBg={colors.dark} delay={0.6}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>客户端估算，可能超出一点；只算这一次调用，resume 恢复的累计不算。</span>
						<span style={{ fontSize: 20, fontWeight: 800, color: colors.red }}>→ 只当内层保险，不当账本。</span>
					</Side>
				</div>
			</div>
			<SourceLine>code.claude.com/docs/en/agent-sdk/python（ClaudeAgentOptions.max_budget_usd · 2026-12-01）</SourceLine>
		</PartFrame>
	);
}
