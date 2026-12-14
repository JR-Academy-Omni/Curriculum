import { useState } from 'react';
import { motion } from 'framer-motion';
import { colors } from '../ui';
import { NumberBadge } from '../deck';
import { PartFrame, card, RevealButton, TermPill } from './_shared';

const qs = [
	{ q: '草稿用了“她很难搞”这种标签', a: 'Prompt', c: colors.blue },
	{ q: '探视政策上个月改了，回答还是旧的', a: 'RAG（版本过滤）', c: colors.purple },
	{ q: '草稿把房间号写错了', a: 'Tools（查名单，不让模型记）', c: colors.orange },
	{ q: '每到月底，模型账单超预算', a: 'Routing', c: colors.red },
	{ q: '每家机构的模板词表，每次都要重新告诉模型', a: 'Memory / 配置', c: colors.green },
	{ q: '前面都试过了，几十种机构模板格式还是不稳', a: '可以考虑 Fine-Tuning', c: colors.dark },
];

// 检查点：六个 CareKind 问题选手段（点“看答案”后每题下面出现答案）
export default function S33_BoundaryCheck() {
	const [open, setOpen] = useState(false);
	return (
		<PartFrame part="tools" title="六个问题，各用什么手段？" titleSize={52} subtitle="在聊天框写，比如“1 Prompt 2 RAG …”。">
			<div style={{ marginBottom: 12 }}><RevealButton open={open} label="看答案" onClick={() => setOpen((v) => !v)} /></div>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
				{qs.map((x, i) => (
					<motion.div key={x.q} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.08 }}
						style={{ ...card, display: 'grid', gap: 10, padding: '14px 18px', minHeight: 124, alignContent: 'start' }}>
						<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
							<NumberBadge>{i + 1}</NumberBadge>
							<span style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.4 }}>{x.q}</span>
						</div>
						{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ paddingLeft: 60 }}><TermPill bg={x.c} fontSize={18}>{x.a}</TermPill></motion.div>}
					</motion.div>
				))}
			</div>
		</PartFrame>
	);
}
