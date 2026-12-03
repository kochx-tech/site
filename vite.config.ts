import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona em GitHub Pages (project site) e em domínio próprio.
export default defineConfig({
  base: './',
  plugins: [react()],
})
