import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	// 部署到 jracademy.ai/curriculum/lessons/jiangshuo-vol12-fde/ —— 把 jiangshuo-vol12-fde 换成本 deck 的 slug
	base: process.env.NODE_ENV === 'production' ? '/curriculum/lessons/jiangshuo-vol12-fde/' : '/',
});
