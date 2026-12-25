import { renderToString } from 'react-dom/server'
import App from './App'
import { AllzyPage } from './allzy/AllzyPage'
import { allzy } from './allzy/content'
import { content, type Lang } from './content'
import { LangProvider } from './i18n'
import { kovy } from './kovy/content'
import { KovyPage } from './kovy/KovyPage'

/* Usado só no build: devolve o HTML e o <head> de cada página, em cada idioma. */
const SITE = 'https://kochx.com.br'
const LANGS: Lang[] = ['pt', 'en']
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const url = (path: string, l: Lang) => `${SITE}/${l === 'en' ? 'en/' : ''}${path}`
const ORG = { '@id': `${SITE}/#organization` }

const organization = {
  '@type': 'Organization',
  ...ORG,
  name: 'KochX Technologies',
  alternateName: ['KochX', 'Koch X'],
  legalName: 'KochX Technologies LTDA',
  taxID: '63.918.303/0001-08',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  email: 'contato@kochx.com.br',
  foundingDate: '2025-12-03',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Tancredo Neves, 1326, Rio Branco',
    addressLocality: 'Rolante',
    addressRegion: 'RS',
    postalCode: '95690-000',
    addressCountry: 'BR',
  },
  sameAs: ['https://www.instagram.com/kochx.tech', 'https://github.com/kochx-tech'],
}

interface Page {
  path: string
  image: string
  meta: Record<Lang, { title: string; description: string }>
  body: (l: Lang) => string
  data: (l: Lang) => object[]
}

const app = (name: string, path: string, l: Lang, description: string, extra: object) => [
  { '@type': 'SoftwareApplication', '@id': `${SITE}/${path}#app`, name, url: url(path, l), description, image: `${SITE}/${path.slice(0, -1)}-icone.png`, creator: ORG, publisher: ORG, ...extra },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'KochX', item: url('', l) },
      { '@type': 'ListItem', position: 2, name, item: url(path, l) },
    ],
  },
]

const PAGES: Page[] = [
  {
    path: '',
    image: 'og.png',
    meta: { pt: content.pt.meta, en: content.en.meta },
    body: (l) => renderToString(<App lang={l} />),
    data: () => [{ '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'KochX Technologies', alternateName: 'KochX', publisher: ORG }],
  },
  {
    path: 'allzy/',
    image: 'og-allzy.png',
    meta: { pt: allzy.pt.meta, en: allzy.en.meta },
    body: (l) => renderToString(<LangProvider lang={l}><AllzyPage /></LangProvider>),
    data: (l) => app('Allzy', 'allzy/', l, allzy[l].meta.description, { applicationCategory: 'LifestyleApplication', operatingSystem: 'iOS 26.1' }),
  },
  {
    path: 'kovy/',
    image: 'og-kovy.png',
    meta: { pt: kovy.pt.meta, en: kovy.en.meta },
    body: (l) => renderToString(<LangProvider lang={l}><KovyPage /></LangProvider>),
    data: (l) => app('Kovy', 'kovy/', l, kovy[l].meta.description, { applicationCategory: 'BusinessApplication', operatingSystem: 'Web', areaServed: 'Rolante, RS, Brasil' }),
  },
]

const alternates = (path: string) => [
  { hreflang: 'pt-BR', href: url(path, 'pt') },
  { hreflang: 'en', href: url(path, 'en') },
  { hreflang: 'x-default', href: url(path, 'pt') },
]

export function pages() {
  return PAGES.flatMap((p) =>
    LANGS.map((l) => {
      const { title, description } = p.meta[l]
      const here = url(p.path, l)
      const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, ...p.data(l)] }).replace(/</g, '\\u003c')
      const head = [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(description)}" />`,
        '<meta name="robots" content="index, follow, max-image-preview:large" />',
        `<link rel="canonical" href="${here}" />`,
        ...alternates(p.path).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="KochX Technologies" />',
        `<meta property="og:locale" content="${l === 'pt' ? 'pt_BR' : 'en_US'}" />`,
        `<meta property="og:url" content="${here}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
        `<meta property="og:image" content="${SITE}/${p.image}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        `<script type="application/ld+json">${json}</script>`,
      ].join('\n    ')
      return { template: `${p.path}index.html`, file: `${l === 'en' ? 'en/' : ''}${p.path}index.html`, lang: l === 'pt' ? 'pt-BR' : 'en', url: here, alternates: alternates(p.path), head, body: p.body(l) }
    }),
  )
}
