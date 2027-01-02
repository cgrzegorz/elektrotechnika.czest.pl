import { useEffect, useState } from 'react'
import { GROUPS, QUESTIONS, qById } from '../data/mikro/zaliczenieTM.js'
import Gnome from '../components/Gnome.jsx'
import AbcdTest from '../components/AbcdTest.jsx'
import TEST from '../data/testy/mikro.js'

// Dział: Technika mikroprocesorowa › Zaliczenie (pytania z ZaliczenieTM.doc).
// Każda odpowiedź ma wersję krótką (2 zdania, domyślna) i rozszerzoną (3–4 zdania).

const PKEY = 'mikro-tm-v1'
const loadP = () => {
  try {
    return { known: {}, mode: 'short', ...JSON.parse(localStorage.getItem(PKEY)) }
  } catch {
    return { known: {}, mode: 'short' }
  }
}

const TABS = [
  ['', 'Start'],
  ['pytania', 'Pytania'],
  ['fiszki', 'Fiszki'],
  ['test', 'Test'],
  ['sciaga', 'Ściąga'],
]

const MODES = [
  ['short', 'Krótko · 2 zdania'],
  ['long', 'Rozszerzona · 3–4 zdania'],
]

// ---------------------------------------------------------------------------
// Tekst: **pogrubienie** i `kod` (bez KaTeX – nazwy typu DELAY_MS mają zostać dosłowne)
// ---------------------------------------------------------------------------
function Md({ children }) {
  const parts = String(children).split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((p, i) => {
    if (p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>
    if (p.startsWith('**') && p.endsWith('**')) return <b key={i}><Md>{p.slice(2, -2)}</Md></b>
    return p
  })
}

function ModeSwitch({ mode, setMode }) {
  return (
    <div className="tm-mode" role="radiogroup" aria-label="Długość odpowiedzi">
      {MODES.map(([m, label]) => (
        <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
          {label}
        </button>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Rysunki
// ---------------------------------------------------------------------------
function RamMap() {
  const rows = [
    ['80H–FFH', 'Rejestry specjalne SFR', 'A, B, PSW, SP, DPL/DPH, P0–P3, TMOD, TCON, TH/TL, SCON, SBUF, IE, IP, PCON – tylko adresowanie bezpośrednie', 'sfr'],
    ['30H–7FH', 'RAM ogólnego przeznaczenia', 'zmienne, bufory, stos (np. MOV SP,#60H) – 80 bajtów', 'gen'],
    ['20H–2FH', 'Obszar adresowany bitowo', '16 bajtów = 128 bitów, adresy bitów 00H–7FH', 'bit'],
    ['18H–1FH', 'Bank 3: R0–R7', 'RS1 = 1, RS0 = 1', 'bank'],
    ['10H–17H', 'Bank 2: R0–R7', 'RS1 = 1, RS0 = 0', 'bank'],
    ['08H–0FH', 'Bank 1: R0–R7', 'RS1 = 0, RS0 = 1 · tu startuje stos po RESET (SP = 07H)', 'bank'],
    ['00H–07H', 'Bank 0: R0–R7', 'RS1 = 0, RS0 = 0 (domyślny)', 'bank'],
  ]
  return (
    <figure className="tm-ram" aria-label="Mapa wewnętrznej pamięci RAM 8051">
      {rows.map(([adr, name, desc, cls]) => (
        <div key={adr} className={'tm-ram-row ' + cls}>
          <span className="tm-ram-adr">{adr}</span>
          <span className="tm-ram-box">
            <b>{name}</b>
            <span className="small">{desc}</span>
          </span>
        </div>
      ))}
      <figcaption className="small muted">Mapa wewnętrznej pamięci danych 8051 (adresy rosną w górę). Granica 7FH/80H: RAM / SFR.</figcaption>
    </figure>
  )
}

function TimerFig() {
  const box = (x, y, w, h, t, sub) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" className="tm-svg-box" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" className="tm-svg-t">{t}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="tm-svg-s">{sub}</text>}
    </g>
  )
  return (
    <figure className="fig tm-fig">
      <svg viewBox="0 0 720 250" role="img" aria-label="Schemat funkcjonalny timera 8051">
        <defs>
          <marker id="tm-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="tm-svg-ar" />
          </marker>
        </defs>
        {box(10, 20, 110, 46, 'Oscylator', 'f_osc')}
        {box(150, 20, 70, 46, '÷ 12')}
        {box(10, 110, 210, 46, 'Wejście T0 / T1', 'P3.4 / P3.5 (zbocze ↓)')}
        {/* przełącznik C/T */}
        <circle cx="262" cy="43" r="4" className="tm-svg-dot" />
        <circle cx="262" cy="133" r="4" className="tm-svg-dot" />
        <circle cx="310" cy="88" r="4" className="tm-svg-dot" />
        <line x1="262" y1="43" x2="308" y2="86" className="tm-svg-l" />
        <text x="240" y="34" textAnchor="middle" className="tm-svg-s">C/T = 0</text>
        <text x="240" y="124" textAnchor="middle" className="tm-svg-s">C/T = 1</text>
        <line x1="120" y1="43" x2="150" y2="43" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        <line x1="220" y1="43" x2="258" y2="43" className="tm-svg-l" />
        <line x1="220" y1="133" x2="258" y2="133" className="tm-svg-l" />
        {/* klucz */}
        <line x1="314" y1="88" x2="370" y2="88" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        {box(372, 64, 92, 48, 'klucz', 'start/stop')}
        <line x1="418" y1="196" x2="418" y2="114" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        {box(318, 196, 200, 46, 'TRx · (¬GATE + INTx)', 'TRx w TCON, GATE w TMOD')}
        {/* licznik */}
        <line x1="464" y1="88" x2="494" y2="88" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        {box(496, 64, 120, 48, 'THx : TLx', 'tryb M1 M0')}
        <line x1="616" y1="88" x2="640" y2="88" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        {box(642, 64, 70, 48, 'TFx', 'flaga')}
        <line x1="677" y1="112" x2="677" y2="150" className="tm-svg-l" markerEnd="url(#tm-ar)" />
        <text x="677" y="170" textAnchor="middle" className="tm-svg-s">przerwanie</text>
        <text x="677" y="186" textAnchor="middle" className="tm-svg-s">(ETx, EA)</text>
      </svg>
      <figcaption className="small muted">Timer/licznik 8051: źródło impulsów (C/T), klucz sterowany TRx, GATE i INTx, rejestry THx:TLx, flaga przepełnienia TFx → przerwanie.</figcaption>
    </figure>
  )
}

function SegFig() {
  // Segmenty a–g + kropka, bit 0 = a … bit 7 = dp
  const seg = [
    ['a', 'M22,10 h46 l6,6 l-6,6 h-46 l-6,-6 z', 0],
    ['b', 'M76,22 l6,6 v40 l-6,6 l-6,-6 v-40 z', 1],
    ['c', 'M76,84 l6,6 v40 l-6,6 l-6,-6 v-40 z', 2],
    ['d', 'M22,134 h46 l6,6 l-6,6 h-46 l-6,-6 z', 3],
    ['e', 'M14,84 l6,6 v40 l-6,6 l-6,-6 v-40 z', 4],
    ['f', 'M14,22 l6,6 v40 l-6,6 l-6,-6 v-40 z', 5],
    ['g', 'M22,72 h46 l6,6 l-6,6 h-46 l-6,-6 z', 6],
  ]
  const lit = [0, 1, 2, 3, 6] // cyfra 3 = 4FH
  return (
    <figure className="fig tm-fig tm-seg">
      <svg viewBox="0 0 120 160" role="img" aria-label="Wskaźnik 7-segmentowy – cyfra 3, kod 4FH">
        {seg.map(([n, d, bit]) => (
          <g key={n}>
            <path d={d} className={lit.includes(bit) ? 'tm-seg-on' : 'tm-seg-off'} />
          </g>
        ))}
        <circle cx="98" cy="142" r="6" className="tm-seg-off" />
        {seg.map(([n, , bit]) => {
          const pos = { a: [45, 8], b: [94, 50], c: [94, 112], d: [45, 160], e: [-2, 112], f: [-2, 50], g: [45, 70] }[n]
          return <text key={'t' + n} x={pos[0]} y={pos[1]} className="tm-svg-s" textAnchor="middle">{n}{bit}</text>
        })}
      </svg>
      <div className="tbl-wrap">
        <table className="tbl tm-bits">
          <thead><tr><th>bit</th>{[7, 6, 5, 4, 3, 2, 1, 0].map((b) => <th key={b}>{b}</th>)}</tr></thead>
          <tbody>
            <tr><td>segment</td>{['dp', 'g', 'f', 'e', 'd', 'c', 'b', 'a'].map((s) => <td key={s}>{s}</td>)}</tr>
            <tr><td>„3” = 4FH</td>{[0, 1, 0, 0, 1, 1, 1, 1].map((v, i) => <td key={i} className={v ? 'on' : ''}>{v}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <figcaption className="small muted">Bufor danych wskaźnika CSDB: 1 na bicie = segment świeci. Bufor wyboru CSDS: bit 0 – wskaźnik 1 … bit 5 – wskaźnik 6, bit 6 – diody LED.</figcaption>
    </figure>
  )
}

const FIGS = { ram: RamMap, timer: TimerFig, seg: SegFig }

// ---------------------------------------------------------------------------
// Odpowiedź
// ---------------------------------------------------------------------------
function Answer({ q, mode }) {
  const Fig = q.fig && FIGS[q.fig]
  return (
    <div className="tm-answer">
      <p className="tm-text"><Md>{mode === 'long' ? q.long : q.short}</Md></p>
      {Fig && <Fig />}
      {q.table && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr>{q.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>
              {q.table.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j}><Md>{c}</Md></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {q.code && <pre className="tm-code"><code>{q.code}</code></pre>}
      {q.note && <div className="trap"><b>Uwaga! </b><Md>{q.note}</Md></div>}
    </div>
  )
}

const label = (q) => `${q.g}.${q.n}`

function QuestionCard({ q, mode, open, toggle, known, setKnown }) {
  const [local, setLocal] = useState(null)
  const m = local || mode
  return (
    <article id={q.id} className={'card tm-q' + (known ? ' known' : '')}>
      <button className="tm-q-head" onClick={toggle} aria-expanded={open}>
        <span className="tm-num">{label(q)}</span>
        <span className="tm-q-text">{q.q}</span>
        <span className="tm-chev" aria-hidden="true">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <>
          <div className="tm-q-tools">
            <button className="btn small ghost" onClick={() => setLocal(m === 'long' ? 'short' : 'long')}>
              {m === 'long' ? '↙ pokaż krótką (2 zdania)' : '↗ pokaż rozszerzoną (3–4 zdania)'}
            </button>
            <span className="tag">{m === 'long' ? 'rozszerzona' : 'krótka'}</span>
          </div>
          <Answer q={q} mode={m} />
          <div className="tm-q-foot">
            <button className={'btn small' + (known ? ' primary' : '')} onClick={() => setKnown(!known)}>
              {known ? 'Umiem ✓' : 'Oznacz: umiem'}
            </button>
          </div>
        </>
      )}
    </article>
  )
}

function QuestionList({ prog, save, mode, setMode, id }) {
  const [group, setGroup] = useState('all')
  const [open, setOpen] = useState(() => (id ? { [id]: true } : {}))
  const list = group === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.g === group)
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
        <ModeSwitch mode={mode} setMode={setMode} />
        <div className="tm-chips">
          <button className={'chip' + (group === 'all' ? ' on' : '')} onClick={() => setGroup('all')}>Wszystkie ({QUESTIONS.length})</button>
          {GROUPS.map((g) => (
            <button key={g.id} className={'chip' + (group === g.id ? ' on' : '')} onClick={() => setGroup(g.id)}>
              {g.id}. {g.short} ({QUESTIONS.filter((q) => q.g === g.id).length})
            </button>
          ))}
        </div>
        <button className="btn small" onClick={() => setAll(!allOpen)}>{allOpen ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'}</button>
      </div>
      {GROUPS.filter((g) => group === 'all' || g.id === group).map((g) => (
        <section key={g.id}>
          <h3 className="group-h">{g.id}. {g.name}</h3>
          <div className="tm-qlist">
            {list.filter((q) => q.g === g.id).map((q) => (
              <QuestionCard
                key={q.id}
                q={q}
                mode={mode}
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
// Fiszki – pytanie, odsłonięcie odpowiedzi, samoocena
// ---------------------------------------------------------------------------
const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function Flashcards({ prog, save, mode, setMode }) {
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
    return (
      <div>
        <h2 className="section-title">Fiszki – jak na ustnym zaliczeniu</h2>
        <div className="card quiz-start">
          <Gnome
            text="Losuję pytanie – najpierw odpowiedz na głos, dopiero potem odkryj odpowiedź i oceń się uczciwie. Pytania „Nie umiem” wrócą w kolejnej rundzie."
            mood="happy"
            compact
          />
          <ModeSwitch mode={mode} setMode={setMode} />
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => start(QUESTIONS.map((q) => q.id))}>Wszystkie ({QUESTIONS.length})</button>
            <button className="btn big" disabled={!unknown.length} onClick={() => start(unknown)}>Tylko jeszcze nieumiane ({unknown.length})</button>
            {GROUPS.map((g) => (
              <button key={g.id} className="btn" onClick={() => start(QUESTIONS.filter((q) => q.g === g.id).map((q) => q.id))}>
                {g.id}. {g.short}
              </button>
            ))}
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
          <Gnome
            text={miss.length ? `Umiesz ${ok} z ${deck.length}. Zostało ${miss.length} – powtórzmy je od razu, póki pamiętasz odpowiedzi.` : `Wszystkie ${deck.length} – brawo! Spróbuj jeszcze raz w wersji rozszerzonej.`}
            mood={miss.length ? 'talk' : 'happy'}
            compact
          />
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
        <span className="tag ok">Umiem: {i - miss.length}</span>
        <ModeSwitch mode={mode} setMode={setMode} />
      </div>
      <div className="progress"><div style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      <div className="card">
        <div className="card-title">{q.g}. {GROUPS.find((g) => g.id === q.g).short} · pytanie {label(q)}</div>
        <h3 className="q-text">{q.q}</h3>
        {!shown ? (
          <div className="nav">
            <span className="muted small">Odpowiedz na głos, potem sprawdź.</span>
            <button className="btn primary" onClick={() => setShown(true)}>Pokaż odpowiedź</button>
          </div>
        ) : (
          <>
            <Answer q={q} mode={mode} />
            <div className="nav">
              <button className="btn" onClick={() => rate(false)}>✗ Nie umiem – powtórzę</button>
              <button className="btn primary" onClick={() => rate(true)}>✓ Umiem</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Ściąga
// ---------------------------------------------------------------------------
const CHEAT = [
  {
    t: 'Urządzenia DSM-51 (MOVX, P2 = FFH)',
    head: ['Symbol', 'Adres', 'Urządzenie'],
    rows: [
      ['CSIC', 'FF00H', 'sterownik przerwań'],
      ['CSDA / CSAD / CSMX', 'FF08H / FF10H / FF18H', 'przetwornik C/A, A/C, multiplekser'],
      ['CSKB0 / CSKB1', 'FF21H / FF22H', 'klawiatura matrycowa 0–7 / 8–15 (0 = wciśnięty)'],
      ['CS55A…D', 'FF28H–FF2BH', 'układ 8255 (porty A, B, C, sterujący)'],
      ['CSDS', 'FF30H', '7-seg: wybór wskaźnika (1 z 8)'],
      ['CSDB', 'FF38H', '7-seg: dane segmentów (bit0 = a … bit7 = dp)'],
      ['CSMOD', 'FF40H', 'dekoder adresów – tryb'],
      ['LCD', 'FF80H / 81H / 82H / 83H', 'zapis instr. / zapis danych / odczyt stanu / odczyt danych'],
      ['CSX', 'FFC0H', 'zewnętrzna magistrala'],
    ],
  },
  {
    t: 'Linie portów DSM-51',
    head: ['Linia', 'Funkcja'],
    rows: [
      ['P1.7', 'dioda TEST (0 = świeci)'],
      ['P1.6', 'włączenie wyświetlacza 7-seg (0 = włączony)'],
      ['P1.5', 'buzzer (0 = dźwięk)'],
      ['P3.5 (T1)', 'klawiatura sekwencyjna (1 = wciśnięty)'],
      ['P3.0 / P3.1', 'RxD / TxD – RS232'],
      ['P3.2 / P3.3', 'INT0 / INT1 – ze sterownika przerwań'],
    ],
  },
  {
    t: 'Przerwania 8051',
    head: ['Źródło', 'Wektor', 'IE', 'IP'],
    rows: [
      ['INT0', '0003H', 'EX0', 'PX0'],
      ['Timer 0', '000BH', 'ET0', 'PT0'],
      ['INT1', '0013H', 'EX1', 'PX1'],
      ['Timer 1', '001BH', 'ET1', 'PT1'],
      ['Port szer. RI/TI', '0023H', 'ES', 'PS'],
    ],
  },
  {
    t: 'Rejestry – układ bitów',
    wide: true,
    head: ['Rejestr', '7', '6', '5', '4', '3', '2', '1', '0'],
    rows: [
      ['PSW', 'CY', 'AC', 'F0', 'RS1', 'RS0', 'OV', '–', 'P'],
      ['IE', 'EA', '–', '–', 'ES', 'ET1', 'EX1', 'ET0', 'EX0'],
      ['TMOD', 'GATE', 'C/T', 'M1', 'M0', 'GATE', 'C/T', 'M1', 'M0'],
      ['TCON', 'TF1', 'TR1', 'TF0', 'TR0', 'IE1', 'IT1', 'IE0', 'IT0'],
      ['SCON', 'SM0', 'SM1', 'SM2', 'REN', 'TB8', 'RB8', 'TI', 'RI'],
    ],
  },
  {
    t: 'Kody 7-seg (1 = świeci)',
    wide: true,
    head: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    rows: [['3FH', '06H', '5BH', '4FH', '66H', '6DH', '7DH', '07H', '7FH', '6FH']],
  },
  {
    t: 'Liczby i czasy',
    head: ['Co', 'Wartość'],
    rows: [
      ['Cykl maszynowy DSM-51', '12 / 11,0592 MHz ≈ 1,085 µs'],
      ['Czas rozkazów', '1, 2 lub 4 cykle (skoki – 2, MUL/DIV – 4)'],
      ['50 ms Timerem 0 (tryb 1)', 'TH0 = 256 − 180, TL0 = 0 (46 080 impulsów)'],
      ['Prędkość RS232 (SMOD = 1)', 'TH1 = 256 − 57600 / V (Timer 1, tryb 2)'],
      ['Stos po RESET', 'SP = 07H (pierwszy zapis pod 08H)'],
      ['LCALL / RET', 'SP + 2 / SP − 2 (najpierw młodszy bajt PC)'],
    ],
  },
]

function Cheat() {
  return (
    <div>
      <h2 className="section-title">Ściąga – technika mikroprocesorowa</h2>
      <div className="tm-cheat">
        {CHEAT.map((c) => (
          <div key={c.t} className={'card' + (c.wide ? ' tm-wide' : '')}>
            <h3>{c.t}</h3>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr>{c.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                <tbody>{c.rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        ))}
        <div className="card"><h3>Mapa RAM</h3><RamMap /></div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
function Home({ go, prog, mode, setMode }) {
  const known = QUESTIONS.filter((q) => prog.known[q.id]).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Technika mikroprocesorowa · zaliczenie wykładu</div>
          <h1>8051 i system DSM-51</h1>
          <p>
            Wszystkie {QUESTIONS.length} pytania i zadania z listy prowadzącego (plik ZaliczenieTM) z gotowymi odpowiedziami. Każda odpowiedź ma dwie wersje: <b>krótką – 2 zdania</b> (domyślna, na szybkie
            pytanie) i <b>rozszerzoną – 3–4 zdania</b> (gdy trzeba rozwinąć). Zadania mają kompletne listingi w asemblerze.
          </p>
          <ModeSwitch mode={mode} setMode={setMode} />
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('pytania')}>Pytania i odpowiedzi</button>
            <button className="btn big" onClick={() => go('fiszki')}>Fiszki · umiem {known}/{QUESTIONS.length}</button>
            <button className="btn big" onClick={() => go('test')}>Test ABCD ({TEST.Q.length} pytań)</button>
            <button className="btn big" onClick={() => go('sciaga')}>Ściąga</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Zaliczenie jest zwykle ustne (przy licznej grupie – pisemne) na przedostatnich zajęciach. Zacznij od krótkich odpowiedzi, a gdy je umiesz – przełącz na rozszerzone!"
            mood="happy"
            size={110}
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Zakres</h2>
        <div className="grid">
          {GROUPS.map((g) => {
            const qs = QUESTIONS.filter((q) => q.g === g.id)
            const k = qs.filter((q) => prog.known[q.id]).length
            return (
              <button key={g.id} className={'card task-card' + (k === qs.length ? ' solved' : '')} onClick={() => go('pytania', qs[0].id)}>
                <div className="task-top">
                  <span className="tm-num">{g.id}</span>
                  <span className="tag">{k}/{qs.length}</span>
                </div>
                <h3>{g.name}</h3>
                <p className="small muted tm-clamp">{qs.slice(0, 3).map((q) => q.q.replace(/^Pokaż na schemacie ideowym: /, '')).join(' · ')}…</p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="two">
        <div className="card">
          <h3>Skąd odpowiedzi i jak sprawdzone</h3>
          <ul className="small plan">
            <li>Treść oparta na skrypcie „Materiały informacyjne i dydaktyczne do Laboratorium TM” (S. Chudzik) z katalogu <code>mikrokontrolery/</code>.</li>
            <li>Adresy urządzeń DSM-51 i podprogramy systemowe porównane z tabelą „Urządzenia zewnętrzne systemu DSM-51” z dokumentacji asemblera DSM51ASS (MicroMade).</li>
            <li>Wektory przerwań, PSW, SP po RESET i instrukcje HD44780 porównane z dokumentacją 80C51 i HD44780.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Do sprawdzenia w książce Gałki</h3>
          <p className="small">
            Zadania <b>III.4 i III.5</b> odwołują się do algorytmów ze str. 108 i 118 książki „Podstawy programowania mikrokontrolera 8051”, której nie ma w materiałach. Listingi są
            poprawne i mają tę samą strukturę, ale etykiety mogą się różnić od tych z książki. Część <b>IV</b> (schemat) opisuje, czego szukać – pokazuje się to na papierowym schemacie DSM-51.
          </p>
        </div>
      </section>
    </div>
  )
}

export default function MikroZaliczenieSection({ page, id, go }) {
  const [prog, setProg] = useState(loadP)
  const save = (p) => {
    setProg(p)
    try {
      localStorage.setItem(PKEY, JSON.stringify(p))
    } catch {
      /* brak pamięci – trudno */
    }
  }
  const mode = prog.mode === 'long' ? 'long' : 'short'
  const setMode = (m) => save({ ...prog, mode: m })

  let body
  if (page === 'pytania') body = <QuestionList key={id || 'all'} prog={prog} save={save} mode={mode} setMode={setMode} id={id} />
  else if (page === 'fiszki') body = <Flashcards prog={prog} save={save} mode={mode} setMode={setMode} />
  else if (page === 'test') body = <AbcdTest test={TEST} />
  else if (page === 'sciaga') body = <Cheat />
  else body = <Home go={go} prog={prog} mode={mode} setMode={setMode} />

  const active = TABS.some(([p]) => p === page) ? page : ''
  return (
    <>
      <nav className="subnav">
        {TABS.map(([p, lbl]) => (
          <button key={p} className={active === p ? 'on' : ''} onClick={() => go(p)}>{lbl}</button>
        ))}
      </nav>
      {body}
    </>
  )
}
