import { LEARN, PRACTICE, byId } from '../data/harmoniczne.js'
import StepPlayer from '../components/StepPlayer.jsx'
import Practice from '../components/Practice.jsx'
import Gnome from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/harmoniczne.js'
import CircuitHarm from '../components/harm/CircuitHarm.jsx'
import CheatsheetHarm, { SuperDemo } from '../components/harm/CheatsheetHarm.jsx'
import Waveform, { colorFor } from '../components/harm/Waveform.jsx'
import { Rich, Tex } from '../components/MathText.jsx'
import { buildHarmSteps, uTex, elDataTex, allEls } from '../lib/harm/steps.jsx'
import { harmFields, harmCheck } from '../lib/harm/check.js'
import { currentComps } from '../lib/harm/solver.js'
import { fmtNum } from '../lib/complex.js'

// Dział: Elektrotechnika › Wyższe harmoniczne (metoda superpozycji).

const STEPS = [
  ['Rozkład', 'Rozbij $u(t)$ na: stałą + każdą sinusoidę osobno.'],
  ['Wskazy', '$E^{(k)} = \\dfrac{U_m}{\\sqrt2}\\,e^{j\\varphi}$ – amplitudę dzielimy przez √2'],
  ['Prąd stały', 'Cewka = przewód, kondensator = przerwa. $I^{(0)} = E^{(0)}/R$'],
  ['Reaktancje', '$X_L^{(k)} = k\\,X_L$, $\\;X_C^{(k)} = X_C/k$. Szukaj rezonansu!'],
  ['Prąd harmonicznej', '$I^{(k)} = E^{(k)}/Z^{(k)}$ – jak w zwykłym obwodzie'],
  ['Składamy i(t)', 'Dodajemy przebiegi czasowe, NIE wskazy'],
  ['Przyrządy', '$\\sqrt{I_0^2 + I_1^2 + \\dots}$ – pierwiastek z sumy kwadratów'],
]

function Statement({ task }) {
  return (
    <p>
      Obwód zasilany napięciem odkształconym <Tex>{uTex(task)}</Tex>. Dane (dla 1. harmonicznej):{' '}
      {allEls(task).map((el, k) => (
        <span key={k}>
          {k ? ', ' : ''}
          <Tex>{elDataTex(el)}</Tex>
        </span>
      ))}
      . Oblicz wskazy napięć poszczególnych harmonicznych, prądy metodą superpozycji oraz wskazania amperomierza i woltomierza.
    </p>
  )
}

function FinalWave({ sol }) {
  const ic = currentComps(sol)
  return (
    <Waveform
      unit="A"
      curves={[
        ...(Math.abs(sol.I0) > 1e-9 ? [{ id: 'i0', label: `I⁽⁰⁾ = ${fmtNum(sol.I0)} A`, dc: sol.I0, comps: [], color: colorFor(0), dashed: true }] : []),
        ...ic.filter((c) => c.amp > 1e-7).map((c) => ({ id: 'i' + c.k, label: `${c.k}. harmoniczna`, dc: 0, comps: [c], color: colorFor(c.k) })),
        { id: 's', label: 'i(t)', dc: sol.I0, comps: ic, color: 'var(--ink)', width: 3 },
      ]}
      caption="Tak wygląda prąd i(t) – suma prądów wszystkich składowych."
    />
  )
}

const ENGINE = {
  fields: harmFields,
  check: harmCheck,
  Circuit: CircuitHarm,
  Statement,
  Final: FinalWave,
  finalTitle: 'Przebieg prądu i(t)',
  successText: 'Wszystko się zgadza! Brawo! Obok odblokował się przebieg prądu i(t) – zobacz, jak składowe dodają się w całość.',
  lockedHint: 'Najpierw policz wszystko na kartce. Zacznij od rozkładu:',
  startTex: (sol) => (sol.U0 ? `E^{(0)} = ${fmtNum(sol.U0).replace('−', '-')}\\,\\mathrm V` : `E^{(1)} = \\frac{U_m}{\\sqrt2}`),
}

