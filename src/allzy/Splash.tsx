import { useCallback, useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'
import { COLORS } from './content'

/* Abertura do app: os módulos chegam em espiral, a pessoa salta e uma onda acende a malha.
   Mesma grade 15 × 15 e mesma receita de cor do guia da marca. */
const GRID = ['......hhh......', 'R.....hhh.....I', '.rr...hhh...ii.', '.rrr.......iii.', '..rrrr.w.iiii..', '....rrwwwii....', '.....wwwww.....', '......www......', '......www......', '.....cwwwf.....', '....cccwfff....', '....ccc.fff....', '...ccc...fff...', '..ccc.....fff..', '..C.........F..']
const INK: Record<string, string> = { h: COLORS.hoje, r: COLORS.rotina, i: COLORS.ingles, c: COLORS.corpo, f: COLORS.financas, w: '#F4F4F2' }
const WAVE = [COLORS.hoje, COLORS.ingles, COLORS.financas, COLORS.corpo, COLORS.rotina]
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

const MODS = GRID.flatMap((row, y) =>
  [...row].flatMap((k, x) => {
    if (k === '.') return []
    const q = k.toLowerCase()
    const d = Math.hypot(x - 7, y - 7)
    const b = q === 'h' ? (x === 6 && y === 0 ? 0.55 : 0) : Math.min(1, Math.max(0, 0.6 * (1 - (d - 2) / 3.2)))
    return [{ x, y, loose: k !== q, color: `rgb(${rgb(INK[q]).map((v) => Math.round(v + (255 - v) * b))})` }]
  }),
)
const part = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
const END = 2.05

function draw(cv: HTMLCanvasElement, t: number) {
  const w = cv.clientWidth
  const h = cv.clientHeight
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const c = cv.getContext('2d')
  if (!c || !w || !h) return
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.clearRect(0, 0, w, h)
  const side = Math.min(w, h) * 0.8
  const cx = w / 2
  const cy = h / 2
  const wave = part(t, 1.18, END)
  const radius = wave * Math.hypot(w, h) * 0.75
  if (wave > 0 && wave < 1) {
    for (let x = 14; x < w; x += 28)
      for (let y = 14; y < h; y += 28) {
        const near = Math.max(0, 1 - Math.abs(Math.hypot(x - cx, y - cy) - radius) / 70)
        if (!near) continue
        const l = 4 + 12 * near
        const n = (Math.round(((Math.atan2(y - cy, x - cx) + Math.PI / 2) / (2 * Math.PI)) * 5) + 5) % 5
        c.globalAlpha = 0.12 + 0.75 * near
        c.fillStyle = WAVE[n]
        c.fillRect(x - l / 2, y - l / 2, l, l)
      }
  }
  const jump = Math.sin(part(t, 0.92, 1.28) * Math.PI) * side * 0.1
  const u = side / 15
  const m = part(t, 0, 0.95)
  MODS.forEach((o, n) => {
    const s = ((n * 7919) % 97) / 97
    const q = 1 - (1 - Math.min(1, Math.max(0, m * 1.7 - s * 0.7))) ** 3
    if (q <= 0) return
    const dx = o.x - 7
    const dy = o.y - 7
    const r = Math.hypot(dx, dy) + (1 - q) * (9 + 12 * s)
    const g = Math.atan2(dy, dx) + (1 - q) * 2.4
    const l = (o.loose ? u * 0.52 : u * 0.92) * (0.35 + 0.65 * q)
    c.globalAlpha = Math.min(1, q * 1.6)
    c.fillStyle = o.color
    c.fillRect(cx - side / 2 + (7.5 + Math.cos(g) * r) * u - l / 2, cy - side / 2 - jump + (7.5 + Math.sin(g) * r) * u - l / 2, l, l)
  })
  c.globalAlpha = 1
}

export function Splash({ label, replay }: { label: string; replay: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const raf = useRef(0)
  const time = useRef(0)

  const play = useCallback(() => {
    cancelAnimationFrame(raf.current)
    const cv = ref.current
    if (!cv) return
    if (prefersReducedMotion()) {
      time.current = END
      draw(cv, END)
      return
    }
    const t0 = performance.now()
    const step = (n: number) => {
      time.current = Math.min(END, Math.max(0, ((n - t0) / 1000) * 0.8))
      draw(cv, time.current)
      if (time.current < END) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [])

  useEffect(() => {
    play()
    const cv = ref.current!
    const ro = new ResizeObserver(() => draw(cv, time.current))
    ro.observe(cv)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf.current)
    }
  }, [play])

  return (
    <div className="az-splash">
      <canvas ref={ref} role="img" aria-label={label} />
      <button className="az-replay" onClick={play}>{replay}</button>
    </div>
  )
}
