import { useEffect, useState, type CSSProperties } from 'react'
import { useLang } from '../i18n'
import { useScrollProgress } from '../hooks'
import { Logo } from './Symbol'

export function Header() {
  const { t, lang, setLang } = useLang()
  const progress = useScrollProgress()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`header ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <div className="progress" style={{ '--p': progress } as CSSProperties} aria-hidden="true" />
      <div className="container header-inner">
        <a href="#top" className="header-logo" aria-label="KochX Technologies" onClick={close}>
          <Logo size={38} />
        </a>

        <nav className="nav" aria-label="Principal">
          {t.nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={close}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang" role="group" aria-label="Idioma / Language">
            <button className={lang === 'pt' ? 'on' : ''} onClick={() => setLang('pt')} aria-pressed={lang === 'pt'}>
              PT
            </button>
            <span aria-hidden="true">/</span>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>
              EN
            </button>
          </div>
          <a className="btn btn-small" href="#contato" onClick={close}>
            {t.cta}
          </a>
          <button className="burger" aria-label={t.menu} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
