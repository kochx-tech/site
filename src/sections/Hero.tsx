import { GridBackground } from '../components/GridBackground'
import { Symbol } from '../components/Symbol'
import { useLang } from '../i18n'

export function Hero() {
  const { t } = useLang()
  const h = t.hero
  const ticker = [...h.ticker, ...h.ticker]

  return (
    <section id="top" className="hero dark">
      <GridBackground dark />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="label hero-label">
            <span className="prompt">&gt;_</span> {h.label}
          </p>
          <h1 className="display">
            {h.lines.map((l, i) => (
              <span className="line" key={l}>
                <span style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub">{h.sub}</p>
          <div className="hero-cta">
            <a className="btn" href="#contato">
              {h.primary} <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href="#servicos">
              {h.secondary}
            </a>
          </div>
        </div>

        <div className="hero-symbol" aria-hidden="true">
          <Symbol size="100%" color="#fff" assemble construction pulse />
        </div>
      </div>

      <div className="hero-bottom">
        <div className="container hero-scroll label">
          <span>{h.scroll}</span>
          <span className="scroll-line" />
        </div>
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {ticker.map((x, i) => (
              <span key={i}>
                <i /> {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
