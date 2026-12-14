import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, card, muted, Reveal, TermPill, ChainList } from './_shared';

const grid = [
	{ k: '问题', color: colors.blue, t: '养老院护理员一班要补很多英文记录，事后补、容易漏，也难审计。' },
	{ k: '我的角色', color: colors.purple, t: '我负责 AI 后端。实现了起草流水线和 eval；routing 是我设计的，还没上线。' },
	{ k: '架构一句话', color: colors.orange, t: '整班口述 → 切事件 → 归到老人 → 按风险起草 → 护士确认才归档；每次调模型都经过 router。' },
	{ k: '关键决策', color: colors.red, t: '一句话拆成多步；只在本班名单里匹配老人；Tier 3 只走最高档、不降级；数据和推理都在澳洲。' },
	{ k: '结果', color: colors.green, t: '合成数据 200 条 golden set：归属准确率 99.5%，Tier 3 错配 0。还没有真实试点数据。' },
];

// 强介绍：五格模板；当面试官圈三句
export default function S12_StrongPitch() {
	return (
		<PartFrame part="pitch" title="强介绍：五格，每格一两句" titleSize={50} subtitle="数字是教学示例。注意它主动说了“还没上线”“还没有真实数据”。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 22, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 9 }}>
					{grid.map((g, i) => (
						<motion.div key={g.k} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
							style={{ ...card, display: 'grid', gridTemplateColumns: '130px 1fr', gap: 12, alignItems: 'center', padding: '10px 16px', borderLeft: `10px solid ${g.color}` }}>
							<span style={{ fontSize: 22, fontWeight: 900 }}>{g.k}</span>
							<span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.45 }}>{g.t}</span>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 12 }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 25, fontWeight: 900 }}>
						<TermPill bg={colors.red}>面试官</TermPill>还是会追。你会圈哪三句？
					</div>
					<Reveal label="看面试官会圈哪三句">
						<ChainList prefix="圈" suffix="" indent={false} steps={[
							{ q: '“归属准确率 99.5%”：200 条够吗？同名老人单独看多少？', tests: '量化：数字的来源和切片' },
							{ q: '“Tier 3 只走最高档”：最高档挂了怎么办？', tests: '失败：有没有想过兜底' },
							{ q: '“routing 是我设计的”：没上线，你怎么知道它省钱、不降质量？', tests: '诚实 + 深度：设计有没有验证方法' },
						]} />
						<div style={{ marginTop: 10, fontSize: 20, fontWeight: 800, color: muted }}>规律：每一句“工业级”的说法，都是一个追问入口。</div>
					</Reveal>
				</div>
			</div>
		</PartFrame>
	);
}
