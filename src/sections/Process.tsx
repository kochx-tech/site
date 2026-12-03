import { Reveal, Rule } from '../components/Reveal'
import { useLang } from '../i18n'

export function Process() {
  const { t } = useLang()
  const p = t.process

  return (
    <section id="processo" className="section white">
      <div className="container split process">
        <div className="sticky">
          <Reveal as="p" className="label">{p.label}</Reveal>
          <Reveal as="h2" className="title" delay={0.05}>
            {p.title[0]}
            <br />
            {p.title[1]}
          </Reveal>
        </div>

        <div>
          <ol className="steps">
            {p.steps.map((s, i) => (
              <li key={s.t}>
                <Rule delay={i * 0.1} />
                <Reveal className="step" delay={i * 0.1}>
                  <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal as="p" className="label voice-label">{p.voiceLabel}</Reveal>
          <div className="voice">
            {p.voice.map((v, i) => (
              <Reveal key={v.k} className="voice-item" delay={i * 0.08}>
                <span className="voice-n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{v.k}</h4>
                <p>{v.v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
