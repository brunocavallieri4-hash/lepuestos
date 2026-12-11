import { cn } from '@/lib/utils'

/**
 * Rosetón guilloché (como en billetes y en el emblema LP), dibujado con
 * curvas de espirógrafo. Se genera en el servidor: no pesa nada en el cliente.
 */
function spirograph(R: number, r: number, d: number, steps: number) {
  const pts: string[] = []
  const k = (R - r) / r
  // Período completo: r / mcd(R, r) vueltas
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
  const turns = r / gcd(R, r)
  const total = Math.PI * 2 * turns
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * total
    const x = (R - r) * Math.cos(t) + d * Math.cos(k * t)
    const y = (R - r) * Math.sin(t) - d * Math.sin(k * t)
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}

const layers = [
  { R: 96, r: 12, d: 54, w: 0.35 },
  { R: 96, r: 12, d: 44, w: 0.3 },
  { R: 80, r: 10, d: 70, w: 0.3 },
]
const paths = layers.map((l) => ({ d: spirograph(l.R, l.r, l.d, 1800), w: l.w }))
const spokes = Array.from({ length: 48 }, (_, i) => (i * 360) / 48)

export function Guilloche({ className, spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg viewBox="-160 -160 320 320" aria-hidden="true" className={cn('pointer-events-none', className)}>
      <g className={spin ? 'guilloche-spin' : undefined} style={{ transformOrigin: 'center', transformBox: 'fill-box' }}>
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill="none" stroke="currentColor" strokeWidth={p.w} />
        ))}
        {[0, 45, 90, 135].map((a) => (
          <ellipse key={a} rx="150" ry="92" transform={`rotate(${a})`} fill="none" stroke="currentColor" strokeWidth="0.4" />
        ))}
        {spokes.map((a, i) => (
          <line
            key={a}
            x1="0"
            y1="-118"
            x2="0"
            y2="-150"
            transform={`rotate(${a})`}
            stroke="currentColor"
            strokeWidth={i % 2 ? 0.4 : 0.7}
            strokeDasharray={i % 2 ? '4 3' : undefined}
          />
        ))}
      </g>
    </svg>
  )
}
