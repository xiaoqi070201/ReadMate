import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' 让构建产物可以放在任意子路径下（GitHub Pages / 静态托管）
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
});
