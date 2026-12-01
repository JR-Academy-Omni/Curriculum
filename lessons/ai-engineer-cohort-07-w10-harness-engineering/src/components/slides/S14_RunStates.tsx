import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { PartFrame, Punch, Badge, card, muted, softShadow } from './_shared';

// 一次 run 的状态机（参考 runtime 用同一组状态名）
const ends = [
	{ s: 'completed', zh: '做完了', who: '模型说完成' },
	{ s: 'needs_human', zh: '交给人', who: 'harness' },
	{ s: 'budget_exhausted', zh: '预算用完', who: 'harness' },
	{ s: 'policy_denied', zh: '规则拒绝', who: 'harness' },
	{ s: 'failed', zh: '出错', who: '工具 / 系统' },
	{ s: 'cancelled', zh: '被取消', who: '人' },
];

function Node({ s, zh, hot, d }: { s: string; zh: string; hot?: boolean; d: number }) {
	return (
		<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: d }}
			style={{ ...card, padding: '14px 16px', textAlign: 'center', display: 'grid', gap: 4, ...(hot ? { background: colors.yellow, borderWidth: 3, boxShadow: `5px 5px 0 ${colors.dark}` } : { boxShadow: softShadow }) }}>
			<span style={{ fontFamily: fonts.mono, fontSize: 20, fontWeight: 700 }}>{s}</span>
			<span style={{ fontSize: 22, fontWeight: 900 }}>{zh}</span>
		</motion.div>
	);
}

const lbl = { fontSize: 17, fontWeight: 800, color: muted, textAlign: 'center' as const, lineHeight: 1.3 };

export default function S14_RunStates() {
	return (
		<PartFrame part="p2" title="一次 run 的一生" subtitle="状态写在 Run store 里，不在进程里：任何一个状态，换一个进程都能接着读。">
			<div style={{ display: 'grid', gridTemplateColumns: '200px 90px 250px 90px 1fr', gridTemplateRows: 'auto 70px auto', alignItems: 'center', columnGap: 6 }}>
				<span />
				<span />
				<Node s="waiting_approval" zh="等主管签字" d={0.35} />
				<span />
				<span />
				<span />
				<span />
				<div style={{ display: 'flex', justifyContent: 'space-around' }}>
					<span style={lbl}>↑ 要审批<br />harness</span>
					<span style={lbl}>↓ 批了<br />人</span>
				</div>
				<span />
				<span />
				<Node s="created" zh="开单" d={0.15} />
				<span style={{ textAlign: 'center', fontFamily: fonts.heading, fontSize: 34, fontWeight: 900 }}>→</span>
				<Node s="running" zh="一步一步做" hot d={0.25} />
				<span style={{ textAlign: 'center', fontFamily: fonts.heading, fontSize: 34, fontWeight: 900 }}>→</span>
				<div style={{ display: 'grid', gap: 7 }}>
					{ends.map((e, i) => (
						<motion.div key={e.s} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.45 + i * 0.07 }}
							style={{ ...card, display: 'grid', gridTemplateColumns: '220px 1fr auto', alignItems: 'center', gap: 12, padding: '6px 16px', background: '#f6efe9' }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700 }}>{e.s}</span>
							<span style={{ fontSize: 21, fontWeight: 900 }}>{e.zh}</span>
							<span style={{ fontSize: 16, fontWeight: 800, border: `2px solid ${colors.dark}`, borderRadius: radii.pill, padding: '1px 10px', background: colors.white }}>{e.who}</span>
						</motion.div>
					))}
				</div>
			</div>
			<Punch delay={1}>终点有六个，只有一个叫“做完了”。其余五个，<span style={{ background: colors.yellow, borderRadius: radii.label, padding: '0 8px' }}>都要交得出东西</span>（第 6 部分）。 <Badge>参考 runtime 同名状态</Badge></Punch>
		</PartFrame>
	);
}
