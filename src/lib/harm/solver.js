// Obwód z wymuszeniem odkształconym (składowa stała + harmoniczne) – metoda superpozycji.
//
// task.u = { sym: 'u' | 'e', dc: U0, terms: [{ k, amp, ampText, ph, fn: 'sin' | 'cos' }] }
//   amp – AMPLITUDA (wartość szczytowa) składowej, ph – faza w stopniach.
// task.circuit = { series: [el], branches: [[el], [el]] | null }
//   el = { t: 'R' | 'L' | 'C', n: 'R' | 'L1' | 'C' …, x: wartość dla 1. harmonicznej (R, ωL albo 1/(ωC)) }
//   Układ: amperomierz i woltomierz przy źródle, potem elementy szeregowe, na końcu dwie gałęzie równoległe.
import { C, add, mul, div, polar, abs, arg, RAD } from '../complex.js'

const EPS = 1e-9
export const SQ2 = Math.SQRT2

/** Reaktancja (lub rezystancja) elementu dla harmonicznej k ≥ 1. */
export const xAt = (el, k) => (el.t === 'L' ? el.x * k : el.t === 'C' ? el.x / k : el.x)

/** Impedancja elementu dla harmonicznej k. Dla k = 0: L – zwarcie, C – przerwa. */
export function elZ(el, k) {
  if (k === 0) {
    if (el.t === 'L') return { z: C(0), short: true }
    if (el.t === 'C') return { open: true }
    return { z: C(el.x) }
  }
  if (el.t === 'L') return { z: C(0, el.x * k) }
  if (el.t === 'C') return { z: C(0, -el.x / k) }
  return { z: C(el.x) }
}

/** Połączenie szeregowe: przerwa gdziekolwiek → przerwa. */
export function seriesZ(els, k) {
  let z = C(0)
  for (const e of els) {
    const r = elZ(e, k)
    if (r.open) return { open: true }
    z = add(z, r.z)
  }
  return { z, short: abs(z) < 1e-7 }
}

/** Połączenie równoległe dwóch gałęzi. */
export function parallelZ(a, b) {
  if (a.open && b.open) return { open: true, bothOpen: true }
  if (a.open) return { z: b.z, short: b.short, oneOpen: 'a' }
  if (b.open) return { z: a.z, short: a.short, oneOpen: 'b' }
  if (a.short || b.short) return { z: C(0), short: true, shortedBy: a.short ? 'a' : 'b' }
  const s = add(a.z, b.z)
  if (abs(s) < 1e-7) return { open: true, resonance: true, num: mul(a.z, b.z), den: s }
  const num = mul(a.z, b.z)
  return { z: div(num, s), num, den: s }
}

/** Faza składowej w zapisie sinusowym (cos(x) = sin(x + 90°)). */
export const sinPhase = (term) => term.ph + (term.fn === 'cos' ? 90 : 0)

/** Rozwiązanie jednej harmonicznej (k = 0 – składowa stała). */
export function solveHarmonic(task, k, E) {
  const { series, branches } = task.circuit
  const Zs = seriesZ(series, k)
  let Zb = null
  let Zp = { z: C(0) }
  if (branches) {
    Zb = branches.map((b) => seriesZ(b, k))
    Zp = parallelZ(Zb[0], Zb[1])
  }
  let Z
  if (Zs.open || Zp.open) Z = { open: true }
  else Z = { z: add(Zs.z, Zp.z) }
  let I = C(0)
  if (!Z.open) {
    if (abs(Z.z) < 1e-9) throw new Error(`Zwarcie całego obwodu dla k = ${k}`)
    I = div(E, Z.z)
  }
  return { k, E, Zs, Zb, Zp, Z, I }
}

export function solveHarm(task) {
  const U0 = task.u.dc || 0
  const h0 = U0 !== 0 ? solveHarmonic(task, 0, C(U0)) : null
  const I0 = h0 ? h0.I.re : 0
  const harms = task.u.terms.map((t) => {
    const Erms = t.amp / SQ2
    const ph = sinPhase(t)
    return { ...solveHarmonic(task, t.k, polar(Erms, ph)), term: t, Erms, ph }
  })
  const amm = Math.sqrt(I0 * I0 + harms.reduce((s, h) => s + abs(h.I) ** 2, 0))
  const volt = Math.sqrt(U0 * U0 + harms.reduce((s, h) => s + h.Erms ** 2, 0))
  const P = U0 * I0 + harms.reduce((s, h) => s + h.Erms * abs(h.I) * Math.cos((arg(h.E) - arg(h.I)) * RAD), 0)
  return { U0, I0, h0, harms, amm, volt, P }
}

/** Wartość chwilowa sumy składowych: dc + Σ Am·sin(kθ + φ), θ w stopniach. */
export function waveAt(dc, comps, theta) {
  let v = dc
  for (const c of comps) v += c.amp * Math.sin((c.k * theta + c.ph) * RAD)
  return v
}

/** Składowe prądu w postaci czasowej (amplituda, faza) – do wykresów. */
export const currentComps = (sol) => sol.harms.map((h) => ({ k: h.k, amp: abs(h.I) * SQ2, ph: abs(h.I) < EPS ? 0 : arg(h.I) }))
export const voltageComps = (sol) => sol.harms.map((h) => ({ k: h.k, amp: h.term.amp, ph: h.ph }))
