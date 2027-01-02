import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import gate from './gate/plugin.js'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), gate()],
})
