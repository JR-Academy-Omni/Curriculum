import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, card, softShadow, muted, TermPill, Punch } from './_shared';

const chain = [
	{ t: '组装 context', w: 'W3', c: colors.blue },
	{ t: '检查：权限 · 风险 · 数据', w: 'W10 · W11', c: colors.purple },
	{ t: 'Router', w: 'W12', c: colors.red, hot: true },
	{ t: 'Model adapter', w: '统一接口', c: colors.orange },
	{ t: '模型端点', w: '澳洲区域', c: colors.dark },
	{ t: '结果检查', w: 'W10', c: colors.green },
];

const must = ['risk', 'privacy', 'permission', 'budget', 'fallback', 'trace'];

// Router 的位置：harness 里，每次调模型之前（model adapter boundary）
export default function S18_RouterPosition() {
	return (
		<PartFrame part="route" title="Router 放在哪：每次调模型之前，不只是门口一次" titleSize={46}>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.1 }}
				style={{ ...card, padding: '14px 18px', background: '#fffaf3', display: 'grid', gap: 12 }}>
				<div style={{ fontFamily: fonts.mono, fontSize: 17, fontWeight: 700 }}>Harness（W10）：预算账本 · trace · 审批暂停，包住每一次调用</div>
				<div style={{ display: 'flex', alignItems: 'stretch', gap: 6 }}>
					{chain.map((c, i) => (
						<div key={c.t} style={{ display: 'contents' }}>
							{i > 0 && <span style={{ alignSelf: 'center', fontWeight: 900, fontSize: 26 }}>→</span>}
							<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.2 + i * 0.1 }}
								style={{ ...card, flex: 1, borderTop: `10px solid ${c.c}`, padding: '12px 12px', display: 'grid', gap: 6, ...(c.hot ? { boxShadow: softShadow, borderWidth: 3, borderTopWidth: 10, background: '#fff6f6' } : {}) }}>
								<span style={{ fontSize: c.hot ? 30 : 22, fontWeight: 900, lineHeight: 1.25 }}>{c.t}</span>
								<span style={{ fontFamily: fonts.mono, fontSize: 15, fontWeight: 700, color: muted }}>{c.w}</span>
							</motion.div>
						</div>
					))}
				</div>
			</motion.div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.8 }}
				style={{ ...card, marginTop: 14, padding: '12px 18px', fontFamily: fonts.mono, fontSize: 21, fontWeight: 700, lineHeight: 1.5 }}>
				任务 + 风险 + 数据规则 + 能力 + 运行约束 → Routing Policy → Model Adapter → 结果，或交给人
			</motion.div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 1.0 }}
				style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
				<span style={{ fontSize: 23, fontWeight: 900 }}>Router 不能绕过：</span>
				{must.map((m) => <TermPill key={m} bg={colors.yellow} fontSize={19}>{m}</TermPill>)}
			</motion.div>
			<Punch delay={1.2} size={30} mt={16}>Router 只决定交给谁，不决定能不能做。能不能做，前面已经定了。</Punch>
		</PartFrame>
	);
}
