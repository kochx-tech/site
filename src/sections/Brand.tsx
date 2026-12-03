import { Reveal, Rule } from '../components/Reveal'
import { Symbol } from '../components/Symbol'
import { useInView } from '../hooks'
import { useLang } from '../i18n'

export function Brand() {
  const { t } = useLang()
  const b = t.brand
  const [ref, seen] = useInView<HTMLDivElement>(0.3)

  return (
    <section id="marca" className="section bone">
      <div className="container split">
        <div>
          <Reveal as="p" className="label">{b.label}</Reveal>
          <Reveal as="h2" className="title" delay={0.05}>
            {b.title[0]}
            <br />
            {b.title[1]}
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            <b>{b.p1[0]}</b>
            {b.p1[1]}
            <i>{b.p1[2]}</i>
            {b.p1[3]}
          </Reveal>
          <Reveal as="p" className="lead" delay={0.15}>
            <b>{b.p2[0]}</b>
            {b.p2[1]}
            <i>{b.p2[2]}</i>
            {b.p2[3]}
            <span className="mono-inline">{b.p2[4]}</span>
            {b.p2[5]}
          </Reveal>
          <Reveal as="p" className="lead" delay={0.2}>{b.p3}</Reveal>
          <Rule delay={0.2} />
          <Reveal as="p" className="caption" delay={0.25}>{b.caption}</Reveal>
        </div>

        <div ref={ref} className={`symbol-panel ${seen ? 'in' : ''}`}>
          <div className="symbol-panel-inner">
            {seen && <Symbol size="62%" color="#0B0B0A" assemble construction />}
          </div>
          <p className="caption panel-caption">{b.symbolNote}</p>
        </div>
      </div>
    </section>
  )
}
