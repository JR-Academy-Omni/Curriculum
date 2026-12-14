import { colors } from '../ui';
import { PartFrame, Table, Checklist, Side } from './_shared';

// 三级审核 + 四条红线（来源：CareKind 主 PRD §6.5、§9 护栏 G1–G3、G9）
export default function S09_Rules() {
	return (
		<PartFrame part="know" title="三级审核 + 四条红线" subtitle="今天每个设计决定，都要回到这一页检查。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 24, alignItems: 'start' }}>
				<Side label="按风险分级审核" labelBg={colors.blue}>
					<Table cols="130px 1fr 1fr" fontSize={21} head={['分级', '例子', '谁确认']} rows={[
						['Tier 1 常规', '饮食、睡眠、活动', 'PCW 可以确认'],
						['Tier 2 临床观察', '疼痛、皮肤、生命体征叙述', 'RN 审核'],
						['Tier 3 敏感事件', '跌倒、受伤、病情变化', '只有 RN，逐条确认'],
					]} />
				</Side>
				<Side label="四条红线" labelBg={colors.red} delay={0.3}>
					<Checklist color={colors.red} fontSize={22} items={[
						{ t: '没有人确认，草稿不能进正式记录' },
						{ t: '只写说过的；数值逐字照录' },
						{ t: '不诊断、不做风险预测' },
						{ t: '数据和模型推理都在澳洲境内' },
					]} />
				</Side>
			</div>
		</PartFrame>
	);
}
