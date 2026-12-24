import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
import {existsSync} from 'node:fs';
import {pages} from './src/data.js';
export default defineConfig(({isSsrBuild})=>({
 base:'./',
 plugins:[react()],
 build:{assetsInlineLimit:1_000_000,...(!isSsrBuild?{rollupOptions:{input:Object.fromEntries(pages.filter(p=>existsSync(resolve(p.file))).map(p=>[p.id,resolve(p.file)]))}}:{})}
}));
