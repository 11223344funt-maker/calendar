import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Локально — '/', production build для GitHub Pages — '/calendar/'
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/calendar/' : '/',
  plugins: [react()],
}))
