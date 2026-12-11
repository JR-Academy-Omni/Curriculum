import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'node:fs';
const images = Object.fromEntries(['logo-zh-full.svg','brand/logo-zh-full.svg','brand/logo-zh-white.png'].map(p => [p, `data:image/${p.endsWith('svg')?'svg+xml':'png'};base64,${fs.readFileSync('public/'+p).toString('base64')}`]));
export default defineConfig({base:'./',plugins:[react(),{name:'portable-public-assets',transform(code,id){if(id.endsWith('/src/components/ui.tsx'))return code.replace('const base =',`const embedded = ${JSON.stringify(images)}; if (embedded[p]) return embedded[p]; const base =`);}},viteSingleFile()],build:{outDir:'out/portable',assetsInlineLimit:50000000,emptyOutDir:true}});

