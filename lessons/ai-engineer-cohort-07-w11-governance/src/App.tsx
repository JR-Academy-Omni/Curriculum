import SlideEngine from './components/SlideEngine';

// 第七期 W11 · AI Governance, Evals & Risk Management（90 分钟，40 页，十个部分）
// 全课是一道系统设计面试题：先用学过的搭方案，再用虚构事故单 #8–#14 压测。主画板状态存在 localStorage。
// 页面只放给学生看的内容；讲法、互动指令和完整答案在逐字稿（jr/w11-governance-reference/），不放进课件。
import S01 from './components/slides/S01_Cover';
import S01b from './components/slides/S01b_Agenda';
import S04 from './components/slides/S04_Q1';
import S05 from './components/slides/S05_Q2';
import S06 from './components/slides/S06_Q3';
import S07 from './components/slides/S07_Q4';
import S08 from './components/slides/S08_Q5';
import S10 from './components/slides/S10_Ticket8';
import S12 from './components/slides/S12_Terms';
import S13 from './components/slides/S13_Gates';
import S14 from './components/slides/S14_Interview';
import S15 from './components/slides/S15_BoardOpen';
import S16 from './components/slides/S16_Ticket9';
import S17 from './components/slides/S17_Inventory';
import S18 from './components/slides/S18_TierBoard';
import S20 from './components/slides/S20_Ticket10';
import S21 from './components/slides/S21_Register';
import S23 from './components/slides/S23_RaciBoard';
import S25 from './components/slides/S25_Ticket11';
import S26 from './components/slides/S26_DataQuestions';
import S27 from './components/slides/S27_Retention';
import S29 from './components/slides/S29_BoardData';
import S30 from './components/slides/S30_Ticket12';
import S32 from './components/slides/S32_AgentCard';
import S33 from './components/slides/S33_Delegation';
import S34 from './components/slides/S34_FieldsBoard';
import S35 from './components/slides/S35_Accountability';
import S36 from './components/slides/S36_Revoke';
import S38 from './components/slides/S38_Ticket13';
import S39 from './components/slides/S39_Thresholds';
import S40 from './components/slides/S40_Evidence';
import S42 from './components/slides/S42_GateBoard';
import S44 from './components/slides/S44_Ticket14';
import S45 from './components/slides/S45_Incident';
import S46 from './components/slides/S46_Change';
import S47 from './components/slides/S47_Retire';
import S48 from './components/slides/S48_BoardOps';
import S49 from './components/slides/S49_Compare';
import S50 from './components/slides/S50_Operating';
import S51 from './components/slides/S51_MockInterview';

export default function App() {
	return (
		<SlideEngine>
			{/* 开场 */}
			<S01 />
			<S01b />
			{/* 第 1 部分 · 复习（面试官模式） */}
			<S04 />
			<S05 />
			<S06 />
			<S07 />
			<S08 />
			{/* 第 2 部分 · 先打基础 */}
			<S10 />
			<S12 />
			<S13 />
			{/* 第 3 部分 · 开题：主画板 */}
			<S14 />
			<S15 />
			{/* 第 4 部分 · 立项 */}
			<S16 />
			<S17 />
			<S18 />
			{/* 第 5 部分 · 谁负责 */}
			<S20 />
			<S21 />
			<S23 />
			{/* 第 6 部分 · 数据与供应商（含中场画板） */}
			<S25 />
			<S26 />
			<S27 />
			<S29 />
			{/* 第 7 部分 · A2A */}
			<S30 />
			<S32 />
			<S33 />
			<S34 />
			<S35 />
			<S36 />
			{/* 第 8 部分 · 发布门槛 */}
			<S38 />
			<S39 />
			<S40 />
			<S42 />
			{/* 第 9 部分 · 运行与退出（含画板） */}
			<S44 />
			<S45 />
			<S46 />
			<S47 />
			<S48 />
			{/* 第 10 部分 · 收尾 */}
			<S49 />
			<S50 />
			<S51 />
		</SlideEngine>
	);
}
