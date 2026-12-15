import { useState } from 'react';
import SlideEngine from './components/SlideEngine';
import S01_Cover from './components/slides/S01_Cover';
import S02_Lightman from './components/slides/S02_Lightman';
import S03_Jason from './components/slides/S03_Jason';
import S04_Yan from './components/slides/S04_Yan';
import S05_Hiring from './components/slides/S05_Hiring';
import S06_Roles from './components/slides/S06_Roles';
import S07_Needs from './components/slides/S07_Needs';
import S08_Demo from './components/slides/S08_Demo';
import S09_Tradeoffs from './components/slides/S09_Tradeoffs';
import S10_Career from './components/slides/S10_Career';
import S11_Skills from './components/slides/S11_Skills';
import S12_Resume from './components/slides/S12_Resume';
import S13_QA from './components/slides/S13_QA';
import S14_Preview from './components/slides/S14_Preview';
import S15_Thanks from './components/slides/S15_Thanks';

const slides = [
  S01_Cover,
  S02_Lightman,
  S03_Jason,
  S04_Yan,
  S05_Hiring,
  S06_Roles,
  S07_Needs,
  S08_Demo,
  S09_Tradeoffs,
  S10_Career,
  S11_Skills,
  S12_Resume,
  S13_QA,
  S14_Preview,
  S15_Thanks
];
const preview = new URLSearchParams(window.location.search).get('view') === 'preview';

function initialPage() {
  const page = Number(new URLSearchParams(window.location.search).get('page'));
  return Number.isFinite(page) ? Math.min(slides.length, Math.max(1, Math.floor(page))) - 1 : 0;
}

export default function App() {
  const [current, setCurrent] = useState(initialPage);
  return <>
    <SlideEngine audience page={current} onPageChange={setCurrent}>
      {slides.map((Slide, i) => <Slide key={i} />)}
    </SlideEngine>
    {!preview && <nav className="viewer-controls" aria-label="幻灯片翻页">
      <button type="button" disabled={current === 0} aria-label="上一页" onClick={() => setCurrent(current - 1)}>‹</button>
      <output aria-live="polite">{String(current + 1).padStart(2, '0')} / {slides.length}</output>
      <button type="button" disabled={current === slides.length - 1} aria-label="下一页" onClick={() => setCurrent(current + 1)}>›</button>
    </nav>}
  </>;
}
