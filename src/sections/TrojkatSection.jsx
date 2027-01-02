import { LEARN, PRACTICE, byId } from '../data/trojkat.js'
import StepPlayer from '../components/StepPlayer.jsx'
import Practice from '../components/Practice.jsx'
import Gnome from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/trojkat.js'
import CircuitDelta from '../components/delta/CircuitDelta.jsx'
import CheatsheetDelta from '../components/delta/CheatsheetDelta.jsx'
import { Rich } from '../components/MathText.jsx'
import { buildDeltaSteps, DCOL } from '../lib/delta/steps.jsx'
import { deltaFields, deltaCheck } from '../lib/delta/check.js'
import { BR, LINES } from '../lib/delta/solver.js'
import { tpol } from '../lib/tex.js'

// Dział: Elektrotechnika › Układy trójfazowe – odbiornik w trójkąt.

const STEPS = [
  ['Schemat', 'Elementy między przewodami → każdy dostaje napięcie międzyfazowe.'],
  ['Napięcia', '$U_{BC} = U_{AB}\\,e^{-j120^\\circ}$, $U_{CA} = U_{AB}\\,e^{j120^\\circ}$'],
  ['Impedancje', 'R → 0°, L → +90°, C → −90°'],
  ['Prądy fazowe', '$I_{AB} = \\dfrac{U_{AB}}{Z_{AB}}$ – kąty odejmujemy, poprawiamy ±360°'],
  ['Kirchhoff', '$I_A = I_{AB} - I_{CA}$ – odejmujemy w postaci $x + jy$'],
  ['Sprawdzenie', '$I_A + I_B + I_C = 0$'],
  ['Amperomierz', 'W przewodzie – prąd przewodowy, w gałęzi – fazowy.'],
  ['Watomierz', '$P = |U|\\,|I|\\cos(\\varphi_U - \\varphi_I)$'],
]

const ENGINE = {
  fields: deltaFields,
  check: deltaCheck,
  Circuit: CircuitDelta,
  Statement: ({ task }) => (
    <p>
      Odbiornik połączony w trójkąt. Oblicz prądy fazowe i przewodowe, wskazania przyrządów i narysuj wykres wskazowy.{' '}
      <Rich>{task.Utext}</Rich>,{' '}
      {BR.map((b, k) => (
        <span key={b}>
          {k ? ', ' : ''}gałąź {b}: <Rich>{task.Ztext[b]}</Rich>
        </span>
      ))}
      . Amperomierz {task.ammeter.length === 2 ? `w gałęzi ${task.ammeter}` : `w przewodzie ${task.ammeter}`}. Watomierz: prąd{' '}
      <Rich>{`I_${task.watt.i}`}</Rich>, napięcie <Rich>{`U_{${task.watt.u.join('')}}`}</Rich>.
    </p>
  ),
  finalVectors: (sol) => [
    ...BR.map((b) => ({ id: 'U' + b, z: sol.U[b], kind: 'U', label: 'U', sub: b, color: DCOL[b], width: 1.8 })),
    ...BR.map((b) => ({ id: 'I' + b, z: sol.Iph[b], kind: 'I', label: 'I', sub: b, color: DCOL[b], width: 1.6 })),
    ...LINES.map((p) => ({ id: 'L' + p, z: sol.I[p], kind: 'I', label: 'I', sub: p, color: DCOL[p], width: 2.8 })),
  ],
  startTex: (sol) => `U_{\\mathrm{AB}} = ${tpol(sol.U.AB, { unit: 'V' })}`,
}

