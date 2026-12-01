import { motion } from 'framer-motion';
import { colors, fonts } from '../ui';
import { PartFrame, Rows, Punch, SourceLine, Mark, card } from './_shared';

// Permission 与 sandbox
const order = ['hooks', 'deny 规则', 'ask 规则', 'permission mode', 'allow 规则', 'canUseTool'];

export default function S27_Sandbox() {
	return (
		<PartFrame part="p5" title="Permission 与 sandbox：防线放在模型够不着的地方" subtitle="sandbox = 出了事，最多能碰到什么。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 24, alignItems: 'start' }}>
				<Rows color={colors.red} fontSize={23} items={[
					{ say: '跑在单独的进程或容器里', term: '进程' },
					{ say: '只能写自己的工作目录', term: '文件' },
					{ say: '只能连退款后台，连不了别处', term: '网络' },
					{ say: '真实密钥在工具后端，Agent 拿不到', term: '凭证', hot: true },
				]} />
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }} style={{ ...card, padding: '16px 20px', display: 'grid', gap: 8 }}>
					<span style={{ fontSize: 20, fontWeight: 800 }}>Claude Agent SDK 判断一次调用的顺序</span>
					{order.map((o, i) => (
						<div key={o} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
							<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700, width: 24 }}>{i + 1}</span>
							<span style={{ fontFamily: fonts.mono, fontSize: 21, fontWeight: 700, background: i === 1 ? colors.red : '#f6efe9', color: i === 1 ? colors.white : colors.black, borderRadius: 10, padding: '3px 12px' }}>{o}</span>
						</div>
					))}
					<span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.45 }}>deny 规则命中就拒绝，bypass 模式也一样。</span>
				</motion.div>
			</div>
			<Punch delay={0.9}>事故单 #4 的答案：prompt 被骗了，<Mark color={colors.red}>权限还在</Mark>。</Punch>
			<SourceLine>code.claude.com/docs/en/agent-sdk/permissions（How permissions are evaluated · 2026-12-01）</SourceLine>
		</PartFrame>
	);
}
