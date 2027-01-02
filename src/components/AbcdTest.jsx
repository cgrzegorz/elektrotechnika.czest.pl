import { useState } from 'react'
import Gnome from './Gnome.jsx'
import { Rich } from './MathText.jsx'

// Test ABCD używany w wielu działach. Dane: src/data/testy/*.js
//   { key, topics: [[id, nazwa]], Q: [[temat, źródło, pytanie, [poprawna, zła, zła, zła], wyjaśnienie]] }
// Poprawna odpowiedź jest w danych zawsze PIERWSZA – kolejność miesza się przy losowaniu.
// Postęp: ostatni wynik każdego pytania (1 = dobrze, 0 = źle).

const STORE = 'testy-abcd-v1'
const loadAll = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || {}
  } catch {
    return {}
  }
}

const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const SAMPLE = 20

function Run({ name, questions, topicName, done, onAnswer, onExit, onRepeat }) {
  const [list] = useState(() => shuffle(questions).map((q) => ({ q, order: shuffle([0, 1, 2, 3]) })))
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [wrong, setWrong] = useState([])

  if (i >= list.length) {
    const ok = list.length - wrong.length
    const pct = Math.round((ok / list.length) * 100)
    return (
      <div>
        <h2 className="section-title">Wynik: {name}</h2>
        <div className="card quiz-start">
          <Gnome
            text={`${ok}/${list.length} (${pct}%). ${pct >= 80 ? 'Brawo, ten zakres umiesz!' : pct >= 50 ? 'Nieźle. Powtórz pytania z listy poniżej.' : 'Wróć do materiału i spróbuj jeszcze raz.'}`}
            mood={pct >= 80 ? 'happy' : pct >= 50 ? 'talk' : 'warn'}
            compact
          />
          <div className="hero-btns">
            {wrong.length > 0 && <button className="btn primary" onClick={() => onRepeat(wrong)}>Powtórz błędne ({wrong.length})</button>}
            <button className={'btn' + (wrong.length ? '' : ' primary')} onClick={onExit}>Wybierz zestaw</button>
          </div>
        </div>
        {wrong.length > 0 && (
          <div className="card">
            <h3>Do powtórzenia</h3>
            {wrong.map((q) => (
              <div key={q[2]} className="abcd-review">
                <p><b><Rich>{q[2]}</Rich></b></p>
                <p className="abcd-ok">✓ <Rich>{q[3][0]}</Rich></p>
                <p className="small muted"><Rich>{q[4]}</Rich></p>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const { q, order } = list[i]
  const answered = pick !== null
  const choose = (j) => {
    if (answered) return
    setPick(j)
    if (j !== 0) setWrong([...wrong, q])
    onAnswer(q, j === 0)
  }

  return (
    <div className="quiz">
      <div className="player-head">
        <button className="btn ghost" onClick={onExit}>← Zestawy</button>
        <span className="tag">Pytanie {i + 1}/{list.length}</span>
        <span className="tag ok">Dobrze: {i + (answered ? 1 : 0) - wrong.length}</span>
        {done[q[2]] === 0 && !answered && <span className="tag">ostatnio źle</span>}
      </div>
      <div className="progress"><div style={{ width: `${(i / list.length) * 100}%` }} /></div>
      <div className="card">
        <div className="card-title">{topicName(q[0])}</div>
        <h3 className="q-text"><Rich>{q[2]}</Rich></h3>
        <div className="opts">
          {order.map((j, n) => (
            <button
              key={j}
              className={'opt' + (!answered ? '' : j === 0 ? ' right' : j === pick ? ' wrong' : ' dim')}
              onClick={() => choose(j)}
              disabled={answered && j !== 0 && j !== pick}
            >
              <span className="opt-l">{'ABCD'[n]}</span>
              <span><Rich>{q[3][j]}</Rich></span>
            </button>
          ))}
        </div>
        {answered && (
          <div className="q-why">
            <Gnome key={i} text={(pick === 0 ? 'Dobrze! ' : 'Niestety nie. ') + q[4]} mood={pick === 0 ? 'happy' : 'warn'} compact speed={8} />
            <div className="nav">
              <span />
              <button className="btn primary" onClick={() => { setI(i + 1); setPick(null) }}>
                {i + 1 < list.length ? 'Następne pytanie →' : 'Zobacz wynik'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AbcdTest({ test }) {
  const { key, topics, Q } = test
  const [all, setAll] = useState(loadAll)
  const [run, setRun] = useState(null)
  const done = all[key] || {}
  const good = (qs) => qs.filter((q) => done[q[2]] === 1).length
  const bad = Q.filter((q) => done[q[2]] === 0)
  const store = (d) => {
    const next = { ...all, [key]: d }
    setAll(next)
    try {
      localStorage.setItem(STORE, JSON.stringify(next))
    } catch {
      /* brak pamięci – test i tak działa */
    }
  }
  const start = (name, questions) => {
    setRun({ name, questions, n: (run?.n ?? 0) + 1 })
    window.scrollTo(0, 0)
  }

  if (run) {
    return (
      <Run
        key={run.n}
        {...run}
        done={done}
        topicName={(id) => topics.find((t) => t[0] === id)[1]}
        onAnswer={(q, ok) => store({ ...done, [q[2]]: ok ? 1 : 0 })}
        onExit={() => setRun(null)}
        onRepeat={(qs) => start('powtórka błędnych', qs)}
      />
    )
  }

  const g = good(Q)
  return (
    <div>
      <h2 className="section-title">Test ABCD</h2>
      <div className="card quiz-start">
        <Gnome
          text={`Mam ${Q.length} pytań z całego zakresu. Po każdej odpowiedzi wyjaśnię, dlaczego tak jest. Zacznij od jednego tematu, a na koniec zrób test z całości.`}
          mood="happy"
          compact
        />
        <div className="hero-btns">
          <button className="btn primary big" onClick={() => start('cały zakres', Q)}>Cały zakres ({Q.length})</button>
          {Q.length > SAMPLE && <button className="btn big" onClick={() => start(`losowe ${SAMPLE}`, shuffle(Q).slice(0, SAMPLE))}>Losowe {SAMPLE}</button>}
          {bad.length > 0 && <button className="btn big" onClick={() => start('powtórka błędnych', bad)}>Tylko błędne ({bad.length})</button>}
        </div>
        <p className="small muted">Umiesz {g}/{Q.length} (liczy się ostatnia odpowiedź na każde pytanie)</p>
      </div>
      <h3 className="group-h">Wybierz temat</h3>
      <div className="grid">
        {topics.map(([id, name]) => {
          const qs = Q.filter((q) => q[0] === id)
          const k = good(qs)
          return (
            <button key={id} className={'card task-card' + (k === qs.length ? ' solved' : '')} onClick={() => start(name, qs)}>
              <div className="task-top">
                <span className="tag">{qs.length} pytań</span>
                <span className={'tag' + (k === qs.length ? ' ok' : '')}>{k}/{qs.length}</span>
              </div>
              <h3>{name}</h3>
              <div className="progress"><div style={{ width: `${(k / qs.length) * 100}%` }} /></div>
            </button>
          )
        })}
      </div>
      {Object.keys(done).length > 0 && (
        <p className="center"><button className="btn ghost small" onClick={() => store({})}>Wyzeruj wyniki testu</button></p>
      )}
    </div>
  )
}
