import { useState } from 'react'
import Gnome from '../Gnome.jsx'
import { Rich, Tex } from '../MathText.jsx'
import Waveform, { colorFor } from './Waveform.jsx'
import { fmtNum } from '../../lib/complex.js'

/** Pokaz: włączaj i wyłączaj składowe – widać, jak z prostych przebiegów powstaje „pokręcony”. */
export function SuperDemo() {
  const comps = [
    { id: 'dc', name: 'składowa stała 120', dc: 120, c: null },
    { id: 'h1', name: '50√2 sin(ωt + 45°)', dc: 0, c: { k: 1, amp: 50 * Math.SQRT2, ph: 45 } },
    { id: 'h3', name: '300 sin 3ωt', dc: 0, c: { k: 3, amp: 300, ph: 0 } },
  ]
  const [on, setOn] = useState({ dc: true, h1: true, h3: true })
  const act = comps.filter((x) => on[x.id])
  const dc = act.reduce((a, x) => a + x.dc, 0)
  const cs = act.filter((x) => x.c).map((x) => x.c)
  const curves = [
    ...act.map((x) => ({ id: x.id, label: x.name, dc: x.dc, comps: x.c ? [x.c] : [], color: colorFor(x.c ? x.c.k : 0), dashed: !x.c, width: 1.5 })),
    ...(act.length ? [{ id: 'sum', label: 'suma', dc, comps: cs, color: 'var(--ink)', width: 3 }] : []),
  ]
  return (
    <div className="demo">
      <div className="demo-ctrl">
        <p className="small">
          Napięcie z zadania 2: <Tex>{'u(t) = 120 + 50\\sqrt2\\sin(\\omega t + 45^\\circ) + 300\\sin 3\\omega t'}</Tex>. Włączaj i wyłączaj kawałki – zobacz, że gruba linia to zawsze po
          prostu suma cienkich.
        </p>
        <div className="seg">
          {comps.map((x) => (
            <button key={x.id} className={on[x.id] ? 'on' : ''} onClick={() => setOn({ ...on, [x.id]: !on[x.id] })}>
              {on[x.id] ? '✓ ' : ''}
              {x.name}
            </button>
          ))}
        </div>
        <p className="small muted">
          Dokładnie tak samo „składa się” prąd: liczymy prąd od każdego kawałka osobno, a prawdziwy prąd to suma tych prądów.
        </p>
      </div>
      {curves.length ? <Waveform curves={curves} height={210} /> : <p className="muted small">Włącz choć jedną składową.</p>}
    </div>
  )
}

