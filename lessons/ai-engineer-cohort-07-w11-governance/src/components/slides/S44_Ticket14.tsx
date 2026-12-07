import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #14（虚构）：供应商换了模型
export default function S44_Ticket14() {
	return (
		<PartFrame part="ops" title="没人改代码，为什么出事了？">
			<Ticket n={14} title="供应商偷偷换了模型"
				lines={[
					<>供应商把模型<Mark>自动升级</Mark>到新版本。我们这边没改一行代码，也没重新跑门槛。</>,
					<>周五晚上，Agent 开始向客户承诺<Mark>不存在的优惠</Mark>。</>,
					<>值班的同事看到投诉，<Mark>不知道怎么把它关掉</Mark>，也不知道该叫谁。</>,
				]}
				ask={<>发现之后，第一步做什么？</>}
			/>
		</PartFrame>
	);
}
