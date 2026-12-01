import { IncidentCover } from './_shared';

// 第 6 部分封面 · 事故单 #5（教学示例，W7 订单 A8192）
export default function C31_Part6() {
	return (
		<IncidentCover n={6} hot={['bud']} rule={['④']} incident={{
			no: '#5', order: 'A8192',
			title: '退款一直 pending，Agent 跑了一整晚',
			lines: ['这笔退款的状态永远是 pending', 'Agent 每次被唤醒，就把状态查一遍，然后再等', '每次 resume，max_budget_usd 都从零开始算'],
			ask: '一晚上一共花了多少钱？谁知道？谁该叫停？',
		}} />
	);
}
