import { build } from 'esbuild';

/**
 * 构建浏览器扩展的内容脚本。
 * 输出 extension/content.js（IIFE，不依赖模块加载，可直接作为 content_script 使用）。
 */
await build({
  entryPoints: ['src/extension/content.ts'],
  bundle: true,
  format: 'iife',
  target: ['chrome110'],
  outfile: 'extension/content.js',
  minify: false,
  logLevel: 'warning',
});

console.log('extension built -> extension/content.js');
