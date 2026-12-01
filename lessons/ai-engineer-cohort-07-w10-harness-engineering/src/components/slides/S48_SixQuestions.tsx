import { motion } from 'framer-motion';
import { PartFrame, RuleBadge, Punch, card } from './_shared';

// Review 六问：一条规矩一问
const qs = [
	['①', '进程这时死了，状态在哪？'],
	['②', '模型这一轮看到了什么？哪些只是资料？'],
	['③', '这个参数是谁给的？批的是不是它？'],
	['④', '上限在哪？到了交给谁？'],
	['⑤', '同一个请求来两次，会怎样？'],
	['⑥', '出事后，能找到哪一步吗？'],
];

export default function S48_SixQuestions() {
	return (
		<PartFrame part="p9" title="Architecture review：六个问题" subtitle="审任何一份 Agent 设计，都拿这六问过一遍。">
			<div style={{ display: 'grid', gap: 11 }}>
				{qs.map(([n, q], i) => (
					<motion.div key={n} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.12 + i * 0.09 }}
						style={{ ...card, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 18 }}>
						<RuleBadge n={n} size={46} />
						<span style={{ fontSize: 29, fontWeight: 900 }}>{q}</span>
					</motion.div>
				))}
			</div>
			<Punch delay={0.9}>这一页就是今天带走的清单。</Punch>
		</PartFrame>
	);
}
