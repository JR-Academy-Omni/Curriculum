import { PartFrame, Ticket, Table } from './_shared';

// 事故单 #16（虚构）：总分没变，Tier 3 有 3% 被分到小档
export default function S28_Ticket16() {
	return (
		<PartFrame part="gate" title="面试官：“你怎么知道路由分对了？”" titleSize={48}>
			<Ticket n={16} title="平均分没变"
				lines={[
					<>为了省钱，团队把“交给小档”的阈值调松了一格。</>,
					<>回放结果：总分 95 → 95，调用费降了 38%。批了上线。</>,
					<>两周后抽查：3% 的跌倒被分级器判成了 Tier 1，交给了小档。有一条把“头撞到床沿”写成了“滑了一下”。</>,
				]}
				ask={<>总分没变，为什么还是出事了？</>}
			>
				<Table cols="1fr 90px 90px" fontSize={20} head={['', '调整前', '调整后']} rows={[
					['总分', '95', '95'],
					['调用费', '100%', '62%'],
					['Tier 3 误路由', '0%', '3%'],
				]} hotCol={2} />
			</Ticket>
		</PartFrame>
	);
}
