import { PartFrame, Table, Punch } from './_shared';

// 五种失败，各怎么处理
export default function S26_Failures() {
	return (
		<PartFrame part="gate" title="先分清：是哪一种失败？" titleSize={52} subtitle="五种失败，处理方法不一样。不要一律“换个模型重试”。">
			<Table cols="230px 1fr 1.3fr" fontSize={21} head={['失败', '例子', '怎么处理']} rows={[
				['Timeout 超时', '30 秒没回', '带同一个幂等 key 重试一次；还不行走 fallback'],
				['Provider 故障', '整个区域不可用', 'fallback 到同样过了硬过滤的替补；没有就交给人'],
				['Refusal 拒答', '模型不肯写受伤的描述', '不换模型硬绕；标记出来，交 RN 手写'],
				['格式错 · 低置信', '缺字段；归属不确定', '修一次；还不行进待确认队列'],
				['预算用完', '一班的调用超了上限', '停下来交接；不偷偷降档（W10）'],
			]} />
			<Punch delay={0.9} size={27} mt={18}>每一种失败，最后一级都是“交给人”。</Punch>
		</PartFrame>
	);
}
