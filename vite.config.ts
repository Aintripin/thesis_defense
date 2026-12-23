import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Root-relative: Vite resolves '/src/...' from the project root,
      // so the config needs neither node:path nor __dirname (no @types/node)
      '@': '/src',
      '@assets': '/src/assets',
      '@styles': '/src/styles',
      '@components': '/src/components',
      '@slides': '/src/slides',
    },
  },
})
