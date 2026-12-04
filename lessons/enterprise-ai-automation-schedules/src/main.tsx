import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App';
import '@fontsource-variable/noto-sans-sc';
import './styles/jr-craft.css';
import './styles/presentation.css';
import './styles/deck.css';
import './styles/depth.css';
import './styles/lesson.css';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<MotionConfig reducedMotion="user"><App /></MotionConfig>
	</StrictMode>,
);
