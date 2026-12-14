import { colors } from '../ui';
import { PartFrame, TermTable } from './_shared';

// 第 2 段开场：面试官的问题 + 六个词（养老院分诊类比）
export default function S17_RouterTerms() {
	return (
		<PartFrame part="route" title="“每一步都用最强的模型？”——先认识六个词" titleSize={48} subtitle="面试官：“一句话要调好几次模型，你每次都用最强的？”">
			<TermTable color={colors.red} coHead="在养老院里" rows={[
				{ term: 'Model router', say: '每次调模型之前，决定交给哪个模型', co: '分诊：看一眼，决定这件事交给谁' },
				{ term: 'Routing policy', say: '分诊规则，写成配置，有版本号', co: '墙上贴的分诊规则表' },
				{ term: 'Capability matrix', say: '每个模型会什么、在哪、多少钱', co: '值班表：谁会什么、有没有资格' },
				{ term: 'Model adapter', say: '统一接口，换供应商不改业务代码', co: '统一格式的交接单' },
				{ term: 'Fallback', say: '首选不可用时的替补', co: '替班：替班的人也要有同样资格' },
				{ term: 'Human escalation', say: '不再换模型，交给人', co: '叫 RN 来' },
			]} />
		</PartFrame>
	);
}
