import type { PartId } from './stage-data'
import { stageParts } from './stage-data'

function gearPath(cx: number, cy: number, rTip: number, rRoot: number, teeth: number) {
  const step = (Math.PI * 2) / teeth
  const pts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const seq: [number, number][] = [
      [rRoot, a],
      [rTip, a + step * 0.2],
      [rTip, a + step * 0.45],
      [rRoot, a + step * 0.65],
    ]
    seq.forEach(([r, t]) => {
      pts.push(`${(cx + Math.cos(t) * r).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)}`)
    })
  }
  return `M${pts.join(' L')} Z`
}

export function PartFallback({
  part,
  wire,
  color,
}: {
  part: PartId
  wire: boolean
  color: string
}) {
  const info = stageParts.find((p) => p.id === part)
  const fill = wire ? 'none' : color
  const stroke = wire ? '#0077C8' : '#0A1628'
  const common = { fill, stroke, strokeWidth: wire ? 1.4 : 1.6, strokeLinejoin: 'round' as const }
  const brass = wire ? 'none' : '#C8963E'
  const steel = wire ? 'none' : '#AEB8C4'

  return (
    <svg
      viewBox="0 -10 400 320"
      role="img"
      aria-label={`${info?.name} technical illustration, ${wire ? 'wireframe' : 'solid'} view`}
      className="h-full max-h-full w-auto max-w-full"
    >
      <ellipse cx="200" cy="272" rx="135" ry="11" fill="#0A1628" fillOpacity="0.07" />
      {part === 'gear' && (
        <g>
          <path d={gearPath(200, 140, 110, 96, 30)} {...common} />
          <circle cx="200" cy="140" r="22" fill="#FFFFFF" stroke={stroke} strokeWidth="1.4" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle
              key={a}
              cx={200 + Math.cos((a * Math.PI) / 180) * 62}
              cy={140 + Math.sin((a * Math.PI) / 180) * 62}
              r="11"
              fill="#FFFFFF"
              stroke={stroke}
              strokeWidth="1.2"
            />
          ))}
          <path d={gearPath(200, 140, 58, 47, 14)} {...common} />
          <circle cx="200" cy="140" r="18" fill="#FFFFFF" stroke={stroke} strokeWidth="1.4" />
          <circle cx="200" cy="140" r="9" fill={steel} stroke={stroke} strokeWidth="1.2" />
        </g>
      )}
      {part === 'impeller' && (
        <g>
          {[0, 90, 180, 270].map((a) => (
            <path
              key={a}
              d="M214 136 C250 108 296 104 316 128 C324 156 306 178 276 182 C248 182 226 168 214 154 Z"
              transform={`rotate(${a} 200 150)`}
              {...common}
            />
          ))}
          <circle cx="200" cy="150" r="30" {...common} />
          <circle cx="200" cy="150" r="11" fill={wire ? 'none' : '#0A1628'} stroke={stroke} strokeWidth="1.2" />
        </g>
      )}
      {part === 'valve' && (
        <g>
          <rect x="60" y="92" width="110" height="90" rx="10" {...common} />
          <rect x="166" y="70" width="14" height="134" rx="3" {...common} />
          <rect x="180" y="118" width="130" height="40" {...common} />
          {[190, 232, 274].map((x) => (
            <polygon key={x} points={`${x},96 ${x + 36},120 ${x + 36},156 ${x},180`} {...common} />
          ))}
          <path d="M82 182 H148 V236 A33 33 0 0 1 82 236 Z" {...common} />
          <circle cx="115" cy="226" r="24" fill={brass} stroke={stroke} strokeWidth="1.4" />
          <circle cx="115" cy="226" r="11" fill="#FFFFFF" stroke={stroke} strokeWidth="1.2" />
        </g>
      )}
      {part === 'mold' && (
        <g>
          <rect x="62" y="48" width="276" height="188" rx="6" fill={steel} stroke={stroke} strokeWidth="1.6" />
          <rect x="120" y="100" width="160" height="96" rx="16" fill="#FFFFFF" stroke={stroke} strokeWidth="1.4" />
          <rect x="138" y="120" width="124" height="56" rx="12" {...common} />
          {[
            [86, 70],
            [314, 70],
            [86, 214],
            [314, 214],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill="#FFFFFF" stroke={stroke} strokeWidth="1.2" />
          ))}
          {[110, 190].map((y) => (
            <rect key={y} x="44" y={y} width="18" height="14" rx="3" fill={wire ? 'none' : '#00A8E8'} stroke={stroke} strokeWidth="1.2" />
          ))}
          <rect x="188" y="30" width="24" height="18" rx="3" fill={wire ? 'none' : '#00A8E8'} stroke={stroke} strokeWidth="1.2" />
        </g>
      )}
    </svg>
  )
}
