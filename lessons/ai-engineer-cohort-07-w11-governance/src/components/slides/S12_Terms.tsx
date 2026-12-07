import { colors } from '../ui';
import { PartFrame, TermTable } from './_shared';

// 定义：六个词（术语 · 大白话 · 客服中心）
export default function S12_Terms() {
	return (
		<PartFrame part="basics" title="今天的六个词" subtitle="还是 W10 那个客服中心，往上多了一层：管理层和风控部。">
			<TermTable color={colors.orange} rows={[
				{ term: 'Governance', say: '公司内部的管理制度：谁决定、谁签字、谁负责', co: '谁能开窗口、谁签字、谁质检、出事谁扛' },
				{ term: 'Compliance', say: '外面的法律要求', co: '消费者法、隐私法：不由公司说了算' },
				{ term: 'Safety', say: '技术上的防护', co: '窗口本身的锁和监控：W10 那一套' },
				{ term: 'Risk register', say: '风险台账：每个风险怎么防、证据、谁负责', co: '风控部那本账' },
				{ term: 'Release gate', say: '上线前的验收：证据够才放行', co: '开业验收' },
				{ term: 'Residual risk', say: '做完所有防护后还剩下的风险', co: '验收时有人签字“这些我认了”' },
			]} />
		</PartFrame>
	);
}
