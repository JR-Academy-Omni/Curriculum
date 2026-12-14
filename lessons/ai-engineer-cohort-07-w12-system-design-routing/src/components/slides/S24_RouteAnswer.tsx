import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { AnswerPage, card } from './_shared';

// 当候选人：routing 的强答 + 成本总账
export default function S24_RouteAnswer() {
	return (
		<AnswerPage part="route" title="当候选人：怎么讲一个“设计了、还没上线”的东西"
			question="“降多少？质量真的没降？”"
			weak="“小模型便宜很多，能省一大半，质量差不多。”"
			weakWhy="“一大半”“差不多”没有来源；没算返工；把设计说得像实测。"
			strong={[
				'按任务和 Tier 用规则路由；Tier 3 不参与，永远最高档。Tier 3 不降质量是结构保证，不是统计结果。',
				'这是设计，还没上线。golden set 离线回放：调用费约为全用最高档的 40%（教学示例）；门槛是 RN 修改量不高于基线。',
				'哪类任务修改量变高，就调回中档；规则有版本号，能回滚。',
				'多一套配置和评测要维护；换模型 cache 失效，同一件事中途不换。',
			]}
			footer={<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.6 }}
				style={{ ...card, padding: '10px 18px', borderLeft: `10px solid ${colors.orange}`, display: 'flex', gap: 14, alignItems: 'center', fontSize: 21, fontWeight: 800 }}>
				<span style={{ fontFamily: fonts.mono, fontSize: 17 }}>成本总账</span>
				一条记录的真实成本 = 调用费 + 重试 + RN 返工时间 + cache 失效
			</motion.div>}
		/>
	);
}
