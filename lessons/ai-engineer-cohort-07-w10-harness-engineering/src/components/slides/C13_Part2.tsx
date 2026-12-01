import { IncidentCover, Code, Badge } from './_shared';

// 第 2 部分封面 · 事故单 #1（教学示例，W7 订单 A4096）
export default function C13_Part2() {
	return (
		<IncidentCover n={2} hot={['run', 'pol']} rule={['①']} incident={{
			no: '#1', order: 'A4096 · 680 元',
			title: '主管 3 小时后才签字，这单不见了',
			lines: ['超过 500 元要主管签字', 'W7 的写法：审批 hook 里同步等，最多等 600 秒', '主管回来签了字，进程早已随部署重启'],
			quote: <div style={{ display: 'grid', gap: 6 }}><div><Badge>W7 原文 · agent.py</Badge></div><Code fontSize={15} lines={['HookMatcher(matcher="mcp__refund__.*", hooks=[gate],', '            timeout=600, on_failure="block")']} hot={[1]} /></div>,
			ask: '问题出在审批，还是出在“这次 run 只活在进程内存里”？',
		}} />
	);
}
