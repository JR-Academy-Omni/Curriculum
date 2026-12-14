import { colors } from '../ui';
import { PartFrame, Code, Side, Checklist } from './_shared';

// 一条 routing decision 的 trace（教学示例）+ 改 policy 算重大变更
export default function S30_DecisionEvidence() {
	return (
		<PartFrame part="gate" title="证据 ⑥ 每次路由，留下一条记录" titleSize={52} subtitle="Routing decision evidence。教学示例。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 22, alignItems: 'start' }}>
				<Code fontSize={19} hot={[3, 5, 6, 7]} lines={[
					'{',
					'  "event": "shift-0412 / evt-17",',
					'  "task": "incident_draft",   "tier": 3,',
					'  "policy": "routing-v7",',
					'  "data_class": "health",',
					'  "filtered_out": [{"top-tier·overseas": "residency"},',
					'                   {"small": "tier3_floor"}],',
					'  "chosen": "top-tier·au",   "fallback": null,',
					'  "latency_ms": 7200,   "cost": "…"',
					'}',
				]} />
				<div style={{ display: 'grid', gap: 14 }}>
					<Side label="这条记录能回答" labelBg={colors.blue}>
						<Checklist color={colors.blue} fontSize={21} items={[
							{ t: '用的是哪一版规则' },
							{ t: '谁被筛掉了，为什么' },
							{ t: '有没有走 fallback' },
						]} />
					</Side>
					<Side label="证据 ⑦ 接 W11" labelBg={colors.dark} delay={0.4}>
						<div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>routing-v6 → v7 算重大变更：重跑门槛，业务负责人签字，能一键回滚。</div>
					</Side>
				</div>
			</div>
		</PartFrame>
	);
}
