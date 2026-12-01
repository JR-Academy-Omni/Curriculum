import { colors } from '../ui';
import { PartFrame, TwoCol, Punch } from './_shared';

// 能不能重试：W7 经验法则的生产版
export default function S40_RetryMatrix() {
	return (
		<PartFrame part="p7" title="能不能重试？看两件事：写没写、有没有 key" subtitle="W7 经验法则的生产版。">
			<TwoCol left="情况" right="怎么做" leftBg={colors.blue} rows={[
				['只读调用失败', '等一会儿再试（退避重试）'],
				['写操作，有幂等 key', '用同一个 key 重试'],
				['写操作，没有 key', '先查状态；查不到，交给人'],
				['超时，不知道成没成', '先查，再决定'],
				['模型调用失败', '可以重试；账本和 trace 不重复记'],
			]} fontSize={24} />
			<Punch delay={0.9}>一句话：读可以随便重试，写要先问“它成功了吗”。</Punch>
		</PartFrame>
	);
}
