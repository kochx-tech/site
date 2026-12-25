import type { CSSProperties } from 'react'
import { Reveal } from '../components/Reveal'
import { useLang } from '../i18n'

export function Products() {
  const { t } = useLang()
  const p = t.products

  return (
    <section id="produtos" className="section dark products">
      <div className="container">
        <div className="split split-head">
          <div>
            <Reveal as="p" className="label">{p.label}</Reveal>
            <Reveal as="h2" className="title" delay={0.05}>
              {p.title[0]}
              <br />
              {p.title[1]}
            </Reveal>
          </div>
          <Reveal as="p" className="lead lead-end" delay={0.1}>{p.sub}</Reveal>
        </div>

        <div className="product-list">
          {p.items.map((it, i) => (
            <Reveal key={it.name} as="article" className={`product ${it.state}`} delay={0.08 + i * 0.1}>
              <span className="product-n label">{it.n}</span>

              <div className="product-main">
                <h3>
                  {it.icon && <img src={it.icon} alt="" width={44} height={44} />}
                  {it.name}
                </h3>
                <p className="label product-kind">{it.kind}</p>
              </div>

              <div className="product-body">
                <p className="product-d">{it.d || p.soon}</p>
                {it.points && (
                  <ul className="product-points">
                    {it.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {it.steps && (
                  <ol className="flow-steps" aria-hidden="true">
                    {it.steps.map((s, k) => (
                      <li key={s} style={{ '--k': k } as CSSProperties}>
                        <span>{String(k + 1).padStart(2, '0')}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="product-side">
                <span className={`status ${it.state}`}>
                  <i aria-hidden="true" />
                  {it.status}
                  {(it.state === 'demo' || it.state === 'beta') && <b aria-hidden="true">_</b>}
                </span>
                {it.href && (
                  <a className="product-link" href={it.href} {...(it.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {it.link ?? p.open} <span aria-hidden="true">{it.href.startsWith('http') ? '↗' : '→'}</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
