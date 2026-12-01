import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // heimdall-ui >= 0.4.0 exposes the "./fonts" subpath export, which resolves to
  // dist/fonts/fonts.css. Its @font-face rules reference /fonts/... served from public/.
  server: {
    proxy: {
      '/api': {
        // API_PROXY_TARGET points the dev client at another server, e.g. the
        // deployed dashboard on hp7052 (http://192.168.0.72:8080) for real data.
        target: process.env.API_PROXY_TARGET ?? 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
