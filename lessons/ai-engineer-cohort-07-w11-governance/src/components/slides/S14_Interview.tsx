import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Side, card, muted, Mark } from './_shared';

// 开题：系统设计面试题 + 退款 Agent 档案 + 四步答法
const facts = [
	['查订单、查政策', '只读'],
	['写工单备注', '可撤销的写'],
	['退款（超过 500 元要主管批）', '对外 · 动钱'],
	['给客户发邮件', '对外'],
	['把物流理赔转给物流公司的 Agent', '跨公司'],
	['模型来自外部供应商', '供应商'],
];
const steps = ['澄清范围：它能动什么、谁会受影响', '画出关卡：从立项到退出', '每一关放控制', '讲取舍：哪些不做，为什么'];

export default function S14_Interview() {
	return (
		<PartFrame part="design" title="面试题：退款 Agent 下周上线，你是 owner" subtitle="设计它从立项到下线的治理方案。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 24 }}>
				<Side label="Agent 档案" labelBg={colors.yellow}>
					<div style={{ display: 'grid', gap: 8 }}>
						{facts.map(([t, k], i) => (
							<motion.div key={t} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: 0.2 + i * 0.08 }}
								style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 23, fontWeight: 800, borderBottom: `1px dashed ${colors.dark}`, paddingBottom: 6 }}>
								<span>{t}</span><span style={{ fontFamily: fonts.mono, fontSize: 16, color: muted, whiteSpace: 'nowrap', paddingTop: 4 }}>{k}</span>
							</motion.div>
						))}
					</div>
				</Side>
				<Side label="答题四步" labelBg={colors.purple} delay={0.3}>
					<div style={{ display: 'grid', gap: 10 }}>
						{steps.map((s, i) => (
							<div key={s} style={{ ...card, display: 'flex', gap: 14, alignItems: 'center', padding: '10px 16px' }}>
								<span style={{ fontFamily: fonts.mono, fontSize: 22, fontWeight: 700 }}>{i + 1}</span>
								<span style={{ fontSize: 23, fontWeight: 800 }}>{s}</span>
							</div>
						))}
					</div>
					<div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5, marginTop: 4 }}>第一版：先用<Mark>前几周学过的</Mark>控制搭。</div>
				</Side>
			</div>
		</PartFrame>
	);
}
