import { useState } from 'react'
import Gnome from '../Gnome.jsx'
import Phasor from '../Phasor.jsx'
import { Rich, Tex } from '../MathText.jsx'
import { angleChain, angleFix } from '../../lib/angles.js'
import { fmtNum, polar } from '../../lib/complex.js'
import { tn } from '../../lib/tex.js'

const f = (d) => fmtNum(d, { digits: 1 }) + '°'

/** Interaktywny „poprawiacz” kątów: −365° → −5°. */
export function AngleFixer() {
  const [txt, setTxt] = useState('-365')
  const v = parseFloat(txt.replace(',', '.').replace(/[−–]/g, '-'))
  const ok = Number.isFinite(v) && Math.abs(v) < 100000
  const chain = ok ? angleChain(v) : []
  const fx = ok ? angleFix(v) : null
  const norm = chain[chain.length - 1]
  return (
    <div className="demo">
      <div className="demo-ctrl">
        <label className="small muted" htmlFor="ang-in">Wpisz kąt w stopniach</label>
        <div className="field-row">
          <input id="ang-in" value={txt} onChange={(e) => setTxt(e.target.value)} autoComplete="off" spellCheck="false" />
          <span className="muted">°</span>
        </div>
        <div className="seg">
          {['-365', '-210', '-240', '-270', '400', '750', '-600'].map((x) => (
            <button key={x} className={x === txt ? 'on' : ''} onClick={() => setTxt(x)}>
              {x.replace('-', '−')}°
            </button>
          ))}
        </div>
        {ok && (
          <div className="small">
            {fx ? (
              <>
                <p>
                  {v < -180 ? <>Kąt jest mniejszy niż −180°, więc <b>dodajemy 360°</b>, aż trafimy do przedziału (−180°, 180°]:</> : <>Kąt jest większy niż 180°, więc <b>odejmujemy 360°</b>, aż trafimy do przedziału (−180°, 180°]:</>}
                </p>
                <ol className="chain">
                  {chain.slice(1).map((x, k) => (
                    <li key={k}>
                      <Tex>{`${tn(chain[k], { digits: 1 })}^\\circ ${v < -180 ? '+' : '-'} 360^\\circ = ${tn(x, { digits: 1 })}^\\circ`}</Tex>
                    </li>
                  ))}
                </ol>
                {chain.length > 2 && (
                  <p>
                    Albo od razu: <Tex>{fx.tex}</Tex>
                  </p>
                )}
                <p>
                  Wynik: <b>{f(norm)}</b>
                  {fx.alt !== null && (
                    <>
                      {' '}– można też zapisać jako <b>{f(fx.alt)}</b> (przedział 0°…360°). Oba zapisy to ta sama strzałka.
                    </>
                  )}
                </p>
              </>
            ) : (
              <p>
                Kąt {f(v)} jest już w przedziale (−180°, 180°] – nic nie zmieniamy.
                {v < 0 && <> Ewentualnie: {f(v)} + 360° = {f(v + 360)}.</>}
              </p>
            )}
          </div>
        )}
      </div>
      {ok && (
        <Phasor
          size={260}
          noScale
          vectors={[{ id: 'a' + norm, z: polar(1, norm), kind: 'U', label: '', color: 'var(--ph-w)', width: 3 }]}
          arcs={[{ id: 'arc' + norm, a1: 0, a2: norm, label: f(norm), color: 'var(--ph-w)' }]}
          caption="Strzałka pod kątem wpisanym i poprawionym wygląda identycznie."
        />
      )}
    </div>
  )
}

