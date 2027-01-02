import { createContext, useContext, useEffect, useState } from 'react'
import { TOPICS, QUESTIONS, LAST_YEAR, qById, qByZr } from '../data/metrologia/pytania.js'
import Gnome from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/metrologia.js'
import { Rich, Tex } from '../components/MathText.jsx'

// Dział: Metrologia › Zaliczenie wykładu (pytania opisowe, jak w zeszłym roku).
// Domyślnie krótka odpowiedź na egzamin; pełna (do zrozumienia tematu) pod przełącznikiem.

const PKEY = 'metrologia-v1'
const loadP = () => {
  try {
    return { known: {}, ...JSON.parse(localStorage.getItem(PKEY)) }
  } catch {
    return { known: {} }
  }
}

const TABS = [
  ['', 'Start'],
  ['pytania', 'Pytania'],
  ['zeszly-rok', 'Zeszły rok'],
  ['probny', 'Próbne zaliczenie'],
  ['fiszki', 'Fiszki'],
  ['test', 'Test'],
  ['wzory', 'Wzory'],
]

const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function SrcTag({ q }) {
  return (
    <>
      {q.zr && <span className="tag ok">zeszły rok · {q.zr.replace('-', ', pyt. ').replace('G', 'gr. ')}</span>}
      {q.src === 'wiedza' ? (
        <span className="tag warn" title="Tego tematu nie było na zdjęciach slajdów">spoza slajdów</span>
      ) : (
        <span className="tag">ze slajdów</span>
      )}
    </>
  )
}

const FullMode = createContext(false)

function Answer({ q }) {
  const full = useContext(FullMode)
  const { p, li, end, eqs } = full ? { p: q.full, eqs: q.eqs } : q.short
  return (
    <div className="tm-answer">
      {p && <p className="tm-text"><Rich>{p}</Rich></p>}
      {li && (
        <ul className="met-pts">
          {li.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}
        </ul>
      )}
      {end && <p className="tm-text"><Rich>{end}</Rich></p>}
      {eqs && (
        <div className="met-eqs">
          {eqs.map((e, i) => <Tex key={i} display tex={e} />)}
        </div>
      )}
      {full && q.note && <div className="trap"><b>Uwaga! </b><Rich>{q.note}</Rich></div>}
    </div>
  )
}

function QuestionCard({ q, open, toggle, known, setKnown }) {
  return (
    <article id={q.id} className={'card tm-q' + (known ? ' known' : '')}>
      <button className="tm-q-head" onClick={toggle} aria-expanded={open}>
        <span className="tm-num">{q.id}</span>
        <span className="tm-q-text">{q.q}</span>
        <span className="tm-chev" aria-hidden="true">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <>
          <div className="tm-q-tools">
            <SrcTag q={q} />
          </div>
          <Answer q={q} />
          {setKnown && (
            <div className="tm-q-foot">
              <button className={'btn small' + (known ? ' primary' : '')} onClick={() => setKnown(!known)}>
                {known ? 'Umiem ✓' : 'Oznacz: umiem'}
              </button>
            </div>
          )}
        </>
      )}
    </article>
  )
}

