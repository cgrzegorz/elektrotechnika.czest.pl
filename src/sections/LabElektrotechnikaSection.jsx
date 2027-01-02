import { useEffect, useRef, useState } from 'react'
import { LABS, TOPICS, SHEETS, topicById, sheetById } from '../data/labelektro/kolokwium.js'
import LabFig from '../components/labelektro/LabFig.jsx'
import Play from '../components/labelektro/Play.jsx'
import Kropek from '../components/elektronika/Kropek.jsx'
import Gnome, { GnomeFigure } from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/labelektro.js'
import { Rich, Tex } from '../components/MathText.jsx'
import { Block, TeleSwitch } from './DiodyTranzystorySection.jsx'
import { loadTele, saveTele } from '../lib/tele.js'

// Dział: Elektrotechnika › Laboratorium – kolokwium (Z1, Z5, Z6).
// Na kolokwium prowadzący podaje pytanie i daje 5 minut, potem następne pytanie i znowu 5 minut.
// Dlatego oprócz nauki są „kartki na 5 minut” (dokładnie to, co zdążysz napisać) i próba na czas.

const PKEY = 'elektrotechnika-lab-v1'
const loadP = () => {
  try {
    return { read: {}, best: {}, ...JSON.parse(localStorage.getItem(PKEY)) }
  } catch {
    return { read: {}, best: {} }
  }
}

const TABS = [
  ['', 'Start'],
  ['nauka', 'Nauka'],
  ['kartki', 'Kartki na 5 minut'],
  ['proba', 'Próba na czas'],
  ['test', 'Test'],
  ['sciaga', 'Ściąga'],
]
const PASS = 80
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const mins = (m) => mmss(Math.round(m * 60))

function B({ b }) {
  if (b.fig) return <LabFig name={b.fig} />
  if (b.play) return <Play which={b.play} />
  if (b.h) return <h3 className="th-h"><Rich>{b.h}</Rich></h3>
  return <Block b={b} />
}

// ---------------------------------------------------------------------------
// Kartka: dokładnie to, co ma się znaleźć na papierze
// ---------------------------------------------------------------------------
function Sheet({ s }) {
  return (
    <div className="le-sheet">
      <ol className="le-plan" aria-label="Plan na 5 minut">
        {s.plan.map(([a, b, t]) => (
          <li key={t} style={{ flexGrow: b - a }}><b>{mins(a)}–{mins(b)}</b> <Rich>{t}</Rich></li>
        ))}
      </ol>
      <div className="le-paper">
        <div className="le-figs">{s.draw.map((d) => <LabFig key={d} name={d} />)}</div>
        <div>
          <div className="le-eqs">{s.eq.map((e) => <Tex key={e} display>{e}</Tex>)}</div>
          <ul className="le-write">{s.write.map((w) => <li key={w}><Rich>{w}</Rich></li>)}</ul>
        </div>
      </div>
      <div className="must slim"><span className="must-tag">została minuta?</span> <Rich>{s.sos}</Rich></div>
    </div>
  )
}

function Best({ v }) {
  if (v === undefined) return <span className="tag">jeszcze nie pisane</span>
  return <span className={'tag ' + (v >= PASS ? 'ok' : 'warn')}>{v}%</span>
}

