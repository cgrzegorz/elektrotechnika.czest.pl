import { useState } from 'react'
import * as LAB from '../data/elektronika/laboratorium.js'
import { ElektronikaSection, Block } from './DiodyTranzystorySection.jsx'
import Gnome, { GnomeFigure } from '../components/Gnome.jsx'
import { Rich } from '../components/MathText.jsx'

// Dział: Podstawy elektroniki › Laboratorium – kolokwium zaliczeniowe.
// Silnik (teoria / pytania / zadania / ściąga) wspólny z działem „Diody i tranzystory”;
// tutaj: strona startowa z zakresem od prowadzącego i zakładka „Pytania opisowe”.

const { THEORY, QUIZ, TASKS, EXAM, OPEN } = LAB

function Card({ i, open, toggle, go }) {
  const q = OPEN[i]
  return (
    <div className="card open-q">
      <div className="task-top">
        <span className="tag">{q.topic}</span>
        <button className="btn ghost small" onClick={() => go('teoria', q.ch)}>teoria →</button>
      </div>
      <h3 className="q-text"><Rich>{q.q}</Rich></h3>
      {open ? (
        <div className="open-a">
          {q.a.map((b, k) => <Block key={k} b={b} />)}
          <button className="btn small" onClick={() => toggle(i)}>Ukryj odpowiedź</button>
        </div>
      ) : (
        <button className="btn primary small" onClick={() => toggle(i)}>Pokaż odpowiedź</button>
      )}
    </div>
  )
}

function OpenQuestions({ go }) {
  const [open, setOpen] = useState({})
  const [draw, setDraw] = useState(null)
  const topics = [...new Set(OPEN.map((q) => q.topic))]
  const toggle = (i) => setOpen({ ...open, [i]: !open[i] })
  const pickSet = () => {
    // jedno losowe pytanie z każdego tematu – jak zestaw na kolokwium
    const set = topics.map((tp) => {
      const idx = OPEN.map((q, i) => (q.topic === tp ? i : -1)).filter((i) => i >= 0)
      return idx[Math.floor(Math.random() * idx.length)]
    })
    setDraw(set)
    setOpen({})
  }
  const list = draw ?? OPEN.map((_, i) => i)

  return (
    <div>
      <h2 className="section-title">Pytania opisowe</h2>
      <div className="card quiz-start">
        <Gnome
          text="Na kolokwium z laboratorium zwykle trzeba **narysować schemat albo charakterystykę** i opisać ją kilkoma zdaniami. Spróbuj najpierw odpowiedzieć na kartce, a dopiero potem odsłoń odpowiedź."
          mood="talk"
          compact
        />
        <div className="hero-btns">
          <button className="btn primary" onClick={pickSet}>Losuj zestaw ({topics.length} pytań – po jednym z tematu)</button>
          {draw && <button className="btn" onClick={() => setDraw(null)}>Pokaż wszystkie ({OPEN.length})</button>}
        </div>
      </div>
      {draw
        ? list.map((i) => <Card key={i} i={i} open={!!open[i]} toggle={toggle} go={go} />)
        : topics.map((tp) => (
            <section key={tp}>
              <h3 className="group-h">{tp}</h3>
              {list.filter((i) => OPEN[i].topic === tp).map((i) => <Card key={i} i={i} open={!!open[i]} toggle={toggle} go={go} />)}
            </section>
          ))}
    </div>
  )
}

