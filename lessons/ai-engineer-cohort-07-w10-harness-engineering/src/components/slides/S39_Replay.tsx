import { colors } from '../ui';
import { PartFrame, Flow, Side, SourceLine, Badge } from './_shared';

// Replay：用录音重演，不碰真实世界
export default function S39_Replay() {
	return (
		<PartFrame part="p7" title="Replay：拿录音复盘，不重新打给客户" subtitle="trace 里录下了模型的每次输出和工具的每个结果。">
			<Flow color={colors.blue} minHeight={130} zhSize={23} steps={[
				{ en: 'record', zh: '运行时录下', d: '模型输出 + 工具结果' },
				{ en: 'replay', zh: '用录音重演', d: '写工具换成录音' },
				{ en: 'use', zh: '调试 · 回归测试 · 进 eval set', d: '第 8 部分接上' },
			]} />
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 18 }}>
				<Side label="类比到此为止" labelBg={colors.yellow} delay={0.5}>
					<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>模型的输出也要用录音。重新调模型，每次结果可能不一样，就不叫重演了。</span>
				</Side>
				<Side label="框架里的坑 · LangGraph" labelBg={colors.red} delay={0.6}>
					<span style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.5 }}>恢复时，节点从头再跑；interrupt 之前的副作用会再执行一次。</span>
					<span style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.5 }}>→ 副作用放进 task 或单独的节点。</span>
				</Side>
			</div>
			<div style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
				<Badge>观点</Badge>
				<span style={{ fontSize: 20, fontWeight: 800 }}>Anthropic 把 session 设计成上下文之外的只追加事件日志：录音本身就是状态。</span>
			</div>
			<SourceLine>docs.langchain.com · langgraph/interrupts、graph-api（2026-12-01）；Anthropic Engineering “Scaling Managed Agents”（2026-04-08）</SourceLine>
		</PartFrame>
	);
}
