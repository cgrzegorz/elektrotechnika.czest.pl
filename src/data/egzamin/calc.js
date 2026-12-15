// Mini-zadania obliczeniowe „na 1 minutę” – fragmenty zadań z ćwiczeń (gwiazda, trójkąt,
// sprzężenia, harmoniczne). Każde wywołanie gen() losuje nowe liczby.
//
// gen() zwraca:
//   { q, kind: 'num', ans, unit, dec, traps: [liczby z typowych błędów], sol }
//   { q, kind: 'mc', opts: [...], a: 0, sol }      – odpowiedź tylko z listy (np. wskazy)
import { fmt } from './topics.js'

const pick = (a) => a[Math.floor(Math.random() * a.length)]
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
const S3 = Math.sqrt(3)
const S2 = Math.SQRT2
const deg = (x) => {
  let d = ((x + 180) % 360 + 360) % 360 - 180
  if (d === -180) d = 180
  return d
}
const ph = (mod, ang) => {
  const d = deg(ang)
  return `$${fmt(mod, 2)}\\,e^{${d < 0 ? '-' : ''}j${fmt(Math.abs(d), 1)}^\\circ}$`
}

const RAW_CALC = [
  // =========================================================================
  // SPRZĘŻENIA MAGNETYCZNE
  // =========================================================================
  {
    id: 'osm-lz-zg', t: 'osm', title: 'Szeregowo zgodnie',
    gen() {
      const L1 = ri(2, 12) * 5, L2 = ri(2, 12) * 5, M = ri(1, Math.floor(Math.min(L1, L2) / 5)) * 5
      return {
        q: `Dwie cewki sprzężone: $L_1 = ${L1}$ mH, $L_2 = ${L2}$ mH, $M = ${M}$ mH, połączone szeregowo ZGODNIE. Indukcyjność zastępcza?`,
        kind: 'num', ans: L1 + L2 + 2 * M, unit: 'mH', dec: 1,
        traps: [L1 + L2 - 2 * M, L1 + L2 + M, L1 + L2],
        sol: `$L_{z1} = L_1 + L_2 + 2M = ${L1} + ${L2} + 2\\cdot${M} = ${L1 + L2 + 2 * M}$ mH`,
      }
    },
  },
  {
    id: 'osm-lz-prz', t: 'osm', title: 'Szeregowo przeciwnie',
    gen() {
      const L1 = ri(4, 14) * 5, L2 = ri(4, 14) * 5, M = ri(1, Math.floor(Math.min(L1, L2) / 5) - 1) * 5
      return {
        q: `Cewki $L_1 = ${L1}$ mH i $L_2 = ${L2}$ mH ($M = ${M}$ mH) połączono szeregowo PRZECIWNIE. Indukcyjność zastępcza?`,
        kind: 'num', ans: L1 + L2 - 2 * M, unit: 'mH', dec: 1,
        traps: [L1 + L2 + 2 * M, L1 + L2 - M, L1 + L2],
        sol: `$L_{z2} = L_1 + L_2 - 2M = ${L1} + ${L2} - ${2 * M} = ${L1 + L2 - 2 * M}$ mH`,
      }
    },
  },
  {
    id: 'osm-m-k', t: 'osm', title: 'M ze współczynnika k',
    gen() {
      const [L1, L2, g] = pick([[16, 25, 20], [40, 90, 60], [20, 80, 40], [50, 200, 100], [10, 40, 20], [36, 64, 48], [9, 25, 15], [18, 50, 30]])
      const k = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9])
      return {
        q: `$L_1 = ${L1}$ mH, $L_2 = ${L2}$ mH, współczynnik sprzężenia $k = ${fmt(k)}$. Ile wynosi indukcyjność wzajemna M?`,
        kind: 'num', ans: k * g, unit: 'mH', dec: 2,
        traps: [g, (k * (L1 + L2)) / 2, g / k],
        sol: `$M = k\\sqrt{L_1L_2} = ${fmt(k)}\\cdot\\sqrt{${L1}\\cdot${L2}} = ${fmt(k)}\\cdot${g} = ${fmt(k * g)}$ mH`,
      }
    },
  },
  {
    id: 'osm-k', t: 'osm', title: 'Współczynnik sprzężenia k',
    gen() {
      const [L1, L2, g] = pick([[16, 25, 20], [40, 90, 60], [20, 80, 40], [50, 200, 100], [36, 64, 48], [9, 25, 15]])
      const k = pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8])
      const M = k * g
      return {
        q: `$L_1 = ${L1}$ mH, $L_2 = ${L2}$ mH, $M = ${fmt(M)}$ mH. Ile wynosi współczynnik sprzężenia k?`,
        kind: 'num', ans: k, unit: '', dec: 3,
        traps: [M / (L1 + L2), g / M, M / L1],
        sol: `$k = \\dfrac{M}{\\sqrt{L_1L_2}} = \\dfrac{${fmt(M)}}{${g}} = ${fmt(k, 3)}$`,
      }
    },
  },
  {
    id: 'osm-m-pomiar', t: 'osm', title: 'M z pomiaru Lz1 i Lz2',
    gen() {
      const M = ri(2, 15) * 2, base = ri(10, 40) * 2
      const Lz1 = base + 2 * M, Lz2 = base - 2 * M
      return {
        q: `Zmierzono: szeregowo zgodnie $L_{z1} = ${Lz1}$ mH, szeregowo przeciwnie $L_{z2} = ${Lz2}$ mH. Indukcyjność wzajemna M?`,
        kind: 'num', ans: M, unit: 'mH', dec: 2,
        traps: [(Lz1 - Lz2) / 2, Lz1 - Lz2, (Lz1 + Lz2) / 4],
        sol: `$M = \\dfrac{L_{z1} - L_{z2}}{4} = \\dfrac{${Lz1} - ${Lz2}}{4} = ${M}$ mH`,
      }
    },
  },
  {
    id: 'osm-xm', t: 'osm', title: 'Reaktancja wzajemna',
    gen() {
      const w = pick([100, 200, 500, 1000, 2000]), M = pick([5, 10, 20, 25, 40, 50])
      const X = (w * M) / 1000
      return {
        q: `$\\omega = ${w}$ rad/s, $M = ${M}$ mH. Ile wynosi reaktancja wzajemna $X_M$?`,
        kind: 'num', ans: X, unit: 'Ω', dec: 2,
        traps: [w * M, 1 / ((w * M) / 1000), 2 * X],
        sol: `$X_M = \\omega M = ${w}\\cdot${M}\\cdot10^{-3} = ${fmt(X)}\\ \\Omega$ (mH → H!)`,
      }
    },
  },
  {
    id: 'osm-rown', t: 'osm', title: 'Równolegle zgodnie',
    gen() {
      const [L1, L2, M] = pick([[30, 20, 10], [40, 40, 20], [60, 30, 20], [50, 50, 10], [20, 20, 10], [80, 20, 20], [30, 30, 15]])
      const zg = (L1 * L2 - M * M) / (L1 + L2 - 2 * M)
      const prz = (L1 * L2 - M * M) / (L1 + L2 + 2 * M)
      return {
        q: `Cewki $L_1 = ${L1}$ mH, $L_2 = ${L2}$ mH, $M = ${M}$ mH połączono RÓWNOLEGLE ZGODNIE. Indukcyjność zastępcza?`,
        kind: 'num', ans: zg, unit: 'mH', dec: 2,
        traps: [prz, (L1 * L2) / (L1 + L2), L1 + L2 + 2 * M],
        sol: `$L = \\dfrac{L_1L_2 - M^2}{L_1 + L_2 - 2M} = \\dfrac{${L1 * L2} - ${M * M}}{${L1 + L2} - ${2 * M}} = ${fmt(zg)}$ mH`,
      }
    },
  },
  {
    id: 'osm-elim', t: 'osm', title: 'Eliminacja sprzężenia we wspólnym węźle',
    gen() {
      const XL1 = ri(4, 12) * 5, XM = ri(1, 3) * 5, zg = Math.random() < 0.5
      const ans = zg ? XL1 - XM : XL1 + XM
      return {
        q: `Dwie cewki sprzężone połączone we wspólnym węźle, zaciski ${zg ? 'JEDNOIMIENNE (sprzężenie zgodne)' : 'RÓŻNOIMIENNE (sprzężenie przeciwne)'} względem węzła. $X_{L1} = ${XL1}\\ \\Omega$, $X_M = ${XM}\\ \\Omega$. Jaka reaktancja zostaje w gałęzi cewki 1 po eliminacji sprzężenia?`,
        kind: 'num', ans, unit: 'Ω', dec: 1,
        traps: [zg ? XL1 + XM : XL1 - XM, XM, XL1],
        sol: zg
          ? `Jednoimienne: w gałęzi z cewką $X_{L1} - X_M = ${XL1} - ${XM} = ${ans}\\ \\Omega$, a w gałęzi wspólnej $+X_M$.`
          : `Różnoimienne: w gałęzi z cewką $X_{L1} + X_M = ${XL1} + ${XM} = ${ans}\\ \\Omega$, a w gałęzi wspólnej $-X_M$.`,
      }
    },
  },

  // =========================================================================
  // TRÓJFAZOWE
  // =========================================================================
  {
    id: 'tf-liniowe', t: 'tf', title: 'Napięcie liniowe z fazowego',
    gen() {
      const Uf = pick([127, 220, 230, 100, 400, 50])
      return {
        q: `W symetrycznym układzie gwiazdowym napięcie fazowe wynosi $${Uf}$ V. Ile wynosi napięcie liniowe?`,
        kind: 'num', ans: Uf * S3, unit: 'V', dec: 1,
        traps: [Uf * S2, 3 * Uf, Uf / S3],
        sol: `$U = \\sqrt3\\,U_f = 1{,}732\\cdot${Uf} = ${fmt(Uf * S3, 1)}$ V`,
      }
    },
  },
  {
    id: 'tf-gwiazda-I', t: 'tf', title: 'Prąd w symetrycznej gwieździe',
    gen() {
      const [R, X, Z] = pick([[3, 4, 5], [6, 8, 10], [12, 16, 20], [8, 6, 10], [16, 12, 20], [5, 12, 13], [24, 18, 30]])
      const Uf = pick([230, 220, 127])
      const U = Math.round(Uf * S3)
      return {
        q: `Odbiornik symetryczny połączony w gwiazdę, $Z = ${R} + j${X}\\ \\Omega$ w każdej fazie, napięcie liniowe $U = ${U}$ V. Ile wynosi prąd przewodowy?`,
        kind: 'num', ans: U / S3 / Z, unit: 'A', dec: 2,
        traps: [U / Z, U / S3 / R, (U / Z) * S3],
        sol: `$U_f = \\dfrac{U}{\\sqrt3} = ${fmt(U / S3, 1)}$ V, $|Z| = \\sqrt{${R}^2 + ${X}^2} = ${Z}\\ \\Omega$, $I = \\dfrac{U_f}{|Z|} = ${fmt(U / S3 / Z)}$ A`,
      }
    },
  },
  {
    id: 'tf-trojkat-I', t: 'tf', title: 'Prąd przewodowy w symetrycznym trójkącie',
    gen() {
      const [R, X, Z] = pick([[30, 40, 50], [60, 80, 100], [24, 32, 40], [40, 30, 50], [80, 60, 100], [50, 120, 130]])
      const U = pick([400, 230, 380])
      const If = U / Z
      return {
        q: `Odbiornik symetryczny w TRÓJKĄT, $Z = ${R} + j${X}\\ \\Omega$ na fazę, napięcie liniowe $U = ${U}$ V. Ile wynosi prąd PRZEWODOWY (liniowy)?`,
        kind: 'num', ans: If * S3, unit: 'A', dec: 2,
        traps: [If, If / S3, 3 * If],
        sol: `W trójkącie faza dostaje napięcie liniowe: $I_f = \\dfrac{${U}}{${Z}} = ${fmt(If)}$ A. Prąd przewodowy $I = \\sqrt3\\,I_f = ${fmt(If * S3)}$ A`,
      }
    },
  },
  {
    id: 'tf-P', t: 'tf', title: 'Moc czynna odbiornika symetrycznego',
    gen() {
      const U = pick([400, 230, 380]), I = ri(4, 30), cos = pick([0.6, 0.8, 0.866, 0.5, 0.9, 1])
      const P = S3 * U * I * cos
      return {
        q: `Odbiornik symetryczny: napięcie liniowe $${U}$ V, prąd przewodowy $${I}$ A, $\\cos\\varphi = ${fmt(cos, 3)}$. Moc czynna całego odbiornika?`,
        kind: 'num', ans: P, unit: 'W', dec: 0,
        traps: [3 * U * I * cos, U * I * cos, S3 * U * I],
        sol: `$P = \\sqrt3\\,UI\\cos\\varphi = 1{,}732\\cdot${U}\\cdot${I}\\cdot${fmt(cos, 3)} = ${fmt(P, 0)}$ W`,
      }
    },
  },
  {
    id: 'tf-wskaz', t: 'tf', title: 'Prąd fazy (wskaz) – konwencja z ćwiczeń',
    gen() {
      const E = 220
      const faza = pick([['A', 90], ['B', -30], ['C', -150]])
      const typ = pick(['R', 'L', 'C'])
      const X = pick([5, 10, 11, 20, 22, 44])
      const zAng = typ === 'R' ? 0 : typ === 'L' ? 90 : -90
      const Ztex = typ === 'R' ? `${X}` : typ === 'L' ? `j${X}` : `-j${X}`
      const I = E / X, ang = faza[1] - zAng
      const opts = [...new Set([ph(I, ang), ph(I, faza[1] + zAng), ph(I, ang + 180), ph(I, ang - 90), ph(I * S3, ang)])].slice(0, 4)
      return {
        q: `Jak na ćwiczeniach: $E_A = 220\\,e^{j90^\\circ}$ V, układ gwiazda–gwiazda z przewodem neutralnym ($U_N = 0$). Faza ${faza[0]}: $Z_${faza[0]} = ${Ztex}\\ \\Omega$. Ile wynosi prąd $I_${faza[0]}$?`,
        kind: 'mc', opts, a: 0,
        sol: `$E_${faza[0]} = 220\\,e^{j${faza[1]}^\\circ}$, $Z_${faza[0]} = ${X}\\,e^{j${zAng}^\\circ}$. $I = \\dfrac{E}{Z} = ${fmt(I)}\\,e^{j(${faza[1]} - (${zAng}))^\\circ} = ${fmt(I)}\\,e^{j${fmt(deg(ang), 1)}^\\circ}$ A. Moduły dzielimy, kąty ODEJMUJEMY.`,
      }
    },
  },
  {
    id: 'tf-uab', t: 'tf', title: 'Wskaz napięcia liniowego',
    gen() {
      const E = pick([220, 230, 127]), a = pick([0, 90, 30, -30])
      const U = E * S3
      const opts = [ph(U, a + 30), ph(U, a - 30), ph(E, a + 30), ph(U, a + 120)]
      return {
        q: `Generator symetryczny w gwiazdę: $E_A = ${E}\\,e^{j${a}^\\circ}$ V. Ile wynosi napięcie liniowe $U_{AB}$?`,
        kind: 'mc', opts, a: 0,
        sol: `$U_{AB} = E_A - E_B = \\sqrt3\\,E_A\\,e^{j30^\\circ} = ${fmt(U, 2)}\\,e^{j${fmt(deg(a + 30), 0)}^\\circ}$ V`,
      }
    },
  },
  {
    id: 'tf-przerwa', t: 'tf', title: 'Prąd neutralny przy przerwie fazy',
    gen() {
      const R = pick([10, 11, 20, 22, 44, 55]), E = 220
      const I = E / R
      return {
        q: `Odbiornik rezystancyjny w gwiazdę z przewodem neutralnym, $R = ${R}\\ \\Omega$ w każdej fazie, $E = 220$ V. W fazie C nastąpiła PRZERWA. Ile wynosi wartość skuteczna prądu $I_N$?`,
        kind: 'num', ans: I, unit: 'A', dec: 2,
        traps: [0, 2 * I, S3 * I],
        sol: `Płyną tylko $I_A$ i $I_B$, oba o module $${fmt(I)}$ A, przesunięte o 120°. Suma dwóch równych wskazów pod kątem 120° ma ten sam moduł: $|I_N| = ${fmt(I)}$ A (dopełnia brakujący prąd $I_C$).`,
      }
    },
  },

  // =========================================================================
  // POMIARY MOCY
  // =========================================================================
  {
    id: 'pom-aron', t: 'pom', title: 'Układ Arona – suma wskazań',
    gen() {
      const P1 = ri(5, 40) * 100, P2 = ri(-15, 30) * 100
      return {
        q: `Układ Arona: watomierz W1 wskazuje $${P1}$ W, watomierz W2 wskazuje $${P2}$ W. Ile wynosi moc czynna odbiornika?`,
        kind: 'num', ans: P1 + P2, unit: 'W', dec: 0,
        traps: [Math.abs(P1) + Math.abs(P2), P1 - P2, 3 * P1, 2 * P1],
        sol: `$P = P_1 + P_2 = ${P1} ${P2 < 0 ? `+ (${P2})` : `+ ${P2}`} = ${P1 + P2}$ W – suma ALGEBRAICZNA${P2 < 0 ? ' (ujemne wskazanie odejmujemy!)' : ''}.`,
      }
    },
  },
  {
    id: 'pom-1w', t: 'pom', title: 'Jeden watomierz, układ symetryczny',
    gen() {
      const P1 = ri(3, 50) * 100
      return {
        q: `Symetryczny odbiornik gwiazdowy z przewodem neutralnym. Watomierz w fazie A wskazuje $${P1}$ W. Moc czynna całego odbiornika?`,
        kind: 'num', ans: 3 * P1, unit: 'W', dec: 0,
        traps: [S3 * P1, P1, P1 / 3],
        sol: `$P = 3P_1 = 3\\cdot${P1} = ${3 * P1}$ W`,
      }
    },
  },
  {
    id: 'pom-aron-w1', t: 'pom', title: 'Wskazanie W1 w układzie Arona',
    gen() {
      const U = 400, I = ri(5, 20), phi = pick([0, 30, -30, 60, 45])
      const P1 = U * I * Math.cos(((30 - phi) * Math.PI) / 180)
      const P2 = U * I * Math.cos(((30 + phi) * Math.PI) / 180)
      return {
        q: `Odbiornik symetryczny, $U = 400$ V (liniowe), $I = ${I}$ A, $\\varphi = ${phi}^\\circ$. Ile wskazuje watomierz W1 w układzie Arona ($P_1 = UI\\cos(30^\\circ - \\varphi)$)?`,
        kind: 'num', ans: P1, unit: 'W', dec: 0,
        traps: [P2, U * I * Math.cos((phi * Math.PI) / 180), S3 * U * I * Math.cos((phi * Math.PI) / 180), U * I],
        sol: `$P_1 = UI\\cos(30^\\circ - \\varphi) = 400\\cdot${I}\\cdot\\cos(${30 - phi}^\\circ) = ${fmt(P1, 0)}$ W`,
      }
    },
  },
  {
    id: 'pom-q', t: 'pom', title: 'Watomierz jako waromierz',
    gen() {
      const Q1 = ri(5, 40) * 100
      return {
        q: `Układ symetryczny. Watomierz włączony na prąd $I_A$ i napięcie $U_{BC}$ wskazuje $${Q1}$. Ile wynosi moc bierna całego odbiornika?`,
        kind: 'num', ans: S3 * Q1, unit: 'var', dec: 0,
        traps: [3 * Q1, Q1, Q1 / S3],
        sol: `$Q = \\sqrt3\\,Q_1 = 1{,}732\\cdot${Q1} = ${fmt(S3 * Q1, 0)}$ var`,
      }
    },
  },

  // =========================================================================
  // SKŁADOWE SYMETRYCZNE
  // =========================================================================
  {
    id: 'ss-jedna-faza', t: 'ss', title: 'Napięcie tylko w jednej fazie',
    gen() {
      const V = pick([300, 330, 600, 120, 900, 240])
      const co = pick(['zerowej', 'zgodnej', 'przeciwnej'])
      return {
        q: `$U_A = ${V}$ V, $U_B = U_C = 0$. Ile wynosi moduł składowej ${co.toUpperCase()}?`,
        kind: 'num', ans: V / 3, unit: 'V', dec: 1,
        traps: [V, V / S3, 0],
        sol: `Wszystkie trzy wzory dają $\\frac13(U_A + 0 + 0)$, więc $|U_0| = |U_1| = |U_2| = \\dfrac{${V}}{3} = ${fmt(V / 3, 1)}$ V`,
      }
    },
  },
  {
    id: 'ss-eps', t: 'ss', title: 'Współczynnik asymetrii',
    gen() {
      const U1 = pick([200, 220, 230, 400, 250]), U2 = pick([4, 6, 8, 10, 11, 20, 23])
      return {
        q: `Składowa zgodna napięć $U_1 = ${U1}$ V, składowa przeciwna $U_2 = ${U2}$ V. Współczynnik asymetrii $\\varepsilon$ (w %)?`,
        kind: 'num', ans: (U2 / U1) * 100, unit: '%', dec: 2,
        traps: [(U1 / U2) * 100, U2 / U1, (2 * U2 / U1) * 100],
        sol: `$\\varepsilon = \\dfrac{U_2}{U_1}\\cdot100\\% = \\dfrac{${U2}}{${U1}}\\cdot100\\% = ${fmt((U2 / U1) * 100)}\\%$ ${U2 / U1 > 0.05 ? '– przekracza dopuszczalne 5%' : '– mieści się w 5%'}`,
      }
    },
  },
  {
    id: 'ss-z0', t: 'ss', title: 'Impedancja dla składowej zerowej',
    gen() {
      const Z = ri(2, 20) * 5, ZN = ri(1, 10)
      return {
        q: `Odbiornik gwiazdowy symetryczny, $Z = ${Z}\\ \\Omega$ w fazie, impedancja przewodu neutralnego $Z_N = ${ZN}\\ \\Omega$. Ile wynosi impedancja dla składowej zerowej $Z_0$?`,
        kind: 'num', ans: Z + 3 * ZN, unit: 'Ω', dec: 1,
        traps: [Z + ZN, 3 * Z + ZN, 3 * (Z + ZN)],
        sol: `$Z_0 = Z + 3Z_N = ${Z} + 3\\cdot${ZN} = ${Z + 3 * ZN}\\ \\Omega$`,
      }
    },
  },
  {
    id: 'ss-in', t: 'ss', title: 'Prąd neutralny ze składowej zerowej',
    gen() {
      const I0 = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5])
      return {
        q: `Składowa zerowa prądów wynosi $I_0 = ${fmt(I0)}$ A. Jaki prąd płynie w przewodzie neutralnym?`,
        kind: 'num', ans: 3 * I0, unit: 'A', dec: 2,
        traps: [I0, S3 * I0, 0],
        sol: `$I_N = 3I_0 = 3\\cdot${fmt(I0)} = ${fmt(3 * I0)}$ A`,
      }
    },
  },
  {
    id: 'ss-u0', t: 'ss', title: 'Składowa zerowa z trzech napięć',
    gen() {
      const E = pick([100, 200, 220, 300]), d = pick([30, 60, 90, 150])
      // U_A = E + d, U_B, U_C symetryczne o module E – składowa zerowa = d/3
      return {
        q: `$U_A = ${E + d}$ V, $U_B = ${E}\\,e^{-j120^\\circ}$ V, $U_C = ${E}\\,e^{j120^\\circ}$ V. Ile wynosi składowa zerowa $U_0$?`,
        kind: 'num', ans: d / 3, unit: 'V', dec: 2,
        traps: [d, (E + d) / 3, 0],
        sol: `Rozbij $U_A = ${E} + ${d}$. Trzy symetryczne wskazy o module ${E} sumują się do zera, zostaje ${d}: $U_0 = \\frac13\\cdot${d} = ${fmt(d / 3)}$ V`,
      }
    },
  },

  // =========================================================================
  // PRZEBIEGI ODKSZTAŁCONE
  // =========================================================================
  {
    id: 'odk-rms', t: 'odk', title: 'Wartość skuteczna (woltomierz / amperomierz)',
    gen() {
      const cur = Math.random() < 0.5
      const s = cur ? 'i' : 'u', un = cur ? 'A' : 'V'
      const sc = cur ? 1 : 10
      const U0 = ri(0, 6) * sc * (cur ? 1 : 2)
      const A1 = ri(3, 10) * sc, k = pick([2, 3, 5]), A3 = ri(1, 6) * sc
      const r2 = Math.random() < 0.5 // pierwsza amplituda zapisana jako X√2
      const U1 = r2 ? A1 : A1 / S2
      const ans = Math.sqrt(U0 * U0 + U1 * U1 + (A3 * A3) / 2)
      const t1 = r2 ? `${A1}\\sqrt2` : `${A1}`
      return {
        q: `$${s}(t) = ${U0 ? U0 + ' + ' : ''}${t1}\\sin\\omega t + ${A3}\\sin(${k}\\omega t + ${pick([30, 45, 60, 90])}^\\circ)$ ${un}. Co wskaże ${cur ? 'amperomierz' : 'woltomierz'} (wartość skuteczna)?`,
        kind: 'num', ans, unit: un, dec: 2,
        traps: [U0 + U1 + A3 / S2, Math.sqrt(U0 * U0 + (r2 ? A1 * A1 * 2 : A1 * A1) + A3 * A3), U0 + (r2 ? A1 * S2 : A1) + A3],
        sol: `Wartości skuteczne: składowa stała ${U0}, 1. harm. $${r2 ? A1 : `${A1}/\\sqrt2 = ${fmt(U1)}`}$, ${k}. harm. $${A3}/\\sqrt2 = ${fmt(A3 / S2)}$. Razem: $\\sqrt{${U0}^2 + ${fmt(U1)}^2 + ${fmt(A3 / S2)}^2} = ${fmt(ans)}$ ${un}`,
      }
    },
  },
  {
    id: 'odk-xl', t: 'odk', title: 'Reaktancja cewki dla k-tej harmonicznej',
    gen() {
      const X = ri(2, 20) * 5, k = pick([2, 3, 4, 5, 7])
      return {
        q: `Dla 1. harmonicznej $X_{L} = ${X}\\ \\Omega$. Ile wynosi reaktancja tej cewki dla ${k}. harmonicznej?`,
        kind: 'num', ans: k * X, unit: 'Ω', dec: 2,
        traps: [X / k, X, k * k * X],
        sol: `$X_{L${k}} = ${k}\\cdot X_{L1} = ${k}\\cdot${X} = ${k * X}\\ \\Omega$`,
      }
    },
  },
  {
    id: 'odk-xc', t: 'odk', title: 'Reaktancja kondensatora dla k-tej harmonicznej',
    gen() {
      const k = pick([2, 3, 4, 5]), X = k * ri(2, 20) * 5
      return {
        q: `Dla 1. harmonicznej $X_{C} = ${X}\\ \\Omega$. Ile wynosi reaktancja tego kondensatora dla ${k}. harmonicznej?`,
        kind: 'num', ans: X / k, unit: 'Ω', dec: 2,
        traps: [k * X, X, X / (k * k)],
        sol: `$X_{C${k}} = \\dfrac{X_{C1}}{${k}} = \\dfrac{${X}}{${k}} = ${fmt(X / k)}\\ \\Omega$`,
      }
    },
  },
  {
    id: 'odk-rez', t: 'odk', title: 'Dla której harmonicznej rezonans?',
    gen() {
      const k = pick([2, 3, 4, 5]), XL = ri(1, 8) * 5, XC = XL * k * k
      return {
        q: `Gałąź L–C: dla 1. harmonicznej $X_L = ${XL}\\ \\Omega$, $X_C = ${XC}\\ \\Omega$. Dla której harmonicznej wystąpi rezonans?`,
        kind: 'num', ans: k, unit: '', dec: 0,
        traps: [k * k, XC / XL / 2, k + 1],
        sol: `Rezonans: $kX_L = \\dfrac{X_C}{k}$, czyli $k^2 = \\dfrac{X_C}{X_L} = \\dfrac{${XC}}{${XL}} = ${k * k}$, więc $k = ${k}$.`,
      }
    },
  },
  {
    id: 'odk-dc', t: 'odk', title: 'Prąd składowej stałej',
    gen() {
      const U0 = ri(2, 24) * 10, R = pick([10, 20, 30, 40, 50])
      const zC = Math.random() < 0.5
      return {
        q: `Napięcie $u(t) = ${U0} + 100\\sin\\omega t$ V zasila szeregowo połączone $R = ${R}\\ \\Omega$ i ${zC ? 'KONDENSATOR C' : 'CEWKĘ L'}. Ile wynosi składowa stała prądu $I_0$?`,
        kind: 'num', ans: zC ? 0 : U0 / R, unit: 'A', dec: 2,
        traps: zC ? [U0 / R, U0 / (2 * R), 1] : [0, U0 / (2 * R), (U0 + 100) / R],
        sol: zC
          ? 'Dla składowej stałej kondensator to PRZERWA – $I_0 = 0$.'
          : `Dla składowej stałej cewka to ZWARCIE: $I_0 = \\dfrac{U_0}{R} = \\dfrac{${U0}}{${R}} = ${fmt(U0 / R)}$ A`,
      }
    },
  },
  {
    id: 'odk-ik', t: 'odk', title: 'Prąd k-tej harmonicznej w gałęzi RL',
    gen() {
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]])
      const k = pick([2, 3, 4])
      const n = pick([5, 10])
      const R = a * n, XLk = b * n, Z = c * n, XL1 = XLk / k
      if (!Number.isInteger(XL1)) return this.gen()
      const Um = Z * pick([2, 4, 6]) * S2
      const Uk = Um / S2
      const I = Uk / Z
      return {
        q: `Szeregowo $R = ${R}\\ \\Omega$ i cewka o $X_{L1} = ${XL1}\\ \\Omega$ (dla 1. harm.). Składowa napięcia: $${fmt(Uk, 0)}\\sqrt2\\sin ${k}\\omega t$ V. Wartość skuteczna prądu ${k}. harmonicznej?`,
        kind: 'num', ans: I, unit: 'A', dec: 2,
        traps: [Uk / Math.sqrt(R * R + XL1 * XL1), I * S2, Uk / R],
        sol: `$X_{L${k}} = ${k}\\cdot${XL1} = ${XLk}\\ \\Omega$, $|Z_${k}| = \\sqrt{${R}^2 + ${XLk}^2} = ${Z}\\ \\Omega$, $I_${k} = \\dfrac{${fmt(Uk, 0)}}{${Z}} = ${fmt(I)}$ A`,
      }
    },
  },
  {
    id: 'odk-P', t: 'odk', title: 'Moc czynna przy harmonicznych',
    gen() {
      const U0 = ri(1, 10) * 10, I0 = ri(1, 5), U1 = ri(5, 20) * 10, I1 = ri(1, 8), f1 = pick([0, 30, 60, 45])
      const U3 = ri(1, 5) * 10, I3 = ri(1, 4), f3 = pick([0, 60, 90, -60])
      const c = (x) => Math.cos((x * Math.PI) / 180)
      const P = U0 * I0 + U1 * I1 * c(f1) + U3 * I3 * c(f3)
      return {
        q: `Wartości skuteczne: $U_0 = ${U0}$ V, $I_0 = ${I0}$ A; $U_1 = ${U1}$ V, $I_1 = ${I1}$ A, $\\varphi_1 = ${f1}^\\circ$; $U_3 = ${U3}$ V, $I_3 = ${I3}$ A, $\\varphi_3 = ${f3}^\\circ$. Moc czynna P?`,
        kind: 'num', ans: P, unit: 'W', dec: 1,
        traps: [U1 * I1 * c(f1) + U3 * I3 * c(f3), U0 * I0 + U1 * I1 + U3 * I3, Math.sqrt(U0 ** 2 + U1 ** 2 + U3 ** 2) * Math.sqrt(I0 ** 2 + I1 ** 2 + I3 ** 2)],
        sol: `$P = U_0I_0 + U_1I_1\\cos\\varphi_1 + U_3I_3\\cos\\varphi_3 = ${U0 * I0} + ${fmt(U1 * I1 * c(f1), 1)} + ${fmt(U3 * I3 * c(f3), 1)} = ${fmt(P, 1)}$ W`,
      }
    },
  },
  {
    id: 'odk-kz', t: 'odk', title: 'Współczynnik zniekształcenia',
    gen() {
      const [U1, U3, U] = pick([[40, 30, 50], [80, 60, 100], [120, 50, 130], [12, 5, 13], [200, 150, 250], [160, 120, 200]])
      return {
        q: `Napięcie zawiera tylko 1. i 3. harmoniczną o wartościach skutecznych $U_1 = ${U1}$ V, $U_3 = ${U3}$ V. Współczynnik zniekształcenia $k_z$?`,
        kind: 'num', ans: U1 / U, unit: '', dec: 3,
        traps: [U3 / U, U1 / U3, U / U1],
        sol: `$U = \\sqrt{${U1}^2 + ${U3}^2} = ${U}$ V, $k_z = \\dfrac{U_1}{U} = \\dfrac{${U1}}{${U}} = ${fmt(U1 / U, 3)}$`,
      }
    },
  },

  // =========================================================================
  // TRÓJFAZOWE Z HARMONICZNYMI
  // =========================================================================
  {
    id: 'tfh-in', t: 'tfh', title: 'Prąd w przewodzie neutralnym (3. harmoniczna)',
    gen() {
      const I3 = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6])
      return {
        q: `Gwiazda symetryczna z przewodem neutralnym. W każdej fazie płynie 3. harmoniczna prądu o wartości skutecznej $${fmt(I3)}$ A (pozostałe harmoniczne tworzą układy zgodne/przeciwne). Wartość skuteczna prądu $I_N$?`,
        kind: 'num', ans: 3 * I3, unit: 'A', dec: 2,
        traps: [I3, S3 * I3, 0],
        sol: `Harmoniczne 3n są w fazie we wszystkich fazach: $I_N = 3\\cdot${fmt(I3)} = ${fmt(3 * I3)}$ A`,
      }
    },
  },
  {
    id: 'tfh-ul', t: 'tfh', title: 'Napięcie liniowe przy harmonicznych',
    gen() {
      const [E1, E5] = pick([[200, 20], [220, 30], [100, 20], [230, 40], [120, 50]])
      const E3 = pick([30, 40, 50, 60])
      const ans = S3 * Math.sqrt(E1 * E1 + E5 * E5)
      return {
        q: `Generator symetryczny w gwiazdę, napięcie fazowe zawiera harmoniczne o wartościach skutecznych: $E_1 = ${E1}$ V, $E_3 = ${E3}$ V, $E_5 = ${E5}$ V. Wartość skuteczna napięcia LINIOWEGO?`,
        kind: 'num', ans, unit: 'V', dec: 1,
        traps: [S3 * Math.sqrt(E1 ** 2 + E3 ** 2 + E5 ** 2), Math.sqrt(E1 ** 2 + E3 ** 2 + E5 ** 2), S3 * (E1 + E5)],
        sol: `W napięciu liniowym 3. harmoniczna się znosi: $U = \\sqrt3\\sqrt{E_1^2 + E_5^2} = \\sqrt3\\sqrt{${E1}^2 + ${E5}^2} = ${fmt(ans, 1)}$ V`,
      }
    },
  },
  {
    id: 'tfh-kol', t: 'tfh', title: 'Kolejność dla harmonicznej rzędu k',
    gen() {
      const k = pick([2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15])
      const names = ['zerowej', 'zgodnej', 'przeciwnej']
      const r = k % 3 === 0 ? 0 : k % 3 === 1 ? 1 : 2
      const opts = [names[r], ...names.filter((_, i) => i !== r), k % 2 ? 'parzystej' : 'nieparzystej']
      return {
        q: `Harmoniczna rzędu $k = ${k}$ w symetrycznym układzie trójfazowym tworzy układ kolejności:`,
        kind: 'mc', opts, a: 0,
        sol: `$${k} = ${r === 0 ? `3\\cdot${k / 3}` : r === 1 ? `3\\cdot${(k - 1) / 3} + 1` : `3\\cdot${(k + 1) / 3} - 1`}$ → kolejność ${names[r]}. (3n – zerowa, 3n+1 – zgodna, 3n−1 – przeciwna.)`,
      }
    },
  },
]

