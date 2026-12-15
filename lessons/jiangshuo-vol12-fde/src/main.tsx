import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/noto-sans-sc';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import './styles/jr-craft.css';
import './styles/presentation.css';
import './styles/deck.css';
import './styles/depth.css';
import './styles/show.css';
import { MotionConfig } from 'framer-motion';

const legacy = window.location.hash.match(/^#(\d+)$/);
if (legacy) {
    const url = new URL(window.location.href);
    url.hash = '';
    url.searchParams.set('page', legacy[1]);
    window.history.replaceState(null, '', url);
}
createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<MotionConfig reducedMotion="user"><App /></MotionConfig>
	</StrictMode>,
);
