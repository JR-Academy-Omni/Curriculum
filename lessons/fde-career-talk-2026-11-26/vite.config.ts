import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
	plugins: [react()],
	// 部署到 jracademy.ai/curriculum/lessons/fde-career-talk-2026-11-26/ —— 把 fde-career-talk-2026-11-26 换成本 deck 的 slug
	// 第 13 页单独成页：/job-ready/（owner 2026-12-04）
	build: { rollupOptions: { input: { main: resolve(__dirname, 'index.html'), jobReady: resolve(__dirname, 'job-ready/index.html') } } },
	base: process.env.NODE_ENV === 'production' ? '/curriculum/lessons/fde-career-talk-2026-11-26/' : '/',
});