// Przecinek dziesiętny wewnątrz wzorów: „0,4” → „0{,}4” (bez odstępu po przecinku w KaTeX).
const texComma = (s) => (typeof s === 'string' ? s.replace(/\$([^$]+)\$/g, (m, t) => `$${t.replace(/(\d),(\d)/g, '$1{,}$2')}$`) : s)
const polish = (t) => ({ ...t, q: texComma(t.q), sol: texComma(t.sol), opts: t.opts?.map(texComma) })

export const CALC = RAW_CALC.map((g) => ({ ...g, gen: () => polish(g.gen()) }))

export const calcById = (id) => CALC.find((g) => g.id === id)

// Zamiana zadania liczbowego na 4 odpowiedzi do wyboru (A–D).
export function toOptions(task) {
  if (task.kind === 'mc') return { opts: task.opts, a: task.a }
  const same = (x, y) => Math.abs(x - y) <= Math.max(Math.abs(y) * 0.015, 0.005)
  const vals = [task.ans]
  for (const v of [...task.traps, task.ans * 2, task.ans / 2, task.ans * 1.5, task.ans + 1, task.ans + 10]) {
    if (vals.length >= 4) break
    if (Number.isFinite(v) && !vals.some((x) => same(v, x))) vals.push(v)
  }
  const u = task.unit ? ` ${task.unit}` : ''
  return { opts: vals.map((v) => `${fmt(v, task.dec ?? 2)}${u}`), a: 0 }
}

export const parseNum = (s) => {
  const v = String(s ?? '').trim().replace(/\s+/g, '').replace('−', '-').replace(',', '.')
  if (v === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(v)) return null
  return parseFloat(v)
}

export function checkNum(task, val) {
  const x = parseNum(val)
  if (x === null) return false
  return Math.abs(x - task.ans) <= Math.max(Math.abs(task.ans) * 0.02, 0.011)
}
