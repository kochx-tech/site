import { useRef, type CSSProperties } from 'react'
import { GridBackground } from '../components/GridBackground'
import { Reveal } from '../components/Reveal'
import { useInView } from '../hooks'
import { useLang } from '../i18n'

/** > e < se aproximam até formar o X. Segue o mouse: aproxima e afasta. */
function Cross() {
  const [ref, seen] = useInView<HTMLDivElement>(0.4)
  const wrap = useRef<HTMLDivElement | null>(null)

  const onMove = (e: React.PointerEvent) => {
    const el = wrap.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = Math.abs(e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    el.style.setProperty('--gap', String(Math.min(1, dx) * 26))
  }
  const onLeave = () => wrap.current?.style.setProperty('--gap', '0')

  return (
    <div ref={ref} className={`cross-wrap ${seen ? 'in' : ''}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={wrap} className="cross" style={{ '--gap': 0 } as CSSProperties}>
        <svg viewBox="0 0 200 200" aria-label="X" role="img">
          <polyline className="chev chev-l" points="22,36 100,100 22,164" />
          <polyline className="chev chev-r" points="178,36 100,100 178,164" />
        </svg>
      </div>
    </div>
  )
}

export function Name() {
  const { t } = useLang()
  const n = t.name

  return (
    <section className="section dark name">
      <GridBackground dark cell={64} />
      <div className="container split name-grid">
        <div>
          <Reveal as="p" className="label">{n.label}</Reveal>
          <h2 className="title name-title">
            {n.lines.map((l, i) => (
              <Reveal as="span" className="name-line" key={i} delay={0.1 + i * 0.15}>
                {l.a && <b>{l.a}</b>}
                {l.b}
                {i === 1 && <span className="greek">{n.greek}</span>}
                {i === 1 && '.'}
              </Reveal>
            ))}
          </h2>
          <Reveal as="p" className="label name-hint" delay={0.6}>{n.hint}</Reveal>
        </div>
        <Cross />
      </div>
    </section>
  )
}