function Kartki({ id, go, prog }) {
  const [open, setOpen] = useState(() => (id ? { [id]: true } : {}))
  const [print, setPrint] = useState(false)
  const allOpen = SHEETS.every((s) => open[s.id])

  useEffect(() => {
    if (id) document.getElementById('kartka-' + id)?.scrollIntoView({ block: 'start' })
  }, [id])
  useEffect(() => {
    if (!print) return
    window.print()
    setPrint(false)
  }, [print])

  return (
    <div>
      <h2 className="section-title">Kartki na 5 minut</h2>
      <div className="card quiz-start le-noprint">
        <Gnome text="Każda kartka to **tyle, ile zdążysz napisać w 5 minut**, i ani słowa więcej. Przeczytaj pytanie, napisz z pamięci, dopiero potem odsłoń." mood="talk" compact />
        <div className="hero-btns">
          <button className="btn" onClick={() => setOpen(allOpen ? {} : Object.fromEntries(SHEETS.map((s) => [s.id, true])))}>
            {allOpen ? 'Zasłoń wszystkie' : 'Odsłoń wszystkie'}
          </button>
          <button className="btn" onClick={() => { setOpen(Object.fromEntries(SHEETS.map((s) => [s.id, true]))); setPrint(true) }}>Drukuj wszystkie</button>
        </div>
      </div>
      {LABS.map((l) => (
        <section key={l.id}>
          <h3 className="group-h">{l.name} – {l.title}</h3>
          {SHEETS.filter((s) => s.lab === l.id).map((s) => (
            <article key={s.id} id={'kartka-' + s.id} className="card le-card">
              <div className="task-top">
                <span className="tag">{topicById(s.topic).n}</span>
                <Best v={prog.best[s.id]} />
                <button className="btn ghost small le-noprint" onClick={() => go('nauka', s.topic)}>nauka →</button>
              </div>
              <h3 className="q-text">{s.q}</h3>
              {open[s.id] && <Sheet s={s} />}
              <button className={'btn small le-noprint' + (open[s.id] ? '' : ' primary')} aria-expanded={!!open[s.id]} onClick={() => setOpen({ ...open, [s.id]: !open[s.id] })}>
                {open[s.id] ? 'Zasłoń' : 'Pokaż kartkę'}
              </button>
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Nauka
// ---------------------------------------------------------------------------
function TopicList({ go, prog }) {
  return (
    <div>
      <h2 className="section-title">Nauka: 12 pytań z listy</h2>
      {LABS.map((l) => (
        <section key={l.id}>
          <h3 className="group-h">{l.name} – {l.title}</h3>
          <div className="grid">
            {TOPICS.filter((t) => t.lab === l.id).map((t) => (
              <button key={t.id} className={'card task-card' + (prog.read[t.id] ? ' solved' : '')} onClick={() => go('nauka', t.id)}>
                <div className="task-top">
                  <span className="pill">{t.n}</span>
                  {prog.read[t.id] && <span className="tag ok">przeczytane ✓</span>}
                </div>
                <h3>{t.title}</h3>
                <p className="small muted"><Rich>{t.one}</Rich></p>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function Topic({ t, tele, go, markRead }) {
  const k = TOPICS.indexOf(t)
  const prev = TOPICS[k - 1]
  const next = TOPICS[k + 1]
  const normal = t.blocks.map((b, i) => <B key={i} b={b} />)
  return (
    <div className="chapter">
      <div className="player-head">
        <button className="btn ghost" onClick={() => go('nauka')}>← Pytania</button>
        <h2>{t.n} {t.title}</h2>
      </div>
      <p className="muted"><b>Pytanie na kolokwium:</b> {t.q}</p>
      {tele ? (
        <>
          <div className="card chapter-body tele-body">
            <Gnome text={t.one} mood="happy" compact Figure={Kropek} name="Kropek" />
            {t.tele.map((b, i) => <B key={i} b={b} />)}
          </div>
          <details className="card chapter-body tele-more">
            <summary>Teraz to samo fachowo</summary>
            {normal}
          </details>
        </>
      ) : (
        <div className="card chapter-body">
          <Gnome text={t.one} mood="talk" compact />
          {normal}
        </div>
      )}
      <h3 className="group-h">Co napisać na kolokwium</h3>
      {SHEETS.filter((s) => s.topic === t.id).map((s) => (
        <details key={s.id} className="card le-card">
          <summary><b>{s.title}</b>: kartka na 5 minut</summary>
          <Sheet s={s} />
        </details>
      ))}
      <div className="nav">
        {prev ? <button className="btn" onClick={() => go('nauka', prev.id)}>← {prev.n}</button> : <span />}
        <button className="btn primary" onClick={() => { markRead(t.id); go(next ? 'nauka' : 'proba', next?.id) }}>
          {next ? `Rozumiem → ${next.n} ${next.title}` : 'Rozumiem → próba na czas'}
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Próba na czas: pytanie → 5 minut → następne pytanie
// ---------------------------------------------------------------------------
const mix = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Losuje kartki, najwyżej jedną z danego pytania z listy, dopóki pytań wystarcza. */
function drawSheets({ labs, count, weak }, best) {
  let pool = mix(SHEETS.filter((s) => labs.includes(s.lab)))
  if (weak) pool = pool.sort((a, b) => (best[a.id] ?? -1) - (best[b.id] ?? -1))
  const first = pool.filter((s, i) => pool.findIndex((x) => x.topic === s.topic) === i)
  const rest = pool.filter((s) => !first.includes(s))
  return [...first, ...rest].slice(0, count).map((s) => s.id)
}

function Run({ ids, secs, onEnd, onQuit }) {
  const [i, setI] = useState(0)
  const [left, setLeft] = useState(secs)
  const head = useRef(null)
  const done = useRef(onEnd)
  done.current = onEnd

  useEffect(() => {
    const end = Date.now() + secs * 1000
    setLeft(secs)
    head.current?.focus()
    const t = setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(l)
      if (l > 0) return
      clearInterval(t)
      if (i + 1 < ids.length) setI(i + 1)
      else done.current()
    }, 250)
    return () => clearInterval(t)
  }, [i, secs, ids])

  const s = sheetById(ids[i])
  const warn = left <= 60
  return (
    <div className="quiz">
      <div className="player-head">
        <span className="tag">Pytanie {i + 1}/{ids.length}</span>
        <span className={'timer' + (warn ? ' warn' : '')} role="timer">{mmss(left)}</span>
        <button className="btn ghost small" onClick={onQuit}>Przerwij</button>
      </div>
      <div className="progress timebar"><div className={warn ? 'warn' : ''} style={{ width: `${(left / secs) * 100}%` }} /></div>
      <div className="card le-run">
        <h2 ref={head} tabIndex={-1}>{s.q}</h2>
        <p className="muted">
          {warn ? 'Ostatnia minuta: dopisz wzór i podpisy na rysunku.' : 'Pisz na kartce. Po czasie następne pytanie włączy się samo, tak jak na kolokwium.'}
        </p>
        <div className="nav">
          <span />
          <button className="btn primary" onClick={() => (i + 1 < ids.length ? setI(i + 1) : onEnd())}>
            {i + 1 < ids.length ? 'Skończone, następne pytanie →' : 'Skończone, sprawdzam →'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Review({ ids, prog, save, again, go }) {
  const [tick, setTick] = useState({})
  const [saved, setSaved] = useState(null)
  const pct = (id) => {
    const p = sheetById(id).points
    return Math.round((p.filter((_, k) => tick[id + k]).length / p.length) * 100)
  }
  const total = Math.round(ids.reduce((a, id) => a + pct(id), 0) / ids.length)
  const finish = () => {
    save({ ...prog, best: { ...prog.best, ...Object.fromEntries(ids.map((id) => [id, pct(id)])) } })
    setSaved(total)
    window.scrollTo(0, 0)
  }
  if (saved !== null) {
    const bad = ids.filter((id) => pct(id) < PASS)
    return (
      <div className="card quiz-start">
        <div className="score-big">{saved}%</div>
        <Gnome text={bad.length ? 'Zapisane! Do powtórki zostało to, co niżej. Przeczytaj kartkę, odłóż ją i napisz jeszcze raz.' : 'Wszystko na co najmniej 80%. Tak pisz na kolokwium!'} mood={bad.length ? 'talk' : 'happy'} compact />
        <ul className="th-list">
          {bad.map((id) => <li key={id}><button className="linklike" onClick={() => go('kartki', id)}>{sheetById(id).title}</button> – {pct(id)}%</li>)}
        </ul>
        <div className="hero-btns"><button className="btn primary" onClick={again}>Nowa próba</button></div>
      </div>
    )
  }
  return (
    <div>
      <h2 className="section-title">Sprawdź swoją kartkę</h2>
      <p className="muted center">Porównaj z wzorem i zaznacz tylko to, co naprawdę masz na papierze.</p>
      {ids.map((id, n) => {
        const s = sheetById(id)
        return (
          <article key={id} className="card le-card">
            <div className="task-top"><span className="tag">Pytanie {n + 1}</span><span className="tag">{pct(id)}%</span></div>
            <h3 className="q-text">{s.q}</h3>
            <fieldset className="le-points">
              <legend>Mam na kartce:</legend>
              {s.points.map((p, k) => (
                <label key={p}>
                  <input type="checkbox" checked={!!tick[id + k]} onChange={(e) => setTick({ ...tick, [id + k]: e.target.checked })} />
                  <span><Rich>{p}</Rich></span>
                </label>
              ))}
            </fieldset>
            <Sheet s={s} />
          </article>
        )
      })}
      <div className="nav"><span /><button className="btn primary big" onClick={finish}>Zapisz wynik ({total}%)</button></div>
    </div>
  )
}

function Seg({ value, set, opts, label }) {
  return (
    <div className="le-opt">
      <b>{label}</b>
      <div className="tm-mode" role="group" aria-label={label}>
        {opts.map(([v, t]) => <button key={t} className={value === v ? 'on' : ''} aria-pressed={value === v} onClick={() => set(v)}>{t}</button>)}
      </div>
    </div>
  )
}

function Proba({ prog, save, go }) {
  const [phase, setPhase] = useState('setup')
  const [labs, setLabs] = useState(LABS.map((l) => l.id))
  const [count, setCount] = useState(3)
  const [secs, setSecs] = useState(300)
  const [weak, setWeak] = useState(false)
  const [ids, setIds] = useState([])
  const to = (p) => { setPhase(p); window.scrollTo(0, 0) }

  if (phase === 'run') return <Run ids={ids} secs={secs} onEnd={() => to('review')} onQuit={() => to('setup')} />
  if (phase === 'review') return <Review ids={ids} prog={prog} save={save} go={go} again={() => to('setup')} />

  const avail = SHEETS.filter((s) => labs.includes(s.lab)).length
  const n = Math.min(count, avail)
  const flip = (id) => setLabs(labs.includes(id) ? labs.filter((x) => x !== id) : [...labs, id])
  return (
    <div>
      <h2 className="section-title">Próba na czas</h2>
      <div className="card quiz-start">
        <Gnome text="Weź kartkę i długopis. Pokażę pytanie i włączę zegar. Po 5 minutach **samo wskoczy następne**, bez powrotu do poprzedniego. Na końcu sprawdzisz się z wzorem." mood="warn" compact />
        <div className="le-opt">
          <b>Zakres</b>
          <div className="tm-chips">
            {LABS.map((l) => <button key={l.id} className={'chip' + (labs.includes(l.id) ? ' on' : '')} aria-pressed={labs.includes(l.id)} onClick={() => flip(l.id)}>{l.name}</button>)}
          </div>
        </div>
        <Seg label="Ile pytań" value={count} set={setCount} opts={[[1, '1'], [2, '2'], [3, '3'], [4, '4'], [SHEETS.length, 'wszystkie']]} />
        <Seg label="Czas na pytanie" value={secs} set={setSecs} opts={[[300, '5 min (jak na kolokwium)'], [480, '8 min (rozgrzewka)']]} />
        <Seg label="Losowanie" value={weak} set={setWeak} opts={[[false, 'zwykłe'], [true, 'najsłabsze najpierw']]} />
        <div className="hero-btns">
          <button className="btn primary big" disabled={!n} onClick={() => { setIds(drawSheets({ labs, count: n, weak }, prog.best)); to('run') }}>
            {n ? `Start · ${n * (secs / 60)} min` : 'Wybierz zakres'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Ściąga i start
// ---------------------------------------------------------------------------
function Cheat() {
  return (
    <div>
      <h2 className="section-title">Ściąga: 12 pytań, po jednym zdaniu</h2>
      <p className="muted center">Na ostatnie 10 minut przed wejściem na salę.</p>
      <div className="cheat-cards">
        {LABS.map((l) => (
          <div key={l.id} className="card">
            <h3>{l.name} – {l.title}</h3>
            {TOPICS.filter((t) => t.lab === l.id).map((t) => (
              <div key={t.id} className="cheat-row">
                <b>{t.title}</b>
                <span><Rich>{t.one}</Rich></span>
              </div>
            ))}
          </div>
        ))}
        <div className="card">
          <h3>Nie pomyl tego</h3>
          <div className="cheat-row"><b>Thevenin / Norton</b><span>napięcie szeregowo / prąd równolegle</span></div>
          <div className="cheat-row"><b>Liczenie <Rich>R_w</Rich></b><span>źródło napięcia zwierasz, źródło prądu rozwierasz</span></div>
          <div className="cheat-row"><b>Start napięcia na wykresie</b><span>cewka ze szczytu, kondensator z dołka</span></div>
          <div className="cheat-row"><b>Wskaz w górę</b><span>szereg: <Rich>U_L</Rich>, równolegle: <Rich>I_C</Rich></span></div>
          <div className="cheat-row"><b>Zasilanie</b><span>Z5: sieć i autotransformator, Z6: generator</span></div>
          <div className="cheat-row"><b>Poniżej / powyżej rezonansu</b><span>pojemnościowy / indukcyjny</span></div>
        </div>
      </div>
    </div>
  )
}

function Home({ go, prog }) {
  const read = TOPICS.filter((t) => prog.read[t.id]).length
  const ok = SHEETS.filter((s) => prog.best[s.id] >= PASS).length
  const nextT = TOPICS.find((t) => !prog.read[t.id]) ?? TOPICS[0]
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Elektrotechnika · laboratorium · kolokwium</div>
          <h1>Jedno pytanie, 5 minut, następne</h1>
          <p>Zakres to ćwiczenia <b>Z1, Z5 i Z6</b>: 12 pytań z listy. Najpierw zrozum, potem naucz się kartki, na końcu napisz ją na czas.</p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('nauka', nextT.id)}>Nauka ({read}/{TOPICS.length})</button>
            <button className="btn big" onClick={() => go('kartki')}>Kartki na 5 minut ({SHEETS.length})</button>
            <button className="btn big" onClick={() => go('proba')}>Próba na czas ({ok}/{SHEETS.length} umiem)</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome text="W 5 minut nie napiszesz wszystkiego i nie musisz. **Najpierw rysunek z podpisami**, potem 3–5 krótkich zdań, na końcu wzór." mood="happy" size={110} />
        </div>
      </section>

      <section>
        <h2 className="section-title">Pytania na kolokwium</h2>
        {LABS.map((l) => (
          <div key={l.id}>
            <h3 className="group-h">{l.name} – {l.title}</h3>
            <div className="exam-list">
              {TOPICS.filter((t) => t.lab === l.id).map((t) => (
                <div key={t.id} className="card exam-item">
                  <span className="tag">{t.n}</span>
                  <button className="linklike exam-t" onClick={() => go('nauka', t.id)}>{t.q}</button>
                  {SHEETS.filter((s) => s.topic === t.id).map((s) => <Best key={s.id} v={prog.best[s.id]} />)}
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="muted small center">
          Pytania z ukośnikiem (cewka / kondensator, szeregowy / równoległy) mają po dwie kartki, stąd 16 kartek na 12 pytań.
          Czytaj uważnie, o który wariant chodzi.
        </p>
      </section>

      <section className="two">
        <div className="card">
          <h3>Jak się uczyć</h3>
          <ol className="small plan">
            <li><b>Zrozum:</b> przejdź Naukę. Jak nie wchodzi, włącz Tryb Idioty.</li>
            <li><b>Przepisz:</b> każdą kartkę raz z podglądem, raz bez.</li>
            <li><b>Zmierz czas:</b> próby po 3 pytania, potem „najsłabsze najpierw”, aż wszystko będzie na co najmniej 80%.</li>
          </ol>
        </div>
        <div className="card start-fig">
          <GnomeFigure size={64} mood="think" />
          <div>
            <h3>Pustka w głowie?</h3>
            <p className="small">Narysuj schemat i podpisz każdy element. Potem pisz podpisy pełnymi zdaniami: co to jest i po co. Na każdej kartce jest też wersja „została minuta?”.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function LabElektrotechnikaSection({ page, id, go }) {
  const [prog, setProg] = useState(loadP)
  const [tele, setTele] = useState(loadTele)
  const save = (p) => {
    setProg(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak pamięci – trudno */
    }
  }
  const markRead = (tid) => save({ ...prog, read: { ...prog.read, [tid]: true } })
  const topic = topicById(id)

  let body
  if (page === 'nauka' && topic) body = <Topic key={id} t={topic} tele={tele} go={go} markRead={markRead} />
  else if (page === 'nauka') body = <TopicList go={go} prog={prog} />
  else if (page === 'kartki') body = <Kartki key={id} id={id} go={go} prog={prog} />
  else if (page === 'proba') body = <Proba prog={prog} save={save} go={go} />
  else if (page === 'test') body = <AbcdTest test={TEST} />
  else if (page === 'sciaga') body = <Cheat />
  else body = <Home go={go} prog={prog} />

  const active = TABS.some(([p]) => p === page) ? page : ''
  return (
    <>
      <nav className="subnav">
        {TABS.map(([p, label]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{label}</button>
        ))}
      </nav>
      {(active === '' || active === 'nauka') && <TeleSwitch on={tele} toggle={() => { setTele(!tele); saveTele(!tele) }} />}
      {body}
    </>
  )
}