/** Kalkulator reaktancji dla k-tej harmonicznej. */
function ReactanceCalc() {
  const [xl, setXl] = useState('120')
  const [xc, setXc] = useState('120')
  const [k, setK] = useState(3)
  const L = parseFloat(xl.replace(',', '.'))
  const Cc = parseFloat(xc.replace(',', '.'))
  const ok = Number.isFinite(L) && Number.isFinite(Cc) && L >= 0 && Cc > 0
  const ks = [0, 1, 2, 3, 5]
  return (
    <div className="demo">
      <div className="demo-ctrl">
        <label className="small muted" htmlFor="xl-in">X_L (dla 1. harmonicznej) [Ω]</label>
        <input id="xl-in" value={xl} onChange={(e) => setXl(e.target.value)} autoComplete="off" />
        <label className="small muted" htmlFor="xc-in">X_C (dla 1. harmonicznej) [Ω]</label>
        <input id="xc-in" value={xc} onChange={(e) => setXc(e.target.value)} autoComplete="off" />
        <div className="seg">
          {ks.map((x) => (
            <button key={x} className={x === k ? 'on' : ''} onClick={() => setK(x)}>k = {x}</button>
          ))}
        </div>
      </div>
      {ok && (
        <div className="small">
          {k === 0 ? (
            <p>
              Prąd stały: <Tex>{'X_L = 0'}</Tex> (zwarcie), <Tex>{'X_C = \\infty'}</Tex> (przerwa).
            </p>
          ) : (
            <>
              <p><Tex>{`X_L^{(${k})} = ${k}\\cdot ${fmtNum(L).replace(',', '{,}')} = ${fmtNum(L * k).replace(',', '{,}')}\\,\\Omega`}</Tex></p>
              <p><Tex>{`X_C^{(${k})} = \\dfrac{${fmtNum(Cc).replace(',', '{,}')}}{${k}} = ${fmtNum(Cc / k).replace(',', '{,}')}\\,\\Omega`}</Tex></p>
              {Math.abs(L * k - Cc / k) < 1e-6 ? (
                <p className="res-box">
                  <b>Rezonans!</b> Szeregowo L i C → <b>zwarcie</b> (Z = 0). Równolegle → <b>przerwa</b> (Z = ∞, prąd = 0).
                </p>
              ) : (
                <p className="muted">Brak rezonansu (rezonans będzie dla k = √(X_C / X_L) = {fmtNum(Math.sqrt(Cc / L || 0))}).</p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function CheatsheetHarm() {
  return (
    <div className="cheat">
      <h2 className="section-title">Ściąga – wyższe harmoniczne</h2>
      <Gnome
        text="Wszystko o metodzie superpozycji na jednej stronie. Na dole możesz sam składać przebieg z kawałków i sprawdzić reaktancje dla dowolnej harmonicznej."
        mood="talk"
        compact
      />
      <div className="cheat-grid">
        <div className="card">
          <h3>Metoda superpozycji – 5 ruchów</h3>
          <ol className="small">
            <li>Rozbij <Tex>{'u(t)'}</Tex> na składowe: stała + każda sinusoida osobno.</li>
            <li>Każdą sinusoidę zamień na wskaz: <Tex>{'E^{(k)} = \\frac{U_m}{\\sqrt2}e^{j\\varphi}'}</Tex>.</li>
            <li>Dla każdej składowej przerysuj obwód z <b>jej</b> reaktancjami i policz prąd <Tex>{'I^{(k)} = E^{(k)}/Z^{(k)}'}</Tex>.</li>
            <li>Złóż <Tex>{'i(t) = I^{(0)} + \\sum |I^{(k)}|\\sqrt2\\sin(k\\omega t + \\psi_k)'}</Tex> – dodajemy <b>przebiegi czasowe</b>.</li>
            <li>Przyrządy: pierwiastek z sumy kwadratów wartości skutecznych.</li>
          </ol>
        </div>
        <div className="card">
          <h3>Element dla k-tej harmonicznej</h3>
          <div className="tbl-wrap">
            <table className="tbl small">
              <thead>
                <tr><th>element</th><th>prąd stały (k = 0)</th><th>harmoniczna k</th></tr>
              </thead>
              <tbody>
                <tr><td>R</td><td>R</td><td>R (bez zmian)</td></tr>
                <tr><td>cewka</td><td><b>zwarcie</b> (przewód)</td><td><Tex>{'X_L^{(k)} = k\\cdot X_L'}</Tex></td></tr>
                <tr><td>kondensator</td><td><b>przerwa</b></td><td><Tex>{'X_C^{(k)} = X_C / k'}</Tex></td></tr>
              </tbody>
            </table>
          </div>
          <p className="small muted">Pamięć: cewka nie lubi szybkich zmian (rośnie z k), kondensator – wolnych (dla k = 0 nie przepuszcza nic).</p>
        </div>
        <div className="card">
          <h3>Amplituda czy wartość skuteczna?</h3>
          <ul className="small">
            <li>Liczba przed sinusem to <b>amplituda</b> <Tex>{'U_m'}</Tex>.</li>
            <li>Do wskazu i do przyrządów: <b>skuteczna</b> <Tex>{'U = U_m/\\sqrt2'}</Tex>.</li>
            <li><Tex>{'50\\sqrt2 \\to 50'}</Tex>, <Tex>{'300 \\to 150\\sqrt2 \\approx 212{,}13'}</Tex>, <Tex>{'80 \\to 40\\sqrt2 \\approx 56{,}57'}</Tex>.</li>
            <li>Składowej stałej <b>nie</b> dzielimy przez √2.</li>
            <li><Tex>{'\\cos x = \\sin(x + 90^\\circ)'}</Tex> – cosinus zamieniamy na sinus.</li>
            <li>Z powrotem: <Tex>{'I = 5\\,e^{j45^\\circ} \\Rightarrow 5\\sqrt2\\sin(k\\omega t + 45^\\circ)'}</Tex>.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Rezonanse – ulubione pułapki prowadzącej</h3>
          <ul className="small">
            <li><b>L i C szeregowo</b>, <Tex>{'X_L^{(k)} = X_C^{(k)}'}</Tex>: rezonans napięć → <b>zwarcie</b> (Z = 0). Zwiera wszystko, co jest do niego równolegle.</li>
            <li><b>L i C równolegle</b>, <Tex>{'X_L^{(k)} = X_C^{(k)}'}</Tex>: rezonans prądów → <b>przerwa</b> (Z = ∞), <Tex>{'I^{(k)} = 0'}</Tex>.</li>
            <li>W treści zwykle widać to od razu: np. <Tex>{'X_{L_2} = X_C = 120\\,\\Omega'}</Tex> dla 1. harmonicznej albo <Tex>{'X_L = 10,\\ X_C = 40'}</Tex> → rezonans dla k = 2.</li>
            <li>Rezonans dla k: <Tex>{'k^2 X_L = X_C \\Rightarrow k = \\sqrt{X_C/X_L}'}</Tex>.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Przyrządy i moc</h3>
          <ul className="small">
            <li><Rich>{'Amperomierz: $(A) = \\sqrt{(I^{(0)})^2 + |I^{(1)}|^2 + |I^{(2)}|^2 + \\dots}$'}</Rich></li>
            <li><Rich>{'Woltomierz na źródle: $(V) = \\sqrt{U_0^2 + |E^{(1)}|^2 + \\dots}$'}</Rich></li>
            <li><b>Nie</b> dodawaj wartości skutecznych wprost i <b>nie</b> dodawaj wskazów różnych harmonicznych.</li>
            <li><Rich>{'Moc: $P = U_0 I_0 + \\sum |E^{(k)}||I^{(k)}|\\cos\\varphi^{(k)}$'}</Rich></li>
          </ul>
        </div>
        <div className="card">
          <h3>Zapis z tablicy</h3>
          <ul className="small">
            <li><Tex>{'E^{\\circ}, I^{\\circ}'}</Tex> – składowa stała (u nas <Tex>{'E^{(0)}, I^{(0)}'}</Tex>).</li>
            <li><Tex>{"E', I'"}</Tex> – 1. harmoniczna, <Tex>{"E'', I''"}</Tex> – 2., <Tex>{"E''', I'''"}</Tex> – 3.</li>
            <li>„rez. równ.” = rezonans równoległy (prądów) → <Tex>{"I' = 0"}</Tex>.</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <h3>Superpozycja w minutę – składaj przebieg z kawałków</h3>
        <SuperDemo />
      </div>
      <div className="card">
        <h3>Kalkulator reaktancji dla k-tej harmonicznej</h3>
        <ReactanceCalc />
      </div>
    </div>
  )
}
