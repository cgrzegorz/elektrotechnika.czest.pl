import { zKind } from '../../lib/solver.js'

// Schemat odbiornika w trójkąt – układ jak na kartce prowadzącej:
// przewody A, B, C od lewej, gałąź AB i BC pionowo w jednej kolumnie, gałąź CA z prawej strony.

const Y = { A: 50, B: 170, C: 290 }
const XT = 34 // zaciski zasilania
const XAMM = 168
const XW = 268
const XI = 375
const XD = 475 // kolumna gałęzi AB i BC
const XR = 630 // gałąź CA

const Sub = ({ x, y, b, s, cls = '', anchor = 'middle' }) => (
  <text x={x} y={y} className={'c-label ' + cls} textAnchor={anchor}>
    {b}
    <tspan dy="4" fontSize="0.72em">{s}</tspan>
  </text>
)

function VElement({ x, y, kind, hl }) {
  const cls = hl ? 'c-el hl' : 'c-el'
  const y0 = y - 26
  if (kind === 'L') {
    let d = `M${x} ${y0}`
    for (let k = 0; k < 4; k++) d += ` a8 6.5 0 0 1 0 13`
    return (
      <g>
        <rect x={x - 14} y={y0 - 2} width={28} height={56} fill="var(--paper)" stroke="none" />
        <path d={d} className={cls} fill="none" />
      </g>
    )
  }
  if (kind === 'C') {
    return (
      <g className={cls}>
        <rect x={x - 14} y={y0 - 2} width={28} height={56} fill="var(--paper)" stroke="none" />
        <line x1={x} y1={y0} x2={x} y2={y - 4} />
        <line x1={x} y1={y + 4} x2={x} y2={y + 26} />
        <line x1={x - 13} y1={y - 4} x2={x + 13} y2={y - 4} strokeWidth="3" />
        <line x1={x - 13} y1={y + 4} x2={x + 13} y2={y + 4} strokeWidth="3" />
      </g>
    )
  }
  return <rect x={x - 9} y={y0} width={18} height={52} className={cls} fill="var(--paper)" />
}

function Branch({ br, x, y0, y1, up, kind, hasAmm, hl }) {
  const len = y1 - y0
  const yc = hasAmm ? y0 + (len > 150 ? len * 0.5 : 70) : y0 + len / 2
  const ya = y0 + 30
  const yArr = up ? y1 - 26 : y1 - 18
  const name = kind === 'Z' ? 'Z' : kind
  const arrow = up ? `M${x} ${yArr - 6} l-4.5 9 h9 z` : `M${x} ${yArr + 6} l-4.5 -9 h9 z`
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={y1} className="c-wire" />
      <VElement x={x} y={yc} kind={kind} hl={hl('Z')} />
      <Sub x={x + 17} y={yc + 5} b={name} s={br} anchor="start" />
      <g className={hl('Iph') || hl('I' + br) ? 'hl' : ''}>
        <path d={arrow} className="c-fill" />
        <Sub x={x - 9} y={yArr + 4} b="I" s={br} cls="small" anchor="end" />
      </g>
      {hasAmm && (
        <g className={'meter' + (hl('amm') ? ' hl' : '')}>
          <circle cx={x} cy={ya} r={12} className="c-meter" />
          <text x={x} y={ya + 5} textAnchor="middle" className="c-meter-t">A</text>
        </g>
      )}
    </g>
  )
}

function UArrow({ x, yFrom, yTo, b, s, hl, dy = 0 }) {
  const dir = yTo > yFrom ? 1 : -1
  return (
    <g className={'c-uarrow' + (hl ? ' hl' : '')}>
      <line x1={x} y1={yFrom + 8 * dir} x2={x} y2={yTo - 10 * dir} />
      <path d={`M${x} ${yTo - 4 * dir} l-4 ${-9 * dir} h8 z`} />
      <Sub x={x + 6} y={(yFrom + yTo) / 2 + 4 + dy} b={b} s={s} cls="small" anchor="start" />
    </g>
  )
}

/** Mostek nad przewodem przy pionowym przewodzie watomierza. */
function verticalLead(x, y0, y1, crossings) {
  const dir = y1 > y0 ? 1 : -1
  let d = `M${x} ${y0}`
  const cs = crossings.filter((yc) => (yc - y0) * dir > 0 && (y1 - yc) * dir > 0).sort((a, b) => (a - b) * dir)
  for (const yc of cs) d += ` L${x} ${yc - 7 * dir} A7 7 0 0 ${dir > 0 ? 1 : 0} ${x} ${yc + 7 * dir}`
  return d + ` L${x} ${y1}`
}

