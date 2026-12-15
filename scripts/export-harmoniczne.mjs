// Generuje rozwiazania/elektrotechnika/harmoniczne.md – z tego samego silnika co aplikacja (src/lib/harm/solver.js).
// Uruchom: npm run solutions
import { writeFileSync } from 'node:fs'
import { LEARN, PRACTICE } from '../src/data/harmoniczne.js'
import { solveHarm, xAt, sinPhase } from '../src/lib/harm/solver.js'
import { abs, arg, normDeg, fmtNum } from '../src/lib/complex.js'

const n = (x, d) => fmtNum(x, d === undefined ? {} : { digits: d })
const deg = (d) => n(Math.round(normDeg(d) * 10) / 10, 1) + '°'
const pol = (z, unit = '') => {
  const m = abs(z)
  if (m < 1e-9) return '0' + (unit ? ' ' + unit : '')
  const a = arg(z)
  return `${n(m)}${Math.abs(a) < 1e-9 ? '' : ` · e^(${a < 0 ? '−' : ''}j${deg(Math.abs(a))})`}${unit ? ' ' + unit : ''}`
}
const alg = (z) => {
  const re = Math.abs(z.re) < 1e-9 ? 0 : z.re
  const im = Math.abs(z.im) < 1e-9 ? 0 : z.im
  if (im === 0) return n(re)
  if (re === 0) return (im < 0 ? '−' : '') + 'j' + n(Math.abs(im))
  return `${n(re)} ${im < 0 ? '−' : '+'} j${n(Math.abs(im))}`
}
const t = (s) => s.replace(/_\{([^}]+)\}/g, '_$1').replace(/e\^\{([^}]+)\}/g, 'e^($1)')
const amp = (tm) => (tm.ampTex ? tm.ampTex.replace('\\sqrt{2}', '√2') : n(tm.amp))
const wt = (k) => (k === 1 ? 'ωt' : `${k}ωt`)
const term = (tm) => `${amp(tm)} ${tm.fn === 'cos' ? 'cos' : 'sin'}${tm.ph ? `(${wt(tm.k)} ${tm.ph < 0 ? '−' : '+'} ${Math.abs(tm.ph)}°)` : ' ' + wt(tm.k)}`
const uText = (task) => `${task.u.sym}(t) = ${[...(task.u.dc ? [n(task.u.dc)] : []), ...task.u.terms.map(term)].join(' + ').replace('+ −', '− ')} V`
const elText = (e) => {
  const nm = e.n.replace(/^([A-Z])(\d+)$/, '$1$2')
  return e.t === 'R' ? `${nm} = ${n(e.x)} Ω` : e.t === 'L' ? `X_${nm} = ωL${nm.slice(1)} = ${n(e.x)} Ω` : `X_${nm} = 1/(ωC${nm.slice(1)}) = ${n(e.x)} Ω`
}
const topo = (c) => {
  const s = c.series.map((e) => e.n).join(' + ')
  if (!c.branches) return `szeregowo: ${s}`
  return `szeregowo ${s}, potem równolegle: (${c.branches[0].map((e) => e.n).join(' + ')}) ∥ (${c.branches[1].map((e) => e.n).join(' + ')})`
}
const iSin = (I, k) => (abs(I) < 1e-9 ? null : `${n(abs(I))}√2 sin(${wt(k)}${Math.abs(arg(I)) < 0.05 ? '' : ` ${arg(I) < 0 ? '−' : '+'} ${deg(Math.abs(arg(I)))}`})`)

