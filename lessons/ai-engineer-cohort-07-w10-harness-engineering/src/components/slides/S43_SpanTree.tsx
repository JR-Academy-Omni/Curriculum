import { colors } from '../ui';
import { PartFrame, Terminal, Rows, SourceLine, Badge } from './_shared';

// Structured trace：一棵树（参考 runtime 真实运行，设计 C）
export default function S43_SpanTree() {
	return (
		<PartFrame part="p8" title="Structured trace：一次 run 是一棵树" subtitle="每个节点带着 ID；出事时顺着树往下找。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 22, alignItems: 'start' }}>
				<Terminal title="参考 runtime 真实运行 · 节选 · 设计 C" fontSize={16} hot={[7, 9]} lines={[
					'run         invoke_agent refund_agent',
					'  step      step 0',
					'    model     chat scripted-model   [tokens=1000]',
					'    tool      execute_tool get_order',
					'    checkpoint step=1',
					'  step      step 1',
					'    model     chat scripted-model   [tokens=1000]',
					'    intent    issue_refund pending  [key=run-A7168:1]',
					'    tool      execute_tool issue_refund',
					'  reconcile issue_refund  [found=True key=run-A7168:1]',
					'  step      step 2',
					'run_end     completed',
				]} />
				<div style={{ display: 'grid', gap: 10 }}>
					<Rows color={colors.green} fontSize={21} gap={8} pad={9} items={[
						{ say: '哪一次运行', term: 'run_id' },
						{ say: '第几步', term: 'step_id' },
						{ say: '哪一次工具调用', term: 'tool_call_id' },
						{ say: '哪一笔副作用', term: 'idempotency_key', hot: true },
						{ say: '谁批的、为什么', term: 'decision' },
						{ say: '花了多少、多久', term: 'tokens · cost · ms' },
					]} />
				</div>
			</div>
			<div style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
				<Badge bg={colors.green}>OpenTelemetry</Badge>
				<span style={{ fontSize: 19, fontWeight: 800 }}>GenAI 约定（Development 状态）用 invoke_agent · chat · execute_tool 命名；属性名见讲义。prompt 内容默认不记，要主动开启。</span>
			</div>
			<SourceLine>github.com/open-telemetry/semantic-conventions-genai（docs/gen-ai · 2026-12-01）</SourceLine>
		</PartFrame>
	);
}
