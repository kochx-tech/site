// Símbolo KochX: 12 módulos idênticos montados sobre um hexagrama.
// Medidas do brandbook: módulo M = 14, raio externo R = 41, raio interno r = R/√3, caixa 100 × 100.
export const M = 14
export const R = 41
export const r = R / Math.sqrt(3)

const rad = (deg: number) => (deg * Math.PI) / 180
const polar = (radius: number, deg: number): [number, number] => [
  50 + radius * Math.cos(rad(deg)),
  50 - radius * Math.sin(rad(deg)),
]

// seis pontas do hexagrama + seis interseções dos triângulos
const outer = [90, 30, -30, -90, -150, 150].map((a) => polar(R, a))
const inner = [0, 60, 120, 180, 240, 300].map((a) => polar(r, a))

export const MODULES = [...outer, ...inner]
  .map(([cx, cy]) => ({ cx, cy, x: cx - M / 2, y: cy - M / 2 }))
  .sort((a, b) => a.cy - b.cy || a.cx - b.cx)
  .map((m, i) => ({ ...m, i }))

const tri = (angles: number[]) => angles.map((a) => polar(R, a).join(',')).join(' ')
export const TRIANGLE_UP = tri([90, 330, 210])
export const TRIANGLE_DOWN = tri([270, 150, 30])
