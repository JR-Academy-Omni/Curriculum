import { InterviewQ, Mark } from './_shared';

// 复习 4：run 级账本（W10 P32）遇到并发
export default function S07_Q4() {
	return (
		<InterviewQ n={4} title="两个子 Agent，预算一起超了"
			scene={<>主 Agent 同时派出<Mark>两个子 Agent</Mark>。它们各自去账本查预算，都说“够”。<br /><br />两个跑完，<Mark>加起来超了</Mark>。为什么？怎么修？</>}
			points={[
				<>这是<b>“先查再扣”的并发漏洞</b>：两个人同时看到同一个余额</>,
				<>改成<b>预扣</b>：开工前在账本里用一次事务先把额度占住</>,
				<>做完按实际用量结算，多出来的退回</>,
			]}
			follow="“子 Agent 跑一半崩了，预扣的额度怎么办？”"
			followPoints={[
				<>预扣带<b>过期时间</b>，过期自动回收</>,
				<>这笔预扣和回收都要在 trace 上看得到</>,
			]}
		/>
	);
}
