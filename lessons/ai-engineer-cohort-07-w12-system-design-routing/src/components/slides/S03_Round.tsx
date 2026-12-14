import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, card, softShadow, muted, Checklist } from './_shared';

const steps = [
	{ t: '你先讲 2–3 分钟', d: '解决什么问题、你负责哪块、架构一句话、关键决策、结果数字', color: colors.blue },
	{ t: '面试官挑句子追问', d: '挑听起来最“工业级”、又最含糊的那句，一句追三层。这是主体', color: colors.red },
	{ t: '收尾问一句', d: '“重来一次你会改什么？还有什么没做到？”', color: colors.green },
];

// 真实的项目深挖轮：三步流程 + 面试官在判断什么
export default function S03_Round() {
	return (
		<PartFrame part="open" title="项目深挖轮，真实长这样" subtitle="常见的形式，各公司细节不同。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 28, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 14 }}>
					{steps.map((s, i) => (
						<motion.div key={s.t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}
							style={{ ...card, boxShadow: softShadow, borderLeft: `14px solid ${s.color}`, padding: '16px 22px', display: 'flex', gap: 16, alignItems: 'center' }}>
							<NumberBadge bg={s.color}>{i + 1}</NumberBadge>
							<div style={{ display: 'grid', gap: 6 }}>
								<span style={{ fontSize: 31, fontWeight: 900 }}>{s.t}</span>
								<span style={{ fontSize: 21, fontWeight: 700, color: muted, lineHeight: 1.45 }}>{s.d}</span>
							</div>
						</motion.div>
					))}
				</div>
				<div style={{ display: 'grid', gap: 12 }}>
					<div style={{ fontFamily: fonts.mono, fontSize: 19, fontWeight: 700 }}>面试官在判断五件事</div>
					<Checklist color={colors.yellow} fontSize={24} items={[
						{ t: '你的角色清不清楚' },
						{ t: '决策有没有理由' },
						{ t: '数字有没有来源' },
						{ t: '敢不敢讲失败' },
						{ t: '知不知道系统的边界' },
					]} />
				</div>
			</div>
		</PartFrame>
	);
}
