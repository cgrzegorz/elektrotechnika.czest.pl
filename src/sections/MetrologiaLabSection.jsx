import { useEffect, useState } from 'react'
import { LABS, LAB_QUESTIONS, UNIQUE_IDS, labQ, twinOf } from '../data/metrologia/laboratorium.js'
import Gnome from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/metrolab.js'
import LabFig from '../components/metrologia/LabFig.jsx'
import { Rich, Tex } from '../components/MathText.jsx'

// Dział: Metrologia › Laboratorium – pytania kontrolne z instrukcji do ćwiczeń, odpowiedź krótka i długa.

const PKEY = 'metrologia-lab-v1'
const loadP = () => {
  try {
    return { known: {}, ...JSON.parse(localStorage.getItem(PKEY)) }
  } catch {
    return { known: {} }
  }
}

const TABS = [['', 'Start'], ['pytania', 'Pytania'], ['fiszki', 'Fiszki'], ['test', 'Test']]
const SRC = {
  instrukcja: ['z instrukcji', ''],
  slajdy: ['ze slajdów', ''],
  obliczenia: ['zadanie obliczeniowe', 'ok'],
  internet: ['z internetu', 'warn'],
  wiedza: ['wiedza ogólna', 'warn'],
}

const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function Mode({ full, set }) {
  return (
    <div className="tm-chips met-mode" role="group" aria-label="Długość odpowiedzi">
      <button className={'chip' + (full ? '' : ' on')} aria-pressed={!full} onClick={() => set(false)}>Krótka odpowiedź</button>
      <button className={'chip' + (full ? ' on' : '')} aria-pressed={full} onClick={() => set(true)}>Długa odpowiedź</button>
    </div>
  )
}

