import { colors } from '../ui';
import { Quiz, Mark, Badge, card, muted } from './_shared';

// W9 复习：压缩把关键规则压掉了（W9 讲师备注里的 Claude Code 例子）
export default function S05_Review2() {
	return (
		<Quiz part="review" title="复习 2 · W9：Agent 为什么“忘了”？"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 12 }}>
					<div><Badge>W9 例子 · Claude Code</Badge></div>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.5 }}>一开头说过：“不要改 migrations/”。</div>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.5 }}>一小时后跑了一次 <code>/compact</code>。</div>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.5, color: muted }}>接着，Claude 去改了 migrations。</div>
				</div>
			}
			options={[
				{ text: '模型记性差，换一个更大的模型' },
				{ text: '这句话在压缩时被摘掉了：关键规则要钉住，或写成规则文件', ok: true },
				{ text: '长期 memory 的 scope 写错了' },
			]}
			explain={<>session 里的话会被压缩；<Mark>规则文件每次请求都会重新注入</Mark>。今天第 3 部分讲：<Mark color={colors.green}>谁、在什么时候按下压缩键</Mark>。</>}
		/>
	);
}
