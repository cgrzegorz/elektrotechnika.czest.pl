// Prymitywy do rysowania schematów elektronicznych w SVG (dioda, tranzystory, rezystory…).
// Współrzędne podaje wywołujący; elementy korzystają z klas .c-* z index.css.

/** Etykieta z indeksem: "R_B" → R z indeksem B, "V_CC" → V z indeksem CC. */
export function L({ x, y, t, anchor = 'start', small = false, cls = '' }) {
  const parts = String(t).split(/_([A-Za-z0-9π]+)/)
  return (
    <text x={x} y={y} textAnchor={anchor} className={`c-label ${small ? 'small' : ''} ${cls}`}>
      {parts.map((s, i) =>
        i % 2 ? (
          <tspan key={i} fontSize="0.72em" dy="4">{s}</tspan>
        ) : (
          <tspan key={i} dy={i ? -4 : 0}>{s}</tspan>
        ),
      )}
    </text>
  )
}

/** Tekst z indeksami dolnymi jako elementy <tspan> (do użycia wewnątrz <text>). */
export function sub(t) {
  return String(t).split(/_([A-Za-z0-9π]+)/).map((s, i) =>
    i % 2 ? <tspan key={i} fontSize="0.75em" dy="3">{s}</tspan> : <tspan key={i} dy={i ? -3 : 0}>{s}</tspan>,
  )
}

export const Wire = ({ pts }) => <polyline className="c-wire" points={pts.map((p) => p.join(',')).join(' ')} />
export const Dot = ({ x, y }) => <circle cx={x} cy={y} r={3.2} className="c-fill" />
export const Term = ({ x, y }) => <circle cx={x} cy={y} r={4} className="c-src" />

/** Rezystor wyśrodkowany w (x, y); długość 36. */
export function Res({ x, y, v = false, label, lx, ly, anchor }) {
  return (
    <g>
      {v ? (
        <rect x={x - 7} y={y - 18} width={14} height={36} className="c-src" />
      ) : (
        <rect x={x - 18} y={y - 7} width={36} height={14} className="c-src" />
      )}
      {label && (
        <L
          x={lx ?? (v ? x + 12 : x)}
          y={ly ?? (v ? y + 5 : y - 12)}
          t={label}
          anchor={anchor ?? (v ? 'start' : 'middle')}
          small
        />
      )}
    </g>
  )
}

/** Kondensator wyśrodkowany w (x, y). */
export function Cap({ x, y, v = false, label, below = false }) {
  return v ? (
    <g>
      <line x1={x - 12} y1={y - 4} x2={x + 12} y2={y - 4} className="c-el" />
      <line x1={x - 12} y1={y + 4} x2={x + 12} y2={y + 4} className="c-el" />
      {label && <L x={x + 16} y={y + 5} t={label} small />}
    </g>
  ) : (
    <g>
      <line x1={x - 4} y1={y - 12} x2={x - 4} y2={y + 12} className="c-el" />
      <line x1={x + 4} y1={y - 12} x2={x + 4} y2={y + 12} className="c-el" />
      {label && <L x={x} y={below ? y + 28 : y - 17} t={label} anchor="middle" small />}
    </g>
  )
}

const ROT = { down: 0, left: 90, up: 180, right: -90 }

