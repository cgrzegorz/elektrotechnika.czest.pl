import { RAD, fmtNum } from '../../lib/complex.js'

// Przebiegi czasowe w jednym okresie 1. harmonicznej (ωt od 0° do 360°).
// curves: [{ id, label, dc, comps: [{ k, amp, ph }], color, width, dashed }]
export const HCOL = ['var(--ph-w)', 'var(--ph-a)', 'var(--ph-b)', 'var(--ph-c)', 'var(--ph-n)']
export const colorFor = (k) => (k === 0 ? 'var(--muted)' : HCOL[Math.min(k, 5) % HCOL.length] || 'var(--ph-c)')

const valueAt = (c, th) => c.dc + c.comps.reduce((s, p) => s + p.amp * Math.sin((p.k * th + p.ph) * RAD), 0)

function niceTick(max) {
  const raw = max / 3
  const p = Math.pow(10, Math.floor(Math.log10(raw || 1)))
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw) return m * p
  return 10 * p
}

export default function Waveform({ curves, unit = 'V', height = 230, caption }) {
  const W = 400
  const H = height
  const padL = 44
  const padR = 18
  const padT = 12
  const padB = 26
  const N = 241
  const pts = curves.map((c) => Array.from({ length: N }, (_, i) => valueAt(c, (360 * i) / (N - 1))))
  let lo = Math.min(0, ...pts.flat())
  let hi = Math.max(0, ...pts.flat())
  if (hi - lo < 1e-9) hi = lo + 1
  const tick = niceTick(Math.max(Math.abs(lo), Math.abs(hi)))
  lo = Math.floor(lo / tick) * tick
  hi = Math.ceil(hi / tick) * tick
  const X = (th) => padL + ((W - padL - padR) * th) / 360
  const Y = (v) => padT + ((H - padT - padB) * (hi - v)) / (hi - lo)
  const ticks = []
  for (let v = lo; v <= hi + 1e-9; v += tick) ticks.push(v)

  return (
    <figure className="wave">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Przebiegi czasowe">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={padL} x2={W - padR} y1={Y(v)} y2={Y(v)} className={Math.abs(v) < 1e-9 ? 'w-axis' : 'w-grid'} />
            <text x={padL - 5} y={Y(v) + 4} textAnchor="end" className="w-t">{fmtNum(v)}</text>
          </g>
        ))}
        {[0, 90, 180, 270, 360].map((th) => (
          <g key={th}>
            <line x1={X(th)} x2={X(th)} y1={padT} y2={H - padB} className="w-grid" />
            <text x={X(th)} y={H - 8} textAnchor="middle" className="w-t">{th}°</text>
          </g>
        ))}
        {curves.map((c, i) => (
          <polyline
            key={c.id}
            points={pts[i].map((v, j) => `${X((360 * j) / (N - 1)).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}
            fill="none"
            stroke={c.color}
            strokeWidth={c.width || 1.6}
            strokeDasharray={c.dashed ? '6 4' : undefined}
            strokeLinejoin="round"
          />
        ))}
        <text x={W - padR} y={padT + 10} textAnchor="end" className="w-t">[{unit}]</text>
      </svg>
      <figcaption className="wave-legend small">
        {curves.map((c) => (
          <span key={c.id}>
            <i style={{ background: c.color, height: Math.max(2, (c.width || 1.6) * 1.2) }} />
            {c.label}
          </span>
        ))}
        <span className="muted">oś pozioma: ωt</span>
      </figcaption>
      {caption && <p className="small muted center">{caption}</p>}
    </figure>
  )
}
