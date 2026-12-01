import { colors } from '../ui';
import { Quiz, Mark, Badge, card, muted } from './_shared';

// W7 复习：写操作超时（W7 demo 订单 A7168）
export default function S04_Review1() {
	return (
		<Quiz part="review" title="复习 1 · W7：退款超时了，怎么办？"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 12 }}>
					<div><Badge>W7 订单 A7168</Badge></div>
					<div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.5 }}>Agent 调用 <code>issue_refund</code>，等了很久没回音：超时了。</div>
					<div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.5, color: muted }}>其实后台已经记账，只是回执没回来。</div>
				</div>
			}
			options={[
				{ text: '直接重试，超时就是没成功' },
				{ text: '先查状态；要重试就带同一个 idempotency key', ok: true },
				{ text: '换一个新 key 重试，避免冲突' },
			]}
			explain={<>写操作超时，先问<Mark>“它成功了吗？”</Mark>。换新 key 等于告诉后台“这是另一笔”，<Mark color={colors.red}>会退两次</Mark>。</>}
		/>
	);
}
