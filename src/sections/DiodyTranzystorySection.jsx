import { createContext, useContext, useMemo, useState } from 'react'
import * as DT from '../data/elektronika/diodyTranzystory.js'
import { TELE, DICT, shortFor } from '../data/elektronika/teletubis.js'
import Kropek from '../components/elektronika/Kropek.jsx'
import Ekipa from '../components/elektronika/Ekipa.jsx'
import Water from '../components/elektronika/Water.jsx'
import Gnome, { GnomeFigure } from '../components/Gnome.jsx'
import { Rich, Tex } from '../components/MathText.jsx'
import Schem, { Symbols } from '../components/elektronika/Schem.jsx'
import { FigPlot, TransistorTree, EbersMoll, HybridPi, MosSmallSignal, OpAmp } from '../components/elektronika/Figures.jsx'

// Silnik działów z elektroniki (teoria / pytania / zadania / ściąga). Dane działu przychodzą
// w obiekcie `data` (kontekst D): THEORY, QUIZ, TASKS, CHEAT, fmt, teksty i ewentualne dodatkowe strony.
// Domyślny eksport: Podstawy elektroniki › Diody i tranzystory (zaliczenie z wykładu).

const D = createContext(null)
const useD = () => useContext(D)

const loadP = (key) => {
  try {
    return { tasks: {}, quizBest: 0, read: {}, ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    return { tasks: {}, quizBest: 0, read: {} }
  }
}

// Tryb Idioty (w kodzie: tele) – jeden przełącznik dla obu działów elektroniki, zapamiętany w przeglądarce.
const TELE_KEY = 'elektronika-teletubis'
const loadTele = () => {
  try {
    return localStorage.getItem(TELE_KEY) === '1'
  } catch {
    return false
  }
}

function TeleSwitch({ on, toggle }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="tele-switch" onClick={toggle}>
      <Kropek size={36} />
      <span className="knob" aria-hidden="true" />
      <span><b>Tryb Idioty</b> <span className="small muted">{on ? 'włączony: wszystko na wodzie' : 'nic nie rozumiesz? Włącz!'}</span></span>
    </button>
  )
}

/** Przypominajka „na wodzie” przy pytaniu lub zadaniu (tylko w trybie Idioty). */
function TeleHint({ item }) {
  const { tele } = useD()
  const text = tele && shortFor(item)
  if (!text) return null
  return (
    <details className="tele-hint">
      <summary>💧 Przypomnij mi to na wodzie</summary>
      <Rich>{text}</Rich>
    </details>
  )
}

const TABS = [
  ['', 'Start'],
  ['teoria', 'Teoria'],
  ['pytania', 'Pytania'],
  ['zadania', 'Zadania'],
  ['sciaga', 'Ściąga'],
]

