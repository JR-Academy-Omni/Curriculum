import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/noto-sans-sc';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '../styles/presentation.css';
import C07f_UniGap from '../components/slides/C07f_UniGap';
import { assetPath } from '../components/ui';

// 讲座第 13 页「Job Ready 要哪些能力？大学教了多少？」单独成页（owner 2026-12-04）：直接用同一个组件和数据，不另写一份。
const W = 1600, H = 900;
const fit = () => Math.min(window.innerWidth / W, window.innerHeight / H);

function Page() {
	const [scale, setScale] = useState(fit);
	useEffect(() => {
		const update = () => setScale(fit());
		window.addEventListener('resize', update);
		window.addEventListener('orientationchange', update);
		return () => { window.removeEventListener('resize', update); window.removeEventListener('orientationchange', update); };
	}, []);
	return <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
		<div style={{ width: W, height: H, position: 'relative', overflow: 'hidden', flexShrink: 0, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
			<img src={assetPath('logo-zh-full.svg')} alt="JR Academy" style={{ position: 'absolute', top: 18, right: 22, zIndex: 50, height: 30, opacity: .7, pointerEvents: 'none' }} />
			<C07f_UniGap />
		</div>
	</div>;
}

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<MotionConfig reducedMotion="user"><Page /></MotionConfig>
	</StrictMode>,
);
