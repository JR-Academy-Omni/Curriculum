import SlideEngine from './components/SlideEngine';
import { notes } from './data/notes';
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_CopyPaste';
import S03 from './components/slides/S03_UsbC';
import S04 from './components/slides/S04_NxM';
import S05 from './components/slides/S05_Roles';
import S06 from './components/slides/S06_OneCall';
import S07 from './components/slides/S07_ThreeThings';
import S08 from './components/slides/S08_LocalRemote';
import S09 from './components/slides/S09_McpSkillWorkflow';
import S10 from './components/slides/S10_Adoption';
import S11 from './components/slides/S11_ConnectNotion';
import S12 from './components/slides/S12_Safety';
import S13 from './components/slides/S13_Practice';

export default function App() {
	return (
		<SlideEngine notes={notes}>
			<S01 />
			<S02 />
			<S03 />
			<S04 />
			<S05 />
			<S06 />
			<S07 />
			<S08 />
			<S09 />
			<S10 />
			<S11 />
			<S12 />
			<S13 />
		</SlideEngine>
	);
}
