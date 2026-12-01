import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Punch, Mark, card, muted } from './_shared';

// Side-effect boundary：副作用四级与默认策略
const levels = [
	{ zh: '只读', en: 'read', eg: 'get_order · 查政策', rule: '自动执行', c: colors.green },
	{ zh: '可撤销写', en: 'reversible', eg: '写备注 · 存草稿', rule: '记录下来，可以撤回', c: colors.blue },
	{ zh: '不可撤销写', en: 'irreversible', eg: 'cancel_order · 删除', rule: '人工审批', c: colors.red },
	{ zh: '对外', en: 'external', eg: '退款 · 发邮件', rule: '幂等 key + 执行前重查；超过阈值要审批', c: colors.purple },
];

export default function S26_SideEffects() {
	return (
		<PartFrame part="p5" title="Side-effect boundary：先分级，再定规矩" subtitle="登记簿里的 side_effect 字段，决定默认怎么管。">
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
				{levels.map((l, i) => (
					<motion.div key={l.en} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
						style={{ ...card, borderTop: `14px solid ${l.c}`, padding: '18px 18px', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12 }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700 }}>{l.en}</span>
						<span style={{ fontSize: 32, fontWeight: 900 }}>{l.zh}</span>
						<span style={{ fontSize: 19, fontWeight: 700, color: muted }}>例：{l.eg}</span>
						<div style={{ marginTop: 'auto', background: '#f6efe9', borderRadius: 14, padding: '12px 14px', fontSize: 22, fontWeight: 900, lineHeight: 1.4 }}>{l.rule}</div>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>越往右，越要<Mark>在模型够不着的地方</Mark>把关。客服中心：哪些窗口专员能直接办，哪些要签字。</Punch>
		</PartFrame>
	);
}
