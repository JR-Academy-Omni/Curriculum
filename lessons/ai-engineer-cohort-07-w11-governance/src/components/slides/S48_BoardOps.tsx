import { PartFrame } from './_shared';
import { MainBoard } from '../board';

// 主画板：补上 A2A、发布、运行与退出，画板填满
export default function S48_BoardOps() {
	return (
		<PartFrame part="ops" title="补上：A2A、发布、运行、退出" titleSize={46} subtitle="#12–#14 之后，六道关卡都有了控制。">
			<MainBoard upTo="ops" fresh={['a2a', 'gate', 'ops']} />
		</PartFrame>
	);
}
