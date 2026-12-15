// Sprowadzanie kątów do przedziału (−180°, 180°] – z rozpisanym rachunkiem dla studenta.
import { normDeg, fmtNum } from './complex.js'
import { tn } from './tex.js'

const r1 = (x) => Math.round(x * 10) / 10

/**
 * Opis poprawiania kąta, np. −365° → −365° + 360° = −5°.
 * Zwraca null, gdy kąt już jest w przedziale (−180°, 180°].
 * { raw, norm, k (ile razy 360°, ze znakiem), tex, text, alt (ta sama wartość w 0…360°) }
 */
export function angleFix(raw) {
  raw = r1(raw)
  const norm = r1(normDeg(raw))
  if (Math.abs(norm - raw) < 1e-6) return null
  const k = Math.round((norm - raw) / 360) // +1 → dodajemy 360°, −2 → odejmujemy 2·360°
  const n = Math.abs(k)
  const op = k > 0 ? '+' : '-'
  const times = n === 1 ? '360^\\circ' : `${n}\\cdot 360^\\circ`
  const deg = (d) => `${tn(d, { digits: 1 })}^\\circ`
  const tex = `${deg(raw)} ${op} ${times} = ${deg(norm)}`
  const alt = norm < 0 ? r1(norm + 360) : null
  const f = (d) => fmtNum(d, { digits: 1 }) + '°'
  const text = `${f(raw)} ${k > 0 ? '+' : '−'} ${n === 1 ? '360°' : n + '·360°'} = ${f(norm)}`
  return { raw, norm, k, tex, text, alt }
}

/** Krótka notka pod wzorem: „kąt −240° poprawiamy: −240° + 360° = 120° (pełny obrót nic nie zmienia)”. */
export function angleNote(raw) {
  const f = angleFix(raw)
  if (!f) return undefined
  return `kąt poza przedziałem (−180°, 180°] – poprawiamy: $${f.tex}$ (pełny obrót 360° nic nie zmienia)`
}

/** Kolejne kroki „po jednym obrocie” – do ściągi (np. −750 → −390 → −30). */
export function angleChain(raw) {
  raw = r1(raw)
  const out = [raw]
  let x = raw
  let guard = 0
  while ((x > 180 + 1e-9 || x <= -180 + 1e-9) && guard++ < 50) {
    x = r1(x > 180 ? x - 360 : x + 360)
    out.push(x)
  }
  return out
}
