// 单独导出一课用的 vite 配置：打成一个 JS 文件，图片、模型、朗读都变成 data: 地址（双击打开的网页不能再去读别的文件）
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
export default defineConfig({
  root: here,
  base: './',
  publicDir: false,
  logLevel: 'warn',
  build: {
    target: ['chrome87', 'edge88', 'firefox78', 'safari15'],
    outDir: fileURLToPath(new URL('../../dist-export/build', import.meta.url)),
    emptyOutDir: true,
    assetsInlineLimit: () => true,
    modulePreload: false,
    chunkSizeWarningLimit: 40000,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
