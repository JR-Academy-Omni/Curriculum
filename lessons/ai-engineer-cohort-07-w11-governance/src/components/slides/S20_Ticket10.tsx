import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #10（虚构）：复盘会上互相指
export default function S20_Ticket10() {
	return (
		<PartFrame part="owner" title="出了事，到底是谁的？">
			<Ticket n={10} title="复盘会上互相指"
				lines={[
					<>上线一周，重复退款又出现了一次。开复盘会。</>,
					<>工程说：“上线门槛是业务定的。”业务说：“上线是技术批的。”</>,
					<>翻遍记录：<Mark>“可能会重复退款”这个风险，从来没有人签过字</Mark>。</>,
				]}
				ask={<>风险写在哪？谁该签字？</>}
			/>
		</PartFrame>
	);
}
