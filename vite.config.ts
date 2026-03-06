import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const certFile = path.resolve(__dirname, '../certs/localhost.pem')
const keyFile = path.resolve(__dirname, '../certs/localhost-key.pem')

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      cert: fs.readFileSync(certFile),
      key: fs.readFileSync(keyFile),
    },
    proxy: {
      '/api': {
        target: 'https://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
      '/me': {
        target: 'https://localhost:8000',
        changeOrigin: true,
        secure: false,
        rewrite: () => '/api/users/profile/',
      }
    }
  }
})

