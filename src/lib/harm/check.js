import { abs, arg, sub, div, normDeg } from '../complex.js'
import { safeParse } from '../parse.js'
import { checkField } from '../check.js'
import { solveHarm, solveHarmonic, SQ2 } from './solver.js'

const supU = (k) => '⁽' + String(k).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) + '⁾'

/** Pola do wpisania w zadaniu ćwiczeniowym (wyższe harmoniczne). */
export function harmFields(task) {
  const s = solveHarm(task)
  const f = []
  for (const h of s.harms)
    f.push({
      key: 'E' + h.k,
      label: `E${supU(h.k)} (wskaz ${h.k}. harmonicznej)`,
      unit: 'V',
      type: 'c',
      ref: h.E,
      hint: `Liczba przed sinusem to amplituda – podziel ją przez √2. Kąt to faza z nawiasu sinusa${h.term.fn === 'cos' ? ' (cos x = sin(x + 90°) – dodaj 90°)' : ''}.`,
    })
  if (s.U0)
    f.push({
      key: 'I0',
      label: 'I⁽⁰⁾ (prąd stały)',
      unit: 'A',
      type: 'r',
      ref: s.I0,
      hint: 'Dla prądu stałego cewka to zwarcie (zwykły przewód), a kondensator to przerwa. Przerysuj obwód i policz z prawa Ohma.',
    })
  for (const h of s.harms)
    f.push({
      key: 'I' + h.k,
      label: `I${supU(h.k)}`,
      unit: 'A',
      type: 'c',
      ref: h.I,
      hint:
        h.k === 1
          ? 'Reaktancje jak w treści. Z = (szeregowe) + iloczyn/suma gałęzi równoległych, potem I = E / Z. Jeśli wyjdzie dzielenie przez zero w gałęziach równoległych – to rezonans i I = 0.'
          : `Nowe reaktancje: cewka ${h.k}·X_L, kondensator X_C/${h.k}. Sprawdź, czy nie ma rezonansu (X_L = X_C). Potem I = E / Z.`,
    })
  f.push({ key: 'amm', label: 'wskazanie amperomierza', unit: 'A', type: 'r', ref: s.amm, hint: 'Pierwiastek z sumy kwadratów wartości skutecznych: √((I⁽⁰⁾)² + |I⁽¹⁾|² + …).' })
  f.push({ key: 'volt', label: 'wskazanie woltomierza', unit: 'V', type: 'r', ref: s.volt, hint: 'Woltomierz mierzy napięcie źródła: √(U₀² + E⁽¹⁾² + …) – wartości skuteczne, czyli amplitudy / √2.' })
  return { fields: f, sol: s }
}

const near = (a, b) => Math.abs(a - b) <= Math.max(0.02 * Math.abs(b), 0.05)
const closeC = (z, ref) => abs(sub(z, ref)) <= 0.025 * abs(ref) + 0.03

