import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Três páginas: a home, /allzy e /kovy. O script scripts/prerender.mjs grava o HTML pronto de cada uma,
// em português e em inglês (/en/), com título, descrição e dados estruturados.
// base '/' porque o site roda no domínio próprio (kochx.com.br).
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: { home: 'index.html', allzy: 'allzy/index.html', kovy: 'kovy/index.html' } } },
}))
