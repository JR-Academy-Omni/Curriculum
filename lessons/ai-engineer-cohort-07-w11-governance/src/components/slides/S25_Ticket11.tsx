import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #11（虚构）：整批工单贴给外部模型
export default function S25_Ticket11() {
	return (
		<PartFrame part="data" title="数据出了门，还收得回来吗？">
			<Ticket n={11} title="整批工单贴给了外部模型"
				lines={[
					<>同事要写周报，把<Mark>一整批退款工单</Mark>贴进一个外部聊天模型做总结。</>,
					<>工单里有客户的<Mark>手机号和收货地址</Mark>。</>,
					<>这家供应商的默认设置：对话保留 30 天，可用于改进模型。</>,
				]}
				ask={<>这件事，系统里哪一步本该拦住？</>}
			/>
		</PartFrame>
	);
}
