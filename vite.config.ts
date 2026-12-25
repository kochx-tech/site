import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona em GitHub Pages (project site) e em domínio próprio.
// Duas páginas: a home e /allzy, cada uma com o seu HTML (título e imagem de compartilhamento próprios).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: { input: { home: 'index.html', allzy: 'allzy/index.html' } },
  },
})