// ---------------------------------------------------------------------------
// Teoria – renderer bloków
// ---------------------------------------------------------------------------
export function Block({ b }) {
  if (b.h) return <h3 className="th-h">{b.h}</h3>
  if (b.p) return <p><Rich>{b.p}</Rich></p>
  if (b.eq) {
    return (
      <div className="eq">
        <div className="eq-body"><Tex display>{b.eq}</Tex></div>
        {b.note && <div className="eq-note"><Rich>{b.note}</Rich></div>}
      </div>
    )
  }
  if (b.list) {
    return (
      <ul className="th-list">
        {b.list.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}
      </ul>
    )
  }
  if (b.table) {
    return (
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr>{b.table.head.map((h) => <th key={h}><Rich>{h}</Rich></th>)}</tr></thead>
          <tbody>
            {b.table.rows.map((row, i) => (
              <tr key={i}>{row.map((c, j) => <td key={j}><Rich>{c}</Rich></td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  if (b.plot) return <FigPlot name={b.plot} />
  if (b.schem) return <figure className="fig"><Schem {...b.schem} /></figure>
  if (b.symbols) return <Symbols which={b.symbols} />
  if (b.tree) return <TransistorTree />
  if (b.em) return <EbersMoll />
  if (b.hybrid) return <HybridPi />
  if (b.mosss) return <MosSmallSignal />
  if (b.opamp) return <OpAmp which={b.opamp} />
  if (b.water) return <Water which={b.water} />
  if (b.ask) {
    return (
      <details className="tele-hint">
        <summary>Sprawdź się: <Rich>{b.ask[0]}</Rich></summary>
        <Rich>{b.ask[1]}</Rich>
      </details>
    )
  }
  if (b.trap) return <div className="trap"><b>Uwaga! </b><Rich>{b.trap}</Rich></div>
  if (b.zal) return <div className="zal"><span className="zal-tag">na zaliczenie</span> <Rich>{b.zal}</Rich></div>
  if (b.flow) {
    return (
      <ol className="flow">
        {b.flow.map(([t, d], i) => (
          <li key={i}>
            <span className="flow-n">{i + 1}</span>
            <div><b><Rich>{t}</Rich></b><div className="small"><Rich>{d}</Rich></div></div>
          </li>
        ))}
      </ol>
    )
  }
  if (b.ex) {
    return (
      <div className="example card">
        <div className="card-title">Przykład</div>
        <h4 className="ex-title"><Rich>{b.ex.title}</Rich></h4>
        {b.ex.schem && <div className="ex-schem"><Schem {...b.ex.schem} /></div>}
        {b.ex.lines.map((l, i) =>
          l.eq ? (
            <div key={i} className="eq"><div className="eq-body"><Tex display>{l.eq}</Tex></div></div>
          ) : (
            <p key={i}><Rich>{l.s}</Rich></p>
          ),
        )}
      </div>
    )
  }
  return null
}

function TheoryList({ go, prog }) {
  const { THEORY, theoryIntro, tele } = useD()
  return (
    <div>
      <h2 className="section-title">Teoria</h2>
      <p className="muted center">{theoryIntro}</p>
      <div className="grid">
        {THEORY.map((c, k) => (
          <button key={c.id} className={'card task-card' + (prog.read[c.id] ? ' solved' : '') + (c.star ? ' starred' : '')} onClick={() => go('teoria', c.id)}>
            <div className="task-top">
              <span className="pill">{k + 1}</span>
              {c.star && <span className="tag zal-t">ZAL!</span>}
              {prog.read[c.id] && <span className="tag ok">przeczytane ✓</span>}
            </div>
            <h3>{c.title}</h3>
            <p className="small muted"><Rich>{(tele && TELE[c.id]?.gnome) || c.gnome}</Rich></p>
          </button>
        ))}
      </div>
    </div>
  )
}

function Chapter({ ch, go, markRead }) {
  const { THEORY, tele } = useD()
  const easy = tele && TELE[ch.id]
  const k = THEORY.indexOf(ch)
  const prev = THEORY[k - 1]
  const next = THEORY[k + 1]
  return (
    <div className="chapter">
      <div className="player-head">
        <button className="btn ghost" onClick={() => go('teoria')}>← Rozdziały</button>
        <h2>{k + 1}. {ch.title}</h2>
      </div>
      {easy ? (
        <>
          <div className="card chapter-body tele-body">
            <Gnome text={easy.gnome} mood="happy" compact Figure={Kropek} name="Kropek" />
            <details className="tele-hint">
              <summary>💧 Słowniczek: co jest czym w wodzie</summary>
              <Block b={DICT} />
            </details>
            {easy.blocks.map((b, i) => <Block key={i} b={b} />)}
          </div>
          <details className="card chapter-body tele-more">
            <summary>Teraz to samo fachowo (tak trzeba napisać na zaliczeniu)</summary>
            {ch.blocks.map((b, i) => <Block key={i} b={b} />)}
          </details>
        </>
      ) : (
        <div className="card chapter-body">
          <Gnome text={ch.gnome} mood={ch.star ? 'warn' : 'talk'} compact />
          {ch.blocks.map((b, i) => <Block key={i} b={b} />)}
        </div>
      )}
      <div className="nav">
        {prev ? <button className="btn" onClick={() => go('teoria', prev.id)}>← {prev.short}</button> : <span />}
        <button
          className="btn primary"
          onClick={() => {
            markRead(ch.id)
            go(next ? 'teoria' : 'pytania', next?.id)
          }}
        >
          {next ? `Rozumiem → ${next.short}` : 'Rozumiem → sprawdź się w pytaniach'}
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Pytania (quiz)
// ---------------------------------------------------------------------------
const shuffle = (arr, seed) => {
  const a = arr.slice()
  let s = seed
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function Quiz({ prog, save }) {
  const { QUIZ, quizModes = [], quizIntro } = useD()
  const [mode, setMode] = useState(null)
  const [seed, setSeed] = useState(1)
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)

  const list = useMemo(() => {
    const m = quizModes.find((x) => x.id === mode)
    const base = m ? QUIZ.filter(m.f) : QUIZ
    return shuffle(base, seed).map((q, k) => {
      const order = shuffle(q.opts.map((_, j) => j), seed * 31 + k)
      return { ...q, order }
    })
  }, [mode, seed, QUIZ, quizModes])

  if (!mode) {
    return (
      <div>
        <h2 className="section-title">Pytania z teorii</h2>
        <div className="card quiz-start">
          <Gnome text={quizIntro(QUIZ)} mood="happy" compact />
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => setMode('all')}>Wszystkie pytania ({QUIZ.length})</button>
            {quizModes.map((m) => (
              <button key={m.id} className="btn big" onClick={() => setMode(m.id)}>{m.label} ({QUIZ.filter(m.f).length})</button>
            ))}
          </div>
          {prog.quizBest > 0 && <p className="small muted">Najlepszy wynik (wszystkie pytania): {prog.quizBest}/{QUIZ.length}</p>}
        </div>
      </div>
    )
  }

  const restart = (m = mode) => {
    setMode(m)
    setSeed((s) => s + 1)
    setI(0)
    setPick(null)
    setScore(0)
  }

  if (i >= list.length) {
    const pct = Math.round((score / list.length) * 100)
    return (
      <div>
        <h2 className="section-title">Wynik</h2>
        <div className="card quiz-start">
          <Gnome
            text={pct >= 80 ? `Brawo! ${score}/${list.length} (${pct}%). Z takim wynikiem teoria na zaliczeniu Ci niestraszna!` : pct >= 50 ? `${score}/${list.length} (${pct}%) – nieźle, ale przejrzyj jeszcze teorię i spróbuj ponownie.` : `${score}/${list.length} (${pct}%). Nie martw się – wróć do teorii i spróbuj jeszcze raz.`}
            mood={pct >= 80 ? 'happy' : pct >= 50 ? 'talk' : 'warn'}
            compact
          />
          <div className="hero-btns">
            <button className="btn primary" onClick={() => restart()}>Jeszcze raz (nowa kolejność)</button>
            <button className="btn" onClick={() => setMode(null)}>Zmień zestaw</button>
          </div>
        </div>
      </div>
    )
  }

  const q = list[i]
  const answered = pick !== null
  const choose = (j) => {
    if (answered) return
    setPick(j)
    if (j === q.a) setScore((s) => s + 1)
  }
  const nextQ = () => {
    const last = i + 1 >= list.length
    if (last && mode === 'all') {
      const final = score
      if (final > prog.quizBest) save({ ...prog, quizBest: final })
    }
    setI(i + 1)
    setPick(null)
  }

  return (
    <div className="quiz">
      <div className="player-head">
        <button className="btn ghost" onClick={() => setMode(null)}>← Zestawy</button>
        <span className="tag">Pytanie {i + 1}/{list.length}</span>
        <span className="tag ok">Dobrze: {score}</span>
        {q.zal && <span className="tag zal-t">na zaliczenie</span>}
      </div>
      <div className="progress"><div style={{ width: `${(i / list.length) * 100}%` }} /></div>
      <div className="card">
        <div className="card-title">{q.topic}</div>
        <h3 className="q-text"><Rich>{q.q}</Rich></h3>
        <TeleHint key={i} item={q} />
        <div className="opts">
          {q.order.map((j, n) => {
            const cls = !answered ? '' : j === q.a ? ' right' : j === pick ? ' wrong' : ' dim'
            return (
              <button key={j} className={'opt' + cls} onClick={() => choose(j)} disabled={answered && j !== q.a && j !== pick}>
                <span className="opt-l">{'ABCD'[n]}</span>
                <span><Rich>{q.opts[j]}</Rich></span>
              </button>
            )
          })}
        </div>
        {answered && (
          <div className="q-why">
            <Gnome text={(pick === q.a ? 'Dobrze! ' : 'Niestety nie. ') + q.why} mood={pick === q.a ? 'happy' : 'warn'} compact speed={8} />
            <div className="nav">
              <span />
              <button className="btn primary" onClick={nextQ}>{i + 1 < list.length ? 'Następne pytanie →' : 'Zobacz wynik'}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Zadania obliczeniowe
// ---------------------------------------------------------------------------
const parseNum = (s) => {
  const v = String(s).trim().replace(/\s+/g, '').replace('−', '-').replace(',', '.')
  if (v === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(v)) return null
  return parseFloat(v)
}

function checkField(f, val) {
  if (f.choice) {
    if (!val) return { st: 'empty' }
    return val === f.ans ? { st: 'ok' } : { st: 'bad', msg: 'To nie ten stan – sprawdź warunki jeszcze raz.' }
  }
  const x = parseNum(val)
  if (val === '' || val === undefined) return { st: 'empty' }
  if (x === null) return { st: 'parse', msg: 'Wpisz samą liczbę, np. 2,15 (jednostka jest obok).' }
  const tol = Math.max(Math.abs(f.ans) * (f.tol ?? 0.02), f.abs ?? 0.011)
  if (Math.abs(x - f.ans) <= tol) return { st: 'ok' }
  for (const tr of f.traps || []) {
    if (Math.abs(x - tr.v) <= Math.max(Math.abs(tr.v) * 0.02, 0.011)) return { st: 'bad', msg: tr.msg }
  }
  if (f.ans !== 0) {
    if (Math.abs(-x - f.ans) <= tol) return { st: 'bad', msg: 'Moduł się zgadza, ale znak jest zły.' }
    for (const m of [1000, 0.001, 1e6, 1e-6]) {
      if (Math.abs(x / m - f.ans) <= tol) return { st: 'bad', msg: `Wygląda na pomyłkę w jednostkach – wynik ma być w ${f.unit}.` }
    }
  }
  return { st: 'bad', msg: 'Jeszcze nie to. Spróbuj ponownie albo weź podpowiedź.' }
}

function TaskList({ go, prog }) {
  const { TASKS, tasksIntro } = useD()
  const groups = [...new Set(TASKS.map((x) => x.topic))]
  const done = TASKS.filter((x) => prog.tasks[x.id]).length
  return (
    <div>
      <h2 className="section-title">Zadania obliczeniowe</h2>
      <p className="muted center">
        {tasksIntro} Wpisujesz wynik, krasnal sprawdza, a w razie kłopotów pokazuje rozwiązanie krok po kroku. Rozwiązane: {done}/{TASKS.length}
      </p>
      {groups.map((g) => (
        <section key={g}>
          <h3 className="group-h">{g}</h3>
          <div className="grid">
            {TASKS.filter((x) => x.topic === g).map((x) => (
              <button key={x.id} className={'card task-card' + (prog.tasks[x.id] ? ' solved' : '')} onClick={() => go('zadania', x.id)}>
                <div className="task-top">
                  <span className="tag">{'★'.repeat(x.level)}{'☆'.repeat(3 - x.level)}</span>
                  {x.zal && <span className="tag zal-t">na zaliczenie</span>}
                  {prog.tasks[x.id] && <span className="tag ok">✓</span>}
                </div>
                <h3><Rich>{x.title}</Rich></h3>
                {x.schem && <div className="mini-circuit"><Schem {...x.schem} /></div>}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function TaskView({ task, go, prog, save }) {
  const { TASKS, fmt } = useD()
  const [vals, setVals] = useState({})
  const [res, setRes] = useState({})
  const [hint, setHint] = useState(0)
  const [shown, setShown] = useState(0)
  const [tries, setTries] = useState(0)

  const k = TASKS.indexOf(task)
  const next = TASKS[k + 1]
  const allOk = task.fields.every((f) => res[f.k]?.st === 'ok')

  const check = () => {
    const r = Object.fromEntries(task.fields.map((f) => [f.k, checkField(f, vals[f.k])]))
    setRes(r)
    setTries((t) => t + 1)
    if (task.fields.every((f) => r[f.k].st === 'ok') && !prog.tasks[task.id]) {
      save({ ...prog, tasks: { ...prog.tasks, [task.id]: true } })
    }
  }

  let gnome
  if (allOk) gnome = { text: 'Wszystko się zgadza! Świetna robota. Zerknij jeszcze na rozwiązanie krok po kroku – na kolokwium trzeba pokazać tok obliczeń, nie tylko wynik.', mood: 'happy' }
  else if (tries > 0) {
    const bad = task.fields.filter((f) => res[f.k] && res[f.k].st !== 'ok' && res[f.k].st !== 'empty')
    gnome = bad.length
      ? { text: bad.map((f) => `**${f.label}**: ${res[f.k].msg}`).join(' '), mood: 'warn' }
      : { text: 'Uzupełnij wszystkie pola i sprawdź jeszcze raz.', mood: 'think' }
  } else {
    gnome = { text: task.zal ? 'To zadanie jest dokładnie w stylu tego, co wykładowca zapowiedział. Licz na kartce, wpisz wyniki i kliknij „Sprawdź”.' : 'Policz na kartce, wpisz wyniki i kliknij „Sprawdź”. Jak utkniesz – weź podpowiedź.', mood: 'talk' }
  }

  return (
    <div>
      <div className="player-head">
        <button className="btn ghost" onClick={() => go('zadania')}>← Lista zadań</button>
        <h2><Rich>{task.title}</Rich></h2>
        <span className="tag">{'★'.repeat(task.level)}{'☆'.repeat(3 - task.level)}</span>
      </div>
      <div className="player-grid">
        <div className="card">
          {task.schem && <div className="task-schem"><Schem {...task.schem} /></div>}
          <div className="task-text"><p><Rich>{task.text}</Rich></p></div>
          <TeleHint item={task} />
          <div className="fields">
            {task.fields.map((f) => {
              const r = res[f.k]
              const cls = r ? r.st : ''
              return (
                <div key={f.k} className={'field ' + cls}>
                  <label><Rich>{f.label}</Rich>{f.unit ? ` [${f.unit}]` : ''}</label>
                  <div className="field-row">
                    {f.choice ? (
                      <select
                        value={vals[f.k] || ''}
                        onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })}
                      >
                        <option value="">– wybierz –</option>
                        {f.choice.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input
                        inputMode="decimal"
                        value={vals[f.k] || ''}
                        placeholder="liczba"
                        onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && check()}
                      />
                    )}
                    <span className="mark">{r?.st === 'ok' ? '✓' : r && r.st !== 'empty' ? '✗' : ''}</span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="nav">
            <button className="btn ghost small" disabled={hint >= task.hints.length} onClick={() => setHint(hint + 1)}>
              Podpowiedź ({hint}/{task.hints.length})
            </button>
            <button className="btn primary" onClick={check}>Sprawdź</button>
          </div>
          {hint > 0 && (
            <ul className="hints">
              {task.hints.slice(0, hint).map((h, i) => <li key={i}><Rich>{h}</Rich></li>)}
            </ul>
          )}
        </div>
        <div className="side">
          <div className="card">
            <Gnome text={gnome.text} mood={gnome.mood} compact speed={10} />
          </div>
          <div className="card">
            <div className="card-title">Rozwiązanie krok po kroku</div>
            {task.steps.slice(0, shown).map((s, i) => (
              <div key={i} className="sol-step formulas">
                <b><Rich>{s.t}</Rich></b>
                {s.eq?.map((e, j) => <div key={j} className="eq"><div className="eq-body"><Tex display>{e}</Tex></div></div>)}
                {s.s && <p className="small"><Rich>{s.s}</Rich></p>}
              </div>
            ))}
            {shown < task.steps.length ? (
              <button className="btn small" onClick={() => setShown(shown + 1)}>
                {shown === 0 ? 'Pokaż pierwszy krok' : 'Pokaż kolejny krok'} ({shown}/{task.steps.length})
              </button>
            ) : (
              <div className="result">
                <div className="eq">
                  {task.fields.map((f) => (
                    <div key={f.k}><Rich>{f.label}</Rich> = <b>{f.choice ? f.ans : fmt(f.ans, 4)}</b> {f.unit}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {next && <button className="btn" onClick={() => go('zadania', next.id)}>Następne zadanie: <Rich>{next.title}</Rich> →</button>}
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Ściąga i start
// ---------------------------------------------------------------------------
function Cheat() {
  const { CHEAT, cheatTitle } = useD()
  return (
    <div>
      <h2 className="section-title">{cheatTitle}</h2>
      <p className="muted center">Wszystkie wzory na jednej stronie. Dobre do powtórki tuż przed zaliczeniem.</p>
      <div className="cheat-cards">
        {CHEAT.map((g) => (
          <div key={g.title} className="card">
            <h3>{g.title}</h3>
            {g.items.map(([tex, note], i) => (
              <div key={i} className="cheat-row">
                <Tex display>{tex}</Tex>
                {note && <span className="small muted"><Rich>{note}</Rich></span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Home({ go, prog }) {
  const { THEORY, QUIZ, TASKS, EXAM } = DT
  const done = TASKS.filter((x) => prog.tasks[x.id]).length
  const read = THEORY.filter((c) => prog.read[c.id]).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Podstawy elektroniki · zaliczenie wykładu</div>
          <h1>Diody, tranzystory, wzmacniacze operacyjne</h1>
          <p>
            Zaliczenie to pytania z teorii i proste obliczenia. Tu masz wszystko z notatek z wykładu: diodę, tranzystor bipolarny, MOSFET (z kluczem MOS) i wzmacniacz operacyjny –
            z wykresami, schematami i zadaniami, które sprawdzają się same.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('teoria', THEORY[0].id)}>Zacznij od teorii ({read}/{THEORY.length})</button>
            <button className="btn big" onClick={() => go('pytania')}>Pytania ({QUIZ.length})</button>
            <button className="btn big" onClick={() => go('zadania')}>Zadania · {done}/{TASKS.length}</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Cześć, tu Omek! Przeczytałem Twoje notatki – spokojnie, rozczytałem wszystko 😉 Wykładowca zaznaczył, że MUSISZ umieć wymienić i ustalić stan pracy tranzystora. Od tego zacznijmy powtórkę!"
            mood="happy"
            size={110}
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Co trzeba umieć na zaliczenie</h2>
        <div className="exam-list">
          {EXAM.map((e, i) => (
            <button key={i} className={'card exam-item' + (e.src === 'wykładowca' ? ' must' : '')} onClick={() => go('teoria', e.ch)}>
              <span className="exam-n">{i + 1}</span>
              <span className="exam-t"><Rich>{e.t}</Rich></span>
              <span className={'tag ' + (e.src === 'wykładowca' ? 'zal-t' : '')}>{e.src}</span>
            </button>
          ))}
        </div>
        <p className="muted small center">„Wykładowca” – punkty zapisane w notatkach jako wymagania (str. 18 i dopisek „ZAL!”). Pozostałe to tematy z wykładu, które zwykle pojawiają się na kolokwiach.</p>
      </section>

      <section className="two">
        <div className="card">
          <h3>Plan nauki na 3 wieczory</h3>
          <ol className="small plan">
            <li><b>Wieczór 1:</b> teoria 1–3 (dioda, Zener, mały sygnał) + zadania z diodą.</li>
            <li><b>Wieczór 2:</b> teoria 4–6 (BJT, <b>stany pracy ★</b>, zastosowania) + zadania „Ustal stan pracy”.</li>
            <li><b>Wieczór 3:</b> MOSFET, potem wszystkie pytania aż do wyniku ≥ 80% i ściąga.</li>
          </ol>
        </div>
        <div className="card start-fig">
          <GnomeFigure size={64} mood="think" />
          <div>
            <h3>Najczęstsza pułapka</h3>
            <p className="small">
              Słowo <b>„nasycenie”</b> znaczy co innego w tranzystorze bipolarnym (klucz włączony, <Rich>{'$V_{CE} \\approx 0$'}</Rich>) i w MOSFET-cie
              (prąd stały, praca jak wzmacniacz). Na pytaniach testowych to ulubiony haczyk!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

/** Silnik działu: `data` – obiekt z treścią (patrz opis na górze pliku). */
export function ElektronikaSection({ data, page, id, go }) {
  const [prog, setProg] = useState(() => loadP(data.pkey))
  const save = (p) => {
    setProg(p)
    try {
      localStorage.setItem(data.pkey, JSON.stringify(p))
    } catch {
      /* brak pamięci – trudno */
    }
  }
  const [tele, setTele] = useState(loadTele)
  const toggleTele = () => {
    setTele(!tele)
    try {
      localStorage.setItem(TELE_KEY, tele ? '0' : '1')
    } catch {
      /* brak pamięci – trudno */
    }
  }
  const markRead = (cid) => !prog.read[cid] && save({ ...prog, read: { ...prog.read, [cid]: true } })
  const tabs = data.tabs ?? TABS
  const HomeView = data.Home
  const Extra = data.pages?.[page]
  const ch = data.THEORY.find((x) => x.id === id)
  const task = data.TASKS.find((x) => x.id === id)

  let body
  if (Extra) body = <Extra go={go} prog={prog} save={save} id={id} />
  else if (page === 'teoria' && ch) body = <Chapter key={id} ch={ch} go={go} markRead={markRead} />
  else if (page === 'teoria') body = <TheoryList go={go} prog={prog} />
  else if (page === 'pytania') body = <Quiz prog={prog} save={save} />
  else if (page === 'zadania' && task) body = <TaskView key={id} task={task} go={go} prog={prog} save={save} />
  else if (page === 'zadania') body = <TaskList go={go} prog={prog} />
  else if (page === 'sciaga') body = <Cheat />
  else body = <HomeView go={go} prog={prog} />

  const active = tabs.some(([p]) => p === page) ? page : ''
  return (
    <D.Provider value={{ ...data, tele }}>
      <nav className="subnav">
        {tabs.map(([p, label]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{label}</button>
        ))}
      </nav>
      <TeleSwitch on={tele} toggle={toggleTele} />
      {tele && !id && (page === '' || page === 'teoria') && <Ekipa />}
      {body}
    </D.Provider>
  )
}

const DT_DATA = {
  ...DT,
  pkey: 'elektronika-dt-v1',
  Home,
  theoryIntro: 'Wszystko z Twoich notatek z wykładu, uporządkowane i dopowiedziane. Rozdział z gwiazdką ★ jest na pewno na zaliczeniu.',
  tasksIntro: '„Proste obliczenia” w stylu kolokwium.',
  cheatTitle: 'Ściąga – diody i tranzystory',
  quizIntro: (Q) => `Mam ${Q.length} pytań jednokrotnego wyboru – takich jak na kolokwium. Po każdej odpowiedzi wyjaśnię, dlaczego tak jest. Możesz też przećwiczyć tylko ${Q.filter((q) => q.zal).length} pytań o tym, co wykładowca wskazał wprost.`,
  quizModes: [
    { id: 'zal', label: 'Tylko „na zaliczenie”', f: (q) => q.zal },
    { id: 'sob', label: 'Z sobotniego wykładu', f: (q) => q.sob },
  ],
}

export default function DiodyTranzystorySection(props) {
  return <ElektronikaSection data={DT_DATA} {...props} />
}
