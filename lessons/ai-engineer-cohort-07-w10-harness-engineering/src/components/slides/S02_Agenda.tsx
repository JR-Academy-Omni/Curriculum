import { PartFrame, Agenda } from './_shared';

// 目录：开场 + 九个部分；每部分开头是一张事故单
export default function S02_Agenda() {
	return (
		<PartFrame part="frame" title="今天的目录" subtitle="除了第 1 部分，每部分开头都是一张事故单：先看它怎么坏，再看怎么防。">
			<Agenda />
		</PartFrame>
	);
}
