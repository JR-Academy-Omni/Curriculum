import { colors } from '../ui';
import { PartFrame, Flow, Code, Side, Badge } from './_shared';

// 受控 loop = 一个 step 函数（示意）
export default function S15_StepLoop() {
	return (
		<PartFrame part="p2" title="受控 loop：每一步都从存储读、写回存储" subtitle="进程可以在任何一行死掉；下一个进程从存储里接着走。">
			<Flow color={colors.blue} minHeight={120} zhSize={23} steps={[
				{ en: 'load', zh: '读状态' },
				{ en: 'assemble', zh: '组装 context' },
				{ en: 'decide', zh: '调模型' },
				{ en: 'check', zh: '登记 · 权限 · 预算' },
				{ en: 'act', zh: '执行工具' },
				{ en: 'record', zh: '写 checkpoint + trace' },
			]} />
			<div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 20, marginTop: 18 }}>
				<Code title="示意 · 不是可运行代码" fontSize={18} hot={[1, 7]} lines={[
					'while True:',
					'    run = store.load(run_id)              # 每一步都从存储读',
					'    if run.status != "running": return run.status',
					'    if budget.exhausted(run): return finish("budget_exhausted")',
					'    action = model.decide(assemble_context(run))',
					'    verdict = pipeline.check(action)      # 第 4、5 部分',
					'    result = execute(action)              # 可能死在这里（第 7 部分）',
					'    store.checkpoint(run, result)         # 写回存储，再下一步',
				]} />
				<div style={{ display: 'grid', gap: 14 }}>
					<Side label="用 Agent SDK" labelBg={colors.blue} delay={0.5}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.45 }}>内层 loop 归 SDK；harness 包在外层，用 hooks 插进内层。</span>
					</Side>
					<Side label="直接用 Messages API" labelBg={colors.yellow} delay={0.6}>
						<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.45 }}>loop 本身也归你（或交给 Client SDK 的 beta tool runner）。</span>
					</Side>
					<div><Badge>来源：Agent SDK overview · 2026-12-01</Badge></div>
				</div>
			</div>
		</PartFrame>
	);
}
