import { colors } from '../ui';
import { PartFrame, Code, Rows, Badge } from './_shared';

// Model routing 插入点（怎么选 W12 讲）
export default function S46_RoutingPoint() {
	return (
		<PartFrame part="p8" title="Model routing：只先标出插口在哪" subtitle="今天只讲位置；按什么选、怎么评估，W12 讲。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 22, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 8 }}>
					<div><Badge>示意</Badge></div>
					<Code fontSize={19} hot={[3]} lines={[
						'run = store.load(run_id)',
						'ctx = assemble_context(run)',
						'',
						'model = choose_model(step, run, budget)   # ← 插口',
						'action = model.decide(ctx)',
					]} />
				</div>
				<Rows color={colors.green} fontSize={21} items={[
					{ say: '每次模型调用之前，不只在入口', term: '位置' },
					{ say: '能拿到 step、状态、剩余预算', term: '输入' },
					{ say: '换模型会让 prompt cache 失效（W2）', term: '代价' },
					{ say: '按什么选、怎么评估', term: 'W12' },
				]} />
			</div>
		</PartFrame>
	);
}
