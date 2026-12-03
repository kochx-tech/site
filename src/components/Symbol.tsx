import { useEffect, useState, type CSSProperties } from 'react'
import { M, MODULES, R, TRIANGLE_DOWN, TRIANGLE_UP } from '../lib/symbol'
import { prefersReducedMotion } from '../hooks'

interface Props {
  size?: number | string
  color?: string
  /** módulos entram voando e se montam */
  assemble?: boolean
  /** linhas de construção (hexagrama e círculo) desenhadas atrás */
  construction?: boolean
  /** um módulo pulsa em ciclo: o ponto de atenção */
  pulse?: boolean
  className?: string
  title?: string
}

// deslocamentos determinísticos (sem aleatório, para o resultado ser estável)
const scatter = (i: number) => {
  const a = (i * 137.5 * Math.PI) / 180
  const d = 70 + ((i * 53) % 60)
  return { dx: Math.cos(a) * d, dy: Math.sin(a) * d, rot: ((i * 47) % 90) - 45 }
}

export function Symbol({ size = 120, color = '#fff', assemble = false, construction = false, pulse = false, className = '', title }: Props) {
  const [active, setActive] = useState(-1)

  useEffect(() => {
    if (!pulse || prefersReducedMotion()) return
    let i = 0
    const id = window.setInterval(() => {
      i = (i + 1) % MODULES.length
      setActive(i)
    }, 900)
    return () => window.clearInterval(id)
  }, [pulse])

  return (
    <svg
      className={`symbol ${assemble ? 'assemble' : ''} ${className}`}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ overflow: 'visible' }}
    >
      {construction && (
        <g className="construction" fill="none" stroke={color} strokeWidth={0.25}>
          <circle cx={50} cy={50} r={R} pathLength={1} />
          <polygon points={TRIANGLE_UP} pathLength={1} />
          <polygon points={TRIANGLE_DOWN} pathLength={1} />
        </g>
      )}
      {MODULES.map((m) => {
        const s = scatter(m.i)
        const style = {
          '--dx': `${s.dx}px`,
          '--dy': `${s.dy}px`,
          '--rot': `${s.rot}deg`,
          '--i': m.i,
        } as CSSProperties
        return (
          <rect
            key={m.i}
            className={`mod ${active === m.i ? 'on' : ''}`}
            x={m.x}
            y={m.y}
            width={M}
            height={M}
            fill={color}
            style={style}
          />
        )
      })}
    </svg>
  )
}

/** Marca horizontal: símbolo + wordmark + TECHNOLOGIES. */
export function Logo({ color = '#fff', size = 44 }: { color?: string; size?: number }) {
  return (
    <span className="logo" style={{ color }}>
      <Symbol size={size} color={color} />
      <span className="logo-text">
        <span className="logo-word">KochX</span>
        <span className="logo-sub">TECHNOLOGIES</span>
      </span>
    </span>
  )
}
