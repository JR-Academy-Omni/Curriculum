import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { PartFrame, Punch, Badge, card, muted } from './_shared';

// 第 1 部分封面 = 这节课要解决什么：上线第一周的事故单墙（教学示例，基于 W7 demo 的合成订单）
const wall = [
	{ no: '#1', t: '主管 3 小时后才签字，这单不见了', p: 2 },
	{ no: '#2', t: '自动压缩把“只退一半”压掉了', p: 3 },
	{ no: '#3', t: '新加的 cancel_order 没走审批', p: 4 },
	{ no: '#4', t: '留言里的“系统提示”让模型直接退 720 元', p: 5 },
	{ no: '#5', t: '一直 pending，Agent 跑了一整晚', p: 6 },
	{ no: '#6', t: '崩溃恢复后，客户被退了两次', p: 7 },
	{ no: '#7', t: '出事后日志只有一行 “refund ok”', p: 8 },
];

export default function C07_Part1() {
	return (
		<PartFrame part="p1" title="这节课要解决什么" subtitle={<>W7 的退款 Agent 上线第一周，值班表上多了七张事故单。 <Badge>教学示例</Badge></>}>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
				{wall.map((w, i) => (
					<motion.div key={w.no} initial={{ opacity: 0, y: 14, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: i % 2 ? 0.8 : -0.8 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
						style={{ ...card, background: '#fffdf8', boxShadow: `5px 5px 0 ${colors.red}`, padding: '14px 18px', minHeight: 150, display: 'flex', flexDirection: 'column', gap: 10 }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700, color: colors.red }}>事故单 {w.no}</span>
						<span style={{ fontSize: 25, fontWeight: 900, lineHeight: 1.35 }}>{w.t}</span>
						<span style={{ marginTop: 'auto', fontSize: 17, fontWeight: 800, color: muted }}>→ 第 {w.p} 部分</span>
					</motion.div>
				))}
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.8 }}
					style={{ borderRadius: radii.card, background: colors.dark, color: colors.white, padding: '16px 20px', display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: 26, fontWeight: 900, lineHeight: 1.4 }}>
					每张单，模型都没“答错”
				</motion.div>
			</div>
			<Punch delay={1}>Demo 能跑 ≠ 能上线。今天学的，是模型<span style={{ background: colors.yellow, borderRadius: radii.label, padding: '0 10px' }}>以外</span>的那一层。</Punch>
		</PartFrame>
	);
}
