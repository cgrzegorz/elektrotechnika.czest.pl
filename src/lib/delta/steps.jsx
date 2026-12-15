import { solveDelta, BR, LINES, NODE, isForward } from './solver.js'
import { zKind } from '../solver.js'
import { abs, arg, normDeg, fmtNum, RAD, polar, add, scale, niceRoot } from '../complex.js'
import { tn, tdeg, tpol, talg, tparen, tunit } from '../tex.js'
import { angleFix, angleNote } from '../angles.js'
import { Eq, Rich } from '../../components/MathText.jsx'
import { phasorScale } from '../../components/Phasor.jsx'

/* ---------- kolory i symbole ---------- */
export const DCOL = {
  AB: 'var(--ph-a)',
  BC: 'var(--ph-b)',
  CA: 'var(--ph-c)',
  A: 'var(--ln-a)',
  B: 'var(--ln-b)',
  C: 'var(--ln-c)',
  W: 'var(--ph-w)',
}
const R = (p) => `\\mathrm{${p}}`
const sym = (b, p) => `${b}_{${R(p)}}`
const SHIFT = { AB: 0, BC: -120, CA: -240 }
/** Obrót potrzebny, by z napięcia `g` dostać `br`: −120°, −240° albo +120°. */
const shiftFor = (g, br) => {
  const s = SHIFT[br] - SHIFT[g]
  return s === 240 ? -120 : s
}
const where = (a) => (a.length === 2 ? `gałęzi ${a} trójkąta` : `przewodzie ${a}`)
const kindWord = { R: 'rezystor', L: 'cewka', C: 'kondensator', Z: 'impedancja' }
const r1 = (x) => Math.round(x * 10) / 10
const fdeg = (d) => fmtNum(r1(d), { digits: 1 }) + '°'

/** „j(90° − 90°)” w wykładniku */
function angDiff(a, b) {
  const f = (x) => tn(r1(x), { digits: 1 })
  return `j(${f(a)}^\\circ ${b < 0 ? '+' : '-'} ${f(Math.abs(b))}^\\circ)`
}

/** Kąt surowy w e^{j…}, np. e^{-j240°} */
const texpRaw = (d) => `e^{${d < 0 ? '-' : ''}j${tn(Math.abs(r1(d)), { digits: 1 })}^\\circ}`

/** Z postaci algebraicznej do wykładniczej – moduł z Pitagorasa, kąt z arctg z poprawką na ćwiartkę. */
function polarFromAlg(name, z, unit) {
  const x = Math.abs(z.re) < 1e-9 ? 0 : z.re
  const y = Math.abs(z.im) < 1e-9 ? 0 : z.im
  const m = abs(z)
  const sq = (v) => (v < 0 ? `(${tn(v)})` : tn(v))
  const lines = [`|${name}| = \\sqrt{${sq(x)}^2 + ${sq(y)}^2} = ${tn(m)}${tunit(unit)}`]
  let note
  if (m < 1e-9) return { tex: lines[0], note }
  if (x === 0) {
    lines.push(`\\varphi = ${y > 0 ? '90' : '-90'}^\\circ \\quad (\\text{punkt na osi urojonej})`)
  } else {
    const at = Math.atan(y / x) / RAD
    if (x > 0) lines.push(`\\varphi = \\operatorname{arctg}\\frac{${tn(y)}}{${tn(x)}} = ${tdeg(at)}`)
    else {
      const raw = r1(at) + 180
      const fx = angleFix(raw)
      lines.push(
        `\\varphi = \\operatorname{arctg}\\frac{${tn(y)}}{${tn(x)}} + 180^\\circ = ${tdeg(at)} + 180^\\circ = ${tn(raw, { digits: 1 })}^\\circ${fx ? ` = ${tdeg(fx.norm)}` : ''}`,
      )
      note = `x < 0 – punkt leży po lewej stronie osi, więc do arctg dodajemy 180°.${fx ? ` Wynik ${fdeg(raw)} sprowadzamy: ${fx.text}.` : ''}`
    }
  }
  return { tex: `\\begin{aligned} ${lines.map((l) => l.replace('=', '&=')).join(' \\\\ ')} \\end{aligned}`, note }
}

