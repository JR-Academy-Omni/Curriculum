import { colors } from '../ui';
import { PartFrame, Ticket, Bubble, Mark } from './_shared';

// 事故单 #8（虚构）：Agent 说的话算不算数
export default function S10_Ticket8() {
	return (
		<PartFrame part="basics" title="Agent 说的话，算不算数？">
			<Ticket n={8} title="“那是 AI 说的”"
				lines={[
					<>退款 Agent 回复客户：“<Mark>7 天内</Mark>无理由全额退。”</>,
					<>公司政策写的是 <Mark>3 天</Mark>。第 5 天客户来退，被拒了。</>,
					<>客服回复：“那是 AI 说的，不算数。”客户截图发到网上。</>,
				]}
				ask={<>这件事，谁负责？</>}
			>
				<div style={{ display: 'grid', gap: 12 }}>
					<Bubble who="客户">买错尺码了，能退吗？</Bubble>
					<Bubble who="Agent">可以的，7 天内无理由全额退。</Bubble>
					<Bubble who="客服" bg={colors.red}>那是 AI 说的，不算数。</Bubble>
				</div>
			</Ticket>
		</PartFrame>
	);
}