/** Dioda: dir = kierunek przewodzenia (od anody do katody). Ciało zajmuje ±12 wzdłuż osi. */
export function Diode({ x, y, dir = 'down', kind = 'normal', label, lx, ly, anchor = 'start' }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${ROT[dir]})`}>
        <line x1={0} y1={-12} x2={0} y2={-9} className="c-lead" />
        <line x1={0} y1={9} x2={0} y2={12} className="c-lead" />
        <path d="M -10 -9 L 10 -9 L 0 8 Z" className="c-src" />
        {kind === 'zener' ? (
          <polyline points="-14,12 -10,8 10,8 14,4" className="c-el" fill="none" />
        ) : (
          <line x1={-10} y1={8} x2={10} y2={8} className="c-el" />
        )}
        {kind === 'photo' && (
          <g className="c-uarrow">
            <line x1={-26} y1={-20} x2={-14} y2={-8} />
            <path d="M -14 -8 l -6 -1 l 5 -5 z" />
            <line x1={-30} y1={-10} x2={-18} y2={2} />
            <path d="M -18 2 l -6 -1 l 5 -5 z" />
          </g>
        )}
      </g>
      {label && <L x={lx ?? x + 16} y={ly ?? y + 5} t={label} anchor={anchor} small />}
    </g>
  )
}

export function Gnd({ x, y }) {
  return (
    <g>
      <line x1={x} y1={y - 6} x2={x} y2={y} className="c-lead" />
      <line x1={x - 12} y1={y} x2={x + 12} y2={y} className="c-el" />
      <line x1={x - 7} y1={y + 5} x2={x + 7} y2={y + 5} className="c-el" />
      <line x1={x - 3} y1={y + 10} x2={x + 3} y2={y + 10} className="c-el" />
    </g>
  )
}

/** Źródło napięcia (koło r = 16), plus u góry. ac = źródło sinusoidalne. */
export function Src({ x, y, ac = false, label, lx, ly, anchor = 'end' }) {
  return (
    <g>
      <circle cx={x} cy={y} r={16} className="c-src" />
      {ac ? (
        <path d={`M ${x - 9} ${y} q 4.5 -10 9 0 t 9 0`} className="c-wire" />
      ) : (
        <g className="c-star">
          <text x={x} y={y - 3} textAnchor="middle">+</text>
          <text x={x} y={y + 12} textAnchor="middle">−</text>
        </g>
      )}
      {label && <L x={lx ?? x - 22} y={ly ?? y + 5} t={label} anchor={anchor} small />}
    </g>
  )
}

/** Strzałka prądu na przewodzie (grot w kierunku przepływu). */
export function Arrow({ x, y, dir = 'down', label, lx, ly, anchor = 'start' }) {
  const r = ROT[dir]
  return (
    <g>
      <path d="M -5 -4 L 5 -4 L 0 5 Z" transform={`translate(${x} ${y}) rotate(${r})`} className="c-fill arrow-i" />
      {label && <L x={lx ?? x + 9} y={ly ?? y + 5} t={label} anchor={anchor} small cls="i-label" />}
    </g>
  )
}

/**
 * Tranzystor bipolarny. Punkty przyłączeń: B (x−30, y), C (x+10, y−34), E (x+10, y+34).
 * Strzałka na emiterze: npn – na zewnątrz, pnp – do środka.
 */
export function BJT({ x, y, pnp = false, labels = false }) {
  return (
    <g>
      <line x1={x - 30} y1={y} x2={x - 10} y2={y} className="c-lead" />
      <line x1={x - 10} y1={y - 16} x2={x - 10} y2={y + 16} className="c-el" strokeWidth={3.5} />
      <polyline points={`${x - 10},${y - 7} ${x + 10},${y - 22} ${x + 10},${y - 34}`} className="c-wire" />
      <polyline points={`${x - 10},${y + 7} ${x + 10},${y + 22} ${x + 10},${y + 34}`} className="c-wire" />
      {pnp ? (
        <path d={`M ${x - 9} ${y + 8} l 9 1 l -4 6 z`} className="c-fill" />
      ) : (
        <path d={`M ${x + 9} ${y + 21} l -9 -1 l 4 -6 z`} className="c-fill" />
      )}
      {labels && (
        <g>
          <text x={x - 32} y={y - 6} className="c-phase">B</text>
          <text x={x + 15} y={y - 26} className="c-phase">C</text>
          <text x={x + 15} y={y + 32} className="c-phase">E</text>
        </g>
      )}
    </g>
  )
}

/**
 * Tranzystor MOS. Przyłączenia: G (x−30, y), D (x+10, y−34), S (x+10, y+34).
 * Wzbogacany – kanał przerywany, zubażany – ciągły. Strzałka podłoża: n – do kanału, p – od kanału.
 */
export function MOS({ x, y, p = false, depletion = false, labels = false }) {
  const ch = depletion
    ? [<line key="c" x1={x - 8} y1={y - 16} x2={x - 8} y2={y + 16} className="c-el" strokeWidth={3} />]
    : [-12, 0, 12].map((d) => (
        <line key={d} x1={x - 8} y1={y + d - 5} x2={x - 8} y2={y + d + 5} className="c-el" strokeWidth={3} />
      ))
  return (
    <g>
      <line x1={x - 30} y1={y} x2={x - 16} y2={y} className="c-lead" />
      <line x1={x - 16} y1={y - 14} x2={x - 16} y2={y + 14} className="c-el" />
      {ch}
      <polyline points={`${x - 8},${y - 12} ${x + 10},${y - 12} ${x + 10},${y - 34}`} className="c-wire" />
      <polyline points={`${x - 8},${y + 12} ${x + 10},${y + 12} ${x + 10},${y + 34}`} className="c-wire" />
      <polyline points={`${x - 8},${y} ${x + 10},${y} ${x + 10},${y + 12}`} className="c-wire" />
      {p ? (
        <path d={`M ${x + 6} ${y} l -8 -4 l 0 8 z`} className="c-fill" />
      ) : (
        <path d={`M ${x - 6} ${y} l 8 -4 l 0 8 z`} className="c-fill" />
      )}
      {labels && (
        <g>
          <text x={x - 32} y={y - 6} className="c-phase">G</text>
          <text x={x + 15} y={y - 24} className="c-phase">D</text>
          <text x={x + 15} y={y + 32} className="c-phase">S</text>
        </g>
      )}
    </g>
  )
}

/** Strzałka napięcia (łuk z grotem) od (x1,y1) do (x2,y2) – grot przy „plusie”. */
export function VArrow({ x1, y1, x2, y2, label, lx, ly, anchor = 'start' }) {
  const mx = (x1 + x2) / 2 + (y2 - y1) * 0.25
  const my = (y1 + y2) / 2 - (x2 - x1) * 0.25
  const a = Math.atan2(y2 - my, x2 - mx)
  const h = (d) => `${x2 - 8 * Math.cos(a + d)},${y2 - 8 * Math.sin(a + d)}`
  return (
    <g className="c-uarrow">
      <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} style={{ fill: 'none' }} stroke="var(--muted)" strokeWidth="1.3" />
      <path d={`M ${x2},${y2} L ${h(0.4)} L ${h(-0.4)} Z`} />
      {label && <L x={lx ?? mx + 6} y={ly ?? my + 4} t={label} anchor={anchor} small />}
    </g>
  )
}

/** Prosty wykres funkcji (charakterystyki). curves: [{ f, from, to, cls, label, lx, ly, dash }] */
export function Plot({ w = 300, h = 200, xr, yr, curves, xLabel, yLabel, marks = [], hmarks = [], children }) {
  const P = { l: 34, r: 14, t: 14, b: 30 }
  const sx = (x) => P.l + ((x - xr[0]) / (xr[1] - xr[0])) * (w - P.l - P.r)
  const sy = (y) => h - P.b - ((y - yr[0]) / (yr[1] - yr[0])) * (h - P.t - P.b)
  const x0 = sx(Math.max(xr[0], Math.min(0, xr[1])))
  const y0 = sy(Math.max(yr[0], Math.min(0, yr[1])))
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="plot" role="img" aria-label={yLabel + ' w funkcji ' + xLabel}>
      <line x1={P.l - 6} y1={y0} x2={w - P.r + 4} y2={y0} className="ph-axis" />
      <line x1={x0} y1={h - P.b + 6} x2={x0} y2={P.t - 6} className="ph-axis" />
      <path d={`M ${w - P.r + 8} ${y0} l -8 -4 v 8 z`} className="ph-axis-head" />
      <path d={`M ${x0} ${P.t - 10} l -4 8 h 8 z`} className="ph-axis-head" />
      <foreignObject x={w - P.r - 70} y={y0 + 4} width={84} height={22}>
        <div className="plot-ax">{xLabel}</div>
      </foreignObject>
      <foreignObject x={x0 + 4} y={P.t - 14} width={100} height={22}>
        <div className="plot-ax left">{yLabel}</div>
      </foreignObject>
      {marks.map((m) => (
        <g key={m.label}>
          <line x1={sx(m.x)} y1={P.t} x2={sx(m.x)} y2={h - P.b} className="plot-mark" />
          <text x={sx(m.x)} y={h - P.b + 18} textAnchor="middle" className="ph-axis-t">{sub(m.label)}</text>
        </g>
      ))}
      {hmarks.map((m) => (
        <g key={m.label}>
          <line x1={P.l} y1={sy(m.y)} x2={w - P.r} y2={sy(m.y)} className="plot-mark" />
          <text x={P.l - 4} y={sy(m.y) + 4} textAnchor="end" className="ph-axis-t">{sub(m.label)}</text>
        </g>
      ))}
      {curves.map((c, k) => {
        const from = c.from ?? xr[0]
        const to = c.to ?? xr[1]
        // Punkty spoza zakresu osi Y obcinamy do brzegu – tylko te przylegające do widocznej części.
        const raw = []
        for (let i = 0; i <= 200; i++) {
          const x = from + ((to - from) * i) / 200
          raw.push([x, c.f(x)])
        }
        const inside = (y) => y !== null && isFinite(y) && y >= yr[0] && y <= yr[1]
        const pts = []
        raw.forEach(([x, y], i) => {
          if (y === null || !isFinite(y)) return
          if (inside(y) || inside(raw[i - 1]?.[1]) || inside(raw[i + 1]?.[1])) {
            pts.push(`${sx(x).toFixed(1)},${sy(Math.max(yr[0], Math.min(yr[1], y))).toFixed(1)}`)
          }
        })
        return (
          <g key={k}>
            <polyline points={pts.join(' ')} className={'plot-curve ' + (c.cls || '')} strokeDasharray={c.dash} />
            {c.label && (
              <text x={sx(c.lx)} y={sy(c.ly)} className={'plot-t ' + (c.cls || '')}>{sub(c.label)}</text>
            )}
          </g>
        )
      })}
      {children && children({ sx, sy })}
    </svg>
  )
}