export function buildDeltaSteps(task) {
  const s = solveDelta(task)
  const g = task.U.given
  const steps = []
  const Umod = task.U.mod
  const Uang = task.U.ang
  const w = task.watt
  const [wa, wb] = w.u
  const wn = wa + wb
  const UwSym = sym('U', wn)

  /* ---------- wektory ---------- */
  const vU = (bold) =>
    BR.map((b) => ({ id: 'U' + b, z: s.U[b], kind: 'U', label: 'U', sub: b, color: DCOL[b], width: bold === b ? 3.2 : bold ? 1.4 : 2.4 }))
  const vIph = (list, bold) =>
    list.map((b) => ({ id: 'I' + b, z: s.Iph[b], kind: 'I', label: 'I', sub: b, color: DCOL[b], width: bold === b ? 3 : 1.8 }))
  const vIl = (list, bold) =>
    list.map((p) => ({ id: 'Il' + p, z: s.I[p], kind: 'I', label: 'I', sub: p, color: DCOL[p], width: bold === p ? 3.4 : 2.6 }))

  /* 0. Schemat */
  steps.push({
    key: 'read',
    title: 'Czytamy schemat i dane',
    mood: 'talk',
    highlight: ['Z', 'amm', 'watt'],
    gnome:
      `Cześć! Tym razem odbiornik jest połączony w TRÓJKĄT. Każdy element wisi MIĘDZY dwoma przewodami, więc dostaje od razu napięcie międzyfazowe – nie ma punktu N, nie liczymy żadnego U_N. ` +
      `W gałęziach trójkąta płyną prądy fazowe I_{AB}, I_{BC}, I_{CA}, a w przewodach zasilających – prądy przewodowe I_A, I_B, I_C. ` +
      `Amperomierz stoi w ${where(task.ammeter)}. Watomierz: cewka prądowa w przewodzie ${w.i} (mierzy I_${w.i}), cewka napięciowa między przewodami ${wa} i ${wb} (mierzy U_{${wn}}).`,
    trap: `Kierunki prądów fazowych idą „w kółko”: I_{AB} płynie od A do B, I_{BC} od B do C, I_{CA} od C do A. Od tego zależą znaki w prawach Kirchhoffa.`,
    content: (
      <>
        <h4>Dane</h4>
        <ul className="data">
          <li><Rich>{task.Utext}</Rich> (napięcie międzyfazowe)</li>
          {BR.map((b) => (
            <li key={b}>
              gałąź {b}: <Rich>{task.Ztext[b]}</Rich> ({kindWord[zKind(task.Z[b])]})
            </li>
          ))}
        </ul>
        <h4>Szukamy</h4>
        <ul className="data">
          <li><Rich>{'prądów fazowych $I_{\\mathrm{AB}}, I_{\\mathrm{BC}}, I_{\\mathrm{CA}}$ i przewodowych $I_{\\mathrm A}, I_{\\mathrm B}, I_{\\mathrm C}$'}</Rich></li>
          <li>wskazania amperomierza i watomierza</li>
          <li>wykresu wskazowego (rysujemy go równolegle z obliczeniami)</li>
        </ul>
      </>
    ),
    diagram: { vectors: [], arcs: [], empty: 'Wykres zaczniemy rysować w kroku 1 – od napięć międzyfazowych.' },
  })

  /* 1. Napięcia międzyfazowe */
  const given = task.Utext.replace(/^U_\{?[A-C]{2}\}? = /, '').replace(/ V$/, '')
  const algebraic = !/e\^/.test(task.Utext) && (/j/.test(given) || /^[−-]/.test(given))
  const twoParts = algebraic && /\d\s*[+−-]\s*j/.test(given)
  const Uc = polar(Umod, Uang)
  let intro = ''
  if (twoParts)
    intro = `Najpierw tłumaczymy dane: U_{${g}} = ${given} V to punkt (x = ${fmtNum(Uc.re)}, y = ${fmtNum(Uc.im)}). Moduł z Pitagorasa, kąt z arctg.${Uc.re < 0 ? ' Część rzeczywista jest UJEMNA – do arctg dodajemy 180°!' : ''} `
  else if (algebraic && /^[−-]j/.test(given)) intro = `Najpierw tłumaczymy dane: ${given} to ${fmtNum(Umod)} V pod kątem −90°, bo $-j = e^{-j90^\\circ}$. `
  else if (algebraic && /^j/.test(given)) intro = `Najpierw tłumaczymy dane: ${given} to ${fmtNum(Umod)} V pod kątem 90°, bo $j = e^{j90^\\circ}$. `
  else if (algebraic) intro = `Najpierw tłumaczymy dane: ${given} V to ${fmtNum(Umod)} V pod kątem 180°, bo $-1 = e^{j180^\\circ}$. `
  const others = BR.filter((b) => b !== g)
  const rule =
    `Prowadząca podaje jedno napięcie międzyfazowe, a dwa pozostałe mają ten sam moduł ${fmtNum(Umod)} V i są obrócone o 120°. Kolejność AB → BC → CA → AB: każde NASTĘPNE napięcie to poprzednie obrócone o −120°. ` +
    (g === 'AB'
      ? `Od kąta U_{AB} odejmujemy 120° (U_{BC}) i 240° (U_{CA}).`
      : g === 'BC'
        ? `U_{CA} jest po U_{BC}, więc odejmujemy 120°. U_{AB} jest PRZED U_{BC}, więc dodajemy 120°.`
        : `U_{AB} jest po U_{CA}, więc odejmujemy 120°. U_{BC} jest PRZED U_{CA}, więc dodajemy 120°.`)
  const fixes = others.map((b) => ({ b, raw: Uang + shiftFor(g, b), fx: angleFix(Uang + shiftFor(g, b)) }))
  const anyFix = fixes.find((f) => f.fx)
  steps.push({
    key: 'U',
    title: 'Krok 1. Napięcia międzyfazowe',
    mood: intro || anyFix ? 'think' : 'talk',
    highlight: ['U'],
    gnome: intro + rule + (anyFix ? ` Jeśli kąt wyjdzie spoza przedziału od −180° do 180°, dodajemy albo odejmujemy 360° – pełny obrót nie zmienia strzałki.` : ''),
    trap: anyFix
      ? `Kąt ${fdeg(anyFix.raw)} to poprawny wynik, ale nieczytelny. Zasada: jeśli kąt jest mniejszy niż −180°, DODAJ 360°; jeśli większy niż 180°, ODEJMIJ 360°: ${anyFix.fx.text}.`
      : `−240° i +120° to ten sam kierunek (różnią się o 360°). Prowadząca pisze raz tak, raz tak – oba zapisy są dobre.`,
    content: (
      <>
        {twoParts && (
          <Eq
            tex={`\\begin{aligned} ${sym('U', g)} &= ${talg(Uc, 'V')} \\\\ |${sym('U', g)}| &= \\sqrt{(${tn(Uc.re)})^2 + (${tn(Uc.im)})^2} = ${niceRoot(Umod) ? `${tpol(null, { mod: Umod, deg: 0, root: true })} \\approx ${tn(Umod)}` : tn(Umod)}\\,\\mathrm{V} \\\\ \\varphi &= \\operatorname{arctg}\\frac{${tn(Uc.im)}}{${tn(Uc.re)}}${Uc.re < 0 ? ' + 180^\\circ' : ''} = ${tdeg(Uang)} \\end{aligned}`}
          />
        )}
        <Eq tex={`${sym('U', g)} = ${algebraic && !twoParts ? talg(Uc) + ' = ' : ''}${tpol(null, { mod: Umod, deg: Uang, unit: 'V', root: true })}`} note="dane z treści" />
        {fixes.map(({ b, raw, fx }) => (
          <Eq
            key={b}
            note={fx ? angleNote(raw) : undefined}
            tex={`${sym('U', b)} = ${sym('U', g)}\\,${texpRaw(shiftFor(g, b))} = ${tpol(null, { mod: Umod, deg: 0, root: true })}\\,e^{${angDiff(Uang, -shiftFor(g, b))}} = ${tpol(null, { mod: Umod, deg: 0, root: true })}\\,${texpRaw(raw)}${fx ? ` = ${tpol(s.U[b], { unit: 'V', root: true })}` : '\\,\\mathrm{V}'}`}
          />
        ))}
      </>
    ),
    drawingFn: (sc) =>
      `ustal skalę napięć: 1 kratka = ${fmtNum(sc.U)} V, więc każde napięcie ma ${fmtNum(Umod / sc.U, { digits: 1 })} kratki. Kąt odmierzasz od osi +1 (w prawo): dodatni – przeciwnie do ruchu wskazówek zegara, ujemny – zgodnie. Rysujesz U_{${g}} pod kątem ${fdeg(normDeg(Uang))}, potem dwie pozostałe strzałki co 120° – wychodzi „gwiazdka” z trzech równych strzałek.`,
    diagram: { vectors: vU(), arcs: [] },
  })

  /* 2. Trójkąt napięć – rysunek z tablicy */
  const V = s.V
  steps.push({
    key: 'tri',
    title: 'Krok 2. Trójkąt napięć (rysunek z tablicy)',
    mood: 'think',
    highlight: ['U'],
    gnome:
      `Na tablicy prowadząca rysuje te same trzy napięcia jako TRÓJKĄT. To te same strzałki, tylko przesunięte: grot jednej to początek następnej. Zasada indeksów: U_{AB} to strzałka OD wierzchołka B DO wierzchołka A (grot przy pierwszej literze). ` +
      `Trójkąt się zamyka, bo $U_{AB} + U_{BC} + U_{CA} = 0$. Przerywane strzałki ze środka prowadzą do wierzchołków A, B, C – to napięcia fazowe E_A, E_B, E_C (moduł $\\frac{U}{\\sqrt{3}}$, każde 30° za „swoim” napięciem międzyfazowym) – służą tylko do tego, żeby łatwo trafić w wierzchołki.`,
    trap: `Prądy i tak liczymy i rysujemy od początku układu (jak w kroku 1). Trójkąt to tylko inna forma tego samego rysunku – nie musisz rysować obu, chyba że prowadząca o to poprosi.`,
    content: (
      <>
        <Eq tex={`${sym('U', 'AB')} + ${sym('U', 'BC')} + ${sym('U', 'CA')} = ${talg(add(s.U.AB, s.U.BC, s.U.CA))}`} note="suma napięć międzyfazowych zawsze wynosi zero – trójkąt się zamyka" />
        <Eq
          tex={`|${sym('E', 'A')}| = \\frac{${tn(Umod)}}{\\sqrt{3}} = ${tn(Umod / Math.sqrt(3))}\\,\\mathrm{V}, \\qquad ${sym('E', 'A')} = ${tpol(V.A, { unit: 'V' })}`}
          note="kąt E_A = kąt U_{AB} − 30°"
        />
      </>
    ),
    drawingFn: () =>
      `zaznacz trzy punkty A, B, C – końce przerywanych strzałek E_A, E_B, E_C (każda co 120°). Połącz je: od B do A to U_{AB}, od C do B to U_{BC}, od A do C to U_{CA}. Groty zawsze przy pierwszej literze indeksu.`,
    diagram: {
      vectors: [
        ...LINES.map((p) => ({ id: 'V' + p, z: V[p], kind: 'U', label: p, sub: '', color: 'var(--muted)', dashed: true, width: 1.3 })),
        { id: 'TAB', z: s.U.AB, from: V.B, kind: 'U', label: 'U', sub: 'AB', color: DCOL.AB, width: 2.6, labelMid: true },
        { id: 'TBC', z: s.U.BC, from: V.C, kind: 'U', label: 'U', sub: 'BC', color: DCOL.BC, width: 2.6, labelMid: true },
        { id: 'TCA', z: s.U.CA, from: V.A, kind: 'U', label: 'U', sub: 'CA', color: DCOL.CA, width: 2.6, labelMid: true },
      ],
      arcs: [],
      ownScale: true, // osobny rysunek – własna skala, żeby trójkąt był duży
    },
  })

  /* 3. Impedancje */
  const zLine = (b) => {
    const z = s.Z[b]
    const k = zKind(z)
    const m = abs(z)
    const a = arg(z)
    const Z = sym('Z', b)
    if (k === 'R') return <Eq key={b} tex={`${Z} = R = ${tn(m)}${tunit('Ω')} = ${tn(m)}\\,e^{j0^\\circ}${tunit('Ω')}`} />
    if (k === 'L') return <Eq key={b} tex={`${Z} = jX_L = j${tn(m)}${tunit('Ω')} = ${tpol(null, { mod: m, deg: 90, unit: 'Ω' })}`} />
    if (k === 'C') return <Eq key={b} tex={`${Z} = -jX_C = -j${tn(m)}${tunit('Ω')} = ${tpol(null, { mod: m, deg: -90, unit: 'Ω' })}`} />
    return (
      <Eq
        key={b}
        tex={`\\begin{aligned} ${Z} &= ${talg(z, 'Ω')} \\\\ |${Z}| &= \\sqrt{${tn(z.re)}^2 + (${tn(z.im)})^2} = ${niceRoot(m) ? `${tpol(null, { mod: m, deg: 0, root: true })} \\approx ${tn(m)}` : tn(m)}${tunit('Ω')} \\\\ \\varphi_{${R(b)}} &= \\operatorname{arctg}\\frac{${tn(z.im)}}{${tn(z.re)}} = ${tdeg(a)} \\\\ ${Z} &= ${tpol(null, { mod: m, deg: a, unit: 'Ω' })} \\end{aligned}`}
      />
    )
  }
  steps.push({
    key: 'Z',
    title: 'Krok 3. Impedancje w postaci wykładniczej',
    mood: 'talk',
    highlight: ['Z'],
    gnome: `Prądy fazowe policzymy z prawa Ohma – dzieleniem, a dzielić najłatwiej w postaci wykładniczej. Rezystor ma kąt 0°, cewka +90° ($jX_L$), kondensator −90° ($-jX_C$). Dla $Z = x + jy$: moduł $\\sqrt{x^2 + y^2}$, kąt $\\operatorname{arctg}\\frac{y}{x}$.`,
    trap: `Kondensator to MINUS j: $Z = -jX_C = X_C\\,e^{-j90^\\circ}$. Pomyłka znaku obraca prąd o 180°!`,
    content: <>{BR.map(zLine)}</>,
    diagram: { vectors: vU(), arcs: [] },
  })

  /* 4–6. Prądy fazowe */
  BR.forEach((b, idx) => {
    const zu = s.U[b]
    const zz = s.Z[b]
    const k = zKind(zz)
    const raw = r1(arg(zu) - arg(zz))
    const fx = angleFix(raw)
    const phiZ = arg(zz)
    let how
    if (k === 'R') how = `Rezystor: kąt 0°, więc prąd idzie RAZEM z napięciem – strzałka I_{${b}} leży na U_{${b}}, tylko jest krótsza (inna skala).`
    else if (k === 'L') how = `Cewka: dzielimy przez $e^{j90^\\circ}$, czyli od kąta napięcia ODEJMUJEMY 90°. Prąd spóźnia się – obracamy strzałkę U_{${b}} o 90° ZGODNIE z ruchem wskazówek zegara.`
    else if (k === 'C') how = `Kondensator: dzielimy przez $e^{-j90^\\circ}$, czyli do kąta napięcia DODAJEMY 90° (minus i minus daje plus). Prąd wyprzedza – obracamy U_{${b}} o 90° PRZECIWNIE do ruchu wskazówek zegara.`
    else
      how = `Impedancja o kącie ${fdeg(phiZ)}: od kąta napięcia odejmujemy ${fdeg(phiZ)}. ${phiZ > 0 ? 'Charakter indukcyjny – prąd obracamy zgodnie z ruchem wskazówek zegara.' : 'Charakter pojemnościowy – prąd obracamy przeciwnie do ruchu wskazówek zegara.'}`
    const prev = BR.slice(0, idx)
    const rot = -phiZ
    steps.push({
      key: 'I' + b,
      title: `Krok ${4 + idx}. Prąd fazowy I_{${b}}`,
      mood: fx ? 'think' : 'talk',
      highlight: ['I' + b, 'Z'],
      gnome:
        (idx === 0
          ? `Prąd w gałęzi = napięcie tej gałęzi / jej impedancja. W postaci wykładniczej moduły DZIELIMY, a kąty ODEJMUJEMY. `
          : '') +
        how +
        (fx ? ` Kąt wyszedł ${fdeg(raw)} – poprawiamy go: ${fx.text}.` : ''),
      trap: fx
        ? `Jak poprawić kąt? Jeśli jest mniejszy niż −180°, dodaj 360° (np. −365° + 360° = −5°). Jeśli większy niż 180°, odejmij 360° (np. 400° − 360° = 40°). Kalkulator w trybie CMPLX zrobi to sam.`
        : undefined,
      content: (
        <Eq
          note={fx ? angleNote(raw) : undefined}
          tex={`${sym('I', b)} = \\frac{${sym('U', b)}}{${sym('Z', b)}} = \\frac{${tpol(zu)}}{${tpol(zz)}} = ${tn(abs(zu) / abs(zz))}\\,e^{${angDiff(arg(zu), arg(zz))}} = ${tn(abs(zu) / abs(zz))}\\,${texpRaw(raw)}${fx ? ` = ${tpol(s.Iph[b], { unit: 'A', root: true })}` : '\\,\\mathrm{A}'}`}
        />
      ),
      drawingFn: (sc) =>
        (idx === 0 ? `prądy mają własną skalę: 1 kratka = ${fmtNum(sc.I)} A. ` : '') +
        (k === 'R'
          ? `I_{${b}} rysujesz na tej samej prostej co U_{${b}}, długość ${fmtNum(abs(s.Iph[b]) / sc.I, { digits: 1 })} kratki.`
          : `przyłóż kątomierz do U_{${b}} i obróć o ${fdeg(Math.abs(rot))} ${rot < 0 ? 'zgodnie z ruchem wskazówek zegara' : 'przeciwnie do ruchu wskazówek zegara'}. Wychodzi kierunek ${fdeg(arg(s.Iph[b]))}; długość ${fmtNum(abs(s.Iph[b]) / sc.I, { digits: 1 })} kratki.`),
      diagram: {
        vectors: [...vU(b), ...vIph(prev), ...vIph([b], b)],
        arcs:
          k === 'R'
            ? []
            : [{ id: 'rot' + b, a1: arg(zu), a2: arg(s.Iph[b]), label: `${rot > 0 ? '+' : '−'}${fdeg(Math.abs(rot))}`, color: DCOL[b] }],
      },
    })
  })

  /* 7. Kirchhoff */
  steps.push({
    key: 'kirch',
    title: 'Krok 7. Prądy przewodowe – I prawo Kirchhoffa',
    mood: 'think',
    highlight: ['nodeA', 'nodeB', 'nodeC', 'Iph', 'I'],
    gnome:
      `Prąd w przewodzie to NIE to samo co prąd w gałęzi. Patrzymy na węzeł A (kropka na schemacie): wpływa do niego I_A (z przewodu) i I_{CA} (z gałęzi CA), wypływa I_{AB}. Suma wpływających = suma wypływających: $I_A + I_{CA} = I_{AB}$, więc $I_A = I_{AB} - I_{CA}$. ` +
      `Ściągawka: prąd przewodowy = prąd gałęzi, w której litera stoi NA POCZĄTKU, minus prąd gałęzi, w której stoi NA KOŃCU. Dla A: I_{AB} − I_{CA}.`,
    trap: `Nie zamieniaj kolejności! $I_{CA} - I_{AB}$ to strzałka dokładnie w drugą stronę (różnica 180°).`,
    content: (
      <>
        <Eq
          tex={`\\begin{aligned} \\text{węzeł A:}\\quad & ${sym('I', 'A')} + ${sym('I', 'CA')} - ${sym('I', 'AB')} = 0 & \\Rightarrow\\quad ${sym('I', 'A')} &= ${sym('I', 'AB')} - ${sym('I', 'CA')} \\\\ \\text{węzeł B:}\\quad & ${sym('I', 'B')} + ${sym('I', 'AB')} - ${sym('I', 'BC')} = 0 & \\Rightarrow\\quad ${sym('I', 'B')} &= ${sym('I', 'BC')} - ${sym('I', 'AB')} \\\\ \\text{węzeł C:}\\quad & ${sym('I', 'C')} + ${sym('I', 'BC')} - ${sym('I', 'CA')} = 0 & \\Rightarrow\\quad ${sym('I', 'C')} &= ${sym('I', 'CA')} - ${sym('I', 'BC')} \\end{aligned}`}
        />
        <p className="muted small">
          <Rich>{'Odejmować można tylko w postaci algebraicznej ($x + jy$) – zamieniamy prądy fazowe:'}</Rich>
        </p>
        {BR.map((b) => (
          <Eq key={b} tex={`${sym('I', b)} = ${tpol(s.Iph[b])} = ${talg(s.Iph[b], 'A')}`} />
        ))}
      </>
    ),
    curiosityLabel: 'Ciekawostka: jak liczy prowadząca (cos + j·sin)',
    curiosity: (
      <>
        <p>Na kartce prowadząca od razu rozpisuje każdy prąd jako <Rich>{'$|I|(\\cos\\varphi + j\\sin\\varphi)$'}</Rich>:</p>
        {BR.map((b) => {
          const z = s.Iph[b]
          const a = arg(z)
          return (
            <Eq
              key={b}
              tex={`${sym('I', b)} = ${tn(abs(z))}\\left(\\cos ${tdeg(a)} + j\\sin ${tdeg(a)}\\right) = ${talg(z)}`}
            />
          )
        })}
      </>
    ),
    diagram: { vectors: [...vU(), ...vIph(BR)], arcs: [] },
  })

  /* 8–10. Prądy przewodowe */
  LINES.forEach((p, idx) => {
    const o = NODE[p].out
    const i = NODE[p].in
    const Io = s.Iph[o]
    const Ii = s.Iph[i]
    const res = s.I[p]
    const minusIi = scale(Ii, -1)
    const mo = abs(Io)
    const mi = abs(Ii)
    const same = Math.abs(mo - mi) < 1e-6
    const ao = arg(Io)
    const ai = arg(Ii)
    const c = (x) => tn(x, { digits: 3 })
    const par = (x) => (x < -1e-9 ? `(${c(x)})` : c(x))
    const cosTex = same
      ? `${tn(mo)}\\left(\\cos ${tdeg(ao)} + j\\sin ${tdeg(ao)} - \\cos ${tdeg(ai)} - j\\sin ${tdeg(ai)}\\right) \\\\ &= ${tn(mo)}\\left[\\left(${c(Math.cos(ao * RAD))} - ${par(Math.cos(ai * RAD))}\\right) + j\\left(${c(Math.sin(ao * RAD))} - ${par(Math.sin(ai * RAD))}\\right)\\right]`
      : `${tn(mo)}\\left(\\cos ${tdeg(ao)} + j\\sin ${tdeg(ao)}\\right) - ${tn(mi)}\\left(\\cos ${tdeg(ai)} + j\\sin ${tdeg(ai)}\\right)`
    const pf = polarFromAlg(sym('I', p), res, 'A')
    const flip = r1(ai + 180)
    const flipFx = angleFix(flip)
    steps.push({
      key: 'IL' + p,
      title: `Krok ${8 + idx}. Prąd przewodowy I_${p}`,
      mood: 'talk',
      highlight: ['I' + p, 'node' + p, 'I' + o, 'I' + i],
      gnome:
        `$I_${p} = I_{${o}} - I_{${i}}$. Odejmujemy w postaci algebraicznej: osobno części rzeczywiste, osobno urojone. ` +
        `Na wykresie odejmowanie to DODAWANIE strzałki odwróconej: od grotu I_{${o}} przykładamy −I_{${i}} (ta sama długość co I_{${i}}, ale grot w przeciwną stronę – kąt ±180°). I_${p} to strzałka od początku układu do końca tej łamanej.` +
        (idx === 0 ? ` Wynik zamieniamy z powrotem na moduł i kąt – moduł będzie potrzebny dla amperomierza, kąt dla watomierza.` : ''),
      trap:
        idx === 0
          ? `Prądu przewodowego NIE dostaniesz odejmując moduły (${fmtNum(mo)} − ${fmtNum(mi)}). Odejmujemy strzałki, czyli liczby zespolone.`
          : undefined,
      content: (
        <>
          <Eq
            tex={`\\begin{aligned} ${sym('I', p)} &= ${sym('I', o)} - ${sym('I', i)} = ${tparen(Io)} - ${tparen(Ii)} \\\\ &= ${talg(res, 'A')} \\end{aligned}`}
          />
          <Eq tex={pf.tex} note={pf.note} />
          <Eq tex={`${sym('I', p)} = ${tpol(res, { unit: 'A' })}`} />
        </>
      ),
      curiosityLabel: 'Tak liczy prowadząca (cos + j·sin)',
      curiosity: (
        <>
          <p>Prowadząca nie zamienia osobno – od razu rozpisuje obie strzałki i odejmuje:</p>
          <Eq tex={`\\begin{aligned} ${sym('I', p)} &= ${cosTex} \\\\ &= ${talg(res, 'A')} \\end{aligned}`} />
        </>
      ),
      drawingFn: (sc) =>
        `od grotu I_{${o}} narysuj strzałkę równoległą do I_{${i}}, ale skierowaną w przeciwną stronę (kąt ${fdeg(ai)} + 180° = ${fdeg(flip)}${flipFx ? `, poprawiony: ${flipFx.text}` : ''}), długość ${fmtNum(mi / sc.I, { digits: 1 })} kratki. Potem połącz początek układu z końcem tej strzałki – to I_${p} (${fmtNum(abs(res) / sc.I, { digits: 1 })} kratki).`,
      diagram: {
        vectors: [
          ...vU().map((v) => ({ ...v, width: 1.2 })),
          ...vIph(BR, o).map((v) => (v.sub === i ? { ...v, width: 1.4 } : v)),
          { id: 'm' + i + p, z: minusIi, from: Io, kind: 'I', label: '−I', sub: i, color: DCOL[i], dashed: true, width: 2 },
          ...vIl(LINES.slice(0, idx)).map((v) => ({ ...v, width: 1.8 })),
          ...vIl([p], p),
        ],
        arcs: [],
      },
    })
  })

  /* 11. Sprawdzenie */
  steps.push({
    key: 'check',
    title: 'Krok 11. Sprawdzenie: I_A + I_B + I_C = 0',
    mood: 'happy',
    highlight: ['I'],
    gnome: `Nie ma przewodu neutralnego, więc to, co wpływa jednymi przewodami, musi wypłynąć innymi: $I_A + I_B + I_C = 0$. Na wykresie strzałki ułożone jedna za drugą tworzą zamknięty trójkąt. Jeśli u Ciebie nie wychodzi zero – szukaj błędu, zanim pójdziesz dalej!`,
    content: (
      <Eq
        tex={`${sym('I', 'A')} + ${sym('I', 'B')} + ${sym('I', 'C')} = ${tparen(s.I.A)} + ${tparen(s.I.B)} + ${tparen(s.I.C)} = ${talg(s.sum)}`}
      />
    ),
    drawingFn: () => `przyłóż I_B do grotu I_A, a I_C do grotu I_B – grot I_C musi trafić z powrotem w początek układu.`,
    diagram: {
      vectors: [
        ...vIl(LINES),
        { id: 'cB', z: s.I.B, from: s.I.A, kind: 'I', color: DCOL.B, dashed: true },
        { id: 'cC', z: s.I.C, from: add(s.I.A, s.I.B), kind: 'I', color: DCOL.C, dashed: true },
      ],
      arcs: [],
    },
  })

  /* 12. Amperomierz */
  const ammBranch = task.ammeter.length === 2
  const ammZ = ammBranch ? s.Iph[task.ammeter] : s.I[task.ammeter]
  steps.push({
    key: 'amm',
    title: 'Krok 12. Amperomierz',
    mood: 'talk',
    highlight: ['amm'],
    gnome: ammBranch
      ? `Amperomierz stoi W GAŁĘZI ${task.ammeter} trójkąta, więc mierzy prąd FAZOWY I_{${task.ammeter}} – tylko jego moduł (amperomierz nie zna kątów).`
      : `Amperomierz stoi w przewodzie ${task.ammeter}, więc mierzy prąd PRZEWODOWY I_${task.ammeter} – tylko moduł, bez kąta.`,
    trap: ammBranch
      ? `Uważaj, gdzie stoi przyrząd: w gałęzi – prąd fazowy, w przewodzie – przewodowy. Przy odbiorniku symetrycznym przewodowy jest √3 razy większy.`
      : `Nie podawaj prądu fazowego! W przewodzie płynie I_${task.ammeter} = różnica dwóch prądów fazowych.`,
    content: (
      <Eq
        tex={`\\text{(A)} = |${sym('I', task.ammeter)}| = ${niceRoot(abs(ammZ)) ? `${tpol(null, { mod: abs(ammZ), deg: 0, root: true })} \\approx ${tn(abs(ammZ))}` : tn(abs(ammZ))}\\,\\mathrm{A}`}
      />
    ),
    diagram: {
      vectors: [
        ...vU().map((v) => ({ ...v, width: 1.2 })),
        ...(ammBranch ? vIph([task.ammeter], task.ammeter).map((v) => ({ ...v, width: 3.4 })) : vIl([task.ammeter], task.ammeter)),
      ],
      arcs: [],
    },
  })

  /* 13. Watomierz – napięcie */
  const fwd = isForward(wa, wb)
  const Uw = s.Uw
  const base = fwd ? null : wb + wa
  const rawRev = base ? r1(arg(s.U[base]) + 180) : 0
  const revFx = base ? angleFix(rawRev) : null
  steps.push({
    key: 'wattU',
    title: 'Krok 13. Watomierz – które napięcie mierzy?',
    mood: 'think',
    highlight: ['watt'],
    gnome: fwd
      ? `Cewka napięciowa łączy przewody ${wa} (gwiazdka) i ${wb}, więc mierzy U_{${wn}} – a to napięcie mamy już z kroku 1. Nic nie liczymy!`
      : `Cewka napięciowa łączy przewody ${wa} (gwiazdka) i ${wb}, więc mierzy U_{${wn}}. Takiego napięcia nie mamy wprost – mamy U_{${base}}. Zamiana indeksów to zmiana znaku: $U_{${wn}} = -U_{${base}}$, a minus to obrót o 180°.`,
    trap: fwd ? undefined : `Kąt +180° albo −180° – wszystko jedno, to ta sama strzałka. Wybierz ten, który daje wynik w przedziale (−180°, 180°].`,
    content: fwd ? (
      <Eq tex={`${UwSym} = ${tpol(Uw, { unit: 'V' })}`} />
    ) : (
      <Eq
        note={revFx ? angleNote(rawRev) : undefined}
        tex={`${UwSym} = -${sym('U', base)} = ${sym('U', base)}\\,e^{j180^\\circ} = ${tn(abs(Uw))}\\,e^{j(${tn(r1(arg(s.U[base])), { digits: 1 })}^\\circ + 180^\\circ)} = ${tn(abs(Uw))}\\,${texpRaw(rawRev)}${revFx ? ` = ${tpol(Uw, { unit: 'V' })}` : '\\,\\mathrm{V}'}`}
      />
    ),
    diagram: {
      vectors: fwd
        ? [...vU(wn)]
        : [
            ...vU().map((v) => ({ ...v, width: 1.3 })),
            { id: 'Uw', z: Uw, kind: 'U', label: 'U', sub: wn, color: DCOL.W, width: 3.2 },
          ],
      arcs: [],
    },
  })

  /* 14. Watomierz – kąt i moc */
  const phiU = arg(Uw)
  const phiI = arg(s.Iw)
  const psiRaw = r1(phiU - phiI)
  const psiFx = angleFix(psiRaw)
  const P = s.P
  let extra = ''
  if (Math.abs(P) < 1e-6) extra = ` Wyszło cos 90° = 0, więc watomierz pokazuje 0 W. To nie błąd: napięcie i prąd są prostopadłe.`
  else if (P < 0) extra = ` Kąt jest większy niż 90°, cos jest ujemny – watomierz pokazuje wartość UJEMNĄ. Taki wynik też jest poprawny.`
  steps.push({
    key: 'wattP',
    title: 'Krok 14. Watomierz – kąt i moc',
    mood: Math.abs(P) < 1e-6 || P < 0 ? 'warn' : 'talk',
    highlight: ['watt'],
    gnome: `Watomierz zawsze tak samo: $P = |U|\\cdot|I|\\cdot\\cos\\psi$, gdzie ψ to kąt między strzałką napięcia a strzałką prądu: $\\psi = \\varphi_U - \\varphi_I$.` + extra,
    trap: `Bierzemy prąd PRZEWODOWY I_${w.i} (ten, który płynie przez cewkę prądową), a nie prąd fazowy gałęzi!`,
    content: (
      <Eq
        note={psiFx ? angleNote(psiRaw) : undefined}
        tex={`\\begin{aligned} \\varphi_U &= ${tdeg(phiU)}, \\qquad \\varphi_I = ${tdeg(phiI)} \\\\ \\psi &= \\varphi_U - \\varphi_I = ${tdeg(phiU)} - (${tdeg(phiI)}) = ${tn(psiRaw, { digits: 1 })}^\\circ${psiFx ? ` = ${tdeg(psiFx.norm)}` : ''} \\\\ P &= |${UwSym}|\\cdot|${sym('I', w.i)}|\\cdot\\cos\\psi \\\\ &= ${tn(abs(Uw))}\\cdot ${tn(abs(s.Iw))}\\cdot\\cos(${tdeg(s.psi)}) \\\\ &= ${tn(abs(Uw))}\\cdot ${tn(abs(s.Iw))}\\cdot ${Math.cos(s.psi * RAD) < -1e-9 ? `(${tn(Math.cos(s.psi * RAD), { digits: 3 })})` : tn(Math.cos(s.psi * RAD), { digits: 3 })} = \\boxed{${tn(P)}\\,\\mathrm{W}} \\end{aligned}`}
      />
    ),
    drawingFn: () => `zaznacz łuk od strzałki U_{${wn}} do strzałki I_${w.i} i podpisz kąt ψ = ${fdeg(Math.abs(s.psi))}.`,
    diagram: {
      vectors: [
        { id: 'Uw', z: Uw, kind: 'U', label: 'U', sub: wn, color: fwd ? DCOL[wn] : DCOL.W, width: 3.2 },
        { id: 'Iw', z: s.Iw, kind: 'I', label: 'I', sub: w.i, color: DCOL[w.i], width: 3 },
      ],
      arcs: [{ id: 'psi', a1: phiU, a2: phiI, label: `ψ = ${fdeg(Math.abs(s.psi))}`, color: 'var(--ph-w)' }],
    },
  })

  /* 15. Wynik */
  steps.push({
    key: 'sum',
    title: 'Wynik i pełny wykres wskazowy',
    mood: 'happy',
    highlight: [],
    gnome:
      `Gotowe! Droga przy trójkącie: napięcia międzyfazowe (±120°) → Z wykładniczo → prądy fazowe $I = \\frac{U}{Z}$ → prądy przewodowe z Kirchhoffa (odejmowanie!) → przyrządy. Wykres rysuj równolegle: najpierw U, potem prądy fazowe, na końcu przewodowe.` +
      (task.model
        ? ` W notatkach z zajęć wynik watomierza zapisano skrótem „200 · 5,17 = 1 kW” – pełny rachunek to 200 · 5,176 · cos(−15°) = 1000 W, czyli dokładnie 1 kW.`
        : ''),
    content: (
      <div className="result">
        <Eq
          tex={`\\begin{aligned} ${sym('I', 'AB')} &= ${tpol(s.Iph.AB, { unit: 'A' })} & ${sym('I', 'A')} &= ${tpol(s.I.A, { unit: 'A' })} \\\\ ${sym('I', 'BC')} &= ${tpol(s.Iph.BC, { unit: 'A' })} & ${sym('I', 'B')} &= ${tpol(s.I.B, { unit: 'A' })} \\\\ ${sym('I', 'CA')} &= ${tpol(s.Iph.CA, { unit: 'A' })} & ${sym('I', 'C')} &= ${tpol(s.I.C, { unit: 'A' })} \\\\ \\text{(A)} &= ${tn(s.amm)}\\,\\mathrm{A} & \\text{(W)} &= ${tn(P)}\\,\\mathrm{W} \\end{aligned}`}
        />
      </div>
    ),
    diagram: { vectors: [...vU().map((v) => ({ ...v, width: 1.6 })), ...vIph(BR).map((v) => ({ ...v, width: 1.5 })), ...vIl(LINES)], arcs: [] },
  })

  // Jedna skala dla całego zadania – kratki nie zmieniają się między krokami.
  const sc = phasorScale(steps.flatMap((st) => st.diagram.vectors), { hand: true })
  for (const st of steps) {
    if (!st.diagram.ownScale) st.diagram.scale = sc
    if (st.drawingFn) st.drawing = st.drawingFn(sc)
  }
  return { steps, sol: s }
}

