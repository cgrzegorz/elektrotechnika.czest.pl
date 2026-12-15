// Generuje rozwiazania/elektrotechnika/trojkat.md – z tego samego silnika co aplikacja (src/lib/delta/solver.js).
// Uruchom: npm run solutions
import { writeFileSync } from 'node:fs'
import { LEARN, PRACTICE } from '../src/data/trojkat.js'
import { solveDelta, BR, LINES, NODE, isForward } from '../src/lib/delta/solver.js'
import { zKind } from '../src/lib/solver.js'
import { abs, arg, normDeg, RAD, fmtNum } from '../src/lib/complex.js'

const n = (x, d) => fmtNum(x, d === undefined ? {} : { digits: d })
const deg = (d) => n(Math.round(normDeg(d) * 10) / 10, 1) + '°'
const pol = (z, unit = '') => {
  const m = abs(z)
  if (m < 1e-9) return '0' + (unit ? ' ' + unit : '')
  const a = arg(z)
  return `${n(m)}${Math.abs(a) < 1e-9 ? '' : ` · e^(${a < 0 ? '−' : ''}j${deg(Math.abs(a))})`}${unit ? ' ' + unit : ''}`
}
const alg = (z, unit = '') => {
  const re = Math.abs(z.re) < 1e-9 ? 0 : z.re
  const im = Math.abs(z.im) < 1e-9 ? 0 : z.im
  let s
  if (im === 0) s = n(re)
  else if (re === 0) s = (im < 0 ? '−' : '') + 'j' + n(Math.abs(im))
  else s = `${n(re)} ${im < 0 ? '−' : '+'} j${n(Math.abs(im))}`
  return s + (unit ? ' ' + unit : '')
}
const t = (s) => s.replace(/_\{([^}]+)\}/g, '_$1').replace(/e\^\{([^}]+)\}/g, 'e^($1)')
const kindName = { R: 'rezystor', L: 'cewka', C: 'kondensator', Z: 'impedancja ogólna' }
const where = (a) => (a.length === 2 ? `gałąź ${a} (prąd fazowy)` : `przewód ${a} (prąd przewodowy)`)

function taskMd(task) {
  const s = solveDelta(task)
  const w = task.watt
  const wn = w.u.join('')
  const L = []
  L.push(`### ${task.id}. ${t(task.title)}`, '')
  if (task.intro) L.push(`_${t(task.intro)}_`, '')
  L.push('**Dane**', '')
  L.push(`- ${t(task.Utext)} (napięcie międzyfazowe)`)
  for (const b of BR) L.push(`- gałąź ${b}: ${t(task.Ztext[b])} (${kindName[zKind(task.Z[b])]})`)
  L.push(`- amperomierz: ${where(task.ammeter)}`)
  L.push(`- watomierz: prąd I_${w.i}, napięcie U_${wn}`, '')
  L.push('**Rozwiązanie**', '')
  L.push('| Krok | Wielkość | Postać wykładnicza | Postać algebraiczna |')
  L.push('|---|---|---|---|')
  for (const b of BR) L.push(`| 1. Napięcia międzyfazowe | U_${b} | ${pol(s.U[b], 'V')} | ${alg(s.U[b], 'V')} |`)
  for (const b of BR) L.push(`| 3. Impedancje | Z_${b} | ${pol(s.Z[b], 'Ω')} | ${alg(s.Z[b], 'Ω')} |`)
  for (const b of BR) L.push(`| 4. Prądy fazowe I = U/Z | I_${b} | ${pol(s.Iph[b], 'A')} | ${alg(s.Iph[b], 'A')} |`)
  for (const p of LINES) L.push(`| 5. Kirchhoff: I_${p} = I_${NODE[p].out} − I_${NODE[p].in} | I_${p} | ${pol(s.I[p], 'A')} | ${alg(s.I[p], 'A')} |`)
  L.push(`| 6. Sprawdzenie | I_A + I_B + I_C | ${pol(s.sum, 'A')} | ${alg(s.sum, 'A')} |`)
  if (!isForward(w.u[0], w.u[1])) L.push(`| 7. Napięcie watomierza | U_${wn} = −U_${w.u[1] + w.u[0]} | ${pol(s.Uw, 'V')} | ${alg(s.Uw, 'V')} |`)
  L.push('')
  L.push(`- **Amperomierz:** (A) = |I_${task.ammeter}| = **${n(s.amm)} A**`)
  const c = Math.cos(s.psi * RAD)
  L.push(
    `- **Watomierz:** φ_U = ${deg(arg(s.Uw))}, φ_I = ${deg(arg(s.Iw))}, ψ = ${deg(s.psi)}  ` +
      `\n  P = |U_${wn}| · |I_${w.i}| · cos ψ = ${n(abs(s.Uw))} · ${n(abs(s.Iw))} · ${c < -1e-9 ? `(${n(c, 3)})` : n(c, 3)} = **${n(s.P)} W**`,
  )
  L.push('')
  return L.join('\n')
}

const out = []
out.push('# Trójfaza – odbiornik w trójkąt: zadania i rozwiązania', '')
out.push('> Plik wygenerowany automatycznie poleceniem `npm run solutions` z silnika aplikacji')
out.push('> (`src/lib/delta/solver.js`, dane w `src/data/trojkat.js`). Nie edytuj ręcznie.', '')
out.push('## Założenia i konwencje', '')
out.push('- Odbiornik w trójkąt; dane jedno napięcie międzyfazowe. Kolejność AB → BC → CA: każde następne obrócone o −120°.')
out.push('- Prądy fazowe I_AB (od A do B), I_BC (od B do C), I_CA (od C do A): I_XY = U_XY / Z_XY.')
out.push('- Prądy przewodowe z I prawa Kirchhoffa: I_A = I_AB − I_CA, I_B = I_BC − I_AB, I_C = I_CA − I_BC.')
out.push('- Kąty w stopniach, sprowadzone do (−180°, 180°] (za mały kąt +360°, za duży −360°).')
out.push('- Watomierz: P = |U| · |I| · cos(φ_U − φ_I), prąd przewodowy. Amperomierz: moduł prądu w swoim przewodzie lub gałęzi.', '')
out.push('## Spis', '', '| Nr | Zadanie | (A) | (W) |', '|---|---|---|---|')
for (const task of [...LEARN, ...PRACTICE]) {
  const s = solveDelta(task)
  out.push(`| ${task.id} | ${t(task.title)} | ${n(s.amm)} A | ${n(s.P)} W |`)
}
out.push('', '## Część 1 – zadania z opracowaniem (z krasnalem)', '')
LEARN.forEach((task) => out.push(taskMd(task)))
out.push('## Część 2 – zadania do samodzielnego rozwiązania', '')
PRACTICE.forEach((task) => out.push(taskMd(task)))

writeFileSync(new URL('../rozwiazania/elektrotechnika/trojkat.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/elektrotechnika/trojkat.md')
