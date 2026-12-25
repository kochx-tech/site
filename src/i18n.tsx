import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { content, type Content, type Lang } from './content'

/* Cada idioma tem o seu endereço: português na raiz e inglês em /en/.
   Assim o buscador indexa os dois e nunca recebe a página no idioma errado. */

interface Ctx {
  lang: Lang
  t: Content
  /** início do site neste idioma */
  home: string
  setLang: (l: Lang) => void
}

const LangContext = createContext<Ctx | null>(null)

const pathLang = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'pt')
export const homeOf = (l: Lang) => (l === 'en' ? '/en/' : '/')

function go(l: Lang) {
  const { pathname, hash } = window.location
  if (pathLang(pathname) === l) return
  const rest = pathname.replace(/^\/en(?=\/|$)/, '').replace(/^\//, '')
  window.location.assign(homeOf(l) + rest + hash)
}

/** `lang` só é passado na geração do HTML; no navegador vale o endereço. */
export function LangProvider({ children, lang: fixed }: { children: ReactNode; lang?: Lang }) {
  const lang = fixed ?? pathLang(window.location.pathname)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo(() => ({ lang, t: content[lang], home: homeOf(lang), setLang: go }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang fora do LangProvider')
  return ctx
}
