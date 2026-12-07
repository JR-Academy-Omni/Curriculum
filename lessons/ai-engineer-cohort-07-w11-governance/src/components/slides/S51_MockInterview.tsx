import { useState } from 'react';
import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Side, RevealButton, card } from './_shared';

// 模拟面试：60 秒回答模板 + 示范
const steps = ['先分级：它能动什么、伤到谁', '再讲三道关：怎么放行、谁签字、怎么停', '讲一个失败：哪张事故单、怎么防', '讲取舍：哪些不做'];

export default function S51_MockInterview() {
	const [open, setOpen] = useState(false);
	return (
		<PartFrame part="wrap" title="面试：你怎么决定一个 AI 系统能上线？" titleSize={46} subtitle="60 秒，四步。">
			<div style={{ display: 'grid', gridTemplateColumns: '.8fr 1.2fr', gap: 24, alignItems: 'start' }}>
				<Side label="60 秒四步" labelBg={colors.purple}>
					<div style={{ display: 'grid', gap: 10 }}>
						{steps.map((s, i) => (
							<motion.div key={s} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: 0.2 + i * 0.1 }}
								style={{ ...card, display: 'flex', gap: 12, alignItems: 'center', padding: '10px 14px' }}>
								<span style={{ fontFamily: fonts.mono, fontSize: 22, fontWeight: 700 }}>{i + 1}</span>
								<span style={{ fontSize: 22, fontWeight: 800 }}>{s}</span>
							</motion.div>
						))}
					</div>
				</Side>
				<div style={{ ...card, padding: '18px 24px', display: 'grid', gap: 14 }}>
					<div><RevealButton open={open} label="看示范回答" onClick={() => setOpen((v) => !v)} /></div>
					{open && (
						<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.65 }}>
							“我先分级。退款 Agent 对外、动钱，是高风险。高风险我盯三件事。第一，门槛在跑 eval 之前定好，分硬门槛和软门槛，重复退款必须是 0，不进平均分。第二，每个决定有名字：工程交证据，业务负责人批上线、签残余风险，写代码的人不批自己。第三，能停：值班一个人就能按 kill switch，A2A 委托一键撤销，换模型版本算重大变更、要重过门槛。典型的失败是总分 96 就上线，重复退款被平均掉了。代价是流程慢一点，所以只读的 FAQ 机器人我只做登记和基础 eval。”
						</motion.div>
					)}
				</div>
			</div>
		</PartFrame>
	);
}