function Home({ go, progress }) {
  const solved = PRACTICE.filter((t) => progress[t.id]).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Elektrotechnika · wyższe harmoniczne</div>
          <h1>Metoda superpozycji – od zera</h1>
          <p>
            Napięcie w zadaniu to <b>suma</b> kilku kawałków, np. <Rich>{'$u(t) = 120 + 50\\sqrt2\\sin(\\omega t + 45^\\circ) + 300\\sin 3\\omega t$'}</Rich>.
            Metoda superpozycji to nic strasznego: <b>każdy kawałek liczysz osobno</b>, jakby był jedynym źródłem, a na końcu <b>dodajesz wyniki</b>.
            Zacznij od dwóch zadań z tablicy.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('nauka', 'H1')}>★ Zadanie 1 z tablicy</button>
            <button className="btn primary big" onClick={() => go('nauka', 'H2')}>★ Zadanie 2 z tablicy</button>
            <button className="btn big" onClick={() => go('nauka')}>Ucz się z krasnalem ({LEARN.length} zadań)</button>
            <button className="btn big" onClick={() => go('cwiczenia')}>Sprawdź się ({PRACTICE.length} zadań) · {solved}/{PRACTICE.length}</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Cześć, tu Omek! Na zajęciach padło hasło „metoda superpozycji” i nikt nie wiedział, o co chodzi? Spokojnie – to tylko „policz każdy kawałek osobno i dodaj”. Zobacz pokaz poniżej, a potem przejdź ze mną zadania z tablicy."
            mood="happy"
            size={120}
          />
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Superpozycja w minutę</h2>
        <SuperDemo />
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
          <h3>Dlaczego każda harmoniczna widzi inny obwód?</h3>
          <p className="small">
            Reaktancja zależy od częstotliwości: <Rich>{'$X_L = \\omega L$'}</Rich> rośnie, <Rich>{'$X_C = \\frac{1}{\\omega C}$'}</Rich> maleje. Trzecia harmoniczna ma pulsację 3ω, więc
            cewka ma 3 razy większą reaktancję, a kondensator 3 razy mniejszą. Dla prądu stałego (ω = 0) cewka to zwykły drut, a kondensator – przerwa.
          </p>
          <p className="small muted">W każdym kroku nauki schemat sam się przerysowuje dla danej harmonicznej.</p>
        </div>
        <div className="card">
          <h3>Dwie złote zasady</h3>
          <ol className="small">
            <li><b>Wskazów różnych harmonicznych nie dodajemy.</b> Kręcą się z różną prędkością – wracamy do sinusów i dodajemy przebiegi.</li>
            <li><b>Przyrządy = pierwiastek z sumy kwadratów</b> wartości skutecznych, np. <Rich>{'$\\sqrt{4^2 + 0^2 + 5^2} = 6{,}40$'}</Rich> A.</li>
          </ol>
          <button className="btn small" onClick={() => go('sciaga')}>Ściąga i kalkulator reaktancji →</button>
        </div>
      </section>
    </div>
  )
}

function LearnList({ go }) {
  return (
    <div>
      <h2 className="section-title">Zadania z opracowaniem</h2>
      <p className="muted center">
        Każde zadanie krok po kroku: krasnal tłumaczy, schemat przerysowuje się dla każdej harmonicznej, a przebiegi pokazują, jak składowe dodają się w
        całość.
      </p>
      <div className="grid">
        {LEARN.map((t, k) => (
          <button key={t.id} className={'card task-card' + (t.model ? ' model' : '')} onClick={() => go('nauka', t.id)}>
            <div className="task-top">
              <span className="pill">{k + 1}</span>
              <span className={'tag' + (t.model ? ' ok' : '')}><Rich>{t.tag}</Rich></span>
            </div>
            <h3><Rich>{t.title}</Rich></h3>
            <p className="small muted"><Rich>{t.intro}</Rich></p>
            <div className="mini-circuit"><CircuitHarm task={t} /></div>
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
      <p className="muted center">
        Wpisz wyniki (wskazy w dowolnej postaci). Krasnal rozpozna typowe błędy – np. amplitudę zamiast wartości skutecznej albo zwykłą sumę zamiast
        pierwiastka z sumy kwadratów.
      </p>
      <div className="grid">
        {PRACTICE.map((t, k) => (
          <button key={t.id} className={'card task-card' + (progress[t.id] ? ' solved' : '')} onClick={() => go('cwiczenia', t.id)}>
            <div className="task-top">
              <span className="pill">{k + 1}</span>
              <span className="tag">{'★'.repeat(t.level)}{'☆'.repeat(3 - t.level)}</span>
              {progress[t.id] && <span className="tag ok">rozwiązane ✓</span>}
            </div>
            <h3><Rich>{t.title}</Rich></h3>
            <p className="small"><Tex>{uTex(t)}</Tex></p>
            <div className="mini-circuit"><CircuitHarm task={t} /></div>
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

export default function HarmoniczneSection({ page, id, go, progress, save }) {
  const player = (task, onExit, label, eyebrow) => (
    <StepPlayer task={task} onExit={onExit} exitLabel={label} build={buildHarmSteps} CircuitView={CircuitHarm} eyebrow={eyebrow} />
  )
  let body
  if (page === 'nauka' && id && byId(id)) {
    const t = byId(id)
    body = player(t, () => go('nauka'), '← Lista zadań', t.model ? 'Zadanie z tablicy' : 'Zadanie z opracowaniem')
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
    body = <CheatsheetHarm />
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
