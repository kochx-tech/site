import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona em GitHub Pages (project site) e em domínio próprio.
// Três páginas: a home, /allzy e /kovy, cada uma com o seu HTML (título e imagem de compartilhamento próprios).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: { input: { home: 'index.html', allzy: 'allzy/index.html', kovy: 'kovy/index.html' } },
  },
})
