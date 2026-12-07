import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #12（虚构）：委托收不回来
export default function S30_Ticket12() {
	return (
		<PartFrame part="a2a" title="转给别家的 Agent，收得回来吗？">
			<Ticket n={12} title="给物流 Agent 的委托收不回来"
				lines={[
					<>包裹破损，退款 Agent 把理赔<Mark>转给物流公司的 Agent</Mark>去办。</>,
					<>给对方的 token <Mark>永久有效、权限全开</Mark>，还顺手附上了整张客户档案。</>,
					<>物流公司那边 token 泄露，被人拿来查我们<Mark>别的客户的订单</Mark>。</>,
					<>我们这边，没人知道怎么把这个委托撤回来。</>,
				]}
				ask={<>转单之前，应该先定好哪几件事？</>}
			/>
		</PartFrame>
	);
}
