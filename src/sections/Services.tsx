import { Reveal } from '../components/Reveal'
import { useLang } from '../i18n'

export function Services() {
  const { t } = useLang()
  const s = t.services

  return (
    <section id="servicos" className="section bone">
      <div className="container">
        <div className="split split-head">
          <div>
            <Reveal as="p" className="label">{s.label}</Reveal>
            <Reveal as="h2" className="title" delay={0.05}>
              {s.title[0]}
              <br />
              {s.title[1]}
            </Reveal>
          </div>
          <Reveal as="p" className="lead lead-end" delay={0.1}>{s.sub}</Reveal>
        </div>

        <div className="cards">
          {s.items.map((it, i) => (
            <Reveal key={it.n} as="article" className="card" delay={0.1 + i * 0.12}>
              <div className="card-top">
                <span className="label">{it.n}</span>
                <span className="glyph" aria-hidden="true">{it.glyph}</span>
              </div>
              <div className="card-body">
                <h3>{it.t}</h3>
                <p className="label card-k">{it.k}</p>
                <p className="card-d">{it.d}</p>
              </div>
              <span className="card-arrow" aria-hidden="true">→</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
