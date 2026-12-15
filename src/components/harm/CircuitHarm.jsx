import { seriesZ, parallelZ, xAt } from '../../lib/harm/solver.js'
import { fmtNum } from '../../lib/complex.js'

// Schemat jak na tablicy: zaciski u(t) z lewej, amperomierz w przewodzie, woltomierz na zaciskach,
// elementy szeregowe u góry, na końcu dwie gałęzie równoległe.
// view: undefined – zwykły schemat; 0 – „jak widzi go prąd stały”; k – reaktancje dla k-tej harmonicznej.

const YT = 50
const YB = 214
const YM = (YT + YB) / 2
const XS0 = 205 // początek elementów szeregowych
const SLOT = 82

const Name = ({ x, y, n, anchor = 'middle', cls = '' }) => {
  const m = n.match(/^([A-Z])(\d*)$/)
  return (
    <text x={x} y={y} className={'c-label ' + cls} textAnchor={anchor}>
      {m ? m[1] : n}
      {m && m[2] && <tspan dy="4" fontSize="0.72em">{m[2]}</tspan>}
    </text>
  )
}

function valueText(el, view) {
  if (view === undefined) return el.t === 'R' ? `${fmtNum(el.x)} Ω` : `X = ${fmtNum(el.x)} Ω`
  if (view === 0) return el.t === 'L' ? 'zwarcie' : el.t === 'C' ? 'przerwa' : `${fmtNum(el.x)} Ω`
  const x = xAt(el, view)
  return el.t === 'R' ? `${fmtNum(x)} Ω` : `${el.t === 'C' ? '−' : ''}j${fmtNum(x)} Ω`
}

/** Element poziomy (w przewodzie górnym). */
function HEl({ x, y, el, view }) {
  const dc = view === 0
  if (dc && el.t === 'L') return <line x1={x - 26} y1={y} x2={x + 26} y2={y} className="c-wire c-short" />
  if (dc && el.t === 'C')
    return (
      <g>
        <line x1={x - 26} y1={y} x2={x - 8} y2={y} className="c-wire" />
        <line x1={x + 8} y1={y} x2={x + 26} y2={y} className="c-wire" />
        <text x={x} y={y + 5} textAnchor="middle" className="c-gap">✕</text>
      </g>
    )
  if (el.t === 'L') {
    let d = `M${x - 26} ${y}`
    for (let k = 0; k < 4; k++) d += ' a6.5 8 0 0 1 13 0'
    return <path d={d} className="c-el" fill="none" />
  }
  if (el.t === 'C')
    return (
      <g className="c-el">
        <line x1={x - 26} y1={y} x2={x - 4} y2={y} />
        <line x1={x + 4} y1={y} x2={x + 26} y2={y} />
        <line x1={x - 4} y1={y - 13} x2={x - 4} y2={y + 13} strokeWidth="3" />
        <line x1={x + 4} y1={y - 13} x2={x + 4} y2={y + 13} strokeWidth="3" />
      </g>
    )
  return (
    <g>
      <line x1={x - 26} y1={y} x2={x - 20} y2={y} className="c-wire" />
      <line x1={x + 20} y1={y} x2={x + 26} y2={y} className="c-wire" />
      <rect x={x - 20} y={y - 8} width={40} height={16} className="c-el" fill="var(--paper)" />
    </g>
  )
}

/** Element pionowy (w gałęzi równoległej). */
function VEl({ x, y, el, view }) {
  const dc = view === 0
  if (dc && el.t === 'L') return <line x1={x} y1={y - 26} x2={x} y2={y + 26} className="c-wire c-short" />
  if (dc && el.t === 'C')
    return (
      <g>
        <line x1={x} y1={y - 26} x2={x} y2={y - 8} className="c-wire" />
        <line x1={x} y1={y + 8} x2={x} y2={y + 26} className="c-wire" />
        <text x={x} y={y + 5} textAnchor="middle" className="c-gap">✕</text>
      </g>
    )
  if (el.t === 'L') {
    let d = `M${x} ${y - 26}`
    for (let k = 0; k < 4; k++) d += ' a8 6.5 0 0 1 0 13'
    return <path d={d} className="c-el" fill="none" />
  }
  if (el.t === 'C')
    return (
      <g className="c-el">
        <line x1={x} y1={y - 26} x2={x} y2={y - 4} />
        <line x1={x} y1={y + 4} x2={x} y2={y + 26} />
        <line x1={x - 13} y1={y - 4} x2={x + 13} y2={y - 4} strokeWidth="3" />
        <line x1={x - 13} y1={y + 4} x2={x + 13} y2={y + 4} strokeWidth="3" />
      </g>
    )
  return (
    <g>
      <line x1={x} y1={y - 26} x2={x} y2={y - 20} className="c-wire" />
      <line x1={x} y1={y + 20} x2={x} y2={y + 26} className="c-wire" />
      <rect x={x - 8} y={y - 20} width={16} height={40} className="c-el" fill="var(--paper)" />
    </g>
  )
}

