import { solveHarm, seriesZ, xAt, voltageComps, currentComps } from './solver.js'
import { abs, arg, fmtNum, RAD } from '../complex.js'
import { tn, tdeg, tpol, talg, tunit } from '../tex.js'
import { Eq, Rich, Tex } from '../../components/MathText.jsx'
import Phasor from '../../components/Phasor.jsx'
import Waveform, { colorFor } from '../../components/harm/Waveform.jsx'

/* ---------- zapis ---------- */
const SUPD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }
export const supU = (k) => '⁽' + String(k).split('').map((d) => SUPD[d]).join('') + '⁾'
export const sup = (k) => `^{(${k})}`
export const nmTex = (n) => n.replace(/^([A-Z])(\d+)$/, '$1_$2')
/** Symbol wartości elementu: R, X_{L_1}, X_C */
export const xSym = (el) => (el.t === 'R' ? nmTex(el.n) : `X_{${nmTex(el.n)}}`)
const ROM = { 0: '0', 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII' }
const ord = (k) => `${k}.`
const r1 = (x) => Math.round(x * 10) / 10
const isZ = (z) => abs(z) < 1e-7
const W = (k) => (k === 1 ? '\\omega t' : `${k}\\omega t`)

/** Składnik u(t) w TeX-u, np. 50\sqrt{2}\sin(\omega t + 45^\circ) */
export function termTex(t) {
  const a = t.ampTex || tn(t.amp)
  const fn = t.fn === 'cos' ? '\\cos' : '\\sin'
  if (!t.ph) return `${a}\\${fn.slice(1)} ${W(t.k)}`
  return `${a}${fn}(${W(t.k)} ${t.ph < 0 ? '-' : '+'} ${tn(Math.abs(t.ph))}^\\circ)`
}

/** Całe u(t) w TeX-u */
export function uTex(task) {
  const { sym, dc, terms } = task.u
  const parts = []
  if (dc) parts.push(tn(dc))
  terms.forEach((t) => parts.push(termTex(t)))
  return `${sym}(t) = ${parts.join(' + ').replace(/\+ -/g, '- ')}\\ \\mathrm{V}`
}

/** Dane elementów: R = 30 Ω, X_{L_1} = ωL_1 = 5 Ω, X_C = 1/(ωC) = 120 Ω */
export function elDataTex(el) {
  const n = nmTex(el.n)
  if (el.t === 'R') return `${n} = ${tn(el.x)}\\,\\Omega`
  if (el.t === 'L') return `X_{${n}} = \\omega ${n} = ${tn(el.x)}\\,\\Omega`
  return `X_{${n}} = \\dfrac{1}{\\omega ${n}} = ${tn(el.x)}\\,\\Omega`
}

export const allEls = (task) => [...task.circuit.series, ...(task.circuit.branches || []).flat()]

/** i(t) jednej harmonicznej, np. 5\sqrt{2}\sin(3\omega t + 45°) */
export function sinTex(Irms, k, psi) {
  if (Irms < 1e-7) return '0'
  const a = `${tn(Irms)}\\sqrt{2}`
  const p = r1(psi)
  if (Math.abs(p) < 0.05) return `${a}\\sin ${W(k)}`
  return `${a}\\sin(${W(k)} ${p < 0 ? '-' : '+'} ${tn(Math.abs(p), { digits: 1 })}^\\circ)`
}

/** Impedancja elementu dla harmonicznej k jako składnik sumy: 30, j15, -j40 */
const termOf = (el, k) => (el.t === 'R' ? tn(el.x) : `${el.t === 'C' ? '-' : ''}j${tn(xAt(el, k))}`)
const symOf = (el, k) => (el.t === 'R' ? nmTex(el.n) : `${el.t === 'C' ? '-' : ''}j${xSym(el)}${sup(k)}`)
const joinTerms = (list) =>
  list.reduce((s, t, i) => (i === 0 ? t : t.startsWith('-') ? `${s} - ${t.slice(1)}` : `${s} + ${t}`), '')

/** Moduł i kąt z postaci algebraicznej (krótko). */
function polarLines(name, z, unit) {
  const x = Math.abs(z.re) < 1e-9 ? 0 : z.re
  const y = Math.abs(z.im) < 1e-9 ? 0 : z.im
  const sq = (v) => (v < 0 ? `(${tn(v)})` : tn(v))
  const out = [`|${name}| = \\sqrt{${sq(x)}^2 + ${sq(y)}^2} = ${tn(abs(z))}${tunit(unit)}`]
  if (x === 0) out.push(`\\varphi = ${y > 0 ? '90' : '-90'}^\\circ`)
  else if (y === 0) out.push(`\\varphi = ${x > 0 ? '0' : '180'}^\\circ`)
  else if (x > 0) out.push(`\\varphi = \\operatorname{arctg}\\dfrac{${tn(y)}}{${tn(x)}} = ${tdeg(Math.atan(y / x) / RAD)}`)
  else out.push(`\\varphi = \\operatorname{arctg}\\dfrac{${tn(y)}}{${tn(x)}} + 180^\\circ = ${tdeg(arg(z))}`)
  return `\\begin{aligned} ${out.map((l) => l.replace('=', '&=')).join(' \\\\ ')} \\end{aligned}`
}

/** Wektory E i I jednej harmonicznej do wykresu wskazowego. */
function harmVectors(h, withI = true) {
  const col = colorFor(h.k)
  const v = [{ id: 'E' + h.k, z: h.E, kind: 'U', label: 'E' + supU(h.k), sub: '', color: col, width: 2.6 }]
  if (withI && abs(h.I) > 1e-7) v.push({ id: 'I' + h.k, z: h.I, kind: 'I', label: 'I' + supU(h.k), sub: '', color: 'var(--ink)', width: 2.2 })
  return v
}

export function buildHarmSteps(task) {
  const s = solveHarm(task)
  const steps = []
  const usym = task.u.sym
  const U0 = s.U0
  const { series, branches } = task.circuit
  const hasLC = allEls(task).some((e) => e.t !== 'R')

  /* ---------- przebiegi ---------- */
  const vComps = voltageComps(s)
  const iComps = currentComps(s)
  const uCurves = [
    ...(U0 ? [{ id: 'u0', label: `składowa stała ${fmtNum(U0)} V`, dc: U0, comps: [], color: colorFor(0), dashed: true, width: 1.6 }] : []),
    ...vComps.map((c) => ({ id: 'u' + c.k, label: `${ord(c.k)} harmoniczna`, dc: 0, comps: [c], color: colorFor(c.k), width: 1.6 })),
    { id: 'usum', label: `${usym}(t) – suma`, dc: U0, comps: vComps, color: 'var(--ink)', width: 3 },
  ]
  const iCurves = [
    ...(Math.abs(s.I0) > 1e-9 ? [{ id: 'i0', label: `I⁽⁰⁾ = ${fmtNum(s.I0)} A`, dc: s.I0, comps: [], color: colorFor(0), dashed: true }] : []),
    ...iComps
      .filter((c) => c.amp > 1e-7)
      .map((c) => ({ id: 'i' + c.k, label: `i⁽${c.k}⁾(t)`.replace(/⁽(\d)⁾/, (m, d) => supU(+d)), dc: 0, comps: [c], color: colorFor(c.k) })),
    { id: 'isum', label: 'i(t) – suma', dc: s.I0, comps: iComps, color: 'var(--ink)', width: 3 },
  ]

  /* 0. Czytamy zadanie + metoda superpozycji */
  steps.push({
    key: 'read',
    title: 'Czytamy zadanie. Co to jest metoda superpozycji?',
    mood: 'talk',
    highlight: ['U', 'amm', 'volt'],
    gnome:
      `Cześć, tu Omek! Napięcie ${usym}(t) nie jest zwykłą sinusoidą – to SUMA kilku kawałków: ${U0 ? 'stałego napięcia (jak z baterii) i ' : ''}sinusoid o różnych częstotliwościach (ω, 2ω, 3ω…). ` +
      `Metoda superpozycji brzmi groźnie, a znaczy tylko tyle: każdy kawałek liczymy OSOBNO, jakby był jedynym źródłem, a na końcu wyniki DODAJEMY. ` +
      `Jedna pułapka: dla każdego kawałka obwód „wygląda” trochę inaczej, bo cewka i kondensator zależą od częstotliwości. Pokażę Ci to krok po kroku.`,
    content: (
      <>
        <h4>Dane</h4>
        <ul className="data">
          <li><Tex>{uTex(task)}</Tex></li>
          {allEls(task).map((el, k) => (
            <li key={k}><Tex>{elDataTex(el)}</Tex> {el.t === 'L' ? '(cewka)' : el.t === 'C' ? '(kondensator)' : '(rezystor)'}</li>
          ))}
          <li>wartości reaktancji podane są dla <b>1. harmonicznej</b> (pulsacja ω)</li>
        </ul>
        <h4>Szukamy</h4>
        <ul className="data">
          <li>prądu <Tex>{'i(t)'}</Tex> (wartość chwilowa)</li>
          <li>wskazania amperomierza <b>(A)</b> i woltomierza <b>(V)</b> – to wartości skuteczne</li>
        </ul>
        <h4>Plan – metoda superpozycji</h4>
        <ol className="small plan">
          <li>Rozbijamy <Tex>{`${usym}(t)`}</Tex> na składowe i każdą zamieniamy na wskaz (wartość skuteczna!).</li>
          {U0 !== 0 && <li>Składowa stała: cewka = przewód, kondensator = przerwa. Liczymy <Tex>{`I${sup(0)}`}</Tex>.</li>}
          <li>Każda harmoniczna osobno: nowe reaktancje (<Tex>{'k\\cdot X_L'}</Tex> i <Tex>{'X_C/k'}</Tex>), impedancja, prąd.</li>
          <li>Składamy <Tex>{'i(t)'}</Tex> – dodajemy przebiegi czasowe (nie wskazy!).</li>
          <li>Przyrządy: pierwiastek z sumy kwadratów.</li>
        </ol>
      </>
    ),
    sideTitle: `Przebieg ${usym}(t) – „pokręcona” sinusoida`,
    side: (
      <Waveform
        curves={[{ id: 'usum', label: `${usym}(t)`, dc: U0, comps: vComps, color: 'var(--ink)', width: 3 }]}
        caption="Tak wygląda napięcie z treści. W następnym kroku rozbierzemy je na proste kawałki."
      />
    ),
  })

  /* 1. Rozkład na składowe */
  const anyCos = s.harms.some((h) => h.term.fn === 'cos')
  const noRoot = s.harms.find((h) => !h.term.ampTex)
  steps.push({
    key: 'split',
    title: `Rozkładamy ${usym}(t) na składowe i piszemy wskazy`,
    mood: 'think',
    highlight: ['U'],
    gnome:
      `Wyobraź sobie, że w miejscu ${usym}(t) stoi kilka źródeł połączonych szeregowo: ${U0 ? `bateria ${fmtNum(U0)} V i ` : ''}${s.harms.length} generator${s.harms.length > 1 ? 'y' : ''} sinusoidaln${s.harms.length > 1 ? 'e' : 'y'}. ` +
      `Numer harmonicznej k to liczba przed ωt: sin ωt → k = 1, sin 2ωt → k = 2, sin 3ωt → k = 3. ` +
      `Liczba przed sinusem to AMPLITUDA. Do wskazu zawsze bierzemy wartość SKUTECZNĄ, czyli amplitudę dzielimy przez √2.` +
      (anyCos ? ' Jest też cosinus – zamieniamy go na sinus: cos x = sin(x + 90°).' : ''),
    trap: noRoot
      ? `Przy ${termTexPlain(noRoot.term)} nie ma √2, a i tak dzielimy przez √2: $E${sup(noRoot.k)} = \\frac{${tn(noRoot.term.amp)}}{\\sqrt2} = ${tn(noRoot.Erms)}$ V. Najczęstszy błąd: wziąć ${fmtNum(noRoot.term.amp)} V jako wartość skuteczną.`
      : 'Gdy amplituda ma postać 50√2, wartość skuteczna to po prostu 50 – √2 się skraca.',
    content: (
      <>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Składowa</th>
                <th>W treści</th>
                <th>Wskaz (wartość skuteczna)</th>
              </tr>
            </thead>
            <tbody>
              {U0 !== 0 && (
                <tr>
                  <td>stała, <Tex>{'k = 0'}</Tex></td>
                  <td><Tex>{tn(U0)}</Tex></td>
                  <td><Tex>{`E${sup(0)} = ${tn(U0)}\\,\\mathrm V`}</Tex> <span className="muted small">(bez √2)</span></td>
                </tr>
              )}
              {s.harms.map((h) => (
                <tr key={h.k}>
                  <td>{ROM[h.k] || h.k}. harmoniczna, <Tex>{`k = ${h.k}`}</Tex></td>
                  <td><Tex>{termTex(h.term)}</Tex></td>
                  <td><Tex>{`E${sup(h.k)} = ${tpol(h.E, { unit: 'V', root: true })}`}</Tex></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {s.harms.map((h) => (
          <Eq
            key={h.k}
            tex={`E${sup(h.k)} = \\frac{${h.term.ampTex || tn(h.term.amp)}}{\\sqrt{2}}\\,${h.ph ? `e^{${h.ph < 0 ? '-' : ''}j${tn(Math.abs(h.ph))}^\\circ}` : ''} = ${tpol(h.E, { unit: 'V' })}`}
            note={
              h.term.fn === 'cos'
                ? `cos → sin: faza ${fmtNum(h.term.ph)}° + 90° = ${fmtNum(h.ph)}°`
                : h.ph
                  ? `faza z nawiasu sinusa: ${fmtNum(h.ph)}°`
                  : 'brak przesunięcia w sinusie → kąt 0°'
            }
          />
        ))}
        {U0 === 0 && <p className="small muted">W {usym}(t) nie ma składowej stałej (żadnej „samotnej” liczby) – ten kawałek pomijamy.</p>}
      </>
    ),
    sideTitle: 'Składowe i ich suma',
    side: <Waveform curves={uCurves} caption={`Cienkie linie to składowe, gruba – ich suma, czyli ${usym}(t) z treści.`} />,
  })

  /* 2. Składowa stała */
  if (U0 !== 0) {
    const h0 = s.h0
    const lines = []
    const notes = []
    if (h0.Zs.open) {
      lines.push({ tex: `I${sup(0)} = 0`, note: 'kondensator w przewodzie to przerwa – prąd stały nie ma którędy płynąć' })
    } else {
      const sTerms = series.filter((e) => e.t === 'R').map((e) => nmTex(e.n))
      const sVals = series.filter((e) => e.t === 'R').map((e) => tn(e.x))
      let pPart = null
      let pVal = null
      if (branches) {
        const Zb = h0.Zb
        branches.forEach((b, i) => {
          const name = b.map((e) => nmTex(e.n)).join('\\text{–}')
          if (Zb[i].open) notes.push(`gałąź $${name}$: jest w niej kondensator → **przerwa**`)
          else if (Zb[i].short) notes.push(`gałąź $${name}$: sama cewka → **zwarcie** (0 Ω)`)
          else notes.push(`gałąź $${name}$: ${b.some((e) => e.t === 'L') ? 'cewka znika, zostaje ' : ''}$${tn(abs(Zb[i].z))}\\,\\Omega$`)
        })
        if (h0.Zp.bothOpen) pVal = '\\infty'
        else if (h0.Zp.short) {
          pPart = '0'
          pVal = '0'
        } else if (h0.Zp.oneOpen) {
          pPart = tn(abs(h0.Zp.z))
          pVal = pPart
        } else {
          pPart = `\\frac{${tn(abs(Zb[0].z))}\\cdot ${tn(abs(Zb[1].z))}}{${tn(abs(Zb[0].z))} + ${tn(abs(Zb[1].z))}}`
          pVal = tn(abs(h0.Zp.z))
        }
      }
      if (pVal === '\\infty') {
        lines.push({ tex: `I${sup(0)} = 0`, note: 'obie gałęzie przerwane – prąd stały nie płynie' })
      } else {
        const syms = [...sTerms, ...(pPart !== null ? ['R_{\\parallel}'] : [])]
        const vals = [...sVals, ...(pPart !== null ? [pPart] : [])]
        const Rz = abs(h0.Z.z)
        lines.push({
          tex: `R${sup(0)} = ${syms.join(' + ') || '0'} = ${vals.join(' + ') || '0'} = ${tn(Rz)}\\,\\Omega`,
          note: hasLC ? 'liczą się tylko rezystory, przez które prąd stały faktycznie płynie' : undefined,
        })
        lines.push({ tex: `I${sup(0)} = \\frac{E${sup(0)}}{R${sup(0)}} = \\frac{${tn(U0)}}{${tn(Rz)}} = ${tn(s.I0)}\\,\\mathrm A` })
      }
    }
    steps.push({
      key: 'dc',
      title: 'Składowa stała (k = 0): cewka = przewód, kondensator = przerwa',
      mood: 'talk',
      view: 0,
      highlight: ['I'],
      gnome:
        `Zaczynamy od składowej stałej ${fmtNum(U0)} V. Prąd stały się nie zmienia, więc ω = 0. Wtedy X_L = ωL = 0 – cewka to zwykły kawałek drutu (zwarcie), a X_C = 1/(ωC) = ∞ – kondensator to przerwa. ` +
        `Przerysuj schemat: cewki zamień na kreski, kondensatory wymaż. Zostaje sam rezystor (albo kilka) i liczysz z prawa Ohma.`,
      trap:
        U0 < 0
          ? 'Składowa stała jest ujemna – prąd stały też wyjdzie ujemny. To nic złego: w amperomierzu i tak liczy się jego kwadrat.'
          : h0.Zs.open
            ? 'Napięcie stałe JEST w treści, ale prądu stałego nie ma – kondensator go blokuje. Dlatego w i(t) nie będzie stałej liczby.'
            : undefined,
      content: (
        <>
          <Eq tex={`X_L${sup(0)} = 0\\ (\\text{zwarcie}), \\qquad X_C${sup(0)} = \\infty\\ (\\text{przerwa})`} />
          {notes.length > 0 && (
            <ul className="small data">
              {notes.map((n, i) => (
                <li key={i}><Rich>{n}</Rich></li>
              ))}
            </ul>
          )}
          {lines.map((l, i) => (
            <Eq key={i} tex={l.tex} note={l.note} />
          ))}
        </>
      ),
      sideTitle: 'Prąd stały',
      side: (
        <Waveform
          unit="A"
          height={170}
          curves={[{ id: 'i0', label: `I⁽⁰⁾ = ${fmtNum(s.I0)} A`, dc: s.I0, comps: [], color: colorFor(0), width: 3, dashed: true }]}
          caption="Składowa stała prądu to pozioma linia – nie zmienia się w czasie. Wykresu wskazowego dla niej nie rysujemy."
        />
      ),
      drawing: 'Przerysuj obwód dla prądu stałego obok oryginału – dokładnie tak, jak na schemacie powyżej (cewki jako kreski, kondensatory wymazane).',
    })
  } else {
    steps.push({
      key: 'dc',
      title: 'Składowa stała – tu jej nie ma',
      mood: 'happy',
      highlight: [],
      gnome: `W ${usym}(t) nie ma stałej liczby, więc składowa stała prądu też jest zerowa. Jeden krok mniej! Od razu przechodzimy do harmonicznych.`,
      content: <Eq tex={`E${sup(0)} = 0 \\;\\Rightarrow\\; I${sup(0)} = 0`} />,
      sideTitle: 'Składowa stała',
      side: <p className="muted small empty-diagram">Brak składowej stałej – nic do rysowania.</p>,
    })
  }

  /* 3. Harmoniczne */
  s.harms.forEach((h, hi) => {
    const k = h.k
    const lcEls = allEls(task).filter((e) => e.t !== 'R')
    // rezonanse
    const res = []
    if (branches) {
      branches.forEach((b, i) => {
        if (h.Zb[i].short && b.length > 1) res.push({ kind: 'series-branch', i })
      })
      if (h.Zp.resonance) res.push({ kind: 'parallel' })
    }
    const sl = series.filter((e) => e.t !== 'R')
    if (sl.length > 1 && isZ(seriesZ(sl, k).z)) res.push({ kind: 'series-main' })

    const resText = res.length
      ? res
          .map((r) =>
            r.kind === 'parallel'
              ? `Zobacz: reaktancje w dwóch gałęziach równoległych są RÓWNE. To rezonans prądów (rezonans równoległy) – razem te gałęzie mają impedancję nieskończoną, czyli działają jak PRZERWA.`
              : r.kind === 'series-branch'
                ? `Zobacz: w jednej gałęzi X_L = X_C. To rezonans napięć (szeregowy) – j i −j się znoszą, gałąź ma impedancję zero, czyli jest ZWARCIEM.`
                : `Zobacz: X_L = X_C w przewodzie głównym – rezonans napięć. Cewka i kondensator razem dają zero, zostaje sam rezystor.`,
          )
          .join(' ')
      : k === 1
        ? 'Dla 1. harmonicznej reaktancje są dokładnie takie jak w treści – nic nie przeliczamy.'
        : 'Rezonansu tu nie ma – liczymy normalnie.'

    steps.push({
      key: 'x' + k,
      title: `${ROM[k] || k}. harmoniczna (k = ${k}): reaktancje`,
      mood: res.length ? 'warn' : 'think',
      view: k,
      highlight: ['series', 'branches'],
      gnome:
        (k === 1
          ? 'Teraz pierwsza harmoniczna – pulsacja ω, dokładnie ta, dla której podano reaktancje. '
          : `Teraz ${k}. harmoniczna: pulsacja jest ${k} razy większa (${k}ω). Cewka: X_L = ${k}ωL – rośnie ${k} razy. Kondensator: X_C = 1/(${k}ωC) – maleje ${k} razy. Rezystor się nie zmienia. `) +
        resText,
      content: (
        <>
          {k === 1 ? (
            lcEls.map((el, i) => <Eq key={i} tex={`${xSym(el)}${sup(1)} = ${xSym(el)} = ${tn(el.x)}\\,\\Omega`} />)
          ) : (
            lcEls.map((el, i) => (
              <Eq
                key={i}
                tex={
                  el.t === 'L'
                    ? `${xSym(el)}${sup(k)} = ${k}\\cdot ${xSym(el)} = ${k}\\cdot ${tn(el.x)} = ${tn(xAt(el, k))}\\,\\Omega`
                    : `${xSym(el)}${sup(k)} = \\frac{${xSym(el)}}{${k}} = \\frac{${tn(el.x)}}{${k}} = ${tn(xAt(el, k))}\\,\\Omega`
                }
              />
            ))
          )}
          {res.length > 0 && (
            <div className="res-box">
              {res.map((r, i) => (
                <p key={i} className="small">
                  {r.kind === 'parallel' ? (
                    <>
                      <b>Rezonans prądów</b> (równoległy): <Tex>{`${xSym(branches[0].find((e) => e.t !== 'R'))}${sup(k)} = ${xSym(branches[1].find((e) => e.t !== 'R'))}${sup(k)}`}</Tex> → gałęzie razem to <b>przerwa</b> → <Tex>{`I${sup(k)} = 0`}</Tex>
                    </>
                  ) : (
                    <>
                      <b>Rezonans napięć</b> (szeregowy): <Tex>{`X_L${sup(k)} = X_C${sup(k)}`}</Tex> → {r.kind === 'series-branch' ? 'gałąź to zwarcie' : 'L i C razem to zero'}
                    </>
                  )}
                </p>
              ))}
            </div>
          )}
        </>
      ),
      sideTitle: `Wskaz napięcia ${ROM[k] || k}. harmonicznej`,
      side: <Phasor vectors={harmVectors(h, false)} size={300} />,
      drawing: `Przerysuj obwód jeszcze raz i podpisz elementy NOWYMI reaktancjami dla k = ${k}${res.length ? ' – zaznacz rezonans' : ''}.`,
    })

    /* Impedancja i prąd */
    const zl = []
    let gnome
    let trap
    const Es = tpol(h.E, { unit: 'V' })
    if (h.Zp && h.Zp.open && h.Zp.resonance) {
      const a = branches[0]
      const b = branches[1]
      const va = joinTerms(a.map((e) => termOf(e, k)))
      const vb = joinTerms(b.map((e) => termOf(e, k)))
      zl.push({
        tex: `Z_{\\parallel}${sup(k)} = \\frac{(${va})\\cdot(${vb})}{${joinTerms([va, vb])}} = \\frac{${talg(h.Zp.num)}}{0} \\;\\to\\; \\infty`,
        note: 'dzielenie przez zero – impedancja nieskończona, czyli przerwa',
      })
      zl.push({ tex: `I${sup(k)} = \\frac{E${sup(k)}}{Z${sup(k)}} = \\frac{${Es}}{\\infty} = 0` })
      gnome =
        `Gałęzie równoległe mają razem impedancję nieskończoną (w mianowniku wychodzi j${fmtNum(xAt(b.find((e) => e.t !== 'R') || a[0], k))} − j${fmtNum(xAt(a.find((e) => e.t !== 'R') || b[0], k))} = 0). ` +
        `Prąd ${ROM[k] || k}. harmonicznej ze źródła NIE płynie – krąży tylko w kółko między cewką a kondensatorem. Na tablicy: „rez. równ. → I = 0”. Nic więcej tu nie liczymy!`
      trap = `Nie wpisuj I${supU(k)} jako „czegoś bardzo małego” – to dokładnie 0, a w i(t) tego składnika po prostu nie ma.`
    } else {
      // gałęzie wieloelementowe – najpierw ich suma
      const bv = []
      if (branches) {
        branches.forEach((b, i) => {
          const name = String.fromCharCode(97 + i)
          if (b.length > 1) {
            zl.push({
              tex: `Z_${name}${sup(k)} = ${b.map((e) => symOf(e, k)).join(' + ').replace(/\+ -/g, '- ')} = ${joinTerms(b.map((e) => termOf(e, k)))} = ${talg(h.Zb[i].z)}\\,\\Omega`,
              note: h.Zb[i].short ? 'j i −j się znoszą – gałąź jest zwarciem (rezonans napięć)' : `gałąź ${b.map((e) => e.n).join('–')} (elementy szeregowo – dodajemy)`,
            })
            bv.push(talg(h.Zb[i].z))
          } else bv.push(termOf(b[0], k))
        })
      }
      const sSym = series.map((e) => symOf(e, k))
      const sNum = series.map((e) => termOf(e, k))
      let tail = ''
      let tailNum = ''
      let tailVal = null
      if (branches) {
        const bs = branches.map((b, i) => (b.length > 1 ? `Z_${String.fromCharCode(97 + i)}${sup(k)}` : symOf(b[0], k)))
        tail = `\\frac{(${bs[0]})\\cdot(${bs[1]})}{${joinTerms(bs)}}`
        if (h.Zp.short) {
          tailNum = '0'
          tailVal = null
        } else {
          tailNum = `\\frac{(${bv[0]})\\cdot(${bv[1]})}{${joinTerms(bv)}}`
          tailVal = `\\frac{${talg(h.Zp.num)}}{${talg(h.Zp.den)}}`
        }
      }
      const chain = [joinTerms([...sSym, ...(tail ? [tail] : [])]), joinTerms([...sNum, ...(tailNum ? [tailNum] : [])])]
      if (tailVal) chain.push(joinTerms([...sNum, tailVal]), joinTerms([...sNum, talg(h.Zp.z)]))
      chain.push(talg(h.Z.z))
      const ded = chain.filter((p, i) => i === 0 || p !== chain[i - 1])
      zl.push({
        tex: `\\begin{aligned} Z${sup(k)} &= ${ded.join(' \\\\ &= ')}\\,\\Omega \\end{aligned}`,
        note: branches
          ? h.Zp.short
            ? 'gałąź zwarta → całe połączenie równoległe ma Z = 0 (prąd omija drugą gałąź)'
            : 'równoległe: iloczyn przez sumę; potem dodajemy elementy szeregowe'
          : 'elementy szeregowo – po prostu dodajemy',
      })
      zl.push({ tex: polarLines(`Z${sup(k)}`, h.Z.z, 'Ω'), note: `Z${supU(k)} = ${fmtNum(abs(h.Z.z))}·e^{${arg(h.Z.z) < 0 ? '−' : ''}j${fmtNum(Math.abs(r1(arg(h.Z.z))), { digits: 1 })}°} Ω` })
      zl.push({
        tex: `I${sup(k)} = \\frac{E${sup(k)}}{Z${sup(k)}} = \\frac{${Es}}{${tpol(h.Z.z, { unit: 'Ω' })}} = ${tpol(h.I, { unit: 'A' })}`,
        note: `moduły dzielimy, kąty odejmujemy: ${fmtNum(r1(arg(h.E)), { digits: 1 })}° − (${fmtNum(r1(arg(h.Z.z)), { digits: 1 })}°) = ${fmtNum(r1(arg(h.I)), { digits: 1 })}°`,
      })
      zl.push({ tex: `i${sup(k)}(t) = ${sinTex(abs(h.I), k, arg(h.I))}\\,\\mathrm A`, note: 'z powrotem do postaci czasowej: moduł razy √2, kąt do nawiasu, ta sama pulsacja kω' })
      gnome =
        `Liczymy impedancję całego obwodu dla k = ${k}${branches ? ' – najpierw gałęzie równoległe (iloczyn przez sumę), potem dodajemy to, co jest szeregowo' : ' – elementy są szeregowo, więc po prostu je dodajemy'}. ` +
        `Potem prawo Ohma na wskazach: I = E / Z. Moduły dzielimy, kąty odejmujemy – dokładnie jak w zwykłym obwodzie prądu przemiennego.`
      if (task.boardNote && hi === s.harms.length - 1) trap = task.boardNote
    }

    steps.push({
      key: 'z' + k,
      title: `${ROM[k] || k}. harmoniczna: impedancja i prąd`,
      mood: h.Zp?.resonance ? 'happy' : 'talk',
      view: k,
      highlight: ['I'],
      gnome,
      trap,
      content: (
        <>
          {zl.map((l, i) => (
            <Eq key={i} tex={l.tex} note={l.note} />
          ))}
        </>
      ),
      sideTitle: `Wykres wskazowy dla k = ${k}`,
      side: (
        <>
          <Phasor
            vectors={harmVectors(h)}
            arcs={abs(h.I) > 1e-7 && Math.abs(arg(h.E) - arg(h.I)) > 1 ? [{ id: 'a' + k, a1: arg(h.E), a2: arg(h.I), label: `${fmtNum(r1(arg(h.E) - arg(h.I)), { digits: 1 })}°`, color: colorFor(k) }] : []}
            size={300}
          />
        </>
      ),
      drawing:
        abs(h.I) > 1e-7
          ? `Każda harmoniczna ma SWÓJ, osobny wykres wskazowy. Narysuj E${supU(k)} pod kątem ${fmtNum(r1(arg(h.E)), { digits: 1 })}° i I${supU(k)} pod kątem ${fmtNum(r1(arg(h.I)), { digits: 1 })}°.`
          : `Prąd jest zerowy – na wykresie zostaje samo napięcie E${supU(k)}.`,
    })
  })

  /* 4. Składamy i(t) */
  const iParts = []
  if (Math.abs(s.I0) > 1e-9) iParts.push(tn(s.I0))
  s.harms.forEach((h) => {
    if (abs(h.I) > 1e-7) iParts.push(sinTex(abs(h.I), h.k, arg(h.I)))
  })
  const zeroH = s.harms.filter((h) => abs(h.I) < 1e-7)
  steps.push({
    key: 'sum',
    title: 'Składamy prąd i(t) – tu działa superpozycja',
    mood: 'happy',
    highlight: ['I', 'amm'],
    gnome:
      `Mamy wszystkie kawałki prądu. Teraz SUPERPOZYCJA: prąd prawdziwy to suma prądów od każdego „źródła”. ` +
      `Ale uwaga – dodajemy przebiegi CZASOWE (sinusy), a nie wskazy! Wskazy różnych harmonicznych kręcą się z różną prędkością (ω, 2ω, 3ω), więc nie wolno ich dodawać jak liczb zespolonych.` +
      (zeroH.length ? ` Składowe z prądem 0 po prostu pomijamy.` : ''),
    trap: `Nie pisz $I = ${s.harms.map((h) => `I${sup(h.k)}`).join(' + ')}$ jako sumy liczb zespolonych – to dałoby bzdurę. Zespolone liczby wolno dodawać tylko w obrębie JEDNEJ harmonicznej.`,
    content: (
      <>
        {Math.abs(s.I0) > 1e-9 || U0 ? <Eq tex={`I${sup(0)} = ${tn(s.I0)}\\,\\mathrm A`} /> : null}
        {s.harms.map((h) => (
          <Eq key={h.k} tex={`I${sup(h.k)} = ${tpol(h.I, { unit: 'A' })} \\;\\Rightarrow\\; i${sup(h.k)}(t) = ${sinTex(abs(h.I), h.k, arg(h.I))}`} />
        ))}
        <Eq tex={`i(t) = ${iParts.length ? iParts.join(' + ').replace(/\+ -/g, '- ') : '0'}\\ \\mathrm A`} note="wynik – dokładnie w tej postaci zapisuje go prowadząca" />
      </>
    ),
    sideTitle: 'Składowe prądu i ich suma',
    side: <Waveform unit="A" curves={iCurves} caption="Cienkie linie – prądy od poszczególnych składowych, gruba – prawdziwy prąd i(t)." />,
  })

  /* 5. Przyrządy */
  const aTerms = [...(U0 ? [s.I0] : []), ...s.harms.map((h) => abs(h.I))]
  const vTerms = [...(U0 ? [U0] : []), ...s.harms.map((h) => h.Erms)]
  const sq = (x) => (x < 0 ? `(${tn(x)})^2` : `${tn(x)}^2`)
  const Pparts = [...(U0 ? [`${tn(U0)}\\cdot ${tn(s.I0)}`] : []), ...s.harms.map((h) => `${tn(h.Erms)}\\cdot ${tn(abs(h.I))}\\cos(${tdeg(arg(h.E) - arg(h.I))})`)]
  steps.push({
    key: 'meters',
    title: 'Amperomierz i woltomierz – pierwiastek z sumy kwadratów',
    mood: 'happy',
    highlight: ['amm', 'volt'],
    gnome:
      `Na koniec przyrządy. Amperomierz i woltomierz pokazują wartość SKUTECZNĄ. Dla przebiegu złożonego z kilku harmonicznych liczymy ją jak przekątną: pierwiastek z sumy KWADRATÓW wartości skutecznych wszystkich składowych (stała też się liczy). ` +
      `Woltomierz stoi na zaciskach źródła, więc mierzy ${usym}(t) – nie trzeba niczego liczyć z obwodu.`,
    trap: `Wartości skutecznych NIE dodajemy zwyczajnie: ${aTerms.map((x) => fmtNum(Math.abs(x))).join(' + ')} = ${fmtNum(aTerms.reduce((a, b) => a + Math.abs(b), 0))} A to zły wynik. I pamiętaj: w woltomierzu też wartości skuteczne – ${(() => { const h = s.harms.find((x) => !x.term.ampTex) || s.harms[0]; return `$${h.term.ampTex || tn(h.term.amp)}$ sprzed sinusa dzielimy przez √2 (wychodzi $${tn(h.Erms)}$ V)` })()}.`,
    content: (
      <>
        <Eq
          tex={`\\begin{aligned}(A) &= \\sqrt{${aTerms.map((x, i) => (i === 0 && U0 ? `(I${sup(0)})^2` : `|I${sup(s.harms[U0 ? i - 1 : i].k)}|^2`)).join(' + ')}} \\\\ &= \\sqrt{${aTerms.map(sq).join(' + ')}} = ${tn(s.amm)}\\,\\mathrm A\\end{aligned}`}
        />
        <Eq
          tex={`\\begin{aligned}(V) &= \\sqrt{${vTerms.map((x, i) => (i === 0 && U0 ? `(E${sup(0)})^2` : `|E${sup(s.harms[U0 ? i - 1 : i].k)}|^2`)).join(' + ')}} \\\\ &= \\sqrt{${vTerms.map(sq).join(' + ')}} = ${tn(s.volt)}\\,\\mathrm V\\end{aligned}`}
          note="w woltomierzu wartości skuteczne napięć – amplitudy podzielone przez √2"
        />
      </>
    ),
    curiosityLabel: 'Dla ciekawych: moc czynna P',
    curiosity: (
      <div className="small">
        <p>Gdyby prowadząca zapytała o moc (np. watomierz), też liczymy każdą harmoniczną osobno i dodajemy:</p>
        <Eq tex={`P = U${sup(0)}I${sup(0)} + \\sum_k |E${sup('k')}|\\,|I${sup('k')}|\\cos\\varphi${sup('k')}`} />
        <Eq tex={`P = ${Pparts.join(' + ')} = ${tn(s.P)}\\,\\mathrm W`} />
        <p className="muted">Moc wydziela się tylko na rezystorach – możesz sprawdzić: suma <Tex>{'I^2 R'}</Tex> dla wszystkich składowych daje to samo.</p>
      </div>
    ),
    sideTitle: 'Podsumowanie',
    side: (
      <div className="tbl-wrap">
        <table className="tbl small">
          <thead>
            <tr>
              <th>k</th>
              <th>E (skut.)</th>
              <th>Z</th>
              <th>I (skut.)</th>
            </tr>
          </thead>
          <tbody>
            {U0 !== 0 && (
              <tr>
                <td>0</td>
                <td><Tex>{`${tn(U0)}\\,\\mathrm V`}</Tex></td>
                <td>{s.h0.Z.open ? <Tex>{'\\infty'}</Tex> : <Tex>{`${tn(abs(s.h0.Z.z))}\\,\\Omega`}</Tex>}</td>
                <td><Tex>{`${tn(s.I0)}\\,\\mathrm A`}</Tex></td>
              </tr>
            )}
            {s.harms.map((h) => (
              <tr key={h.k}>
                <td>{h.k}</td>
                <td><Tex>{tpol(h.E, { unit: 'V' })}</Tex></td>
                <td>{h.Z.open ? <Tex>{'\\infty'}</Tex> : <Tex>{tpol(h.Z.z, { unit: 'Ω' })}</Tex>}</td>
                <td><Tex>{tpol(h.I, { unit: 'A' })}</Tex></td>
              </tr>
            ))}
            <tr>
              <td colSpan={2}><b>(V) = {fmtNum(s.volt)} V</b></td>
              <td colSpan={2}><b>(A) = {fmtNum(s.amm)} A</b></td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  })

  return { steps, sol: s }
}

/** Zapis składnika zwykłym tekstem (do dymków). */
function termTexPlain(t) {
  return `$${termTex(t)}$`
}

