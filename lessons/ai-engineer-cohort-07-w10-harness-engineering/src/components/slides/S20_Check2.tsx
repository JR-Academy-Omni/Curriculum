import { colors } from '../ui';
import { Quiz, Mark, card, muted } from './_shared';

// 检查点 2：压缩时哪些可以清掉
export default function S20_Check2() {
	return (
		<Quiz part="p3" title="检查点 2：压缩时，哪些可以清掉？（可多选）"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 10 }}>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.5 }}>第 8 轮，上下文快满了。</div>
					<div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.5, color: muted }}>桌上有右边四样东西。哪些可以从对话里清掉？</div>
				</div>
			}
			options={[
				{ text: '三轮前 get_order 的原始 JSON', ok: true, tag: '有 ID，能重读' },
				{ text: '审批结果 approval_id', tag: '从 Run store 注入' },
				{ text: '客户原话“只要退一半”', tag: '是事实，要钉住' },
				{ text: '退款政策全文', ok: true, tag: '能重读' },
			]}
			explain={<>A、D 能重新取到，可以清。B、C 不靠对话活着：<Mark color={colors.green}>放进要点卡，每轮注入</Mark>。</>}
		/>
	);
}
