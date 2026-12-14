import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, card, muted, Reveal, TermPill, Table } from './_shared';

const lines = [
	'我做了一个 AI 护理记录系统。',
	'用了最先进的大模型，加了 RAG 和 Agent。',
	'准确率很高。',
	'已经达到工业级。',
	'能大幅提升护士效率。',
];

// 弱介绍：当面试官，圈出要追问的句子
export default function S11_WeakPitch() {
	return (
		<PartFrame part="pitch" title="先听一段弱介绍：你会追问哪几句？" titleSize={50}>
			<div style={{ display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 24, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 10 }}>
					<div><TermPill bg={colors.dark}>候选人的 2 分钟（节选）</TermPill></div>
					{lines.map((l, i) => (
						<motion.div key={l} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
							style={{ ...card, display: 'flex', gap: 14, alignItems: 'center', padding: '12px 18px' }}>
							<NumberBadge>{i + 1}</NumberBadge>
							<span style={{ fontSize: 27, fontWeight: 800 }}>{l}</span>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 14 }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 26, fontWeight: 900 }}>
						<TermPill bg={colors.red}>面试官</TermPill>在聊天框写编号，比如“3 4”
					</div>
					<Reveal label="看面试官会怎么问">
						<Table cols="60px 1fr" fontSize={21} head={['句', '面试官会问']} rows={[
							['1', '你具体做了哪一块？'],
							['2', '为什么需要 RAG 和 Agent？不用会怎样？'],
							['3', '多少？在什么数据上测的？'],
							['4', '凭什么？拿什么证明？'],
							['5', '测过吗？跟什么比？'],
						]} />
						<div style={{ marginTop: 12, fontSize: 23, fontWeight: 900 }}>五句都会被追，因为<span style={{ color: colors.red }}>没有一句拿得出证据</span>。</div>
					</Reveal>
					<div style={{ fontFamily: fonts.mono, fontSize: 16, color: muted }}>教学示例</div>
				</div>
			</div>
		</PartFrame>
	);
}
