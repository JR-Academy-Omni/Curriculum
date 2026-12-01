import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Punch, Mark, TermPill, card, muted } from './_shared';

// Context assembly：每一轮的组装顺序
const layers = [
	{ zh: '固定前缀', d: 'system prompt + 工具定义', tag: '不变 · 吃 W2 的缓存', bg: '#f3ece6' },
	{ zh: '本单要点卡', d: '订单号、金额、客户原话“只退一半”、审批状态', tag: '每轮从 Run store 重新注入', bg: colors.yellow, hot: true },
	{ zh: '最近几轮', d: '对话和工具调用', tag: '会被压缩', bg: colors.white },
	{ zh: '本轮 tool result', d: '截断后、标成数据（第 19 页）', tag: '新进来的', bg: colors.white },
];

export default function S17_Assembly() {
	return (
		<PartFrame part="p3" title="Context assembly：每一轮按这个顺序摆" subtitle="越靠上越稳定（缓存命中），越靠下越新。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.3fr .7fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 10 }}>
					{layers.map((l, i) => (
						<motion.div key={l.zh} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
							style={{ ...card, background: l.bg, padding: '14px 20px', display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: 14, alignItems: 'center', ...(l.hot ? { borderWidth: 3, boxShadow: `5px 5px 0 ${colors.dark}` } : {}) }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 24, fontWeight: 700 }}>{i + 1}</span>
							<div style={{ display: 'grid', gap: 3 }}>
								<span style={{ fontSize: 27, fontWeight: 900 }}>{l.zh}</span>
								<span style={{ fontSize: 20, fontWeight: 700, color: muted }}>{l.d}</span>
							</div>
							<TermPill bg={l.hot ? colors.white : '#efe7df'} fontSize={16}>{l.tag}</TermPill>
						</motion.div>
					))}
				</div>
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.7 }}
					style={{ ...card, padding: '20px 22px', display: 'grid', gap: 14, background: colors.dark, color: colors.white }}>
					<span style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.4 }}>关键事实不靠对话历史活下来。</span>
					<span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.5, color: '#d8d8dd' }}>它们存在 Run store，每一轮重新摆上桌。压缩压的是“最近几轮”，压不到这张卡。</span>
					<span style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5, color: colors.yellow }}>客服中心：桌上永远压着一张“本单要点”卡。</span>
				</motion.div>
			</div>
			<Punch delay={1}>事故单 #2 的修法：<Mark>“只退一半”写进要点卡</Mark>，不留在聊天记录里。</Punch>
		</PartFrame>
	);
}
