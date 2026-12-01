import { IncidentCover } from './_shared';

// 第 3 部分封面 · 事故单 #2（教学示例）
export default function C16_Part3() {
	return (
		<IncidentCover n={3} hot={['ctx']} rule={['②']} incident={{
			no: '#2', order: 'A1024',
			title: '自动压缩把“只退一半”压掉了',
			lines: ['第 1 轮客户说：只退一半，另一半换优惠券', '第 2–5 轮，get_order 每次都返回一大段物流明细', '第 6 轮上下文快满，自动压缩，这句被摘掉；Agent 退了全款'],
			ask: 'W9 讲过“怎么压”。今天问：谁、在什么时候按下按钮？哪些事实不能交给压缩？',
		}} />
	);
}
