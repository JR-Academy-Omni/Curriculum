import { IncidentCover } from './_shared';

// 第 7 部分封面 · 事故单 #6（教学示例，W7 订单 A7168）
export default function C34_Part7() {
	return (
		<IncidentCover n={7} hot={['run', 'int']} rule={['①', '⑤']} incident={{
			no: '#6', order: 'A7168 · 129 元',
			title: '崩溃恢复后，客户被退了两次',
			lines: ['issue_refund 已在后台记账，回执还没回来', '同一时刻，worker 随部署重启', '从 checkpoint 恢复，又退了一次；状态显示 completed，没有任何报错'],
			ask: 'checkpoint 明明存了，为什么还会退两次？',
		}} />
	);
}
