import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Flow, SourceLine, Badge, card } from './_shared';

// Compaction：谁、什么时候触发（压缩方式的比较 W9 讲过，这里只讲顺序和零件）
export default function S18_WhenCompact() {
	return (
		<PartFrame part="p3" title="Compaction：谁、在什么时候按下按钮" subtitle="W9 比较过几种压缩方式；harness 要定的是触发条件和先后顺序。">
			<Flow color={colors.green} minHeight={170} zhSize={25} steps={[
				{ en: '① trigger', zh: '到阈值', d: 'token 超过设定值' },
				{ en: '② archive', zh: '先存档原件', d: '完整记录写进存储' },
				{ en: '③ clear', zh: '清旧 tool result，留 ID', d: '原件能重读，最安全' },
				{ en: '④ summarize', zh: '还不够，再摘要', d: '摘要是派生物，不当事实' },
			]} />
			<div style={{ display: 'grid', gap: 10, marginTop: 20 }}>
				{[
					['Claude Agent SDK', '快满时自动压缩，并发出 compact_boundary；PreCompact hook 在压缩前触发（manual / auto），可以先存档'],
					['Claude API · context editing', 'clear_tool_uses：超过 token 阈值时清掉旧 tool result，保留最近 N 个，可排除指定工具'],
				].map(([k, v], i) => (
					<motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.7 + i * 0.12 }}
						style={{ ...card, padding: '11px 20px', display: 'flex', gap: 16, alignItems: 'center' }}>
						<Badge bg={colors.green}>{k}</Badge>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.45 }}>{v}</span>
					</motion.div>
				))}
			</div>
			<SourceLine>code.claude.com/docs/en/agent-sdk/agent-loop · platform.claude.com/docs/en/build-with-claude/context-editing（2026-12-01）</SourceLine>
		</PartFrame>
	);
}
