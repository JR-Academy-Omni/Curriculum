import SlideEngine from './components/SlideEngine';

// 第七期 W12 · Production AI System Design & Model Routing（90 分钟，36 页，七个部分）
// 全课是一轮项目深挖面试：学员讲 CareKind，轮流当面试官和候选人。事故单 #15–#16 是虚构的。
// 页面只放给学生看的内容；讲法、互动指令和完整答案在逐字稿（jr/w12-system-design-reference/），不放进课件。
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_Agenda';
import S03 from './components/slides/S03_Round';
import S04 from './components/slides/S04_Evidence';
import S05 from './components/slides/S05_TwoRoles';
import S06 from './components/slides/S06_Honest';
import S07 from './components/slides/S07_CareKind';
import S08 from './components/slides/S08_OneSentence';
import S09 from './components/slides/S09_Rules';
import S10 from './components/slides/S10_Review';
import S11 from './components/slides/S11_WeakPitch';
import S12 from './components/slides/S12_StrongPitch';
import S13 from './components/slides/S13_Architecture';
import S14 from './components/slides/S14_Trace';
import S15 from './components/slides/S15_ArchChain';
import S16 from './components/slides/S16_ArchAnswer';
import S17 from './components/slides/S17_RouterTerms';
import S18 from './components/slides/S18_RouterPosition';
import S19 from './components/slides/S19_Taxonomy';
import S20 from './components/slides/S20_Matrix';
import S21 from './components/slides/S21_Methods';
import S22 from './components/slides/S22_RouteDrill';
import S23 from './components/slides/S23_RouteChain';
import S24 from './components/slides/S24_RouteAnswer';
import S25 from './components/slides/S25_Ticket15';
import S26 from './components/slides/S26_Failures';
import S27 from './components/slides/S27_Fallback';
import S28 from './components/slides/S28_Ticket16';
import S29 from './components/slides/S29_RouterEval';
import S30 from './components/slides/S30_DecisionEvidence';
import S31 from './components/slides/S31_GateChain';
import S32 from './components/slides/S32_Boundary';
import S33 from './components/slides/S33_BoundaryCheck';
import S34 from './components/slides/S34_MockRound';
import S35 from './components/slides/S35_Closing';
import S36 from './components/slides/S36_EvidenceDone';

export default function App() {
	return (
		<SlideEngine>
			{/* 开场 · 项目深挖面试 */}
			<S01 />
			<S02 />
			<S03 />
			<S04 />
			<S05 />
			<S06 />
			{/* 先懂你的项目 */}
			<S07 />
			<S08 />
			<S09 />
			<S10 />
			{/* 第 1 段 · 项目介绍 + 架构 */}
			<S11 />
			<S12 />
			<S13 />
			<S14 />
			<S15 />
			<S16 />
			{/* 第 2 段 · Model routing */}
			<S17 />
			<S18 />
			<S19 />
			<S20 />
			<S21 />
			<S22 />
			<S23 />
			<S24 />
			{/* 第 3 段 · 凭什么能上线 */}
			<S25 />
			<S26 />
			<S27 />
			<S28 />
			<S29 />
			<S30 />
			<S31 />
			{/* 第 4 段 · 为什么不微调 */}
			<S32 />
			<S33 />
			{/* 完整模拟 · 收尾 */}
			<S34 />
			<S35 />
			<S36 />
		</SlideEngine>
	);
}
