import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Code, Punch, Mark, Badge, card, muted, softShadow } from './_shared';

// 批的就是执行的：审批绑定参数
const ticket = [
	['run', 'run-A4096'], ['tool', 'issue_refund'], ['amount', '680'], ['args_hash', 'sha256(工具 + 参数)'], ['expires', '24 小时后'], ['approver', '主管'],
];
const checks = [
	{ q: '参数还是那组吗？', a: '哈希对不上 → 重新审批' },
	{ q: '审批过期了吗？', a: '过期 → 重新审批' },
	{ q: '世界变了吗？', a: '订单可能已被别人退过 → 先重读' },
];

export default function S29_ApprovalBinding() {
	return (
		<PartFrame part="p5" title="批的就是执行的" subtitle="主管签的是这一张单、这个金额，不是“这个 Agent 可以退款”。">
			<div style={{ display: 'grid', gridTemplateColumns: '.8fr 1.2fr', gap: 24, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, rotate: -1 }} animate={{ opacity: 1, rotate: -0.5 }} transition={{ duration: 0.35, delay: 0.15 }}
					style={{ ...card, boxShadow: softShadow, padding: '16px 20px', display: 'grid', gap: 8 }}>
					<span style={{ fontSize: 22, fontWeight: 900 }}>审批单 <Badge>示意</Badge></span>
					{ticket.map(([k, v]) => (
						<div key={k} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 10, fontSize: 20 }}>
							<span style={{ fontFamily: fonts.mono, fontWeight: 700, color: muted }}>{k}</span>
							<span style={{ fontWeight: 800 }}>{v}</span>
						</div>
					))}
				</motion.div>
				<div style={{ display: 'grid', gap: 10 }}>
					<span style={{ fontSize: 21, fontWeight: 800, color: muted }}>恢复执行前，核对三件事</span>
					{checks.map((c, i) => (
						<motion.div key={c.q} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.35 + i * 0.12 }}
							style={{ ...card, padding: '12px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center', borderLeft: `10px solid ${colors.red}` }}>
							<span style={{ fontSize: 24, fontWeight: 900 }}>{c.q}</span>
							<span style={{ fontSize: 21, fontWeight: 800, color: muted }}>{c.a}</span>
						</motion.div>
					))}
					<div style={{ display: 'grid', gap: 6, marginTop: 4 }}>
						<div><Badge>W7 原文 · desk.py：已经核对订单和金额</Badge></div>
						<Code fontSize={16} lines={['if order["amount"] > APPROVAL_LIMIT and not self.has_approval(approval_id, order_id, amount):']} />
					</div>
				</div>
			</div>
			<Punch delay={1}>W7 核对了金额；生产里再加两样：<Mark>过期时间</Mark>，和<Mark>执行前重读外部状态</Mark>。</Punch>
		</PartFrame>
	);
}
