import { IncidentCover, Code, Badge } from './_shared';

// 第 8 部分封面 · 事故单 #7（教学示例）
export default function C42_Part8() {
	return (
		<IncidentCover n={8} hot={['trc']} rule={['⑥']} incident={{
			no: '#7',
			title: '出事后，日志只有一行',
			lines: ['客户投诉：同一笔订单收到两次退款', '哪个 run？哪一步？用的哪个 key？谁批的？', '全都查不到'],
			quote: <div style={{ display: 'grid', gap: 6 }}><div><Badge>日志</Badge></div><Code fontSize={17} lines={['2026-11-28 03:12:44 INFO refund ok']} /></div>,
			ask: '要能回答这四个问题，你需要记下哪几个 ID？',
		}} />
	);
}
