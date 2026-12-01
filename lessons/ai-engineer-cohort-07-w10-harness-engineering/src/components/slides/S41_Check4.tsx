import { colors } from '../ui';
import { Quiz, Mark, Badge, card, muted } from './_shared';

// 检查点 4：A7168 恢复后，三种设计各退几次（答案来自参考 runtime 真实运行）
export default function S41_Check4() {
	return (
		<Quiz part="p7" title="检查点 4：A7168 恢复后，各会退几次？" leftWidth=".7fr"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 10 }}>
					<div><Badge>同一个事故</Badge></div>
					<div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.5 }}>记账成功、回执回来之前，进程死了。新进程接着跑。</div>
					<div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5, color: muted }}>在聊天区写：A-? B-? C-?</div>
				</div>
			}
			options={[
				{ text: '没有 checkpoint，也没有稳定的 key，从头跑', ok: true, tag: '2 次' },
				{ text: '有 checkpoint，但 key 每次由模型新编', ok: true, tag: '2 次' },
				{ text: '意图记录 + harness 生成 key + 恢复时对账', ok: true, tag: '1 次' },
			]}
			explain={<>参考 runtime 真实跑出来：A、B 各 2 笔，C 1 笔。<Mark color={colors.red}>三种最后都显示 completed</Mark>。</>}
		/>
	);
}
