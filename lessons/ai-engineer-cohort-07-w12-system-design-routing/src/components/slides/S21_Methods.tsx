import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, card, muted, TermPill, SourceLine } from './_shared';

const methods = [
	{ k: '规则', en: 'rules', how: '按任务类型和 Tier 写死', good: '可解释、可审计', bad: '新任务要人加规则', ck: 'CareKind 主用：Tier 决定最低档', color: colors.green },
	{ k: '分类器', en: 'classifier', how: '小模型先判任务类型或难度', good: '能处理没见过的说法', bad: '分类器本身要单独评测', ck: '用来判“这是哪类事件”', color: colors.blue },
	{ k: '先小后大', en: 'cascade', how: '先用小档，没把握再升级', good: '大部分请求很便宜', bad: '全靠“没把握”判得准', ck: '只用在 Tier 1；Tier 3 不用', color: colors.yellow },
	{ k: '让模型来分', en: 'LLM router', how: '让一个模型决定交给谁', good: '最灵活', bad: '难审计、难复现', ck: '不用：风险等级不能让模型自己定（W11）', color: colors.red },
];

// 四种路由方式 + 换模型 cache 失效
export default function S21_Methods() {
	return (
		<PartFrame part="route" title="四种分法，CareKind 用哪种？" titleSize={52}>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
				{methods.map((m, i) => (
					<motion.div key={m.k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
						style={{ ...card, borderTop: `12px solid ${m.color}`, padding: '14px 16px', display: 'grid', alignContent: 'start', gap: 9 }}>
						<span style={{ fontSize: 30, fontWeight: 900 }}>{m.k}</span>
						<span><TermPill bg={m.color} fontSize={16}>{m.en}</TermPill></span>
						<span style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.45 }}>{m.how}</span>
						<span style={{ fontSize: 18, fontWeight: 700, color: muted, lineHeight: 1.45 }}>好处：{m.good}</span>
						<span style={{ fontSize: 18, fontWeight: 700, color: muted, lineHeight: 1.45 }}>代价：{m.bad}</span>
						<span style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.45, borderTop: `1px dashed ${colors.dark}`, paddingTop: 8 }}>{m.ck}</span>
					</motion.div>
				))}
			</div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.8 }}
				style={{ ...card, marginTop: 16, padding: '12px 20px', borderLeft: `12px solid ${colors.orange}`, fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>
				别忘了 W2：换模型，前缀 cache 就用不上了。同一件事中途来回换模型，不一定更省。
			</motion.div>
			<SourceLine>延伸阅读：RouteLLM（Ong et al., arXiv:2406.18665），研究用数据训练 router。</SourceLine>
		</PartFrame>
	);
}
