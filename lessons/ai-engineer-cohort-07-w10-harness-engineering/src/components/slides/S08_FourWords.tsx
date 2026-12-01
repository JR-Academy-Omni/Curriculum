import { motion } from 'framer-motion';
import { colors } from '../ui';
import { PartFrame, TermTable, Badge, card } from './_shared';

// 定义页：四个词（本课的划分）
export default function S08_FourWords() {
	return (
		<PartFrame part="p1" title="先认识四个词" subtitle={<>同一套比方：客服中心。 <Badge>本课的划分</Badge></>}>
			<TermTable head={['术语', '大白话', '在客服中心', '例子']} rows={[
				{ term: 'Agent', say: '模型自己决定下一步，循环调工具直到做完', co: '前台专员自己决定下一张派什么单', eg: 'W7 的退款 Agent' },
				{ term: 'Agent SDK', say: '一个库：替你跑 loop、执行工具、管 session', co: '专员用的工作台软件', eg: 'Claude Agent SDK' },
				{ term: 'Framework', say: '用图、节点、状态来编排 Agent，自带运行方式', co: '现成的工单流转系统，流程图预先画好', eg: 'LangGraph' },
				{ term: 'Harness', say: '模型以外，让 Agent 跑起来、守住规矩的全部运行时代码', co: '客服中心的运营制度', eg: 'SDK 给一部分，你补其余' },
			]} />
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.75 }}
				style={{ ...card, marginTop: 12, padding: '10px 20px', fontSize: 19, fontWeight: 800, lineHeight: 1.5, background: '#fffbe8', borderLeft: `10px solid ${colors.orange}` }}>
				“harness” 有两种用法：Anthropic 把运行 agent loop 的那一层叫 harness（Managed Agents 是 “hosted agent harness”）。本课说的<b>生产 harness = SDK 给的通用部分 + 你自己加的控制</b>。<span style={{ fontSize: 15, fontWeight: 700, opacity: .7 }}>（来源：Agent SDK overview · 2026-12-01）</span>
			</motion.div>
		</PartFrame>
	);
}
