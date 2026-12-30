import { useState } from 'react'
import { L } from '../elektronika/Draw.jsx'

// Interaktywne rysunki do trybu Idioty (Z1 i Z6). Liczby te same co w przykładach z teorii.

const f = (x, d = 1) => x.toLocaleString('pl-PL', { maximumFractionDigits: d })

function Slider({ label, value, show, set, min, max, step }) {
  return (
    <label className="water-slider">
      <span>{label}: <b>{show}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  )
}

function Bar({ y, label, v, max, text, color }) {
  return (
    <g>
      <L x={52} y={y + 13} t={label} anchor="end" small />
      <rect x={60} y={y} width={230} height={18} rx={5} fill="#e9eef3" />
      <rect x={60} y={y} width={Math.min(1, v / max) * 230} height={18} rx={5} fill={color} />
      <text x={298} y={y + 14} className="water-t">{text}</text>
    </g>
  )
}

const E0 = 6
const RW = 150
function Thevenin() {
  const [r0, setR0] = useState(250)
  const i = E0 / (RW + r0)
  const u = i * r0
  return (
    <figure className="water">
      <div className="card-title">Pobaw się: skrzynka 6 V z rurką 150 Ω</div>
      <Slider label="Co podłączasz (R₀)" show={`${r0} Ω`} value={r0} set={setR0} min={0} max={1500} step={10} />
      <svg viewBox="0 0 370 90" role="img" aria-label={`Napięcie ${f(u)} V, prąd ${f(i * 1000)} mA`}>
        <Bar y={14} label="U" v={u} max={E0} text={`${f(u)} V`} color="var(--ph-a)" />
        <Bar y={50} label="I" v={i} max={E0 / RW} text={`${f(i * 1000)} mA`} color="#1b7fb8" />
      </svg>
      <figcaption aria-live="polite">
        {r0 === 0
          ? 'Zwarcie: napięcia nie ma, a prąd jest największy. To jest prąd zwarcia, 40 mA.'
          : r0 >= 1200
            ? 'Prawie rozwarcie: prawie nic nie płynie, a napięcie dochodzi do pełnych 6 V.'
            : 'Większy opór: napięcie rośnie, prąd maleje. Przesuń suwak na oba końce.'}
      </figcaption>
    </figure>
  )
}

function Resonance() {
  const [fr, setFr] = useState(300)
  const w = 2 * Math.PI * fr
  const xl = w * 0.1
  const xc = 1 / (w * 1e-6)
  const R = 120
  const i = 2 / Math.hypot(R, xl - xc)
  const hit = Math.abs(fr - 503) <= 6
  return (
    <figure className="water">
      <div className="card-title">Pobaw się: złap rezonans gałką</div>
      <Slider label="Częstotliwość" show={`${fr} Hz`} value={fr} set={setFr} min={200} max={1000} step={1} />
      <svg viewBox="0 0 370 125" role="img" aria-label={`X_L ${f(xl, 0)} Ω, X_C ${f(xc, 0)} Ω, prąd ${f(i * 1000)} mA`}>
        <Bar y={12} label="X_L" v={xl} max={800} text={`${f(xl, 0)} Ω`} color="var(--ph-a)" />
        <Bar y={48} label="X_C" v={xc} max={800} text={`${f(xc, 0)} Ω`} color="var(--ph-c)" />
        <Bar y={84} label="I" v={i} max={2 / R} text={`${f(i * 1000)} mA`} color="#1b7fb8" />
      </svg>
      <figcaption aria-live="polite">
        <span className={'water-state ' + (hit ? 'on' : 'off')}>{hit ? 'REZONANS' : 'NIE TEN RYTM'}</span>{' '}
        {hit
          ? 'Oba górne paski są równe i się znoszą. Prąd największy.'
          : fr < 503
            ? 'Rządzi kondensator (pojemnościowy). Kręć w górę!'
            : 'Rządzi cewka (indukcyjny). Kręć w dół!'}
      </figcaption>
    </figure>
  )
}

const PLAYS = { thevenin: Thevenin, resonance: Resonance }
export default function Play({ which }) {
  const P = PLAYS[which]
  return P ? <P /> : null
}
