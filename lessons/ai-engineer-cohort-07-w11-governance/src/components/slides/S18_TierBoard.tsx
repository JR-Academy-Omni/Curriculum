import { colors } from '../ui';
import { PartFrame, Mark } from './_shared';
import { SortBoard } from '../board';

// 检查点：五个 Agent 分级。风险等级 = 副作用等级 × 受影响的人
export default function S18_TierBoard() {
	return (
		<PartFrame part="intake" title="风险分级 = 副作用等级 × 受影响的人" titleSize={46} subtitle="每个 Agent 放哪一级？">
			<SortBoard minHeight={250} trayCols={5}
				zones={[
					{ id: 'low', zh: '低', hint: '要：登记 + 基础 eval', color: colors.green },
					{ id: 'mid', zh: '中', hint: '再加：owner + 能撤回 + 抽检', color: colors.yellow },
					{ id: 'high', zh: '高', hint: '再加：影响评估 + 发布门槛签字 + 事故演练', color: colors.red },
				]}
				cards={[
					{ id: 'faq', zh: 'FAQ 机器人', sub: '只读 · 公开政策', answer: 'low' },
					{ id: 'note', zh: '写备注 Agent', sub: '可撤销的写 · 内部', answer: 'mid' },
					{ id: 'refund', zh: '退款 Agent', sub: '对外 · 动钱', answer: 'high' },
					{ id: 'dun', zh: '催付款 Agent', sub: '对外 · 老年客户', answer: 'high' },
					{ id: 'med', zh: 'CareKind 用药提醒', sub: '影响老人健康', answer: 'high' },
				]}
				reveal={<>同样是发消息，<Mark>发给谁</Mark>决定了它多危险。分级不能交给模型自己判断。</>}
			/>
		</PartFrame>
	);
}
