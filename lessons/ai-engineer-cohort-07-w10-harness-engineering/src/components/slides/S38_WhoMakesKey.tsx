import { colors } from '../ui';
import { PartFrame, Code, Side, Punch, Mark, Badge } from './_shared';

// 幂等 key 由谁生成：W7 → W10 的衔接
export default function S38_WhoMakesKey() {
	return (
		<PartFrame part="p7" title="幂等 key，不能让模型编" subtitle="W7 的写法在 demo 里够用；上生产要换一种。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 10 }}>
					<div><Badge>W7 原文 · agent.py task_for()</Badge></div>
					<Code fontSize={17} hot={[1]} lines={['"符合条件就调用 issue_refund 退款"', '"（idempotency_key 用 refund-{order_id}）"']} />
					<Side label="交给模型的问题" labelBg={colors.red} delay={0.4}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>① 模型这次换了个写法 → 新 key → 退两次（第 36 页）</span>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>② 同一订单合法的第二笔部分退款 → 被当成重复挡掉</span>
					</Side>
				</div>
				<div style={{ display: 'grid', gap: 10 }}>
					<div><Badge>W7 原文 · agent.py make_gate()：用 hook 注入 approval_id</Badge></div>
					<Code fontSize={17} hot={[1]} lines={['"permissionDecision": "allow",', '"updatedInput": {**args, "approval_id": approval_id},']} />
					<Side label="生产做法" labelBg={colors.green} delay={0.6}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>harness 用 run_id + step 生成 key，用同一招 <Mark>updatedInput</Mark> 注入。</span>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>模型看不到，也编不出来。</span>
					</Side>
				</div>
			</div>
			<Punch delay={1}>W7 已经这样对待 approval_id。今天把 key 也这样对待。</Punch>
		</PartFrame>
	);
}
