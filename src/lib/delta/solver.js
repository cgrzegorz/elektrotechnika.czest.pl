// Odbiornik połączony w trójkąt, zasilany napięciami międzyfazowymi.
import { polar, sub, add, div, abs, arg, normDeg, RAD, scale } from '../complex.js'

export const LINES = ['A', 'B', 'C']
export const BR = ['AB', 'BC', 'CA'] // gałęzie trójkąta (prądy fazowe I_AB, I_BC, I_CA)

// Kolejność AB → BC → CA → AB: każde następne napięcie jest obrócone o −120°.
const SHIFT = { AB: 0, BC: -120, CA: -240 }

/** Kąt (surowy, bez sprowadzania) napięcia `br`, gdy dane jest napięcie `given` pod kątem `ang`. */
export const rawLineAngle = (given, ang, br) => ang + SHIFT[br] - SHIFT[given]

/** Prąd przewodowy = prąd gałęzi wypływającej − prąd gałęzi wpływającej (I prawo Kirchhoffa). */
export const NODE = {
  A: { out: 'AB', in: 'CA' },
  B: { out: 'BC', in: 'AB' },
  C: { out: 'CA', in: 'BC' },
}

/** Napięcie między dwoma przewodami, np. 'AC' = −U_CA. */
export function lineVoltage(U, a, b) {
  const k = a + b
  if (U[k]) return U[k]
  return scale(U[b + a], -1)
}

export const isForward = (a, b) => BR.includes(a + b)

export function solveDelta(task) {
  const g = task.U.given
  const U = {}
  for (const br of BR) U[br] = polar(task.U.mod, rawLineAngle(g, task.U.ang, br))
  const Z = task.Z
  const Iph = {}
  for (const br of BR) Iph[br] = div(U[br], Z[br])
  const I = {}
  for (const p of LINES) I[p] = sub(Iph[NODE[p].out], Iph[NODE[p].in])
  const sum = add(I.A, I.B, I.C)

  const amm = abs(task.ammeter.length === 2 ? Iph[task.ammeter] : I[task.ammeter])

  const w = task.watt
  const Uw = lineVoltage(U, w.u[0], w.u[1])
  const Iw = I[w.i]
  const psi = normDeg(arg(Uw) - arg(Iw))
  const P = abs(Uw) * abs(Iw) * Math.cos(psi * RAD)

  // „Gwiazda zastępcza” – tylko do rysunku trójkąta napięć (wierzchołki A, B, C).
  const Uph = abs(U.AB) / Math.sqrt(3)
  const aA = arg(U.AB) - 30
  const V = { A: polar(Uph, aA), B: polar(Uph, aA - 120), C: polar(Uph, aA - 240) }

  return { U, Z, Iph, I, sum, amm, Uw, Iw, psi, P, V }
}
