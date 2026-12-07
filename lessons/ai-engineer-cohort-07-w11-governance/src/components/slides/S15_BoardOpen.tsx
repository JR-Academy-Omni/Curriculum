import { PartFrame } from './_shared';
import { MainBoard } from '../board';

// 主画板 · 开题：8 张前几周的卡 + 2 张干扰卡
export default function S15_BoardOpen() {
	return (
		<PartFrame part="design" title="第一版方案：先用学过的搭" titleSize={46} subtitle="① 哪张卡不该放进来？② 这个方案还缺什么？">
			<MainBoard upTo="open" openPage />
		</PartFrame>
	);
}
