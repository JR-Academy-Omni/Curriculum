import { colors } from '../ui';
import { Quiz, Mark, Badge, card, muted } from './_shared';

// 检查点 5：现场 review 一份有缺陷的设计（每一项都有问题，点开看违反哪条）
export default function S49_Check5() {
	return (
		<Quiz part="p9" title="检查点 5：这份设计违反了哪几条？" leftWidth=".62fr" optionSize={23}
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 10 }}>
					<div><Badge>某团队的退款 Agent 设计</Badge></div>
					<div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>右边四条是设计文档里的原话。</div>
					<div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5, color: muted }}>在聊天区写每条违反的编号，例如 A-①。</div>
				</div>
			}
			options={[
				{ text: '审批：在 hook 里同步等主管回复', ok: true, tag: '① 只活在内存' },
				{ text: '幂等：key 由模型按订单号生成', ok: true, tag: '⑤' },
				{ text: '预算：设置 max_budget_usd = 2', ok: true, tag: '④ 不跨 resume' },
				{ text: '日志：记录每次 run 的最终回复', ok: true, tag: '⑥ 没有 step 级记录' },
			]}
			explain={<>四条都有问题。最危险的是 B：<Mark color={colors.red}>出事时状态还是 completed</Mark>。</>}
		/>
	);
}
