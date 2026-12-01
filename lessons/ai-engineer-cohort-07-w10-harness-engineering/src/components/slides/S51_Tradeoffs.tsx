import { colors } from '../ui';
import { PartFrame, TwoCol, Punch, Mark } from './_shared';

// 取舍：不是每个 Agent 都要全套
export default function S51_Tradeoffs() {
	return (
		<PartFrame part="p9" title="取舍：不是每个 Agent 都要全套" subtitle="先看它能动什么，再决定做多少。">
			<TwoCol left="Agent 能做什么" right="至少要有" leftBg={colors.purple} fontSize={24} rows={[
				['只读：查资料、回答问题', '② 上下文 · ④ 预算 · ⑥ 记录'],
				['会写，但能撤回', '再加 ① 状态在外面 · ③ 审批规则'],
				['会动钱、会发消息', '六条一条都不能少'],
			]} />
			<Punch delay={0.8}>复杂度是成本。<Mark>按副作用等级决定</Mark>，不是越全越好。</Punch>
		</PartFrame>
	);
}
