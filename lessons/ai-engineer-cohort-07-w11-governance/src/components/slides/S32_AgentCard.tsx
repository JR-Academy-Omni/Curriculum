import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { PartFrame, Side, Rows, Punch, Mark, card, softShadow, muted } from './_shared';

// A2A 是什么 + Agent Card 是自我介绍，不是证明（合并原 A2A 场景页）
function Box({ zh, sub, color }: { zh: string; sub: string; color: string }) {
	return (
		<div style={{ ...card, boxShadow: softShadow, borderTop: `10px solid ${color}`, padding: '10px 18px', display: 'grid', gap: 2, minWidth: 260 }}>
			<span style={{ fontSize: 26, fontWeight: 900 }}>{zh}</span>
			<span style={{ fontSize: 17, fontWeight: 700, color: muted }}>{sub}</span>
		</div>
	);
}

export default function S32_AgentCard() {
	return (
		<PartFrame part="a2a" title="A2A：把单子转给另一家公司的 Agent" titleSize={50} subtitle="W8 的 handoff 在自家系统里转；A2A 转出了公司。对方的 Agent Card 像工牌：是自我介绍，不是证明。">
			<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }}
				style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginBottom: 16 }}>
				<Box zh="退款 Agent" sub="我们公司" color={colors.blue} />
				<div style={{ display: 'grid', gap: 4, textAlign: 'center' }}>
					<span style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 700, background: colors.yellow, borderRadius: radii.pill, padding: '2px 12px' }}>task · message →</span>
					<span style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 700, background: '#efe7df', borderRadius: radii.pill, padding: '2px 12px' }}>← artifact（结果）</span>
				</div>
				<Box zh="物流理赔 Agent" sub="物流公司 · 不归我们管" color={colors.purple} />
			</motion.div>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
				<Side label="先验证：它是谁" labelBg={colors.purple} delay={0.3}>
					<Rows color={colors.purple} fontSize={21} pad={9} gap={8} items={[
						{ say: '只连名单上的 Agent', term: 'allowlist' },
						{ say: '核对签名，确认是那家公司发的', term: 'signed card' },
						{ say: '双方互相认证', term: 'mutual auth' },
					]} />
				</Side>
				<Side label="再决定：让它办什么" labelBg={colors.red} delay={0.45}>
					<Rows color={colors.red} fontSize={21} pad={9} gap={8} items={[
						{ say: '它说会的 ≠ 我们授权的', term: 'capability ≠ permission' },
						{ say: '权限按这一单给', term: 'least privilege' },
					]} />
				</Side>
			</div>
			<Punch size={26} mt={14}>对方说什么，是<Mark>数据</Mark>；我们允许什么，是<Mark color={colors.red}>规则</Mark>。</Punch>
		</PartFrame>
	);
}
