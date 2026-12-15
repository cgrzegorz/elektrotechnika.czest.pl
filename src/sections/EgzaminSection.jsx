import { useEffect, useMemo, useRef, useState } from 'react'
import { TOPICS, topicById, EXAM_LEN, SECONDS_PER_Q, grade, fmt } from '../data/egzamin/topics.js'
import { QUESTIONS } from '../data/egzamin/questions.js'
import { CALC, calcById, toOptions, checkNum } from '../data/egzamin/calc.js'
import { CHAPTERS, chapterById } from '../data/egzamin/chapters.js'
import Gnome, { GnomeFigure } from '../components/Gnome.jsx'
import { Rich, Tex } from '../components/MathText.jsx'

// Dział: Elektrotechnika › Egzamin z wykładu (30 pytań × 1 minuta).

const PKEY = 'elektrotechnika-egzamin-v1'
const EMPTY = { read: {}, best: 0, history: [], wrong: {} }
const loadP = () => {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(PKEY)) }
  } catch {
    return EMPTY
  }
}

const TABS = [
  ['', 'Start'],
  ['nauka', 'Nauka'],
  ['trening', 'Trening'],
  ['egzamin', 'Egzamin próbny'],
  ['sciaga', 'Ściąga (żółte)'],
]

const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ---------------------------------------------------------------------------
// Budowanie pytań
// ---------------------------------------------------------------------------
function fromQuestion(q) {
  const order = shuffle(q.opts.map((_, j) => j))
  return { id: q.id, t: q.t, calc: false, must: q.must, q: q.q, opts: order.map((j) => q.opts[j]), a: order.indexOf(q.a), why: q.why }
}

function fromCalc(g, typed) {
  const task = g.gen()
  const base = { id: 'g:' + g.id, t: g.t, calc: true, title: g.title, q: task.q, why: task.sol }
  if (typed && task.kind === 'num') return { ...base, input: task }
  const { opts, a } = toOptions(task)
  const order = shuffle(opts.map((_, j) => j))
  return { ...base, opts: order.map((j) => opts[j]), a: order.indexOf(a) }
}

const itemFromId = (id, typed) => {
  if (id.startsWith('g:')) {
    const g = calcById(id.slice(2))
    return g ? fromCalc(g, typed) : null
  }
  const q = QUESTIONS.find((x) => x.id === id)
  return q ? fromQuestion(q) : null
}

function buildExam(typed) {
  const items = []
  for (const tp of TOPICS) {
    const th = shuffle(QUESTIONS.filter((q) => q.t === tp.id)).slice(0, tp.exam - tp.calc)
    const gens = shuffle(CALC.filter((g) => g.t === tp.id))
    const gc = Array.from({ length: tp.calc }, (_, i) => gens[i % gens.length])
    items.push(...th.map(fromQuestion), ...gc.map((g) => fromCalc(g, typed)))
  }
  return shuffle(items)
}

function buildTraining(sel, prog, typed) {
  if (sel === 'bledy') {
    return shuffle(Object.keys(prog.wrong).map((id) => itemFromId(id, typed)).filter(Boolean))
  }
  if (sel === 'must') return shuffle(QUESTIONS.filter((q) => q.must)).map(fromQuestion)
  if (sel === 'calc') return shuffle(CALC).map((g) => fromCalc(g, typed))
  const qs = QUESTIONS.filter((q) => sel === 'all' || q.t === sel).map(fromQuestion)
  const cs = CALC.filter((g) => sel === 'all' || g.t === sel).map((g) => fromCalc(g, typed))
  return shuffle([...qs, ...cs])
}

const isRight = (item, ans) => {
  if (ans === null || ans === undefined) return false
  if (item.input) return checkNum(item.input, ans)
  return ans === item.a
}

