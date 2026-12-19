// A rock iguana's eye set in rings of scales. It is generated, but with fixed
// pseudo-random jitter: the pre-rendered HTML and the browser must match exactly.

const CENTER = 300
const RING_COUNT = 8

function jitter(seed: number): number {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x) - 0.5
}

interface Scale {
  points: string
  color: string
  opacity: string
}

function buildScales(): Scale[] {
  const scales: Scale[] = []
  let inner = 84

  for (let ring = 0; ring < RING_COUNT; ring++) {
    const depth = 17 + ring * 3.6
    const middle = inner + depth / 2
    const count = Math.round((2 * Math.PI * middle) / (depth * 1.12))

    for (let i = 0; i < count; i++) {
      const seed = ring * 97 + i + 1
      const angle = ((i + (ring % 2) / 2) / count) * 2 * Math.PI
      const halfWidth = (Math.PI / count) * 0.9
      const reach = depth * (0.47 + jitter(seed) * 0.08)
      const corners = [
        [0, 1], [0.92, 0.5], [0.92, -0.5], [0, -1], [-0.92, -0.5], [-0.92, 0.5],
      ]
      const points = corners
        .map(([across, out]) => {
          const a = angle + across * halfWidth
          const r = middle + out * reach
          return `${(CENTER + r * Math.cos(a)).toFixed(1)},${(CENTER + r * Math.sin(a)).toFixed(1)}`
        })
        .join(' ')

      const pick = jitter(seed + 500) + 0.5
      const color = pick > 0.93 ? 'var(--pink)' : pick > 0.78 ? 'var(--teal)' : 'var(--lime)'
      const fade = 1 - ring / RING_COUNT
      scales.push({
        points,
        color,
        opacity: (fade * (0.5 + pick * 0.45)).toFixed(2),
      })
    }
    inner += depth
  }
  return scales
}

const scales = buildScales()

const fibres = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * 2 * Math.PI
  const end = 62 + jitter(i + 900) * 12
  return {
    x1: (CENTER + 33 * Math.cos(a)).toFixed(1),
    y1: (CENTER + 33 * Math.sin(a)).toFixed(1),
    x2: (CENTER + end * Math.cos(a)).toFixed(1),
    y2: (CENTER + end * Math.sin(a)).toFixed(1),
  }
})

export function IguanaEye() {
  return (
    <svg className="eye" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="iris">
          <stop offset="0.4" stopColor="#f90086" />
          <stop offset="0.62" stopColor="#8f9d00" />
          <stop offset="1" stopColor="#c6ff00" />
        </radialGradient>
      </defs>
      {scales.map((s) => (
        <polygon
          key={s.points}
          points={s.points}
          fill={s.color}
          fillOpacity="0.07"
          stroke={s.color}
          strokeWidth="1.4"
          strokeLinejoin="round"
          opacity={s.opacity}
        />
      ))}
      <circle cx={CENTER} cy={CENTER} r="76" fill="#0a0a0a" stroke="var(--lime)" strokeWidth="2" />
      <circle cx={CENTER} cy={CENTER} r="69" fill="url(#iris)" />
      {fibres.map((f) => (
        <line key={`${f.x2},${f.y2}`} {...f} stroke="#0a0a0a" strokeOpacity="0.45" strokeWidth="1.6" />
      ))}
      <circle cx={CENTER} cy={CENTER} r="34" fill="#0a0a0a" />
      <circle cx={CENTER + 15} cy={CENTER - 17} r="7" fill="#f2f4ee" />
    </svg>
  )
}
