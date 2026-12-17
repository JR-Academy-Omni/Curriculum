import SlideEngine from './components/SlideEngine';

// 第七期 W12 · Production AI System Design & Model Routing（精简版：约 45 分钟，17 页，六个部分）
// 全课是一轮项目深挖面试：学员讲 CareKind，轮流当面试官和候选人。事故单 #15 是虚构的。
// 页面只放给学生看的内容；讲法、互动指令和完整答案在逐字稿（jr/w12-system-design-reference/），不放进课件。
import S01 from './components/slides/S01_Cover';
import S03 from './components/slides/S03_Round';
import S06 from './components/slides/S06_Honest';
import S07 from './components/slides/S07_CareKind';
import S08 from './components/slides/S08_OneSentence';
import S12 from './components/slides/S12_StrongPitch';
import S13 from './components/slides/S13_Architecture';
import S14 from './components/slides/S14_Trace';
import S17 from './components/slides/S17_RouterTerms';
import S19 from './components/slides/S19_Taxonomy';
import S21 from './components/slides/S21_Methods';
import S22 from './components/slides/S22_RouteDrill';
import S25 from './components/slides/S25_Ticket15';
import S27 from './components/slides/S27_Fallback';
import S29 from './components/slides/S29_RouterEval';
import S34 from './components/slides/S34_MockRound';
import S35 from './components/slides/S35_Closing';

export default function App() {
	return (
		<SlideEngine>
			{/* 开场 · 项目深挖面试 */}
			<S01 />
			<S03 />
			<S06 />
			{/* 先懂你的项目 */}
			<S07 />
			<S08 />
			{/* 第 1 段 · 项目介绍 + 架构 */}
			<S12 />
			<S13 />
			<S14 />
			{/* 第 2 段 · Model routing */}
			<S17 />
			<S19 />
			<S21 />
			<S22 />
			{/* 第 3 段 · 凭什么能上线 */}
			<S25 />
			<S27 />
			<S29 />
			{/* 完整模拟 · 收尾 */}
			<S34 />
			<S35 />
		</SlideEngine>
	);
}
