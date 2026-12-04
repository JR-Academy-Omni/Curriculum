import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	// 部署到 jracademy.ai/curriculum/lessons/enterprise-ai-automation-schedules/ —— 把 enterprise-ai-automation-schedules 换成本 deck 的 slug
	base: process.env.NODE_ENV === 'production' ? '/curriculum/lessons/enterprise-ai-automation-schedules/' : '/',
});
