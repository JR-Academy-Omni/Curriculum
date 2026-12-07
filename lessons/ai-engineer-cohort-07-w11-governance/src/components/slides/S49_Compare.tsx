import { PartFrame, Punch, Mark } from './_shared';
import { MiniBoard, useBoard, useSnapshot } from '../board';
import { ticketGates } from '../../data/board';

// 收尾：开题版本 vs 现在；七张新事故单贴回关卡
export default function S49_Compare() {
	const now = useBoard();
	const open = useSnapshot();
	return (
		<PartFrame part="wrap" title="开题时 vs 现在" titleSize={48} subtitle="红色编号：今天七张事故单，各自落在哪一关。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
				<MiniBoard title="开题版本" placement={open} />
				<MiniBoard title="现在" placement={now} tickets={ticketGates} />
			</div>
			<Punch size={28} mt={16}>七张单，<Mark>没有一张缺的是技术</Mark>；缺的都是“谁负责、凭什么放行、怎么停”。</Punch>
		</PartFrame>
	);
}