function taskMd(task) {
  const s = solveHarm(task)
  const els = [...task.circuit.series, ...(task.circuit.branches || []).flat()]
  const L = []
  L.push(`### ${task.id}. ${t(task.title)}`, '')
  if (task.intro) L.push(`_${t(task.intro)}_`, '')
  L.push('**Dane**', '')
  L.push(`- ${uText(task)}`)
  L.push(`- ${els.map(elText).join(', ')} (dla 1. harmonicznej)`)
  L.push(`- układ: ${topo(task.circuit)}; amperomierz w przewodzie, woltomierz na zaciskach źródła`, '')
  L.push('**Rozwiązanie metodą superpozycji**', '')
  L.push('| k | E (skuteczna, wskaz) | reaktancje dla k | Z | I |')
  L.push('|---|---|---|---|---|')
  if (s.U0) L.push(`| 0 | ${n(s.U0)} V | L → zwarcie, C → przerwa | ${s.h0.Z.open ? '∞ (przerwa)' : n(abs(s.h0.Z.z)) + ' Ω'} | ${n(s.I0)} A |`)
  for (const h of s.harms) {
    const xs = els.filter((e) => e.t !== 'R').map((e) => `X_${e.n} = ${n(xAt(e, h.k))}`).join(', ')
    const z = h.Z.open ? '∞ (rezonans prądów)' : `${alg(h.Z.z)} = ${pol(h.Z.z, 'Ω')}`
    L.push(`| ${h.k} | ${pol(h.E, 'V')}${h.term.fn === 'cos' ? ` (cos → sin: faza ${n(sinPhase(h.term))}°)` : ''} | ${xs} Ω | ${z} | ${pol(h.I, 'A')} |`)
  }
  L.push('')
  const parts = [...(Math.abs(s.I0) > 1e-9 ? [n(s.I0)] : []), ...s.harms.map((h) => iSin(h.I, h.k)).filter(Boolean)]
  L.push(`- **i(t)** = ${parts.join(' + ').replace('+ −', '− ') || '0'} A`)
  const aParts = [...(s.U0 ? [s.I0] : []), ...s.harms.map((h) => abs(h.I))].map((x) => `${n(x)}²`)
  const vParts = [...(s.U0 ? [s.U0] : []), ...s.harms.map((h) => h.Erms)].map((x) => `${n(x)}²`)
  L.push(`- **Amperomierz:** (A) = √(${aParts.join(' + ')}) = **${n(s.amm)} A**`)
  L.push(`- **Woltomierz:** (V) = √(${vParts.join(' + ')}) = **${n(s.volt)} V**`)
  L.push(`- moc czynna (dodatkowo): P = ${n(s.P)} W`)
  if (task.boardNote) L.push('', `> **Uwaga do tablicy:** ${task.boardNote.replace(/\$([^$]+)\$/g, (m, x) => x.replace(/\\,/g, ' ').replace(/\{,\}/g, ',').replace(/\\sqrt2/g, '√2').replace(/e\^\{([^}]+)\}/g, 'e^($1)').replace(/\^\\circ/g, '°').replace(/\\approx/g, '≈').replace(/\\Omega/g, 'Ω'))}`)
  L.push('')
  return L.join('\n')
}

const out = []
out.push('# Wyższe harmoniczne – metoda superpozycji: zadania i rozwiązania', '')
out.push('> Plik wygenerowany automatycznie poleceniem `npm run solutions` z silnika aplikacji')
out.push('> (`src/lib/harm/solver.js`, dane w `src/data/harmoniczne.js`). Nie edytuj ręcznie.', '')
out.push('## Metoda superpozycji w skrócie', '')
out.push('1. Napięcie u(t) rozbijamy na składowe: stałą i każdą sinusoidę osobno (k = numer harmonicznej, liczba przed ωt).')
out.push('2. Wskaz każdej harmonicznej: E⁽ᵏ⁾ = Uₘ/√2 · e^(jφ) – liczba przed sinusem to amplituda, dzielimy przez √2. cos x = sin(x + 90°).')
out.push('3. Prąd stały (k = 0): cewka = zwarcie, kondensator = przerwa.')
out.push('4. Harmoniczna k: X_L⁽ᵏ⁾ = k·X_L, X_C⁽ᵏ⁾ = X_C/k. L i C szeregowo przy X_L = X_C → zwarcie; równolegle → przerwa (I = 0).')
out.push('5. I⁽ᵏ⁾ = E⁽ᵏ⁾ / Z⁽ᵏ⁾, a i(t) składamy z przebiegów czasowych (wskazów różnych harmonicznych NIE dodajemy).')
out.push('6. Amperomierz i woltomierz: pierwiastek z sumy kwadratów wartości skutecznych składowych.', '')
out.push('## Spis', '', '| Nr | Zadanie | (A) | (V) |', '|---|---|---|---|')
for (const task of [...LEARN, ...PRACTICE]) {
  const s = solveHarm(task)
  out.push(`| ${task.id} | ${t(task.title)} | ${n(s.amm)} A | ${n(s.volt)} V |`)
}
out.push('', '## Część 1 – zadania z opracowaniem (z krasnalem), w tym dwa z tablicy', '')
LEARN.forEach((task) => out.push(taskMd(task)))
out.push('## Część 2 – zadania do samodzielnego rozwiązania', '')
PRACTICE.forEach((task) => out.push(taskMd(task)))

writeFileSync(new URL('../rozwiazania/elektrotechnika/harmoniczne.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/elektrotechnika/harmoniczne.md')
