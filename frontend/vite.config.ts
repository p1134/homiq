import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/_profiler': { target: 'http://127.0.0.1:8000' },
      '/_wdt': { target: 'http://127.0.0.1:8000' },
    },
  },
  build: {
    outDir: '../public',
    assetsDir: 'dist',
    emptyOutDir: false,
  },
  base: '/',
})
