import { Quiz, Claim } from './_shared';

// W11 复习：供应商自动升级了模型（接 W11 事故单 #14）
export default function S10_Review() {
	return (
		<Quiz part="know" title="热身（W11）：供应商把模型自动升级了，你们一行代码没改。"
			left={<Claim who="面试官追问">“代码没动，为什么还要重新过发布门槛？”</Claim>}
			options={[
				{ text: '不用。代码没变，结果就不会变', ok: false },
				{ text: '要。换模型算重大变更，先固定版本，再重跑门槛', ok: true },
				{ text: '看客户有没有投诉，有投诉再说', ok: false },
				{ text: '让新模型自己评估一下有没有变差', ok: false },
			]}
			explain={<>选 B。模型就是系统的一部分，换了它，eval 结果就可能变。W11 讲过：模型版本固定，升级当重大变更走门槛。今天的 routing 也一样：<b>改路由规则，也算重大变更</b>。</>}
		/>
	);
}
