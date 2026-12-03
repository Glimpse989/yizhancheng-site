import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 本地预览时把 /api 代理到 scripts/dev-api.mjs（默认 8788）。
// 部署到 Cloudflare Pages 后由 functions/api 直接接管，不需要这个代理。
const DEV_API = process.env.DEV_API_URL || 'http://127.0.0.1:8788';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    proxy: { '/api': DEV_API },
  },
  preview: {
    host: '127.0.0.1',
    proxy: { '/api': DEV_API },
  },
});
