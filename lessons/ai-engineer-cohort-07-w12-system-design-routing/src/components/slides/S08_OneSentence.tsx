import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, card, softShadow, muted, TermPill } from './_shared';

const drafts = [
	{ t: 'progress note', d: '日常记录' },
	{ t: 'incident report 草稿', d: '事故报告' },
	{ t: '跌倒后记录', d: '只填说过的字段，其余“请填写”' },
	{ t: '家属沟通记录', d: '说了“已通知女儿”才生成' },
	{ t: '交班要点', d: '给下一班' },
];

// Mrs Smith 一句话 → 五份草稿（例句来自 CareKind 主 PRD §4，虚构人物）
export default function S08_OneSentence() {
	return (
		<PartFrame part="know" title="说一次，生成五份草稿" subtitle="例句来自 CareKind 的 PRD，人物是虚构的。">
			<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }}
				style={{ ...card, background: colors.dark, color: colors.white, padding: '20px 28px', fontSize: 31, fontWeight: 800, lineHeight: 1.5 }}>
				<span style={{ marginRight: 12 }}><TermPill bg={colors.yellow} fontSize={18}>PCW 口述</TermPill></span>
				“Mrs Smith 下午 3 点在浴室滑倒，右手腕擦伤，意识清醒，已通知 RN 和她女儿。”
			</motion.div>
			<div style={{ textAlign: 'center', fontSize: 40, fontWeight: 900, margin: '6px 0' }}>↓</div>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
				{drafts.map((d, i) => (
					<motion.div key={d.t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
						style={{ ...card, boxShadow: softShadow, borderTop: `12px solid ${colors.blue}`, padding: '16px 16px', minHeight: 170, display: 'grid', alignContent: 'start', gap: 10 }}>
						<span style={{ fontSize: 25, fontWeight: 900, lineHeight: 1.3 }}>{d.t}</span>
						<span style={{ fontSize: 19, fontWeight: 700, color: muted, lineHeight: 1.45 }}>{d.d}</span>
					</motion.div>
				))}
			</div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 1.0 }}
				style={{ ...card, marginTop: 16, padding: '12px 20px', borderLeft: `12px solid ${colors.red}`, fontSize: 23, fontWeight: 800 }}>
				还会弹一条提示：“可能需要按 SIRS 评估”（澳洲养老院的严重事件上报制度）。系统只提示，不替人判断、不代为上报。
			</motion.div>
		</PartFrame>
	);
}
