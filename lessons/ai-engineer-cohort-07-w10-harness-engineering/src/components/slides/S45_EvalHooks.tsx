import { colors } from '../ui';
import { PartFrame, Side, Punch, Mark } from './_shared';

// Evaluation hooks 插在哪
export default function S45_EvalHooks() {
	const item = (t: string) => <span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>· {t}</span>;
	return (
		<PartFrame part="p8" title="Evaluation hooks：质检组抽查录音" subtitle="eval 不只在上线前跑一次；harness 里留好插口。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
				<Side label="在线：跑的时候" labelBg={colors.green} minHeight={300}>
					{item('post-tool：回执和请求对得上吗')}
					{item('结束时：交接单四样齐不齐')}
					{item('抽一部分 run 送人工评分')}
				</Side>
				<Side label="离线：跑完之后" labelBg={colors.blue} delay={0.3} minHeight={300}>
					{item('trace → replay → 进 eval set')}
					{item('改了 prompt 或换了模型，先拿旧录音回归')}
					{item('接回 W5 / W6 的 eval pipeline')}
				</Side>
			</div>
			<Punch delay={0.9}>出过事的 run，<Mark color={colors.green}>都应该变成一条 eval case</Mark>。</Punch>
		</PartFrame>
	);
}
