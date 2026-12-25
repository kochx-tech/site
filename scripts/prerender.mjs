// Preenche dist/ com o HTML pronto de cada página e idioma, e grava sitemap.xml e robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pages } from '../.prerender/prerender.js'

const all = pages()
const templates = new Map()
for (const p of all) if (!templates.has(p.template)) templates.set(p.template, await readFile(join('dist', p.template), 'utf8'))

for (const p of all) {
  const html = templates
    .get(p.template)
    .replace('<html lang="pt-BR">', `<html lang="${p.lang}">`)
    .replace('<!--head-->', () => p.head)
    .replace('<!--app-->', () => p.body)
  if (/<!--(head|app)-->|file:\/\//.test(html)) throw new Error(`HTML incompleto: ${p.file}`)
  const out = join('dist', p.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

const today = new Date().toISOString().slice(0, 10)
const entries = all.map(
  (p) => `  <url>\n    <loc>${p.url}</loc>\n    <lastmod>${today}</lastmod>\n${p.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('\n')}\n  </url>`,
)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://kochx.com.br/sitemap.xml\n')
await rm('.prerender', { recursive: true, force: true })
console.log(`prerender: ${all.length} páginas`)
