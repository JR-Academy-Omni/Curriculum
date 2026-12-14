import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Claim, HintBar, Reveal, ChainList, Answer4, TermPill } from './_shared';

// 当面试官（无提示）：“99%，可以上线了”；再当候选人
export default function S31_GateChain() {
	return (
		<PartFrame part="gate" title="不给提示：这句话，你追三层，再自己答" titleSize={46}>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, alignItems: 'start' }}>
				<Claim>“归属准确率 99%，可以上线了。”</Claim>
				<HintBar level="none" />
			</div>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.3 }}
				style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 16, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 10 }}>
					<div><TermPill bg={colors.red}>面试官</TermPill></div>
					<Reveal label="看追问链">
						<ChainList steps={[
							{ q: '99% 是在什么数据上？多少条？', tests: '量化' },
							{ q: '同名老人、只说“她”的，单独看是多少？', tests: '切片' },
							{ q: '上线后怎么知道它变差了？谁能停？', tests: '演进 + 治理' },
						]} />
					</Reveal>
				</div>
				<div style={{ display: 'grid', gap: 10 }}>
					<div><TermPill bg={colors.green}>候选人</TermPill></div>
					<Reveal label="看强回答">
						<Answer4 fontSize={19} items={[
							'99% 是合成数据上 200 条 golden set 的结果，不是真实试点。',
							'按切片看：同名老人 96%（教学示例），所以同名一律强制人工；错配进正式记录 = 0。',
							'上线后看护士改归属的次数；每周抽查。超线就停自动分配，全部转人工。',
							'自动分配率会降一些，换准确率。',
						]} />
					</Reveal>
				</div>
			</motion.div>
		</PartFrame>
	);
}