function Home({ go, prog }) {
  const done = TASKS.filter((x) => prog.tasks[x.id]).length
  const read = THEORY.filter((c) => prog.read[c.id]).length
  return (
    <div className="home">
      <section className="hero card">
        <div className="hero-text">
          <div className="eyebrow">Podstawy elektroniki · laboratorium · kolokwium zaliczeniowe</div>
          <h1>Laboratorium – zakres od prowadzącego</h1>
          <p>
            Prowadzący laboratorium podał 6 tematów na kolokwium. Każdy ma tu rozdział: charakterystyki, <b>schematy do ich wyznaczania</b>, stany pracy,
            parametry i wzory, zastosowania – plus pytania testowe, pytania opisowe „narysuj i opisz” i zadania obliczeniowe.
          </p>
          <div className="hero-btns">
            <button className="btn primary big" onClick={() => go('teoria', THEORY[0].id)}>Zacznij od teorii ({read}/{THEORY.length})</button>
            <button className="btn big" onClick={() => go('opisowe')}>Pytania opisowe ({OPEN.length})</button>
            <button className="btn big" onClick={() => go('pytania')}>Test ({QUIZ.length})</button>
            <button className="btn big" onClick={() => go('zadania')}>Zadania · {done}/{TASKS.length}</button>
          </div>
        </div>
        <div className="hero-gnome">
          <Gnome
            text="Uwaga, to inny zakres niż zaliczenie wykładu! Na labach liczy się, czy umiesz **narysować układ pomiarowy** i wytłumaczyć, gdzie stoi woltomierz, a gdzie amperomierz. Doszły też wzmacniacz różnicowy i stabilizatory."
            mood="warn"
            size={110}
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Zakres materiału do kolokwium</h2>
        <div className="exam-list">
          {EXAM.map((e, i) => (
            <button key={i} className="card exam-item must" onClick={() => go('teoria', e.ch)}>
              <span className="exam-n">{i + 1}</span>
              <span className="exam-t"><Rich>{e.t}</Rich></span>
              {prog.read[e.ch] ? <span className="tag ok">przeczytane ✓</span> : <span className="tag zal-t">kolokwium</span>}
            </button>
          ))}
        </div>
        <p className="muted small center">
          Punkty przepisane z pliku „Podstawy Elektroniki – zakres materiału do kolokwium zaliczeniowego” (laboratorium, studia niestacjonarne, sem. III).
          Plik zawiera tylko listę tematów – opracowanie oparto na typowych instrukcjach laboratoryjnych i notacji z wykładu.
        </p>
      </section>

      <section className="two">
        <div className="card">
          <h3>Plan nauki na 3 wieczory</h3>
          <ol className="small plan">
            <li><b>Wieczór 1:</b> dioda, BJT, MOS – rysuj z pamięci układy pomiarowe i charakterystyki, stany pracy.</li>
            <li><b>Wieczór 2:</b> wzmacniacz różnicowy i operacyjny – schematy wszystkich konfiguracji i wzory na wzmocnienie.</li>
            <li><b>Wieczór 3:</b> stabilizatory, potem losowane zestawy pytań opisowych, test ≥ 80% i ściąga.</li>
          </ol>
        </div>
        <div className="card start-fig">
          <GnomeFigure size={64} mood="think" />
          <div>
            <h3>Gdzie wstawić woltomierz?</h3>
            <p className="small">
              Element o <b>małej</b> rezystancji (dioda przewodząca) → woltomierz <b>bezpośrednio na elemencie</b>.
              Element o <b>dużej</b> rezystancji (dioda zaporowo) → amperomierz bezpośrednio przy elemencie, <b>woltomierz przed nim</b>.
              To pytanie pada na kolokwium z labów bardzo często.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

const DATA = {
  ...LAB,
  pkey: 'elektronika-lab-v1',
  Home,
  tabs: [
    ['', 'Start'],
    ['teoria', 'Teoria'],
    ['opisowe', 'Pytania opisowe'],
    ['pytania', 'Test'],
    ['zadania', 'Zadania'],
    ['sciaga', 'Ściąga'],
  ],
  pages: { opisowe: OpenQuestions },
  theoryIntro: 'Sześć rozdziałów – dokładnie sześć punktów zakresu od prowadzącego laboratorium. W każdym: charakterystyki, schemat pomiarowy, parametry, wzory i zastosowania.',
  tasksIntro: 'Obliczenia na podstawie pomiarów i typowych układów z laboratorium.',
  cheatTitle: 'Ściąga – laboratorium z elektroniki',
  quizIntro: (Q) => `Mam ${Q.length} pytań jednokrotnego wyboru ze wszystkich sześciu tematów. Po każdej odpowiedzi wyjaśnię, dlaczego tak jest. Możesz też ćwiczyć jeden temat naraz.`,
  quizModes: [...new Set(QUIZ.map((q) => q.topic))].map((tp) => ({ id: tp, label: tp, f: (q) => q.topic === tp })),
}

export default function LabElektronikaSection(props) {
  return <ElektronikaSection data={DATA} {...props} />
}
