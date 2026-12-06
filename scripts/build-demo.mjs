import { build } from 'esbuild';

const common = {
  entryPoints: ['src/main.tsx'],
  bundle: true,
  format: 'iife',
  entryNames: 'app',
  jsx: 'automatic',
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
};

// 免安装演示包：双击 demo/index.html 即可运行
await build({ ...common, outdir: 'demo/assets' });

// 扩展内工作台：chrome-extension://<id>/app.html，与悬浮助手共享同一份数据
await build({ ...common, outdir: 'extension' });

console.log('demo + extension workbench built');
