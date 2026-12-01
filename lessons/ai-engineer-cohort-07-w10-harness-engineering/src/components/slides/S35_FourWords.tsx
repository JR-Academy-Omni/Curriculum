import { PartFrame, TermTable, Punch } from './_shared';
import { colors } from '../ui';

// 四个词：checkpoint / retry / resume / replay
export default function S35_FourWords() {
	return (
		<PartFrame part="p7" title="先分清四个词" subtitle="先在聊天区猜：resume 和 replay 有什么区别？">
			<TermTable color={colors.blue} rows={[
				{ term: 'Checkpoint', say: '每一步结束时存下的状态', co: '工单进度表：办完一步写一行' },
				{ term: 'Retry', say: '同一步再做一次', co: '同一张单，再去窗口办一次' },
				{ term: 'Resume', say: '从最后一个 checkpoint 接着往下做', co: '换班后，看进度表接着办' },
				{ term: 'Replay', say: '按记录重演一遍，不碰真实世界', co: '拿录音复盘，不重新打给客户' },
			]} />
			<Punch delay={0.9}>resume 会动真实世界，replay 不会。</Punch>
		</PartFrame>
	);
}
