import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'

interface Props {
  dark?: boolean
  cell?: number
}

/**
 * Malha de módulos (brandbook: "o módulo vira sistema").
 * Contraste baixo (máx. 12%). Um único módulo em destaque segue o ponteiro
 * e marca o ponto de atenção; sem ponteiro, ele passeia sozinho.
 */
export function GridBackground({ dark = true, cell = 56 }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = prefersReducedMotion()
    const ink = dark ? '255,255,255' : '11,11,10'
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    const mouse = { x: -9999, y: -9999, last: 0 }
    const hi = { x: 0, y: 0 }

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const cols = Math.ceil(w / cell) + 1
      const rows = Math.ceil(h / cell) + 1
      const offX = (w % cell) / 2
      const offY = (h % cell) / 2
      const idle = now - mouse.last > 2500
      // alvo do módulo em destaque
      let tx = mouse.x
      let ty = mouse.y
      if (reduce) {
        tx = w * 0.72
        ty = h * 0.4
      } else if (idle) {
        tx = w * (0.5 + 0.38 * Math.sin(now / 5200))
        ty = h * (0.5 + 0.34 * Math.cos(now / 4300))
      }
      hi.x += (tx - hi.x) * 0.09
      hi.y += (ty - hi.y) * 0.09

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const cx = offX + gx * cell
          const cy = offY + gy * cell
          const d = Math.hypot(cx - hi.x, cy - hi.y)
          const boost = reduce ? 0 : Math.max(0, 1 - d / 240)
          const size = 3 + boost * 7
          const alpha = 0.1 + boost * boost * 0.2
          ctx.fillStyle = `rgba(${ink},${alpha.toFixed(3)})`
          ctx.fillRect(cx - size / 2, cy - size / 2, size, size)
        }
      }
      // o único módulo em destaque, encaixado na célula mais próxima
      const sx = offX + Math.round((hi.x - offX) / cell) * cell
      const sy = offY + Math.round((hi.y - offY) / cell) * cell
      ctx.fillStyle = `rgba(${ink},0.75)`
      ctx.fillRect(sx - 7, sy - 7, 14, 14)
    }

    const loop = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.last = performance.now()
    }

    resize()
    if (!reduce) raf = requestAnimationFrame(loop)
    const ro = new ResizeObserver(resize)
    ro.observe(parent)
    parent.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      parent.removeEventListener('pointermove', onMove)
    }
  }, [dark, cell])

  return <canvas ref={ref} className="grid-bg" aria-hidden="true" />
}
