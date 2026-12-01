import { colors } from '../ui';
import { Quiz, Mark, Badge, card } from './_shared';

// W8 复习：预算放在哪
export default function S06_Review3() {
	return (
		<Quiz part="review" title="复习 3 · W8：预算交给谁管？"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 12 }}>
					<div><Badge>W8</Badge></div>
					<div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.5 }}>要求：一次 run 最多花 2 美元、最多跑 10 分钟。</div>
					<div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.5 }}>这条规矩写在哪？</div>
				</div>
			}
			options={[
				{ text: '写进 system prompt，让模型自己数' },
				{ text: '设在模型外面，由代码检查、代码叫停', ok: true },
				{ text: '不用设，模型做完自己会停' },
			]}
			explain={<>模型不可靠，也不该自己管钱。今天第 6 部分讲：<Mark color={colors.orange}>“模型外面”具体是哪里</Mark>，以及为什么 SDK 的上限还不够。</>}
		/>
	);
}
