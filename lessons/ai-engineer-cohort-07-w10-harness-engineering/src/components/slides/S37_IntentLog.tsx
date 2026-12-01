import { colors } from '../ui';
import { PartFrame, Flow, Terminal, Side, SourceLine, Mark } from './_shared';

// 解法：先记意图 → 带 key 执行 → 记结果；恢复时对账
export default function S37_IntentLog() {
	return (
		<PartFrame part="p7" title="先记意图，再带 key 执行，再记结果" subtitle="去窗口之前，先在进度表写“准备付款，单号 run-A7168:1”。">
			<Flow color={colors.purple} minHeight={140} zhSize={24} steps={[
				{ en: '① intent', zh: '写意图：pending', d: 'key = run_id + step，harness 生成' },
				{ en: '② act', zh: '带 key 调用', d: '后台见到同一个 key，不会再退' },
				{ en: '③ result', zh: '写结果：done', d: '回执存下' },
			]} />
			<div style={{ display: 'grid', gridTemplateColumns: '1.2fr .8fr', gap: 20, marginTop: 18, alignItems: 'start' }}>
				<Terminal title="参考 runtime 真实运行 · 节选 · 设计 C：intent log + harness 生成 key" fontSize={17} hot={[3, 5]} lines={[
					'step 1  intent issue_refund pending  [key=run-A7168:1]',
					'step 1  execute_tool issue_refund    [key=run-A7168:1]',
					'#       （进程退出：记账成功、回执返回前）',
					'reconcile issue_refund  [found=True key=run-A7168:1]',
					'run_end completed',
					'ledger  RF-001  A7168  129.0  key=run-A7168:1     （只有一行）',
				]} />
				<Side label="恢复时" labelBg={colors.purple} delay={0.6}>
					<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>看到 pending 的意图 → 先用同一个 key 查后台 → 已做就补记结果，没做就用<Mark>同一个 key</Mark>重调。</span>
					<span style={{ fontSize: 21, fontWeight: 900, color: colors.red }}>绝不生成新 key。</span>
				</Side>
			</div>
			<SourceLine>Temporal 文档：Activity 至少执行一次，Worker 执行完、上报前崩溃会重试；key 用 Workflow Run ID + Activity ID 组合（2026-12-01）</SourceLine>
		</PartFrame>
	);
}
