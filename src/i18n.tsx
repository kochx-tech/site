import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type Content, type Lang } from './content'

interface Ctx {
  lang: Lang
  t: Content
  setLang: (l: Lang) => void
}

const LangContext = createContext<Ctx | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('kochx-lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    /* storage indisponível */
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'pt'
}

type Meta = Record<Lang, { title: string; description: string }>

/** `meta` troca título e descrição da aba em páginas que não são a home. */
export function LangProvider({ children, meta }: { children: ReactNode; meta?: Meta }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('kochx-lang', l)
    } catch {
      /* ignora */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    const m = meta?.[lang] ?? content[lang].meta
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  }, [lang, meta])

  const value = useMemo(() => ({ lang, t: content[lang], setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang fora do LangProvider')
  return ctx
}
