import { colors } from '../ui';
import { PartFrame, Checklist, Punch, Mark } from './_shared';

// 重大变更 → 重新过门槛
export default function S46_Change() {
	return (
		<PartFrame part="ops" title="这些都算重大变更：重新过门槛" subtitle="上线那天的证据，只证明上线那天的系统。系统变了，证据就过期了。">
			<Checklist color={colors.yellow} fontSize={24} items={[
				{ t: '换模型，或者模型版本变了', d: '#14 · W12 的 router 也算' },
				{ t: '改 system prompt', d: '复习第 5 题' },
				{ t: '加工具，或者工具的副作用等级变了', d: 'W10 #3' },
				{ t: '换数据源、换供应商', d: '第 6 部分' },
				{ t: '改门槛，或者服务的人群变了', d: '第 4 部分' },
			]} />
			<Punch>防 #14：<Mark>固定模型版本</Mark>，供应商换版本先在测试环境过门槛，再切。</Punch>
		</PartFrame>
	);
}
