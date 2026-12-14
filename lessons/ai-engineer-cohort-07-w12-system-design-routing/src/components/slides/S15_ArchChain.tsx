import { ChainPage } from './_shared';

// 当面试官（全提示）：为什么拆成多步
export default function S15_ArchChain() {
	return (
		<ChainPage part="pitch" level="full" title="当面试官：这句话，你怎么追三层？"
			claim="“我把一句口述拆成多步流水线，而不是一次调用直接生成五份文书。”"
			steps={[
				{ q: '为什么不一次生成？一次调用更便宜，也更快。', tests: '取舍：知不知道代价' },
				{ q: '拆开以后，哪一步错了后果最重？', tests: '风险判断：能不能指出“归属老人”' },
				{ q: '归属错了，你怎么发现？上线后谁能把它停下？', tests: '量化 + 治理：有没有门槛和负责人' },
			]}
		/>
	);
}
