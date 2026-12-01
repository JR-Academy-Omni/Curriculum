import { IncidentCover, Code, Badge } from './_shared';

// 第 4 部分封面 · 事故单 #3（教学示例）
export default function C21_Part4() {
	return (
		<IncidentCover n={4} hot={['reg']} rule={['③']} incident={{
			no: '#3',
			title: '新加的 cancel_order 没走审批',
			lines: ['同事新加了 cancel_order：取消了就回不来', '审批规则是按工具名写的，只认 issue_refund', 'cancel_order 直接执行了，没人签字'],
			quote: <div style={{ display: 'grid', gap: 6 }}><div><Badge>示意</Badge></div><Code fontSize={16} lines={['if tool_name == "issue_refund":', '    ask_supervisor()']} /></div>,
			ask: '规则该挂在“名字”上，还是挂在“这个工具会不会改数据”上？',
		}} />
	);
}