export default function CheatsheetDelta() {
  return (
    <div className="cheat">
      <h2 className="section-title">Ściąga – trójkąt</h2>
      <Gnome
        text="Wszystko, czego potrzebujesz przy odbiorniku w trójkąt. Na dole jest poprawiacz kątów – wpisz np. −365° i zobacz, jak go zamienić."
        mood="talk"
        compact
      />
      <div className="cheat-grid">
        <div className="card">
          <h3>Napięcia międzyfazowe</h3>
          <ul className="small">
            <li>Kolejność <b>AB → BC → CA → AB</b>: każde następne to poprzednie obrócone o −120°.</li>
            <li><Rich>{'$U_{BC} = U_{AB}\\,e^{-j120^\\circ},\\quad U_{CA} = U_{AB}\\,e^{-j240^\\circ} = U_{AB}\\,e^{j120^\\circ}$'}</Rich></li>
            <li>Dane <Rich>{'$U_{BC}$'}</Rich>? Wtedy <Rich>{'$U_{CA} = U_{BC}\\,e^{-j120^\\circ}$, $U_{AB} = U_{BC}\\,e^{j120^\\circ}$'}</Rich>.</li>
            <li>Odwrotne indeksy: <Rich>{'$U_{AC} = -U_{CA} = U_{CA}\\,e^{j180^\\circ}$'}</Rich>.</li>
            <li>Element w trójkącie dostaje napięcie międzyfazowe – nie ma <Rich>U_N</Rich>.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Prądy</h3>
          <ul className="small">
            <li>Fazowe (w gałęziach): <Rich>{'$I_{AB} = \\dfrac{U_{AB}}{Z_{AB}}$'}</Rich> – moduły dzielimy, kąty odejmujemy.</li>
            <li>Przewodowe (Kirchhoff): <Rich>{'$I_A = I_{AB} - I_{CA}$'}</Rich>, <Rich>{'$I_B = I_{BC} - I_{AB}$'}</Rich>, <Rich>{'$I_C = I_{CA} - I_{BC}$'}</Rich>.</li>
            <li>Ściągawka: litera na <b>początku</b> indeksu minus litera na <b>końcu</b>.</li>
            <li>Sprawdzenie: <Rich>{'$I_A + I_B + I_C = 0$'}</Rich>.</li>
            <li>Symetryczny odbiornik: <Rich>{'$|I_A| = \\sqrt{3}\\,|I_{AB}|$'}</Rich>, prąd przewodowy 30° za fazowym.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Przyrządy</h3>
          <ul className="small">
            <li>Amperomierz w <b>przewodzie</b> → <Rich>{'$|I_A|$'}</Rich> (przewodowy). W <b>gałęzi</b> → <Rich>{'$|I_{AB}|$'}</Rich> (fazowy).</li>
            <li>Watomierz: <Rich>{'$P = |U|\\cdot|I|\\cdot\\cos(\\varphi_U - \\varphi_I)$'}</Rich>, prąd – przewodowy z cewki prądowej.</li>
            <li>Napięcie – między przewodami, do których podłączona jest cewka napięciowa (pierwszy indeks = gwiazdka).</li>
            <li>P może wyjść 0 albo ujemne – to poprawne wyniki.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Rysowanie wykresu – 6 ruchów</h3>
          <ol className="small">
            <li>Osie +1 (w prawo) i +j (w górę). Dwie skale: np. 1 kratka = 50 V i 1 kratka = 2 A.</li>
            <li>Napięcia <Rich>{'$U_{AB}, U_{BC}, U_{CA}$'}</Rich> od początku układu, co 120°.</li>
            <li>Każdy prąd fazowy od jego napięcia: R – w tę samą stronę, L – 90° zgodnie z zegarem, C – 90° przeciwnie.</li>
            <li><Rich>{'$I_A$'}</Rich>: od grotu <Rich>{'$I_{AB}$'}</Rich> dorysuj odwróconą <Rich>{'$I_{CA}$'}</Rich>; <Rich>{'$I_A$'}</Rich> to strzałka od początku do końca.</li>
            <li>Tak samo <Rich>{'$I_B$'}</Rich> i <Rich>{'$I_C$'}</Rich> – trzy prądy przewodowe ułożone grot do ogona zamykają się.</li>
            <li>Łuk ψ między napięciem i prądem watomierza.</li>
          </ol>
        </div>
      </div>
      <div className="card">
        <h3>Kąt −365°, 400°, −210°… jak go poprawić?</h3>
        <p className="small">
          Pełny obrót (360°) nic nie zmienia, więc kąt możemy dowolnie przesuwać o ±360°. Umawiamy się na przedział <b>od −180° do 180°</b>:
          za mały kąt → <b>+360°</b>, za duży → <b>−360°</b>. Kalkulator w trybie CMPLX sam podaje kąt w tym przedziale.
        </p>
        <AngleFixer />
      </div>
    </div>
  )
}
