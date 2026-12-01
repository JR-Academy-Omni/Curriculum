import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { PartFrame, Terminal, Punch, Badge, card } from './_shared';

// 崩溃窗口：时间线 + 参考 runtime 真实运行（设计 B）
const events = ['写 checkpoint：step=1', '调用 issue_refund', '后台记账 RF-001', '回执返回', '写 checkpoint：step=2'];

export default function S36_CrashWindow() {
	return (
		<PartFrame part="p7" title="崩溃窗口：做了，但没来得及记下" subtitle="checkpoint 存在你的库里，退款记在后台的账本里。两边不在同一个事务里。">
			<div style={{ display: 'grid', gridTemplateColumns: `repeat(${events.length}, 1fr)`, gap: 10, position: 'relative' }}>
				{events.map((e, i) => (
					<motion.div key={e} initial={{ opacity: 0, y: 10 }} animate={{ opacity: i >= 3 ? 0.35 : 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
						style={{ ...card, padding: '14px 12px', textAlign: 'center', fontSize: 21, fontWeight: 900, lineHeight: 1.35, background: i === 2 ? colors.yellow : colors.white }}>
						<div style={{ fontFamily: fonts.mono, fontSize: 16, marginBottom: 4 }}>{i + 1}</div>{e}
					</motion.div>
				))}
				<motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.75 }}
					style={{ position: 'absolute', left: 'calc(60% - 92px)', top: -20, zIndex: 2, background: colors.red, color: colors.white, borderRadius: radii.pill, padding: '4px 14px', fontSize: 19, fontWeight: 900, border: `2px solid ${colors.dark}` }}>
					进程在这里死掉
				</motion.div>
			</div>
			<div style={{ display: 'grid', gridTemplateColumns: '1.3fr .7fr', gap: 20, marginTop: 20, alignItems: 'start' }}>
				<Terminal title="参考 runtime 真实运行 · 节选 · 设计 B：有 checkpoint，key 由模型每次新编" fontSize={17} hot={[5, 6]} lines={[
					'step 1  execute_tool issue_refund  [key=refund-A7168-1]',
					'#       （进程退出：记账成功、回执返回前）',
					'step 1  execute_tool issue_refund  [key=refund-A7168-2]',
					'        tool_result issue_refund   [refund_id=RF-002]',
					'run_end completed',
					'ledger  RF-001  A7168  129.0  key=refund-A7168-1',
					'ledger  RF-002  A7168  129.0  key=refund-A7168-2',
				]} />
				<div style={{ display: 'grid', gap: 10 }}>
					<div><Badge bg={colors.yellow}>恢复时看到的是 step=1</Badge></div>
					<span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>进度表说“第 1 步还没做”，于是又做了一次。</span>
					<span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>最后状态是 completed，没有报错。</span>
				</div>
			</div>
			<Punch delay={1}>光靠 checkpoint 解决不了：它只知道“没记下”，不知道“没做”。</Punch>
		</PartFrame>
	);
}
