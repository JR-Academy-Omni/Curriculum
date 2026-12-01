import { colors } from '../ui';
import { PartFrame, TwoCol, Punch, Mark } from './_shared';

// 谁负责什么：SDK 给机制，harness 给策略
export default function S09_WhoOwns() {
	return (
		<PartFrame part="p1" title="SDK 给机制，harness 给策略" subtitle="同一件事，左边是“能做”，右边是“该怎么做”。">
			<TwoCol left="SDK 提供（机制）" right="Harness 决定（策略）" rows={[
				['跑 loop、执行工具调用', '什么时候停，停了交给谁'],
				['session 存储与 resume', '业务状态：等审批、已退款、要人工'],
				['上下文快满时自动压缩', '什么时候压，哪些事实必须钉住'],
				['hook 的挂载点', 'hook 里的规则：谁能退多少'],
				[<code key="a">max_turns · max_budget_usd</code>, 'run 级预算账本，跨 resume 累计'],
				['每次工具调用有 ID', '幂等 key、意图记录、恢复时对账'],
			]} />
			<Punch delay={0.9}>W7 学的大多在左列。<Mark color={colors.orange}>今天讲右列。</Mark></Punch>
		</PartFrame>
	);
}
