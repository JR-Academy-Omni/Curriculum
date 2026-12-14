import { PartFrame, Ticket, Code } from './_shared';

// 事故单 #15（虚构）：fallback 到境外端点
export default function S25_Ticket15() {
	return (
		<PartFrame part="gate" title="面试官：“主模型挂了，你的系统怎么做？”" titleSize={48}>
			<Ticket n={15} title="替班的人，没有资格"
				lines={[
					<>周五晚，主模型供应商的澳洲区域超时了 20 分钟。</>,
					<>router 自动 fallback 到同一家的另一个区域，那个区域在境外。草稿照常生成，没人发现。</>,
					<>周一查 trace：这 20 分钟里，有 47 条含健康信息的请求出了境。</>,
				]}
				ask={<>这次 fallback，错在哪？</>}
			>
				<Code fontSize={18} hot={[2, 3]} lines={[
					'fallback:',
					'  - primary: top-tier · au',
					'  - backup:  top-tier · overseas',
					'  # 没有检查 data residency',
				]} />
			</Ticket>
		</PartFrame>
	);
}
