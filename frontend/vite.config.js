import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/login': 'http://localhost:8081',
      '/track': 'http://localhost:8081',
      '/logout': 'http://localhost:8081',
      '/reports': 'http://localhost:8081'
    }
  }
})