function QuestionList({ prog, save, id }) {
  const [topic, setTopic] = useState(() => (id ? 'all' : 'all'))
  const [open, setOpen] = useState(() => (id ? { [id]: true } : {}))
  const list = topic === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.t === topic)
  const allOpen = list.every((q) => open[q.id])
  const setAll = (v) => setOpen(Object.fromEntries(list.map((q) => [q.id, v])))
  const setKnown = (qid, v) => save({ ...prog, known: { ...prog.known, [qid]: v } })
  useEffect(() => {
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [id])

  return (
    <div>
      <h2 className="section-title">Pytania na zaliczenie</h2>
      <div className="card tm-toolbar">
        <div className="tm-chips">
          <button className={'chip' + (topic === 'all' ? ' on' : '')} onClick={() => setTopic('all')}>Wszystkie ({QUESTIONS.length})</button>
          {TOPICS.map((t) => (
            <button key={t.id} className={'chip' + (topic === t.id ? ' on' : '')} onClick={() => setTopic(t.id)}>
              {t.id}. {t.short} ({QUESTIONS.filter((q) => q.t === t.id).length})
            </button>
          ))}
        </div>
        <button className="btn small" onClick={() => setAll(!allOpen)}>{allOpen ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'}</button>
      </div>
      {TOPICS.filter((t) => topic === 'all' || t.id === topic).map((t) => (
        <section key={t.id}>
          <h3 className="group-h">{t.id}. {t.name}</h3>
          <div className="tm-qlist">
            {list.filter((q) => q.t === t.id).map((q) => (
              <QuestionCard
                key={q.id}
                q={q}
                open={!!open[q.id]}
                toggle={() => setOpen({ ...open, [q.id]: !open[q.id] })}
                known={!!prog.known[q.id]}
                setKnown={(v) => setKnown(q.id, v)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Zeszły rok – zestaw ze zdjęcia, z odpowiedziami
// ---------------------------------------------------------------------------
function LastYear({}) {
  const [open, setOpen] = useState({})
  return (
    <div>
      <h2 className="section-title">Zeszły rok – „{LAST_YEAR.title}”</h2>
      <div className="card">
        <Gnome
          text="Tak wyglądało zaliczenie rok temu: dwie grupy po 6 pytań opisowych. Kliknij pytanie, żeby zobaczyć odpowiedź. Pytania o moc i temperaturę nie miały slajdów w Twoich zdjęciach – są oznaczone „spoza slajdów”."
          mood="talk"
          compact
        />
      </div>
      <div className="met-ly">
        {LAST_YEAR.groups.map((g) => (
          <section key={g.name}>
            <h3 className="group-h">{g.name}</h3>
            <div className="tm-qlist">
              {g.items.map(([zr, text], i) => {
                const q = qByZr(zr)
                return (
                  <QuestionCard
                    key={zr}
                    q={{ ...q, id: String(i + 1), q: text }}
                    open={!!open[zr]}
                    toggle={() => setOpen({ ...open, [zr]: !open[zr] })}
                  />
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Próbne zaliczenie – 6 losowych pytań z różnych działów
// ---------------------------------------------------------------------------
const drawSet = () => {
  // po jednym pytaniu z 6 losowych działów, w kolejności działów (jak na kartce)
  const topics = shuffle(TOPICS.map((t) => t.id)).slice(0, 6).sort()
  return topics.map((t) => shuffle(QUESTIONS.filter((q) => q.t === t))[0].id)
}

function MockExam({}) {
  const [set, setSet] = useState(null)
  const [shown, setShown] = useState(false)
  if (!set) {
    return (
      <div>
        <h2 className="section-title">Próbne zaliczenie</h2>
        <div className="card quiz-start">
          <Gnome
            text="Losuję zestaw 6 pytań – po jednym z sześciu różnych działów, tak jak w zeszłym roku. Napisz odpowiedzi na kartce (ok. 5 minut na pytanie), a dopiero potem odkryj wzorcowe."
            mood="happy"
            compact
          />
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => { setSet(drawSet()); setShown(false) }}>Losuj zestaw</button>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div>
      <h2 className="section-title">Twój zestaw</h2>
      <div className="card tm-toolbar">
        <button className="btn small" onClick={() => { setSet(drawSet()); setShown(false) }}>Losuj nowy</button>
        <button className={'btn small' + (shown ? '' : ' primary')} onClick={() => setShown(!shown)}>{shown ? 'Ukryj odpowiedzi' : 'Pokaż odpowiedzi'}</button>
      </div>
      <div className="card">
        <ol className="met-sheet">
          {set.map((qid) => {
            const q = qById(qid)
            return (
              <li key={qid}>
                <b>{q.q}</b> <SrcTag q={q} />
                {shown && <Answer q={q} />}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Fiszki
// ---------------------------------------------------------------------------
function Flashcards({ prog, save }) {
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

  if (!deck) {
    const unknown = QUESTIONS.filter((q) => !prog.known[q.id]).map((q) => q.id)
    const ly = QUESTIONS.filter((q) => q.zr).map((q) => q.id)
    return (
      <div>
        <h2 className="section-title">Fiszki</h2>
        <div className="card quiz-start">
          <Gnome text="Przeczytaj pytanie i powiedz (albo napisz) odpowiedź – potem porównaj ze wzorcową i oceń się uczciwie." mood="happy" compact />
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => start(QUESTIONS.map((q) => q.id))}>Wszystkie ({QUESTIONS.length})</button>
            <button className="btn big" onClick={() => start(ly)}>Tylko z zeszłego roku ({ly.length})</button>
            <button className="btn big" disabled={!unknown.length} onClick={() => start(unknown)}>Jeszcze nieumiane ({unknown.length})</button>
          </div>
        </div>
      </div>
    )
  }

  if (i >= deck.length) {
    const ok = deck.length - miss.length
    return (
      <div>
        <h2 className="section-title">Koniec rundy</h2>
        <div className="card quiz-start">
          <Gnome text={miss.length ? `Umiesz ${ok} z ${deck.length}. Powtórzmy pozostałe ${miss.length}.` : `Wszystkie ${deck.length} – brawo!`} mood={miss.length ? 'talk' : 'happy'} compact />
          <div className="hero-btns">
            {miss.length > 0 && <button className="btn primary" onClick={() => start(miss)}>Powtórz nieumiane ({miss.length})</button>}
            <button className="btn" onClick={() => setDeck(null)}>Wybierz zestaw</button>
          </div>
        </div>
      </div>
    )
  }

  const q = qById(deck[i])
  const rate = (good) => {
    if (!good) setMiss([...miss, q.id])
    save({ ...prog, known: { ...prog.known, [q.id]: good } })
    setI(i + 1)
    setShown(false)
  }
  return (
    <div className="quiz">
      <div className="player-head">
        <button className="btn ghost" onClick={() => setDeck(null)}>← Zestawy</button>
        <span className="tag">Fiszka {i + 1}/{deck.length}</span>
      </div>
      <div className="progress"><div style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      <div className="card">
        <div className="card-title">{TOPICS.find((t) => t.id === q.t).short} · <SrcTag q={q} /></div>
        <h3 className="q-text">{q.q}</h3>
        {!shown ? (
          <div className="nav">
            <span className="muted small">Odpowiedz, potem sprawdź.</span>
            <button className="btn primary" onClick={() => setShown(true)}>Pokaż odpowiedź</button>
          </div>
        ) : (
          <>
            <Answer q={q} />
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

// ---------------------------------------------------------------------------
// Wzory
// ---------------------------------------------------------------------------
const FORMULAS = [
  ['Błędy', [
    ['\\Delta X = X - X_r', 'błąd bezwzględny'],
    ['\\delta = \\frac{\\Delta X}{X}\\cdot100\\%', 'błąd względny'],
    ['X_r = X \\pm \\varepsilon_{xg}', 'zapis wyniku z błędem granicznym'],
    ['\\Delta = \\pm\\frac{kl}{100}X_n', 'błąd graniczny miernika analogowego'],
    ['\\delta = kl_{\\%} + \\frac{\\Delta_d}{X}100\\%', 'miernik cyfrowy'],
    ['\\bar x = \\frac1n\\sum x_i,\\ \\ \\bar x\\pm\\sigma \\to 68{,}2\\%', 'seria pomiarów'],
  ]],
  ['Prąd i napięcie', [
    ['C_I = \\frac{I_n}{\\alpha_{max}},\\ I_x = \\alpha_x C_I', 'stała amperomierza'],
    ['R_b = \\frac{R_A}{n-1}', 'bocznik, n = I_we/I_A'],
    ['R_d = R_V(m-1)', 'rezystor dodatkowy woltomierza'],
    ['I = \\frac{\\Delta U_w}{R_w},\\ \\delta I = \\delta R_w + \\delta U', 'metoda pośrednia'],
    ['I_1 = \\frac{z_2}{z_1}I_2,\\ k_{In} = \\frac{I_{1n}}{I_{2n}}', 'przekładnik prądowy'],
    ['I = \\frac{I_m}{\\sqrt2},\\ I_{\\text{śr}} = \\frac{2}{\\pi}I_m,\\ k_k = \\frac{I}{I_{\\text{śr}}}', 'sinusoida'],
    ['S = \\frac{\\Delta U_{wy}}{\\Delta U_{we}}\\frac{U_{we}}{U_{wy}}', 'stabilizacja wzorca Zenera'],
  ]],
  ['Moc i energia', [
    ['\\Delta P_V = \\frac{U^2}{R_V},\\ \\Delta P_A = I^2R_A,\\ R_{gr} = \\sqrt{R_AR_V}', 'metoda techniczna DC'],
    ['P = P_1+P_2+P_3', '3 watomierze (4 przewody)'],
    ['P = P_1+P_2', 'Aron (3 przewody)'],
    ['Q = \\sqrt3 P_W,\\ \\ Q = \\sqrt3(P_1-P_2)', 'moc bierna 3f (symetria)'],
    ['M_n = kUI\\cos\\varphi = kP', 'licznik indukcyjny'],
    ['C = \\frac{3{,}6\\cdot10^6\\,n}{P\\,t}\\ [\\mathrm{obr/kWh}]', 'stała licznika'],
  ]],
  ['Mostki i przepływ', [
    ['R_x = R_p\\frac{R_3}{R_4}', 'Wheatstone, Thomson'],
    ['R_x = R_p\\frac{l_3}{l_4}', 'Kirchhoff'],
    ['L_x = \\frac{R_3}{R_4}L_w,\\ \\frac{L_x}{R_x} = \\frac{L_w}{R_w}', 'Maxwell'],
    ['L_x = R_wR_3C_4', 'Maxwell-Wien'],
    ['C_x = \\frac{R_4}{R_3}C_w', 'Wien'],
    ['Re = \\frac{WL}{\\upsilon}:\\ \\le2320\\ \\text{lam.},\\ >3000\\ \\text{burzl.}', 'liczba Reynoldsa'],
    ['R_t = R_0(1+\\alpha t)', 'termorezystor (Pt100)'],
  ]],
]

function Formulas() {
  return (
    <div>
      <h2 className="section-title">Najważniejsze wzory</h2>
      <div className="tm-cheat">
        {FORMULAS.map(([title, rows]) => (
          <div key={title} className="card met-fcard">
            <h3>{title}</h3>
            <div className="tbl-wrap">
              <table className="tbl">
                <tbody>
                  {rows.map(([tex, d]) => (
                    <tr key={tex}><td className="met-f"><Tex display tex={tex} /></td><td className="small"><Rich>{d}</Rich></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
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
  const known = QUESTIONS.filter((q) => prog.known[q.id]).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Metrologia · zaliczenie wykładu</div>
          <h1>Pytania opisowe z odpowiedziami</h1>
          <p>
            {QUESTIONS.length} pytań w stylu zeszłorocznego zaliczenia, ułożonych na podstawie slajdów z wykładów. Do każdego jest <b>krótka odpowiedź na egzamin</b> (kilka zdań i wzory, do napisania na kartce), a pełna wersja jest pod przełącznikiem, gdy chcesz lepiej zrozumieć temat.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('zeszly-rok')}>Zeszły rok (12 pytań)</button>
            <button className="btn big" onClick={() => go('pytania')}>Wszystkie pytania</button>
            <button className="btn big" onClick={() => go('probny')}>Próbne zaliczenie</button>
            <button className="btn big" onClick={() => go('fiszki')}>Fiszki · umiem {known}/{QUESTIONS.length}</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome text="Prowadzący zapowiedział pytania opisowe. Zacznij od zeszłorocznych – całkiem możliwe, że część się powtórzy!" mood="happy" size={110} />
        </div>
      </section>

      <section>
        <h2 className="section-title">Działy</h2>
        <div className="grid">
          {TOPICS.map((t) => {
            const qs = QUESTIONS.filter((q) => q.t === t.id)
            const k = qs.filter((q) => prog.known[q.id]).length
            return (
              <button key={t.id} className={'card task-card' + (k === qs.length ? ' solved' : '')} onClick={() => go('pytania', qs[0].id)}>
                <div className="task-top">
                  <span className="tm-num">{t.id}</span>
                  <span className="tag">{k}/{qs.length}</span>
                </div>
                <h3>{t.name}</h3>
                <p className="small muted tm-clamp">{qs.map((q) => q.q).join(' · ')}</p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="two">
        <div className="card">
          <h3>Skąd odpowiedzi</h3>
          <ul className="small plan">
            <li>170 zdjęć slajdów z wykładów (11.10, 18.10, 25.10, 6.12 i 13.12): wstęp i SI, błędy, prąd, napięcie, liczniki energii, mostki, przepływ.</li>
            <li>Zestaw z zeszłego roku – zdjęcie <code>zeszly_Rok_chyba.png</code> (2 grupy × 6 pytań).</li>
            <li>Spis treści slajdów: <code>Metrologia/NOTATKI_ze_slajdow.md</code>.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Uwaga – czego brakuje w zdjęciach</h3>
          <p className="small">
            Na zdjęciach <b>nie ma wykładu o pomiarach mocy</b> (prawdopodobnie listopad) ani o <b>pomiarze temperatury</b>, a zeszłoroczne pytania o nie pytają. Te odpowiedzi (E1–E3, E11, G1) są napisane
            z ogólnej wiedzy z metrologii i oznaczone „spoza slajdów” – jeśli masz te slajdy, wrzuć je, a dopasuję odpowiedzi.
          </p>
        </div>
      </section>
    </div>
  )
}

export default function MetrologiaSection({ page, id, go }) {
  const [prog, setProg] = useState(loadP)
  const save = (p) => {
    setProg(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak pamięci */
    }
  }

  let body
  if (page === 'pytania') body = <QuestionList key={id || 'all'} prog={prog} save={save} id={id} />
  else if (page === 'zeszly-rok') body = <LastYear />
  else if (page === 'probny') body = <MockExam />
  else if (page === 'fiszki') body = <Flashcards prog={prog} save={save} />
  else if (page === 'test') body = <AbcdTest test={TEST} />
  else if (page === 'wzory') body = <Formulas />
  else body = <Home go={go} prog={prog} />

  const full = !!prog.full
  const hasAnswers = ['pytania', 'zeszly-rok', 'probny', 'fiszki'].includes(page)
  const active = TABS.some(([p]) => p === page) ? page : ''
  return (
    <>
      <nav className="subnav">
        {TABS.map(([p, lbl]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{lbl}</button>
        ))}
      </nav>
      {hasAnswers && (
        <div className="tm-chips met-mode" role="group" aria-label="Długość odpowiedzi">
          <button className={'chip' + (full ? '' : ' on')} aria-pressed={!full} onClick={() => save({ ...prog, full: false })}>Krótkie – na egzamin</button>
          <button className={'chip' + (full ? ' on' : '')} aria-pressed={full} onClick={() => save({ ...prog, full: true })}>Pełne – do zrozumienia</button>
        </div>
      )}
      <FullMode.Provider value={full}>{body}</FullMode.Provider>
    </>
  )
}