export default function CircuitDelta({ task, highlight = [] }) {
  const hl = (k) => highlight.includes(k)
  const { ammeter, watt } = task
  const lineAmm = ammeter.length === 1
  const wy = Y[watt.i]
  const lines = [Y.A, Y.B, Y.C]
  const [u0, u1] = watt.u
  const twoLeads = !watt.u.includes(watt.i)
  const other = u0 === watt.i ? u1 : u0
  const xEnd = { A: XR, B: XD, C: XR }

  return (
    <svg viewBox="0 0 700 335" className="circuit" role="img" aria-label="Schemat odbiornika w trójkąt">
      {/* przewody */}
      {['A', 'B', 'C'].map((p) => (
        <g key={p}>
          <line x1={XT} y1={Y[p]} x2={xEnd[p]} y2={Y[p]} className={'c-wire' + (hl('I' + p) ? ' hl' : '')} />
          <circle cx={XT} cy={Y[p]} r={5} className="c-src" />
          <text x={XT - 12} y={Y[p] + 5} className="c-phase" textAnchor="end" style={{ fontSize: 15 }}>{p}</text>
        </g>
      ))}

      {/* napięcia zasilania */}
      <UArrow x={62} yFrom={Y.B} yTo={Y.A} b="U" s="AB" hl={hl('U')} />
      <UArrow x={62} yFrom={Y.C} yTo={Y.B} b="U" s="BC" hl={hl('U')} />
      <UArrow x={112} yFrom={Y.A} yTo={Y.C} b="U" s="CA" hl={hl('U')} dy={-50} />

      {/* prądy przewodowe */}
      {['A', 'B', 'C'].map((p) => (
        <g key={'i' + p} className={hl('I') || hl('I' + p) ? 'hl' : ''}>
          <path d={`M${XI + 6} ${Y[p]} l-9 -4.5 v9 z`} className="c-fill" />
          <Sub x={XI} y={Y[p] - 9} b="I" s={p} cls="small" />
        </g>
      ))}

      {/* węzły */}
      {[
        [XD, Y.A, 'A'],
        [XD, Y.B, 'B'],
        [XD, Y.C, 'C'],
      ].map(([x, y, p]) => (
        <circle key={'n' + p} cx={x} cy={y} r={hl('node' + p) ? 7 : 4} className={'c-fill' + (hl('node' + p) ? ' node-hl' : '')} />
      ))}
      <circle cx={XR} cy={Y.A} r={2} className="c-fill" />

      {/* gałęzie trójkąta */}
      <Branch br="AB" x={XD} y0={Y.A} y1={Y.B} kind={zKind(task.Z.AB)} hasAmm={ammeter === 'AB'} hl={hl} />
      <Branch br="BC" x={XD} y0={Y.B} y1={Y.C} kind={zKind(task.Z.BC)} hasAmm={ammeter === 'BC'} hl={hl} />
      <Branch br="CA" x={XR} y0={Y.A} y1={Y.C} up kind={zKind(task.Z.CA)} hasAmm={ammeter === 'CA'} hl={hl} />

      {/* amperomierz w przewodzie */}
      {lineAmm && (
        <g className={'meter' + (hl('amm') ? ' hl' : '')}>
          <circle cx={XAMM} cy={Y[ammeter]} r={14} className="c-meter" />
          <text x={XAMM} y={Y[ammeter] + 5} textAnchor="middle" className="c-meter-t">A</text>
        </g>
      )}

      {/* watomierz */}
      <g className={'meter' + (hl('watt') ? ' hl' : '')}>
        {twoLeads ? (
          <>
            <path d={verticalLead(XW - 9, Y[u0] < wy ? wy - 17 : wy + 17, Y[u0], lines)} className="c-lead" fill="none" />
            <circle cx={XW - 9} cy={Y[u0]} r={3.5} className="c-fill" />
            <path d={verticalLead(XW + 9, Y[u1] < wy ? wy - 17 : wy + 17, Y[u1], lines)} className="c-lead" fill="none" />
            <circle cx={XW + 9} cy={Y[u1]} r={3.5} className="c-fill" />
          </>
        ) : (
          <>
            <path d={verticalLead(XW, Y[other] < wy ? wy - 17 : wy + 17, Y[other], lines)} className="c-lead" fill="none" />
            <circle cx={XW} cy={Y[other]} r={3.5} className="c-fill" />
          </>
        )}
        <rect x={XW - 17} y={wy - 17} width={34} height={34} rx={6} className="c-meter" />
        <text x={XW} y={wy + 6} textAnchor="middle" className="c-meter-t">W</text>
        <text x={XW - 21} y={wy - 9} className="c-star">*</text>
        {twoLeads ? (
          <text x={XW - 18} y={Y[u0] < wy ? wy - 21 : wy + 30} className="c-star">*</text>
        ) : u0 === watt.i ? (
          // gwiazdka napięciowa po stronie przewodu prądowego (naprzeciw przewodu do `other`)
          <text x={XW + 6} y={Y[other] < wy ? wy + 30 : wy - 21} className="c-star">*</text>
        ) : (
          <text x={XW + 5} y={Y[other] < wy ? wy - 21 : wy + 30} className="c-star">*</text>
        )}
      </g>
    </svg>
  )
}