function Home({ go, progress }) {
  const solved = PRACTICE.filter((t) => progress[t.id]).length
  const model = LEARN.find((t) => t.model)
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Elektrotechnika · kolokwium</div>
          <h1>Odbiornik w trójkąt krok po kroku</h1>
          <p>
            Na kolokwium dostaniesz <b>napięcie międzyfazowe</b> (np. <Rich>{'$U_{AB} = j200\\,\\mathrm V$'}</Rich>) i trzy elementy połączone
            w trójkąt. Liczysz prądy fazowe, z Kirchhoffa prądy przewodowe, potem amperomierz i watomierz – a wykres wskazowy rysujesz
            równolegle, kratka po kratce.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('nauka', model.id)}>★ Zadanie wzorcowe z kolokwium</button>
            <button className="btn big" onClick={() => go('nauka')}>Ucz się z krasnalem ({LEARN.length} zadań)</button>
            <button className="btn big" onClick={() => go('cwiczenia')}>Sprawdź się ({PRACTICE.length} zadań) · {solved}/{PRACTICE.length}</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Cześć, tu znowu Omek! Zacznij od zadania wzorcowego – to dokładnie to, które prowadząca rozwiązała jako wzór na kolokwium. Przy każdym kroku pokażę Ci, co narysować na kartce i jak poprawić kąt typu −240° albo −365°."
            mood="happy"
            size={120}
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Schemat rozwiązania – zawsze ten sam</h2>
        <ol className="recipe">
          {STEPS.map(([t, d], k) => (
            <li key={t} className="card">
              <span className="recipe-n">{k}</span>
              <strong><Rich>{t}</Rich></strong>
              <span className="small"><Rich>{d}</Rich></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="two">
        <div className="card">
          <h3>Jak rysować wykres wskazowy?</h3>
          <ol className="small">
            <li>Wybierz dwie skale – dla napięć i dla prądów (np. 1 kratka = 50 V, 1 kratka = 2 A).</li>
            <li>Narysuj trzy napięcia międzyfazowe od początku układu, co 120°.</li>
            <li>Każdy prąd fazowy obróć od <b>jego</b> napięcia: R – 0°, cewka – 90° zgodnie z zegarem, kondensator – 90° przeciwnie.</li>
            <li>Prąd przewodowy to odejmowanie strzałek: od grotu <Rich>{'$I_{AB}$'}</Rich> dorysuj odwróconą <Rich>{'$I_{CA}$'}</Rich> → wychodzi <Rich>{'$I_A$'}</Rich>.</li>
          </ol>
          <p className="small muted">W każdym kroku nauki pod wykresem jest ramka „✏️ Na kartce” – co dokładnie narysować i ile kratek.</p>
        </div>
        <div className="card">
          <h3>Kąt −365°? −240°? Bez paniki</h3>
          <p className="small">
            Pełny obrót niczego nie zmienia. Kąt mniejszy niż −180° → <b>dodaj 360°</b>, większy niż 180° → <b>odejmij 360°</b>.
            Np. <Rich>{'$-365^\\circ + 360^\\circ = -5^\\circ$'}</Rich>, <Rich>{'$-240^\\circ + 360^\\circ = 120^\\circ$'}</Rich>,{' '}
            <Rich>{'$400^\\circ - 360^\\circ = 40^\\circ$'}</Rich>.
          </p>
          <button className="btn small" onClick={() => go('sciaga')}>Poprawiacz kątów w ściądze →</button>
        </div>
      </section>
    </div>
  )
}

function LearnList({ go }) {
  return (
    <div>
      <h2 className="section-title">Zadania z opracowaniem</h2>
      <p className="muted center">Każde zadanie krok po kroku: krasnal tłumaczy, wzory się liczą, a wykres rysuje się na bieżąco – z podpowiedzią, co narysować na kartce.</p>
      <div className="grid">
        {LEARN.map((t, k) => (
          <button key={t.id} className={'card task-card' + (t.model ? ' model' : '')} onClick={() => go('nauka', t.id)}>
            <div className="task-top">
              <span className="pill">{k + 1}</span>
              <span className={'tag' + (t.model ? ' ok' : '')}><Rich>{t.tag}</Rich></span>
            </div>
            <h3><Rich>{t.title}</Rich></h3>
            <p className="small muted"><Rich>{t.intro}</Rich></p>
            <div className="mini-circuit"><CircuitDelta task={t} /></div>
          </button>
        ))}
      </div>
    </div>
  )
}

function PracticeList({ go, progress, reset }) {
  return (
    <div>
      <h2 className="section-title">Zadania do samodzielnego rozwiązania</h2>
      <p className="muted center">Wpisz wyniki (liczby zespolone w dowolnej postaci). Krasnal powie, co jest nie tak – np. czy pomylił się prąd fazowy z przewodowym.</p>
      <div className="grid">
        {PRACTICE.map((t, k) => (
          <button key={t.id} className={'card task-card' + (progress[t.id] ? ' solved' : '')} onClick={() => go('cwiczenia', t.id)}>
            <div className="task-top">
              <span className="pill">{k + 1}</span>
              <span className="tag">{'★'.repeat(t.level)}{'☆'.repeat(3 - t.level)}</span>
              {progress[t.id] && <span className="tag ok">rozwiązane ✓</span>}
            </div>
            <h3><Rich>{t.title}</Rich></h3>
            <div className="mini-circuit"><CircuitDelta task={t} /></div>
          </button>
        ))}
      </div>
      <p className="center">
        <button className="btn ghost small" onClick={reset}>Wyzeruj postęp tego działu</button>
      </p>
    </div>
  )
}

const TABS = [
  ['', 'Start'],
  ['nauka', 'Nauka'],
  ['cwiczenia', 'Ćwiczenia'],
  ['test', 'Test'],
  ['sciaga', 'Ściąga'],
]

export default function TrojkatSection({ page, id, go, progress, save }) {
  const player = (task, onExit, label, eyebrow) => (
    <StepPlayer task={task} onExit={onExit} exitLabel={label} build={buildDeltaSteps} CircuitView={CircuitDelta} eyebrow={eyebrow} />
  )
  let body
  if (page === 'nauka' && id && byId(id)) {
    const t = byId(id)
    body = player(t, () => go('nauka'), '← Lista zadań', t.model ? 'Zadanie wzorcowe z kolokwium' : 'Zadanie z opracowaniem')
  } else if (page === 'nauka') {
    body = <LearnList go={go} />
  } else if (page === 'cwiczenia' && id && byId(id)) {
    body = (
      <Practice
        key={id}
        task={byId(id)}
        engine={ENGINE}
        onExit={() => go('cwiczenia')}
        onSolved={(tid) => save({ ...progress, [tid]: true })}
        onShowSolution={(tid) => go('rozw', tid)}
      />
    )
  } else if (page === 'cwiczenia') {
    const reset = () => {
      const p = { ...progress }
      for (const t of PRACTICE) delete p[t.id]
      save(p)
    }
    body = <PracticeList go={go} progress={progress} reset={reset} />
  } else if (page === 'rozw' && id && byId(id)) {
    body = player(byId(id), () => go('cwiczenia', id), '← Wróć do zadania', 'Rozwiązanie zadania')
  } else if (page === 'test') {
    body = <AbcdTest test={TEST} />
  } else if (page === 'sciaga') {
    body = <CheatsheetDelta />
  } else {
    body = <Home go={go} progress={progress} />
  }

  const active = page === 'rozw' ? 'cwiczenia' : TABS.some(([p]) => p === page) ? page : ''
  return (
    <>
      <nav className="subnav">
        {TABS.map(([p, label]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{label}</button>
        ))}
      </nav>
      {body}
    </>
  )
}
