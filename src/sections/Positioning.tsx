import { Reveal, Rule } from '../components/Reveal'
import { useLang } from '../i18n'

export function Positioning() {
  const { t } = useLang()
  const p = t.positioning

  return (
    <section className="section dark positioning">
      <div className="container">
        <Reveal as="p" className="label">{p.label}</Reveal>
        <Reveal as="h2" className="display display-md" delay={0.05}>{p.title}</Reveal>
        <Reveal as="p" className="mono-sub" delay={0.1}>{p.sub}</Reveal>
        <Rule delay={0.1} className="rule-dark" />
        <div className="cols-3">
          {p.cols.map((c, i) => (
            <Reveal key={c.k} className="col" delay={0.1 + i * 0.12}>
              <p className="label">{c.k}</p>
              <p className="col-text">{c.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
