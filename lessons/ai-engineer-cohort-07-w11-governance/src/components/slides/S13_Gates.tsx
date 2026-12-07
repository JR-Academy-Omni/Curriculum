import { PartFrame, GatesPicture, Punch, Mark } from './_shared';

// 总图：ADLC 六道关卡（后面每部分都指回这张图）
export default function S13_Gates() {
	return (
		<PartFrame part="basics" title="一个 Agent 的一生：六道关卡" subtitle="ADLC 每一段都有一道关。今天每一部分，都回到这张图上的一格。">
			<GatesPicture />
			<Punch>前几周学的，几乎都在<Mark>“开发”</Mark>这一格。今天补另外五格。</Punch>
		</PartFrame>
	);
}
