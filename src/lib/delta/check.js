import { abs, arg, sub, normDeg, scale, RAD } from '../complex.js'
import { safeParse } from '../parse.js'
import { checkField } from '../check.js'
import { solveDelta, BR, LINES, NODE, isForward } from './solver.js'

const SHIFT = { AB: 0, BC: -120, CA: -240 }

/** Pola do wpisania w zadaniu ćwiczeniowym (trójkąt). */
export function deltaFields(task) {
  const s = solveDelta(task)
  const g = task.U.given
  const [wa, wb] = task.watt.u
  const wn = wa + wb
  const f = []
  for (const b of BR.filter((x) => x !== g)) {
    const later = SHIFT[b] - SHIFT[g] === -120 || SHIFT[b] - SHIFT[g] === 240
    f.push({
      key: 'U' + b,
      label: `U_{${b}}`,
      unit: 'V',
      type: 'c',
      ref: s.U[b],
      hint: `Ten sam moduł co U_{${g}}. Kolejność AB → BC → CA: U_{${b}} jest ${later ? 'PO' : 'PRZED'} U_{${g}}, więc ${later ? 'odejmujesz 120°' : 'dodajesz 120°'}${SHIFT[b] - SHIFT[g] === -240 ? ' (albo odejmujesz 240°)' : ''}.`,
    })
  }
  for (const b of BR)
    f.push({
      key: 'I' + b,
      label: `I_{${b}}`,
      unit: 'A',
      type: 'c',
      ref: s.Iph[b],
      hint: `I_{${b}} = U_{${b}} / Z_{${b}}. Moduły dzielisz, kąty odejmujesz. Kąt poza (−180°, 180°]? Dodaj lub odejmij 360°.`,
    })
  for (const p of LINES)
    f.push({
      key: 'IL' + p,
      label: `I_${p}`,
      unit: 'A',
      type: 'c',
      ref: s.I[p],
      hint: `I_${p} = I_{${NODE[p].out}} − I_{${NODE[p].in}} (gałąź z literą ${p} na początku minus gałąź z ${p} na końcu). Odejmuj w postaci x + jy.`,
    })
  if (!isForward(wa, wb))
    f.push({
      key: 'Uw',
      label: `U_{${wn}} (napięcie watomierza)`,
      unit: 'V',
      type: 'c',
      ref: s.Uw,
      hint: `U_{${wn}} = −U_{${wb + wa}}: minus to obrót o 180°.`,
    })
  const branch = task.ammeter.length === 2
  f.push({
    key: 'amm',
    label: 'wskazanie amperomierza',
    unit: 'A',
    type: 'r',
    ref: s.amm,
    hint: branch
      ? `Amperomierz stoi w gałęzi ${task.ammeter} – mierzy moduł prądu fazowego I_{${task.ammeter}}.`
      : `Amperomierz stoi w przewodzie ${task.ammeter} – mierzy moduł prądu przewodowego I_${task.ammeter}.`,
  })
  f.push({ key: 'P', label: 'wskazanie watomierza', unit: 'W', type: 'r', ref: s.P, hint: `P = |U_{${wn}}|·|I_${task.watt.i}|·cos(φ_U − φ_I) – prąd przewodowy!` })
  return { fields: f, sol: s }
}

const close = (z, ref) => abs(sub(z, ref)) <= 0.025 * abs(ref) + 0.03
const near = (a, b) => Math.abs(a - b) <= Math.max(0.02 * Math.abs(b), 0.05)

/** Ocena odpowiedzi: najpierw typowe błędy przy trójkącie, potem ogólne podpowiedzi z działu gwiazda. */
export function deltaCheck(field, input, task, sol) {
  const base = checkField(field, input, task, sol)
  if (base.status !== 'bad') return base
  const r = safeParse(input)
  if (!r.ok || !r.value) return base
  const z = r.value

  if (field.key.startsWith('IL')) {
    const p = field.key.slice(2)
    const { out, in: inn } = NODE[p]
    for (const b of BR)
      if (close(z, sol.Iph[b]))
        return { status: 'bad', msg: `To jest prąd FAZOWY I_{${b}}. W przewodzie płynie różnica: I_${p} = I_{${out}} − I_{${inn}}.` }
    if (close(z, scale(field.ref, -1)))
      return { status: 'bad', msg: `Odwrotna kolejność odejmowania (wynik obrócony o 180°). Ma być I_${p} = I_{${out}} − I_{${inn}}, nie odwrotnie.` }
    const dm = Math.abs(abs(sol.Iph[out]) - abs(sol.Iph[inn]))
    if (abs(z) > 1e-6 && near(abs(z), dm) && Math.abs(dm - abs(field.ref)) > 0.05 * abs(field.ref))
      return { status: 'bad', msg: 'Wygląda na odejmowanie modułów. Odejmujemy strzałki – w postaci x + jy!' }
  }

  if (field.key.startsWith('U') && field.key !== 'Uw') {
    const d = Math.abs(normDeg(arg(z) - arg(field.ref)))
    if (Math.abs(abs(z) - abs(field.ref)) < 0.03 * abs(field.ref) && (Math.abs(d - 120) < 3 || Math.abs(d - 240) < 3))
      return { status: 'bad', msg: 'Moduł dobry, kąt przesunięty o 120°. Kolejność AB → BC → CA: każde następne napięcie to −120°, poprzednie to +120°.' }
  }

  if (field.key.startsWith('I') && !field.key.startsWith('IL')) {
    const b = field.key.slice(1)
    const d = Math.abs(normDeg(arg(z) - arg(field.ref)))
    if (Math.abs(abs(z) - abs(field.ref)) < 0.03 * abs(field.ref) + 0.03 && Math.abs(d - 180) < 3)
      return { status: 'bad', msg: `Moduł dobry, ale prąd odwrócony o 180°. Sprawdź znak impedancji: cewka +j, kondensator −j. I_{${b}} płynie od ${b[0]} do ${b[1]}.` }
  }

  if (field.type === 'r') {
    const v = Math.abs(z.im) > 1e-6 ? abs(z) : z.re
    if (field.key === 'amm') {
      const branch = task.ammeter.length === 2
      if (branch && LINES.some((p) => near(v, abs(sol.I[p]))))
        return { status: 'bad', msg: 'To moduł prądu PRZEWODOWEGO. Amperomierz stoi w gałęzi trójkąta – mierzy prąd fazowy.' }
      if (!branch && BR.some((b) => near(v, abs(sol.Iph[b]))))
        return { status: 'bad', msg: 'To moduł prądu FAZOWEGO (z gałęzi). Amperomierz stoi w przewodzie – mierzy prąd przewodowy.' }
    }
    if (field.key === 'P') {
      const U = abs(sol.Uw)
      for (const b of BR) {
        const Pph = U * abs(sol.Iph[b]) * Math.cos((arg(sol.Uw) - arg(sol.Iph[b])) * RAD)
        if (Math.abs(Pph - field.ref) > 1 && near(v, Pph))
          return { status: 'bad', msg: `Użyto prądu fazowego I_{${b}}. Cewka prądowa stoi w przewodzie – bierzemy prąd przewodowy I_${task.watt.i}.` }
      }
    }
  }
  return base
}
