import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #9（虚构）：没登记的 Agent
export default function S16_Ticket9() {
	return (
		<PartFrame part="intake" title="公司到底有几个 Agent？">
			<Ticket n={9} title="没人知道有这个 Agent"
				lines={[
					<>市场部自己接了一个“催付款 Agent”，用的是部门信用卡买的模型 API。</>,
					<>它给年纪大的客户<Mark>反复发催款短信</Mark>，有几条<Mark>金额还算错了</Mark>。</>,
					<>投诉到了总经理那里，技术部才第一次听说公司有这个 Agent。</>,
				]}
				ask={<>你的第一版方案里，哪张卡能挡住它？</>}
			/>
		</PartFrame>
	);
}
