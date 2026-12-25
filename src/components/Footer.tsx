import { useLang } from '../i18n'
import { Logo } from './Symbol'

/** `home` prefixa as âncoras quando o rodapé aparece fora da home. */
export function Footer({ home = '' }: { home?: string }) {
  const { t, home: root } = useLang()
  return (
    <footer className="footer dark">
      <div className="container footer-inner">
        <Logo size={44} />
        <nav className="footer-nav" aria-label="Rodapé">
          {t.nav.map((n) => (
            <a key={n.id} href={`${home}#${n.id}`}>
              {n.label}
            </a>
          ))}
          <a href={`${root}allzy/`}>Allzy</a>
          <a href={`${root}kovy/`}>Kovy</a>
        </nav>
        <a className="label to-top" href="#top">
          {t.footer.top} ↑
        </a>
      </div>
      <div className="container">
        <dl className="footer-company label">
          {t.footer.company.map((c) => (
            <div key={c.k}>
              <dt>{c.k}</dt>
              <dd>{c.v}</dd>
            </div>
          ))}
        </dl>
        <div className="footer-bottom label">
          <span>{t.footer.rights}</span>
          <span>kochx.com.br · contato@kochx.com.br</span>
        </div>
      </div>
    </footer>
  )
}
