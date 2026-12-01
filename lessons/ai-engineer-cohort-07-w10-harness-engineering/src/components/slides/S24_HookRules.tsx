import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Punch, SourceLine, NumberBadgeLike, card, muted, softShadow } from './_shared';

// hook 的三条规矩（均来自 Claude Agent SDK 文档）
const three = [
	{ zh: '意见不同，拒绝优先', d: '多个 PreToolUse hook 的决定冲突时：deny > defer > ask > allow', c: colors.red },
	{ zh: 'hook 自己出错，算拒绝', d: '审批 hook 必须 fail closed（W7：on_failure="block"）', c: colors.orange },
	{ zh: 'hook 说 allow，也跳不过 deny 规则', d: 'deny 规则在权限流程里单独检查，hook 放行也绕不过去', c: colors.purple },
];

export default function S24_HookRules() {
	return (
		<PartFrame part="p4" title="Hooks 的三条规矩" subtitle="hook 是 harness 插进 SDK 内层 loop 的手。">
			<div style={{ display: 'grid', gap: 14 }}>
				{three.map((t, i) => (
					<motion.div key={t.zh} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
						style={{ ...card, boxShadow: softShadow, borderLeft: `12px solid ${t.c}`, padding: '16px 22px', display: 'flex', gap: 18, alignItems: 'center' }}>
						<NumberBadgeLike n={i + 1} />
						<div style={{ display: 'grid', gap: 6 }}>
							<span style={{ fontSize: 30, fontWeight: 900 }}>{t.zh}</span>
							<span style={{ fontSize: 22, fontWeight: 700, color: muted, fontFamily: i === 0 ? fonts.mono : undefined }}>{t.d}</span>
						</div>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>另外三条习惯：hook 要快；hook 自己不产生副作用；每个 hook 都能单独测。</Punch>
			<SourceLine>code.claude.com/docs/en/agent-sdk/hooks · /agent-sdk/permissions（2026-12-01）</SourceLine>
		</PartFrame>
	);
}
