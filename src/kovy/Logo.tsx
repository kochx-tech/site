/* Marca do Kovy, com os mesmos traços do app (brandbook "Logo 13").
   Completa a partir de 120 px; abaixo disso, só o nome. */
const WORD = 'M10 8V56M10 43L28 24M18 34.6L30 56M86 24L100 56L114 24M124 24L132.4 54M150 24L130 68'

export function KovyLogo({ width = 200, word = '#fff', accent = '#3df2b0' }: { width?: number; word?: string; accent?: string }) {
  const full = width >= 120
  return (
    <svg viewBox={`0 0 160 ${full ? 90 : 76}`} width={width} height={Math.round((width * (full ? 90 : 76)) / 160)} role="img" aria-label="Kovy" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={WORD} stroke={word} strokeWidth={8} />
      <circle cx="58" cy="40" r="16" stroke={full ? word : accent} strokeWidth={8} />
      {full && <path d="M10 78Q58 90 106 76" stroke={accent} strokeWidth={6} />}
      {full && <circle cx="119" cy="74" r="5" fill={accent} />}
    </svg>
  )
}
