import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, Flow, SourceLine, Badge, card } from './_shared';

// Human approval = 一次可持久化的暂停
export default function S28_DurableApproval() {
	return (
		<PartFrame part="p5" title="Human approval：一次能存盘的暂停" subtitle="审批单放进主管的待签抽屉；专员先去接别的电话。">
			<Flow color={colors.red} minHeight={150} zhSize={22} enSize={15} steps={[
				{ en: '1 request', zh: '写审批单', d: '参数快照 · 哈希 · 过期时间' },
				{ en: '2 pause', zh: '进入 waiting_approval', d: '状态落库' },
				{ en: '3 exit', zh: '进程可以退出', d: '不占资源' },
				{ en: '4 approve', zh: '主管批准', d: '几小时后也行' },
				{ en: '5 verify', zh: '重读世界 · 核对哈希', d: '下一页' },
				{ en: '6 act', zh: '执行', d: '' },
			]} />
			<div style={{ display: 'grid', gap: 9, marginTop: 18 }}>
				{[
					['Claude Agent SDK', 'PreToolUse 返回 defer → 结果 stop_reason 为 tool_deferred；之后用同一个 session resume'],
					['OpenAI Agents SDK', 'needs_approval → result.interruptions；RunState 可以序列化存起来，approve 后继续跑'],
					['LangGraph', 'interrupt() 暂停；用同一个 thread ID 和 Command(resume=…) 继续'],
				].map(([k, v], i) => (
					<motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
						style={{ ...card, padding: '9px 18px', display: 'grid', gridTemplateColumns: '230px 1fr', gap: 14, alignItems: 'center' }}>
						<Badge bg={colors.yellow}>{k}</Badge>
						<span style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.45 }}>{v}</span>
					</motion.div>
				))}
			</div>
			<SourceLine>Agent SDK hooks / user-input · openai.github.io/openai-agents-python/human_in_the_loop · docs.langchain.com langgraph/interrupts（2026-12-01）</SourceLine>
		</PartFrame>
	);
}
