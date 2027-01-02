import { useEffect, useState } from 'react'
import { SUBJECTS, subjectById, sectionById } from './data/subjects.js'
import GwiazdaSection from './sections/GwiazdaSection.jsx'
import TrojkatSection from './sections/TrojkatSection.jsx'
import HarmoniczneSection from './sections/HarmoniczneSection.jsx'
import DiodyTranzystorySection from './sections/DiodyTranzystorySection.jsx'
import LabElektronikaSection from './sections/LabElektronikaSection.jsx'
import LabElektrotechnikaSection from './sections/LabElektrotechnikaSection.jsx'
import EgzaminSection from './sections/EgzaminSection.jsx'
import MikroZaliczenieSection from './sections/MikroZaliczenieSection.jsx'
import MetrologiaSection from './sections/MetrologiaSection.jsx'
import MetrologiaLabSection from './sections/MetrologiaLabSection.jsx'
import { GnomeFigure } from './components/Gnome.jsx'
import { Rich } from './components/MathText.jsx'

// Komponenty działów – klucz: "<przedmiot>/<dział>".
const SECTION_VIEWS = {
  'elektrotechnika/gwiazda': GwiazdaSection,
  'elektrotechnika/trojkat': TrojkatSection,
  'elektrotechnika/harmoniczne': HarmoniczneSection,
  'elektrotechnika/egzamin': EgzaminSection,
  'elektrotechnika/laboratorium': LabElektrotechnikaSection,
  'elektronika/diody-tranzystory': DiodyTranzystorySection,
  'elektronika/laboratorium': LabElektronikaSection,
  'mikro/zaliczenie': MikroZaliczenieSection,
  'metrologia/zaliczenie': MetrologiaSection,
  'metrologia/laboratorium': MetrologiaLabSection,
}

// Stare adresy (sprzed podziału na przedmioty) prowadzą do działu gwiazda–gwiazda.
const LEGACY = ['nauka', 'cwiczenia', 'rozw', 'sciaga']

const parseHash = () => {
  let h = (window.location.hash || '#/').slice(2).split('/').filter(Boolean)
  if (LEGACY.includes(h[0])) h = ['elektrotechnika', 'gwiazda', ...h]
  return { subject: h[0] || '', section: h[1] || '', page: h[2] || '', id: h[3] }
}

const PKEY = 'trojfaza-postep-v1'
const loadProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(PKEY)) || {}
  } catch {
    return {}
  }
}

const nav = (...parts) => {
  window.location.hash = '#/' + parts.filter(Boolean).join('/')
}

function Portal() {
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Materiały do nauki</div>
          <h1>Wybierz przedmiot</h1>
          <p>Każdy przedmiot dzieli się na działy. W każdym dziale uczysz się krok po kroku z krasnalem, a potem sprawdzasz się w zadaniach.</p>
        </div>
        <div className="hero-gnome">
          <GnomeFigure size={110} mood="happy" />
        </div>
      </section>
      <div className="subject-grid">
        {SUBJECTS.map((s) => (
          <button key={s.id} className="card subject-card" onClick={() => nav(s.id)}>
            <span className="subject-icon" aria-hidden="true">{s.icon}</span>
            <h2>{s.name}</h2>
            <p className="small muted">{s.desc}</p>
            <span className="tag">
              {s.sections.filter((x) => x.ready).length
                ? `działy: ${s.sections.filter((x) => x.ready).length}`
                : 'w przygotowaniu'}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function SubjectPage({ subject }) {
  return (
    <div>
      <h2 className="section-title">{subject.name}</h2>
      {subject.sections.length === 0 ? (
        <div className="card empty">
          <span className="subject-icon" aria-hidden="true">{subject.icon}</span>
          <h3>Tu wkrótce pojawią się materiały</h3>
          <p className="muted small">Przedmiot jest dodany, działy i zadania zostaną uzupełnione.</p>
          <button className="btn small" onClick={() => nav('')}>← Wszystkie przedmioty</button>
        </div>
      ) : (
        <div className="grid">
          {subject.sections.map((d, k) => (
            <button
              key={d.id}
              className={'card task-card' + (d.ready ? '' : ' soon')}
              disabled={!d.ready}
              onClick={() => nav(subject.id, d.id)}
            >
              <div className="task-top">
                <span className="pill">{k + 1}</span>
                {!d.ready && <span className="tag">wkrótce</span>}
              </div>
              <h3>{d.name}</h3>
              <p className="small muted"><Rich>{d.desc}</Rich></p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    const f = () => {
      setRoute(parseHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  const save = (p) => {
    setProgress(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak dostępu do pamięci – trudno */
    }
  }

  const subject = subjectById(route.subject)
  const section = sectionById(subject, route.section)
  const View = section && SECTION_VIEWS[`${subject.id}/${section.id}`]

  let body
  if (View) {
    body = (
      <View
        page={route.page}
        id={route.id}
        go={(page, id) => nav(subject.id, section.id, page, id)}
        progress={progress}
        save={save}
      />
    )
  } else if (subject) {
    body = <SubjectPage subject={subject} />
  } else {
    body = <Portal />
  }

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => nav('')}>
          <GnomeFigure size={30} mood="talk" />
          <span><b>elektrotechnika</b>.czest.pl</span>
        </button>
        <nav>
          {SUBJECTS.map((s) => (
            <button key={s.id} className={subject?.id === s.id ? 'on' : ''} onClick={() => nav(s.id)}>
              {s.short}
            </button>
          ))}
          {/* wyloguj() dodaje strona logowania (gate/); w trybie dev jej nie ma */}
          {window.wyloguj && <button onClick={window.wyloguj}>Wyloguj</button>}
        </nav>
      </header>
      {subject && (
        <div className="crumbs small">
          <button onClick={() => nav('')}>Przedmioty</button> ›{' '}
          <button onClick={() => nav(subject.id)}>{subject.name}</button>
          {View && <> › <span>{section.name}</span></>}
        </div>
      )}
      <main>{body}</main>
      <footer className="muted small">Materiały do nauki · Elektrotechnika · Podstawy elektroniki · Technika mikroprocesorowa</footer>
    </div>
  )
}