function Answer({ q, full }) {
  const { p, li, end } = q.short
  const eqs = full ? q.feqs : q.short.eqs
  return (
    <div className="tm-answer">
      {full ? (
        q.full.map((x, i) => <p key={i} className="tm-text"><Rich>{x}</Rich></p>)
      ) : (
        <>
          {p && <p className="tm-text"><Rich>{p}</Rich></p>}
          {li && <ul className="met-pts">{li.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>}
          {end && <p className="tm-text"><Rich>{end}</Rich></p>}
        </>
      )}
      {full && q.table && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr>{q.table.head.map((h) => <th key={h}><Rich>{h}</Rich></th>)}</tr></thead>
            <tbody>{q.table.rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}><Rich>{c}</Rich></td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {eqs && <div className="met-eqs">{eqs.map((e, i) => <Tex key={i} display tex={e} />)}</div>}
      {q.fig && <div className="ml-figs">{q.fig.map((f) => <LabFig key={f} name={f} />)}</div>}
      {full && q.note && <div className="trap"><b>Uwaga! </b><Rich>{q.note}</Rich></div>}
      <div className="ml-src">
        {q.src.map((s) => <span key={s} className={'tag ' + SRC[s][1]}>{SRC[s][0]}</span>)}
        {full && q.links?.map(([t, url]) => <a key={url} className="small" href={url} target="_blank" rel="noreferrer">{t} ↗</a>)}
      </div>
    </div>
  )
}

function QuestionList({ id, prog, save, full, setFull }) {
  const first = id && labQ(id)
  const [lab, setLab] = useState(first ? first.lab : LABS.some((l) => l.id === id) ? id : 'all')
  const [open, setOpen] = useState(first ? { [id]: true } : {})
  const list = LAB_QUESTIONS.filter((q) => lab === 'all' || q.lab === lab)
  const allOpen = list.every((q) => open[q.id])
  useEffect(() => {
    if (first) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [first, id])

  return (
    <div>
      <h2 className="section-title">Pytania z instrukcji</h2>
      <div className="card tm-toolbar">
        <div className="tm-chips">
          <button className={'chip' + (lab === 'all' ? ' on' : '')} onClick={() => setLab('all')}>Wszystkie ({LAB_QUESTIONS.length})</button>
          {LABS.map((l) => (
            <button key={l.id} className={'chip' + (lab === l.id ? ' on' : '')} title={l.name} onClick={() => setLab(l.id)}>Ćw. {l.id}</button>
          ))}
        </div>
        <button className="btn small" onClick={() => setOpen(allOpen ? {} : Object.fromEntries(list.map((q) => [q.id, true])))}>
          {allOpen ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'}
        </button>
        <Mode full={full} set={setFull} />
      </div>
      {LABS.filter((l) => lab === 'all' || l.id === lab).map((l) => (
        <section key={l.id}>
          <h3 className="group-h">Ćwiczenie {l.id}. {l.name}</h3>
          <div className="tm-qlist">
            {list.filter((q) => q.lab === l.id).map((q) => {
              const on = !!open[q.id]
              const known = !!prog.known[q.id]
              return (
                <article key={q.id} id={q.id} className={'card tm-q' + (known ? ' known' : '')}>
                  <button className="tm-q-head" onClick={() => setOpen({ ...open, [q.id]: !on })} aria-expanded={on}>
                    <span className="tm-num">{q.n}</span>
                    <span className="tm-q-text"><Rich>{q.q}</Rich></span>
                    <span className="tm-chev" aria-hidden="true">{on ? '▾' : '▸'}</span>
                  </button>
                  {on && (
                    <>
                      <Answer q={q} full={full} />
                      <div className="tm-q-foot">
                        <button className={'btn small' + (known ? ' primary' : '')} onClick={() => save(q.id, !known)}>
                          {known ? 'Umiem ✓' : 'Oznacz: umiem'}
                        </button>
                      </div>
                    </>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

function Flashcards({ prog, save, full, setFull }) {
  const [deck, setDeck] = useState(null)
  const [i, setI] = useState(0)
  const [shown, setShown] = useState(false)
  const [miss, setMiss] = useState([])
  const start = (ids) => {
    setDeck(shuffle(ids))
    setI(0)
    setShown(false)
    setMiss([])
  }

  if (!deck || i >= deck.length) {
    const unknown = UNIQUE_IDS.filter((x) => !prog.known[x])
    return (
      <div>
        <h2 className="section-title">{deck ? 'Koniec rundy' : 'Fiszki'}</h2>
        <div className="card quiz-start">
          <Gnome
            text={deck ? `Umiesz ${deck.length - miss.length} z ${deck.length}.${miss.length ? ' Powtórz te, które nie wyszły.' : ' Brawo!'}` : 'Wybierz ćwiczenie, do którego się szykujesz. Odpowiedz na głos albo na kartce, a potem porównaj z odpowiedzią.'}
            mood="happy"
            compact
          />
          <div className="hero-btns">
            {miss.length > 0 && <button className="btn primary big" onClick={() => start(miss)}>Powtórz nieumiane ({miss.length})</button>}
            <button className="btn big" onClick={() => start(UNIQUE_IDS)}>Wszystkie ({UNIQUE_IDS.length})</button>
            <button className="btn big" disabled={!unknown.length} onClick={() => start(unknown)}>Jeszcze nieumiane ({unknown.length})</button>
            {LABS.map((l) => {
              const ids = LAB_QUESTIONS.filter((q) => q.lab === l.id).map((q) => q.id)
              return <button key={l.id} className="btn" title={l.name} onClick={() => start(ids)}>Ćw. {l.id} ({ids.length})</button>
            })}
          </div>
        </div>
      </div>
    )
  }

  const q = labQ(deck[i])
  const rate = (good) => {
    if (!good) setMiss([...miss, q.id])
    save(q.id, good)
    setI(i + 1)
    setShown(false)
  }
  return (
    <div className="quiz">
      <div className="player-head">
        <button className="btn ghost" onClick={() => { setDeck(null); setMiss([]) }}>← Zestawy</button>
        <span className="tag">Fiszka {i + 1}/{deck.length}</span>
      </div>
      <div className="progress"><div style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      <div className="card">
        <div className="card-title">Ćwiczenie {q.lab}, pytanie {q.n}</div>
        <h3 className="q-text"><Rich>{q.q}</Rich></h3>
        {!shown ? (
          <div className="nav">
            <span className="muted small">Odpowiedz, potem sprawdź.</span>
            <button className="btn primary" onClick={() => setShown(true)}>Pokaż odpowiedź</button>
          </div>
        ) : (
          <>
            <Mode full={full} set={setFull} />
            <Answer q={q} full={full} />
            <div className="nav">
              <button className="btn" onClick={() => rate(false)}>✗ Nie umiem</button>
              <button className="btn primary" onClick={() => rate(true)}>✓ Umiem</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Home({ go, prog }) {
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Metrologia · laboratorium</div>
          <h1>Pytania z instrukcji do ćwiczeń</h1>
          <p>
            {LAB_QUESTIONS.length} pytań sprawdzających z sześciu instrukcji. Każde ma <b>krótką odpowiedź</b> do napisania na kartce i <b>długą</b>, która tłumaczy temat. Zadania z ćwiczenia 2 są policzone krok po kroku.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('pytania')}>Wszystkie pytania</button>
            <button className="btn big" onClick={() => go('fiszki')}>Fiszki</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome text="Wybierz ćwiczenie, które masz na najbliższych zajęciach. Najpierw krótka odpowiedź, a jak coś jest niejasne – długa." mood="happy" size={110} />
        </div>
      </section>
      <section>
        <h2 className="section-title">Ćwiczenia</h2>
        <div className="grid">
          {LABS.map((l) => {
            const qs = LAB_QUESTIONS.filter((q) => q.lab === l.id)
            const k = qs.filter((q) => prog.known[q.id]).length
            return (
              <button key={l.id} className={'card task-card' + (k === qs.length ? ' solved' : '')} onClick={() => go('pytania', l.id)}>
                <div className="task-top">
                  <span className="tm-num">{l.id}</span>
                  <span className="tag">{k}/{qs.length}</span>
                </div>
                <h3>{l.name}</h3>
                <p className="small muted tm-clamp"><Rich>{qs.map((q) => q.q).join(' · ')}</Rich></p>
              </button>
            )
          })}
        </div>
      </section>
      <section className="card">
        <h3>Skąd są odpowiedzi</h3>
        <p className="small">
          Najpierw z instrukcji i slajdów z wykładu. Czego tam nie było, uzupełniono z internetu i wiedzy ogólnej. Każda odpowiedź ma na dole oznaczenie źródła, a w długiej wersji także linki.
        </p>
      </section>
    </div>
  )
}

export default function MetrologiaLabSection({ page, id, go }) {
  const [prog, setProg] = useState(loadP)
  const store = (p) => {
    setProg(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak pamięci */
    }
  }
  // To samo pytanie bywa w dwóch ćwiczeniach – zaznaczamy oba.
  const save = (qid, v) => {
    const twin = twinOf(labQ(qid))
    store({ ...prog, known: { ...prog.known, [qid]: v, ...(twin && { [twin.id]: v }) } })
  }
  const props = { prog, save, full: !!prog.full, setFull: (v) => store({ ...prog, full: v }) }
  const active = TABS.some(([p]) => p === page) ? page : ''
  return (
    <>
      <nav className="subnav">
        {TABS.map(([p, lbl]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{lbl}</button>
        ))}
      </nav>
      {active === 'pytania' ? <QuestionList key={id || 'all'} id={id} {...props} /> : active === 'fiszki' ? <Flashcards {...props} /> : active === 'test' ? <AbcdTest test={TEST} /> : <Home go={go} prog={prog} />}
    </>
  )
}
