import { ChainPage } from './_shared';

// 当面试官（只给方向名）：routing 的追问链
export default function S23_RouteChain() {
	return (
		<ChainPage part="route" level="names" title="当面试官：这一次只给方向名"
			claim="“我设计了按任务分级的 model routing，预计能把模型成本降下来，质量不降。”"
			steps={[
				{ q: '降多少？这个数怎么算出来的？', tests: '成本 + 量化：预计的数有没有方法' },
				{ q: '便宜模型写错了，RN 要返工。这部分成本你算了吗？', tests: '成本：算的是不是总账' },
				{ q: '你怎么证明质量没降，尤其是 Tier 3？', tests: '量化 + 演进：有没有按切片的证据' },
			]}
		/>
	);
}