function Branch({ x, els, view, dim }) {
  const ys = els.length === 1 ? [YM] : els.map((_, k) => YM - 38 + k * 76)
  const segs = []
  let prev = YT
  ys.forEach((y, k) => {
    segs.push(<line key={'w' + k} x1={x} y1={prev} x2={x} y2={y - 26} className="c-wire" />)
    prev = y + 26
  })
  segs.push(<line key="wl" x1={x} y1={prev} x2={x} y2={YB} className="c-wire" />)
  return (
    <g opacity={dim ? 0.32 : 1}>
      {segs}
      {els.map((el, k) => (
        <g key={k}>
          <VEl x={x} y={ys[k]} el={el} view={view} />
          <Name x={x + 27} y={ys[k] - 2} n={el.n} anchor="start" />
          <text x={x + 27} y={ys[k] + 15} className="c-val" textAnchor="start">{valueText(el, view)}</text>
        </g>
      ))}
    </g>
  )
}

const supName = (view) => (view === undefined ? null : view === 0 ? 'prąd stały (k = 0)' : `harmoniczna k = ${view}`)

export default function CircuitHarm({ task, view, highlight = [] }) {
  const hl = (k) => highlight.includes(k)
  const { series, branches } = task.circuit
  const xEnd = XS0 + SLOT * series.length - SLOT / 2 + 26
  const xa = xEnd + 60
  const xb = xa + 128
  const xRight = branches ? xb : xEnd + 34
  const W = Math.max(xRight + 110, 560)

  let flags = {}
  if (view !== undefined) {
    const k = view
    const Zs = seriesZ(series, k)
    flags.seriesOpen = Zs.open
    if (branches) {
      const Zb = branches.map((b) => seriesZ(b, k))
      const Zp = parallelZ(Zb[0], Zb[1])
      flags.Zb = Zb
      flags.Zp = Zp
    }
  }
  const dimBranch = (i) => {
    if (!flags.Zp) return false
    const me = flags.Zb[i]
    const other = flags.Zb[1 - i]
    if (me.open) return true
    if (!me.short && other.short) return true
    return false
  }
  const shortBranch = (i) => flags.Zb && flags.Zb[i].short && view > 0
  const iLabel = view === undefined ? 'i(t)' : `I⁽${String(view).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}⁾`

  return (
    <svg viewBox={`0 0 ${W} 262`} className="circuit" role="img" aria-label="Schemat obwodu">
      {view !== undefined && (
        <text x={W - 8} y={20} textAnchor="end" className="c-view">{supName(view)}</text>
      )}
      {/* przewody */}
      <line x1={30} y1={YT} x2={XS0 - SLOT / 2 + 15} y2={YT} className="c-wire" />
      <line x1={30} y1={YB} x2={xRight} y2={YB} className="c-wire" />
      {series.map((_, k) => {
        const x = XS0 + k * SLOT
        const next = k === series.length - 1 ? xRight : XS0 + (k + 1) * SLOT - 26
        return <line key={'s' + k} x1={x + 26} y1={YT} x2={next} y2={YT} className="c-wire" />
      })}
      {series.length > 0 && <line x1={XS0 - SLOT / 2 + 15} y1={YT} x2={XS0 - 26} y2={YT} className="c-wire" />}
      {!branches && <line x1={xRight} y1={YT} x2={xRight} y2={YB} className="c-wire" />}

      {/* zaciski i napięcie */}
      <circle cx={30} cy={YT} r={5} className="c-src" />
      <circle cx={30} cy={YB} r={5} className="c-src" />
      <g className={'c-uarrow' + (hl('U') ? ' hl' : '')}>
        <line x1={16} y1={YB - 10} x2={16} y2={YT + 14} />
        <path d={`M16 ${YT + 8} l-4 9 h8 z`} />
      </g>
      <text x={8} y={YM + 5} className={'c-label' + (hl('U') ? ' hl-t' : '')} textAnchor="start" transform={`rotate(-90 8 ${YM})`}>
        {task.u.sym}(t)
      </text>

      {/* amperomierz */}
      <g className={'meter' + (hl('amm') ? ' hl' : '')}>
        <circle cx={88} cy={YT} r={14} className="c-meter" />
        <text x={88} y={YT + 5} textAnchor="middle" className="c-meter-t">A</text>
      </g>
      <g className={hl('I') ? 'hl' : ''}>
        <path d={`M${132} ${YT} l-9 -4.5 v9 z`} className="c-fill" />
        <text x={128} y={YT - 10} className="c-label small" textAnchor="middle">{iLabel}</text>
      </g>

      {/* woltomierz */}
      <g className={'meter' + (hl('volt') ? ' hl' : '')}>
        <line x1={150} y1={YT} x2={150} y2={YM - 15} className="c-lead" />
        <line x1={150} y1={YM + 15} x2={150} y2={YB} className="c-lead" />
        <circle cx={150} cy={YT} r={3.5} className="c-fill" />
        <circle cx={150} cy={YB} r={3.5} className="c-fill" />
        <circle cx={150} cy={YM} r={15} className="c-meter" />
        <text x={150} y={YM + 5} textAnchor="middle" className="c-meter-t">V</text>
      </g>

      {/* elementy szeregowe */}
      <g opacity={flags.Zp?.open && !flags.seriesOpen ? 0.55 : 1}>
        {series.map((el, k) => {
          const x = XS0 + k * SLOT
          return (
            <g key={'el' + k} className={hl('series') ? 'hl' : ''}>
              <HEl x={x} y={YT} el={el} view={view} />
              <Name x={x} y={YT - 18} n={el.n} />
              <text x={x} y={YT + 30} className="c-val" textAnchor="middle">{valueText(el, view)}</text>
            </g>
          )
        })}
      </g>

      {/* gałęzie równoległe */}
      {branches && (
        <g className={hl('branches') ? 'hl' : ''}>
          <circle cx={xa} cy={YT} r={4} className="c-fill" />
          <circle cx={xa} cy={YB} r={4} className="c-fill" />
          <Branch x={xa} els={branches[0]} view={view} dim={dimBranch(0)} />
          <Branch x={xb} els={branches[1]} view={view} dim={dimBranch(1)} />
          {[0, 1].map((i) =>
            shortBranch(i) ? (
              <g key={'sr' + i}>
                <rect x={(i ? xb : xa) - 22} y={YT + 8} width={44} height={YB - YT - 16} rx={10} className="c-box ok" />
              </g>
            ) : null,
          )}
          {flags.Zp?.resonance && <rect x={xa - 26} y={YT + 6} width={xb - xa + 100} height={YB - YT - 12} rx={12} className="c-box bad" />}
        </g>
      )}

      {/* podpis pod schematem */}
      {view !== undefined && (
        <text x={W / 2} y={252} textAnchor="middle" className="c-note">
          {flags.seriesOpen
            ? 'kondensator w przewodzie = przerwa → prąd stały nie płynie'
            : flags.Zp?.resonance
              ? 'rezonans prądów: gałęzie razem mają Z = ∞ → przerwa, prąd = 0'
              : flags.Zp?.bothOpen
                ? 'obie gałęzie przerwane → prąd nie płynie'
                : flags.Zb && flags.Zb.some((b) => b.short) && view > 0
                  ? 'rezonans napięć w gałęzi: Z = 0 → zwarcie, druga gałąź bez prądu'
                  : flags.Zb && flags.Zb.some((b) => b.short)
                    ? 'gałąź z samą cewką = zwarcie → druga gałąź bez prądu'
                    : flags.Zb && flags.Zb.some((b) => b.open)
                      ? 'gałąź z kondensatorem = przerwa → prąd płynie tylko drugą gałęzią'
                      : view === 0
                        ? 'cewka = zwykły przewód, kondensator = przerwa'
                        : `cewka: k·X_L, kondensator: X_C / k`}
        </text>
      )}
    </svg>
  )
}
