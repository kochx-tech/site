import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks'

interface Props {
  as?: ElementType
  className?: string
  delay?: number
  children?: ReactNode
  style?: CSSProperties
}

/** Entra com fade + deslocamento quando aparece na tela. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, style }: Props) {
  const [ref, seen] = useInView<HTMLElement>(0.15)
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}s`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

/** Régua que se desenha da esquerda para a direita. */
export function Rule({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.5)
  return <div ref={ref} className={`rule ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}s` } as CSSProperties} />
}