export function harmCheck(field, input, task, sol) {
  const base = checkField(field, input, task, sol)
  if (base.status !== 'bad') return base
  const r = safeParse(input)
  const z = r.value
  const v = Math.abs(z.im) > 1e-6 ? abs(z) : z.re
  const key = field.key

  if (key.startsWith('E')) {
    const h = sol.harms.find((x) => 'E' + x.k === key)
    if (near(abs(z), h.term.amp) && Math.abs(h.term.amp - h.Erms) > 0.01)
      return { status: 'bad', msg: `To amplituda (${h.term.ampTex ? 'wartość z przodu sinusa' : h.term.amp}). Wskaz to wartość SKUTECZNA – podziel przez √2.` }
    if (near(abs(z), h.Erms) && h.term.fn === 'cos' && Math.abs(Math.abs(normDeg(arg(z) - arg(h.E))) - 90) < 3)
      return { status: 'bad', msg: 'Moduł dobry. Cosinus zamieniamy na sinus: cos x = sin(x + 90°) – dodaj 90° do fazy.' }
    if (near(abs(z), h.Erms)) return { status: 'bad', msg: 'Moduł dobry, sprawdź kąt – to faza z nawiasu sinusa (bez ωt).' }
  }

  if (key === 'I0') {
    const allR = [...task.circuit.series, ...(task.circuit.branches || []).flat()].filter((e) => e.t === 'R').reduce((a, e) => a + e.x, 0)
    if (Math.abs(field.ref) < 1e-9) return { status: 'bad', msg: 'Prąd stały w ogóle nie płynie – kondensator dla prądu stałego to przerwa. Wpisz 0.' }
    if (near(v, -field.ref)) return { status: 'bad', msg: 'Zły znak – składowa stała napięcia jest ujemna, więc prąd stały też.' }
    if (allR && near(v, sol.U0 / allR))
      return { status: 'bad', msg: 'Wziąłeś wszystkie rezystory. Sprawdź, czy któraś gałąź nie jest zwarta (sama cewka) albo przerwana (kondensator).' }
    return { status: 'bad', msg: 'Dla prądu stałego: cewka = przewód, kondensator = przerwa. Zostają rezystory, przez które prąd naprawdę płynie.' }
  }

  if (key.startsWith('I')) {
    const h = sol.harms.find((x) => 'I' + x.k === key)
    if (abs(h.I) < 1e-9)
      return { status: 'bad', msg: `Tu jest rezonans prądów: gałęzie równoległe mają dla k = ${h.k} równe reaktancje, razem Z = ∞ (przerwa). Prąd tej harmonicznej = 0.` }
    if (near(abs(z), abs(h.I) * SQ2)) return { status: 'bad', msg: 'Wyszło √2 razy za dużo – do E wzięto amplitudę zamiast wartości skutecznej.' }
    if (near(abs(z), abs(h.I) / SQ2)) return { status: 'bad', msg: 'Wyszło √2 razy za mało – czy amplitudy nie podzielono przez √2 dwa razy?' }
    if (h.k > 1) {
      try {
        const wrong = solveHarmonic(task, 1, h.E)
        if (closeC(z, wrong.I) || (wrong.Z.open && abs(z) < 0.05))
          return { status: 'bad', msg: `Policzono z reaktancjami 1. harmonicznej. Dla k = ${h.k}: cewka ${h.k}·X_L, kondensator X_C/${h.k}.` }
      } catch {
        /* zwarcie przy złych reaktancjach – pomijamy */
      }
      try {
        // odwrotnie: cewka dzielona, kondensator mnożony
        const swapped = { ...task, circuit: swapLC(task.circuit, h.k) }
        const w2 = solveHarmonic(swapped, 1, h.E)
        if (!w2.Z.open && closeC(z, w2.I)) return { status: 'bad', msg: `Odwrotnie! Cewka ROŚNIE k razy (${h.k}·X_L), kondensator MALEJE k razy (X_C/${h.k}).` }
      } catch {
        /* nic */
      }
    }
    const Zh = h.Z.z
    if (Zh && near(abs(z), abs(div(h.E, Zh))) && Math.abs(Math.abs(normDeg(arg(z) - arg(h.I))) - 2 * Math.abs(arg(Zh))) < 3)
      return { status: 'bad', msg: 'Moduł dobry, kąt nie. Przy dzieleniu kąty ODEJMUJEMY: φ_I = φ_E − φ_Z.' }
  }

  if (key === 'amm') {
    const parts = [Math.abs(sol.I0), ...sol.harms.map((h) => abs(h.I))]
    if (near(v, parts.reduce((a, b) => a + b, 0)))
      return { status: 'bad', msg: 'To zwykła suma. Wartości skutecznych różnych harmonicznych nie dodajemy – liczymy pierwiastek z sumy KWADRATÓW.' }
    const amp = Math.sqrt(sol.I0 ** 2 + sol.harms.reduce((a, h) => a + 2 * abs(h.I) ** 2, 0))
    if (near(v, amp)) return { status: 'bad', msg: 'Użyto amplitud prądów (z √2). Amperomierz pokazuje wartość skuteczną – bierz moduły wskazów.' }
    return { status: 'bad', msg: 'Amperomierz: √((I⁽⁰⁾)² + |I⁽¹⁾|² + |I⁽²⁾|² + …). Składowe zerowe pomijasz.' }
  }

  if (key === 'volt') {
    const amp = Math.sqrt(sol.U0 ** 2 + sol.harms.reduce((a, h) => a + h.term.amp ** 2, 0))
    if (near(v, amp)) return { status: 'bad', msg: 'Użyto amplitud (liczb sprzed sinusa). Woltomierz pokazuje wartość skuteczną – każdą amplitudę podziel przez √2.' }
    const sum = Math.abs(sol.U0) + sol.harms.reduce((a, h) => a + h.Erms, 0)
    if (near(v, sum)) return { status: 'bad', msg: 'To zwykła suma. Liczymy pierwiastek z sumy kwadratów wartości skutecznych.' }
    return { status: 'bad', msg: 'Woltomierz: √(U₀² + |E⁽¹⁾|² + …). Napięcie bierzesz prosto z treści – nie z obwodu.' }
  }
  return base
}

/** Obwód z „odwróconym” przeliczeniem reaktancji (do wykrywania pomyłki). */
function swapLC(circuit, k) {
  const f = (e) => (e.t === 'L' ? { ...e, x: e.x / k } : e.t === 'C' ? { ...e, x: e.x * k } : e)
  return { series: circuit.series.map(f), branches: circuit.branches && circuit.branches.map((b) => b.map(f)) }
}
