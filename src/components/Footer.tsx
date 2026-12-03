import { useLang } from '../i18n'
import { Logo } from './Symbol'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer dark">
      <div className="container footer-inner">
        <Logo size={44} />
        <nav className="footer-nav" aria-label="Rodapé">
          {t.nav.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="label to-top" href="#top">
          {t.footer.top} ↑
        </a>
      </div>
      <div className="container">
        <div className="footer-bottom label">
          <span>{t.footer.rights}</span>
          <span>kochx.com.br · contato@kochx.com.br</span>
        </div>
      </div>
    </footer>
  )
}