// ---------------------------------------------------------------------------
// Jedno pytanie (wspólne dla treningu i egzaminu)
// ---------------------------------------------------------------------------
function QuestionCard({ item, answer, setAnswer, locked, showResult, live = false }) {
  const [val, setVal] = useState('')
  const tp = topicById(item.t)
  return (
    <div className="card">
      <div className="card-title">
        {tp.short}{item.calc ? ' · mini-zadanie' : ''}{item.must ? ' · ' : ''}{item.must && <span className="must-dot">MUST</span>}
      </div>
      <h3 className="q-text"><Rich>{item.q}</Rich></h3>
      {item.input ? (
        <div className="field-row q-input">
          <input
            inputMode="decimal"
            value={locked ? (answer ?? '') : val}
            disabled={locked}
            placeholder="wynik"
            autoFocus
            onChange={(e) => {
              setVal(e.target.value)
              if (live) setAnswer(e.target.value.trim() ? e.target.value : null)
            }}
            onKeyDown={(e) => {
              if (live || e.key !== 'Enter' || !val.trim()) return
              e.preventDefault() // ten sam Enter nie może „kliknąć” przycisku „Następne”
              setAnswer(val)
            }}
          />
          <span className="unit">{item.input.unit}</span>
          {!locked && !live && <button className="btn primary" disabled={!val.trim()} onClick={() => setAnswer(val)}>Zatwierdź</button>}
          {showResult && (
            <span className={isRight(item, answer) ? 'ok-t' : 'bad-t'}>
              {isRight(item, answer) ? '✓' : `✗ poprawnie: ${fmt(item.input.ans, item.input.dec ?? 2)} ${item.input.unit}`}
            </span>
          )}
        </div>
      ) : (
        <div className="opts">
          {item.opts.map((o, j) => {
            let cls = ''
            if (showResult) cls = j === item.a ? ' right' : j === answer ? ' wrong' : ' dim'
            else if (j === answer) cls = ' picked'
            return (
              <button key={j} className={'opt' + cls} disabled={locked} onClick={() => setAnswer(j)}>
                <span className="opt-l">{'ABCD'[j]}</span>
                <span><Rich>{o}</Rich></span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Trening – bez limitu czasu, wyjaśnienie po każdym pytaniu
// ---------------------------------------------------------------------------
function Training({ sel, go, prog, save }) {
  const [typed, setTyped] = useState(false)
  const [seed, setSeed] = useState(0)
  const list = useMemo(() => (sel ? buildTraining(sel, prog, typed) : []), [sel, typed, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [ans, setAns] = useState(null)
  const [score, setScore] = useState(0)

  useEffect(() => {
    setI(0)
    setAns(null)
    setScore(0)
  }, [sel, typed, seed])

  if (!sel) {
    const nWrong = Object.keys(prog.wrong).length
    return (
      <div>
        <h2 className="section-title">Trening</h2>
        <p className="muted center">Bez zegara. Po każdej odpowiedzi od razu widzisz wyjaśnienie. Mini-zadania losują nowe liczby przy każdym podejściu.</p>
        <div className="grid">
          {TOPICS.map((t, k) => (
            <button key={t.id} className="card task-card" onClick={() => go('trening', t.id)}>
              <div className="task-top"><span className="pill">{k + 1}</span><span className="tag">{t.lecture}</span></div>
              <h3>{t.name}</h3>
              <p className="small muted">
                {QUESTIONS.filter((q) => q.t === t.id).length} pytań teoretycznych · {CALC.filter((g) => g.t === t.id).length} typów mini-zadań
              </p>
            </button>
          ))}
          <button className="card task-card must-card" onClick={() => go('trening', 'must')}>
            <div className="task-top"><span className="tag must-tag">MUST HAVE</span></div>
            <h3>Tylko „żółte”</h3>
            <p className="small muted">{QUESTIONS.filter((q) => q.must).length} pytań o rzeczy z żółtych ramek.</p>
          </button>
          <button className="card task-card" onClick={() => go('trening', 'calc')}>
            <div className="task-top"><span className="tag">obliczenia</span></div>
            <h3>Same mini-zadania</h3>
            <p className="small muted">Wszystkie {CALC.length} typów fragmentów zadań: gwiazda, trójkąt, sprzężenia, harmoniczne…</p>
          </button>
          <button className="card task-card" onClick={() => go('trening', 'all')}>
            <div className="task-top"><span className="tag">wszystko</span></div>
            <h3>Wszystkie pytania</h3>
            <p className="small muted">{QUESTIONS.length + CALC.length} pozycji, przemieszane.</p>
          </button>
          <button className="card task-card" disabled={!nWrong} onClick={() => go('trening', 'bledy')}>
            <div className="task-top"><span className="tag">{nWrong ? `${nWrong} do poprawy` : 'brak'}</span></div>
            <h3>Moje błędy</h3>
            <p className="small muted">Pytania, na które źle odpowiedziałeś (także w egzaminie próbnym). Znikają po poprawnej odpowiedzi.</p>
          </button>
        </div>
      </div>
    )
  }

  const title = sel === 'must' ? 'Tylko „żółte”' : sel === 'calc' ? 'Mini-zadania' : sel === 'all' ? 'Wszystko' : sel === 'bledy' ? 'Moje błędy' : topicById(sel)?.name

  if (!list.length) {
    return (
      <div className="card quiz-start">
        <Gnome text="Nie masz już żadnych błędów do poprawy. Brawo!" mood="happy" compact />
        <button className="btn" onClick={() => go('trening')}>← Wybierz zestaw</button>
      </div>
    )
  }

  if (i >= list.length) {
    const pct = Math.round((score / list.length) * 100)
    return (
      <div className="card quiz-start">
        <Gnome text={`${title}: ${score}/${list.length} (${pct}%). ${pct >= 80 ? 'Świetnie – ten dział masz opanowany!' : 'Przejrzyj jeszcze rozdział w Nauce i spróbuj ponownie – mini-zadania będą miały nowe liczby.'}`} mood={pct >= 80 ? 'happy' : 'talk'} compact />
        <div className="hero-btns">
          <button className="btn primary" onClick={() => setSeed((s) => s + 1)}>Jeszcze raz</button>
          <button className="btn" onClick={() => go('trening')}>Inny zestaw</button>
        </div>
      </div>
    )
  }

  const item = list[i]
  const answered = ans !== null
  const ok = answered && isRight(item, ans)
  const answer = (v) => {
    if (answered) return
    setAns(v)
    const right = isRight(item, v)
    if (right) setScore((s) => s + 1)
    const wrong = { ...prog.wrong }
    if (right) delete wrong[item.id]
    else wrong[item.id] = (wrong[item.id] || 0) + 1
    save({ ...prog, wrong })
  }

  return (
    <div className="quiz">
      <div className="player-head">
        <button className="btn ghost" onClick={() => go('trening')}>← Zestawy</button>
        <h2>{title}</h2>
        <span className="tag">{i + 1}/{list.length}</span>
        <span className="tag ok">Dobrze: {score}</span>
        <label className="small toggle">
          <input type="checkbox" checked={typed} onChange={(e) => setTyped(e.target.checked)} /> obliczenia: wpisuję wynik
        </label>
      </div>
      <div className="progress"><div style={{ width: `${(i / list.length) * 100}%` }} /></div>
      <QuestionCard key={item.id + i + seed} item={item} answer={ans} setAnswer={answer} locked={answered} showResult={answered} />
      {answered && (
        <div className="card q-why">
          <Gnome text={(ok ? 'Dobrze! ' : 'Niestety nie. ') + item.why} mood={ok ? 'happy' : 'warn'} compact speed={6} />
          <div className="nav">
            <span />
            <button className="btn primary" autoFocus onClick={() => { setI(i + 1); setAns(null) }}>
              {i + 1 < list.length ? 'Następne →' : 'Wynik'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Egzamin próbny – 30 pytań, 60 s na pytanie, bez powrotu
// ---------------------------------------------------------------------------
function Exam({ prog, save, go }) {
  const [typed, setTyped] = useState(false)
  const [list, setList] = useState(null)
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState([])
  const [pick, setPick] = useState(null)
  const [left, setLeft] = useState(SECONDS_PER_Q)
  const [done, setDone] = useState(false)
  const pickRef = useRef(null)
  pickRef.current = pick

  const start = () => {
    setList(buildExam(typed))
    setI(0)
    setAnswers([])
    setPick(null)
    setLeft(SECONDS_PER_Q)
    setDone(false)
  }

  const finish = (all, exam) => {
    setDone(true)
    const score = exam.filter((it, k) => isRight(it, all[k])).length
    const wrong = { ...prog.wrong }
    exam.forEach((it, k) => {
      if (isRight(it, all[k])) delete wrong[it.id]
      else wrong[it.id] = (wrong[it.id] || 0) + 1
    })
    save({
      ...prog,
      wrong,
      best: Math.max(prog.best, score),
      history: [...prog.history, { d: new Date().toISOString().slice(0, 16).replace('T', ' '), s: score }].slice(-20),
    })
  }

  const next = (value) => {
    const all = [...answers, value]
    setAnswers(all)
    setPick(null)
    setLeft(SECONDS_PER_Q)
    if (i + 1 >= list.length) finish(all, list)
    else setI(i + 1)
  }

  useEffect(() => {
    if (!list || done) return
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [list, done, i])

  useEffect(() => {
    if (list && !done && left <= 0) next(pickRef.current)
  }, [left]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!list) {
    return (
      <div>
        <h2 className="section-title">Egzamin próbny</h2>
        <div className="card quiz-start">
          <Gnome
            text={`Tak jak zapowiedziała dr Ewa: ${EXAM_LEN} pytań, na każde 1 minuta, razem 30 minut. Większość to test ABCD, a ok. 1/3 to mini-zadania – mały fragmencik zadania z ćwiczeń (gwiazda, trójkąt, sprzężenia, harmoniczne). Po 60 sekundach pytanie samo przechodzi dalej i nie da się do niego wrócić. Wyniki i wyjaśnienia zobaczysz na końcu.`}
            mood="talk"
            compact
          />
          <table className="tbl small">
            <thead><tr><th>Dział</th><th>Pytań</th><th>w tym obliczenia</th></tr></thead>
            <tbody>
              {TOPICS.map((t) => <tr key={t.id}><td>{t.name}</td><td>{t.exam}</td><td>{t.calc}</td></tr>)}
            </tbody>
          </table>
          <p className="small muted">Proporcje działów to moje założenie (wg liczby slajdów w „Powtórzeniu”) – prawdziwy egzamin może je rozłożyć inaczej.</p>
          <label className="small toggle">
            <input type="checkbox" checked={typed} onChange={(e) => setTyped(e.target.checked)} /> w mini-zadaniach wpisuję wynik zamiast wybierać ABCD (trudniej)
          </label>
          <div className="hero-btns">
            <button className="btn primary big" onClick={start}>Start – 30 minut ⏱</button>
          </div>
          {prog.history.length > 0 && (
            <p className="small muted">
              Najlepszy wynik: <b>{prog.best}/{EXAM_LEN}</b>. Ostatnie podejścia: {prog.history.slice(-5).map((h) => `${h.s}/${EXAM_LEN}`).join(', ')}
            </p>
          )}
        </div>
      </div>
    )
  }

  if (done) return <ExamResult list={list} answers={answers} again={start} go={go} />

  const item = list[i]
  const warn = left <= 10
  return (
    <div className="quiz">
      <div className="player-head">
        <span className="tag">Pytanie {i + 1}/{list.length}</span>
        <span className={'timer' + (warn ? ' warn' : '')}>⏱ {left} s</span>
        <span className="small muted">pozostało ok. {Math.ceil(((list.length - i - 1) * SECONDS_PER_Q + left) / 60)} min</span>
      </div>
      <div className="progress timebar"><div className={warn ? 'warn' : ''} style={{ width: `${(left / SECONDS_PER_Q) * 100}%` }} /></div>
      <QuestionCard key={i} item={item} answer={pick} setAnswer={(v) => setPick(v)} locked={false} showResult={false} live />
      <div className="nav">
        <span className="small muted">{pick === null ? 'Nie zaznaczono odpowiedzi' : item.input ? `Twój wynik: ${pick} ${item.input.unit}` : `Zaznaczono: ${'ABCD'[pick]}`}</span>
        <button className="btn primary" onClick={() => next(pick)}>{i + 1 < list.length ? 'Dalej →' : 'Zakończ egzamin'}</button>
      </div>
    </div>
  )
}

function ExamResult({ list, answers, again, go }) {
  const [open, setOpen] = useState(null)
  const res = list.map((it, k) => isRight(it, answers[k]))
  const score = res.filter(Boolean).length
  const pct = Math.round((score / list.length) * 100)
  const byTopic = TOPICS.map((t) => {
    const idx = list.map((it, k) => (it.t === t.id ? k : -1)).filter((k) => k >= 0)
    return { t, n: idx.length, ok: idx.filter((k) => res[k]).length }
  })
  const weak = byTopic.filter((x) => x.n && x.ok / x.n < 0.6)
  return (
    <div>
      <h2 className="section-title">Wynik egzaminu próbnego</h2>
      <div className="card quiz-start">
        <div className="score-big">{score}/{list.length} <span>({pct}%)</span></div>
        <p className="center small muted">Orientacyjnie (typowa skala 51/61/71/81/91%): <b>{grade(pct)}</b></p>
        <Gnome
          text={
            weak.length
              ? `Do powtórki: ${weak.map((x) => x.t.short).join(', ')}. Wejdź w Naukę do tych rozdziałów, potem w Trening → „Moje błędy”.`
              : pct >= 80
                ? 'Świetnie! Wszystkie działy powyżej 60%. Zrób jeszcze jedno podejście z wpisywaniem wyników.'
                : 'Żaden dział nie wypadł bardzo słabo, ale jest jeszcze zapas. Przejrzyj błędy poniżej.'
          }
          mood={pct >= 80 ? 'happy' : weak.length ? 'warn' : 'talk'}
          compact
        />
        <table className="tbl small">
          <thead><tr><th>Dział</th><th>Wynik</th></tr></thead>
          <tbody>
            {byTopic.filter((x) => x.n).map((x) => (
              <tr key={x.t.id} className={x.ok / x.n < 0.6 ? 'row-bad' : ''}>
                <td>{x.t.name}</td><td>{x.ok}/{x.n}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="hero-btns">
          <button className="btn primary" onClick={again}>Nowy egzamin (inne pytania)</button>
          <button className="btn" onClick={() => go('trening', 'bledy')}>Trenuj błędy</button>
        </div>
      </div>
      <h3 className="group-h">Przegląd odpowiedzi</h3>
      <div className="review">
        {list.map((it, k) => {
          const a = answers[k]
          const yours = a === null || a === undefined ? 'brak (koniec czasu)' : it.input ? `${a} ${it.input.unit}` : it.opts[a]
          const correct = it.input ? `${fmt(it.input.ans, it.input.dec ?? 2)} ${it.input.unit}` : it.opts[it.a]
          return (
            <div key={k} className={'card rev ' + (res[k] ? 'rev-ok' : 'rev-bad')}>
              <button className="rev-head" onClick={() => setOpen(open === k ? null : k)}>
                <span className="exam-n">{k + 1}</span>
                <span className="rev-q"><Rich>{it.q}</Rich></span>
                <span className={res[k] ? 'ok-t' : 'bad-t'}>{res[k] ? '✓' : '✗'}</span>
              </button>
              {(open === k || !res[k]) && (
                <div className="rev-body small">
                  {!res[k] && <div>Twoja odpowiedź: <Rich>{yours}</Rich></div>}
                  <div>Poprawna: <b><Rich>{correct}</Rich></b></div>
                  <div className="muted"><Rich>{it.why}</Rich></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Nauka
// ---------------------------------------------------------------------------
function Block({ b }) {
  if (b.h) return <h3 className="th-h"><Rich>{b.h}</Rich></h3>
  if (b.p) return <p><Rich>{b.p}</Rich></p>
  if (b.eq) {
    return (
      <div className="eq">
        <div className="eq-body"><Tex display>{b.eq}</Tex></div>
        {b.note && <div className="eq-note"><Rich>{b.note}</Rich></div>}
      </div>
    )
  }
  if (b.list) return <ul className="th-list">{b.list.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>
  if (b.table) {
    return (
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr>{b.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich>{c}</Rich></td>)}</tr>)}</tbody>
        </table>
      </div>
    )
  }
  if (b.must) return <div className="must"><span className="must-tag">MUSISZ UMIEĆ</span> <Rich>{b.must}</Rich></div>
  if (b.trap) return <div className="trap"><b>Pułapka! </b><Rich>{b.trap}</Rich></div>
  if (b.skip) return <div className="skip"><b>Tego nie liczysz: </b><Rich>{b.skip}</Rich></div>
  if (b.recipe) {
    return (
      <div className="recipe">
        <div className="card-title">⏱ Przepis na mini-zadanie w 1 minutę</div>
        <ol className="flow">
          {b.recipe.map(([t, d], i) => (
            <li key={i}><span className="flow-n">{i + 1}</span><div><b><Rich>{t}</Rich></b><div className="small"><Rich>{d}</Rich></div></div></li>
          ))}
        </ol>
      </div>
    )
  }
  return null
}

function ChapterList({ go, prog }) {
  return (
    <div>
      <h2 className="section-title">Nauka – rozdziały z wykładów</h2>
      <p className="muted center">Wszystko z prezentacji dr Ewy, ułożone po kolei. Żółte ramki „MUSISZ UMIEĆ” to rzeczy, z których najłatwiej zrobić pytanie testowe.</p>
      {TOPICS.map((t) => (
        <section key={t.id}>
          <h3 className="group-h">{t.name} <span className="small muted">· {t.lecture}</span></h3>
          <div className="grid">
            {CHAPTERS.filter((c) => c.t === t.id).map((c) => (
              <button key={c.id} className={'card task-card' + (prog.read[c.id] ? ' solved' : '')} onClick={() => go('nauka', c.id)}>
                <div className="task-top">
                  <span className="tag">{c.lecture}</span>
                  <span className="tag must-tag">{c.blocks.filter((b) => b.must).length} × MUST</span>
                  {prog.read[c.id] && <span className="tag ok">✓</span>}
                </div>
                <h3>{c.title}</h3>
                <p className="small muted">{c.intro}</p>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function Chapter({ ch, go, markRead }) {
  const k = CHAPTERS.indexOf(ch)
  const prev = CHAPTERS[k - 1]
  const next = CHAPTERS[k + 1]
  const nq = QUESTIONS.filter((q) => q.t === ch.t).length + CALC.filter((g) => g.t === ch.t).length
  return (
    <div className="chapter">
      <div className="player-head">
        <button className="btn ghost" onClick={() => go('nauka')}>← Rozdziały</button>
        <h2>{ch.title}</h2>
        <span className="tag">{ch.lecture}</span>
      </div>
      <div className="card chapter-body">
        <Gnome text={ch.intro} mood="talk" compact />
        {ch.blocks.map((b, i) => <Block key={i} b={b} />)}
      </div>
      <div className="nav">
        {prev ? <button className="btn" onClick={() => go('nauka', prev.id)}>← {prev.short}</button> : <span />}
        <button className="btn" onClick={() => { markRead(ch.id); go('trening', ch.t) }}>Sprawdź się z tego działu ({nq})</button>
        <button className="btn primary" onClick={() => { markRead(ch.id); go(next ? 'nauka' : 'egzamin', next?.id) }}>
          {next ? `Rozumiem → ${next.short}` : 'Rozumiem → egzamin próbny'}
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Ściąga – wszystkie żółte ramki w jednym miejscu
// ---------------------------------------------------------------------------
function Cheat({ go }) {
  return (
    <div>
      <h2 className="section-title">Ściąga – wszystkie „żółte” w jednym miejscu</h2>
      <p className="muted center">Do przeczytania tuż przed egzaminem. Kliknij nagłówek, żeby przejść do pełnego rozdziału.</p>
      <div className="cheat-cards">
        {CHAPTERS.map((c) => (
          <div key={c.id} className="card">
            <h3><button className="linklike" onClick={() => go('nauka', c.id)}>{c.title}</button></h3>
            {c.blocks.filter((b) => b.must).map((b, i) => (
              <div key={i} className="must slim"><Rich>{b.must}</Rich></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
function Home({ go, prog }) {
  const read = CHAPTERS.filter((c) => prog.read[c.id]).length
  const nMust = QUESTIONS.filter((q) => q.must).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Elektrotechnika · egzamin z wykładu · dr inż. Ewa Łada-Tondyra</div>
          <h1>30 pytań × 1 minuta</h1>
          <p>
            Test wielokrotnego wyboru i kilka mini-zadań – <b>mały fragmencik</b> zadania (np. jedna harmoniczna, jeden prąd fazy, jedna indukcyjność zastępcza), bo na każde pytanie jest tylko minuta.
            Tutaj masz całą teorię z prezentacji, {QUESTIONS.length} pytań testowych i {CALC.length} typów losowanych mini-zadań.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('nauka', CHAPTERS[0].id)}>Nauka ({read}/{CHAPTERS.length})</button>
            <button className="btn big" onClick={() => go('trening')}>Trening</button>
            <button className="btn big" onClick={() => go('egzamin')}>Egzamin próbny ⏱</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Cześć, tu Omek! Przejrzałem wszystkie prezentacje z wykładów. Całek nie liczymy – na egzaminie liczą się definicje, wzory i szybkie rachunki. Zacznij od Nauki, potem Trening, a na koniec egzamin na czas!"
            mood="happy"
            size={110}
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Zakres egzaminu – co było na wykładach</h2>
        <div className="exam-list">
          {TOPICS.map((t, i) => (
            <button key={t.id} className="card exam-item" onClick={() => go('nauka', CHAPTERS.find((c) => c.t === t.id).id)}>
              <span className="exam-n">{i + 1}</span>
              <span className="exam-t"><b>{t.name}</b><br /><span className="small muted">{t.lecture} · na ćwiczeniach: {t.id === 'osm' ? 'sprzężenia magnetyczne' : t.id === 'tf' ? 'gwiazda, trójkąt' : t.id === 'odk' ? 'harmoniczne' : 'tylko teoria'}</span></span>
              <span className="tag">{t.exam} pyt. w egz. próbnym</span>
            </button>
          ))}
        </div>
      </section>

      <section className="two">
        <div className="card">
          <h3>Żółte = MUST HAVE</h3>
          <p className="small">
            Dr Ewa mówiła, że w prezentacji ważne rzeczy są zaznaczone na żółto. <b>W plikach PDF, które mamy, żółtych zaznaczeń nie ma</b> – sprawdziłem każdą stronę (pewnie były tylko w wersji pokazywanej na wykładzie).
            Dlatego żółte ramki „MUSISZ UMIEĆ” to mój wybór: definicje i wzory, które powtarzają się w „Powtórzeniu” i z których najłatwiej zrobić pytanie testowe. Jest ich {CHAPTERS.reduce((s, c) => s + c.blocks.filter((b) => b.must).length, 0)}, a pytań o nie – {nMust}.
          </p>
          <button className="btn small" onClick={() => go('sciaga')}>Zobacz wszystkie żółte →</button>
        </div>
        <div className="card start-fig">
          <GnomeFigure size={64} mood="think" />
          <div>
            <h3>Czego NIE ma na egzaminie</h3>
            <p className="small">
              <b>Całek</b> (współczynniki Fouriera, wyprowadzenie wzoru Parsevala) – z ćwiczeń znacie tylko zadania z gwiazdy, trójkąta, sprzężeń magnetycznych i harmonicznych.
              Z całek zapamiętaj tylko, że <Rich>{'$A_0$'}</Rich> to wartość średnia (składowa stała).
            </p>
          </div>
        </div>
      </section>

      <section className="two">
        <div className="card">
          <h3>Plan na 3 wieczory</h3>
          <ol className="small plan">
            <li><b>Wieczór 1:</b> Nauka 1–5 (sprzężenia + trójfazowe), po każdym rozdziale „Sprawdź się”.</li>
            <li><b>Wieczór 2:</b> Nauka 6–10 (pomiary, składowe, harmoniczne), Trening „Same mini-zadania”.</li>
            <li><b>Wieczór 3:</b> 2–3 egzaminy próbne, po każdym „Moje błędy”, na koniec ściąga.</li>
          </ol>
        </div>
        <div className="card">
          <h3>Strategia na 1 minutę</h3>
          <ul className="small plan">
            <li>Pytanie teoretyczne – 15 s. Oszczędzony czas nie przechodzi na następne, ale nie stresuj się.</li>
            <li>Mini-zadanie – od razu wypisz wzór (jest w „przepisie” w każdym rozdziale), podstaw, licz.</li>
            <li>Uważaj na <b>amplitudę vs wartość skuteczną</b> (÷√2), <b>mH → H</b>, <b>×3 vs ×√3</b>.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default function EgzaminSection({ page, id, go }) {
  const [prog, setProg] = useState(loadP)
  const save = (p) => {
    setProg(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak pamięci – trudno */
    }
  }
  const markRead = (cid) => !prog.read[cid] && save({ ...prog, read: { ...prog.read, [cid]: true } })

  let body
  if (page === 'nauka' && chapterById(id)) body = <Chapter key={id} ch={chapterById(id)} go={go} markRead={markRead} />
  else if (page === 'nauka') body = <ChapterList go={go} prog={prog} />
  else if (page === 'trening') body = <Training key={id || 'menu'} sel={id} go={go} prog={prog} save={save} />
  else if (page === 'egzamin') body = <Exam prog={prog} save={save} go={go} />
  else if (page === 'sciaga') body = <Cheat go={go} />
  else body = <Home go={go} prog={prog} />

  const active = TABS.some(([p]) => p === page) ? page : ''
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
