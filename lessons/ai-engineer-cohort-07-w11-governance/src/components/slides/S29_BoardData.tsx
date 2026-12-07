import { PartFrame } from './_shared';
import { MainBoard } from '../board';

// 主画板（中场）：补上立项、谁负责、数据与供应商
export default function S29_BoardData() {
	return (
		<PartFrame part="data" title="中场：补上立项、谁负责、数据" titleSize={46} subtitle="三张事故单（#9–#11）之后，方案多了六张卡。">
			<MainBoard upTo="data" fresh={['intake', 'owner', 'data']} />
		</PartFrame>
	);
}
