// Wyższe harmoniczne – obwody zasilane napięciem odkształconym (metoda superpozycji).
// Wartości elementów podane dla 1. harmonicznej: R, X_L = ωL, X_C = 1/(ωC).
// amp – amplituda składowej (wartość z przodu sinusa), ampTex – zapis tej amplitudy jak w treści.

const S2 = Math.SQRT2
const R = (x, n = 'R') => ({ t: 'R', n, x })
const L = (x, n = 'L') => ({ t: 'L', n, x })
const K = (x, n = 'C') => ({ t: 'C', n, x })

export const LEARN = [
  {
    id: 'H1',
    title: 'Z tablicy: e(t) = 200 + 80 sin ωt + 60√2 sin 2ωt',
    tag: 'Tablica · zadanie 1',
    model: true,
    intro:
      'Pierwsze zadanie z zajęć. Składowa stała, 1. i 2. harmoniczna. Dla 2. harmonicznej gałąź L_1–C wpada w rezonans napięć i zwiera cewkę L_2.',
    u: {
      sym: 'e',
      dc: 200,
      terms: [
        { k: 1, amp: 80, ph: 0 },
        { k: 2, amp: 60 * S2, ampTex: '60\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(20)], branches: [[L(10, 'L1'), K(40)], [L(20, 'L2')]] },
  },
  {
    id: 'H2',
    title: 'Z tablicy: u(t) = 120 + 50√2 sin(ωt + 45°) + 300 sin 3ωt',
    tag: 'Tablica · zadanie 2',
    model: true,
    intro:
      'Drugie zadanie z zajęć. Dla 1. harmonicznej C i L_2 wpadają w rezonans prądów (rezonans równoległy) – prąd tej harmonicznej jest równy zeru.',
    u: {
      sym: 'u',
      dc: 120,
      terms: [
        { k: 1, amp: 50 * S2, ampTex: '50\\sqrt{2}', ph: 45 },
        { k: 3, amp: 300, ph: 0 },
      ],
    },
    circuit: { series: [R(30), L(5, 'L1')], branches: [[K(120)], [L(120, 'L2')]] },
  },
  {
    id: 'H3',
    title: 'Zadanie 2 w wersji drugiej grupy: 300 sin(3ωt + 90°)',
    tag: 'Tablica · wariant',
    intro:
      'Ten sam obwód co w zadaniu 2, ale 3. harmoniczna ma fazę 90°. Na tablicy tej grupy wyszło Z‴ = 45·e^{−j48°} i I‴ = 4,7 A – to pomyłka rachunkowa. Policzymy dokładnie i zobaczymy, gdzie.',
    boardNote:
      'Na tablicy drugiej grupy zapisano $Z^{(3)} = 45\\,e^{-j48^\\circ}\\,\\Omega$, a dalej $I^{(3)} = 4{,}7\\,e^{j138^\\circ}$ A i amperomierz 6,17 A. Poprawnie: $30 + j15 - j45 = 30 - j30$, czyli $|Z| = 30\\sqrt2 \\approx 42{,}43\\,\\Omega$ i kąt −45°. Wtedy $I^{(3)} = 5\\,e^{j135^\\circ}$ A, a amperomierz – tak jak w zadaniu 2 – 6,40 A.',
    u: {
      sym: 'u',
      dc: 120,
      terms: [
        { k: 1, amp: 50 * S2, ampTex: '50\\sqrt{2}', ph: 0 },
        { k: 3, amp: 300, ph: 90 },
      ],
    },
    circuit: { series: [R(30), L(5, 'L1')], branches: [[K(120)], [L(120, 'L2')]] },
  },
  {
    id: 'H4',
    title: 'Pierwszy krok: szeregowo R i L',
    tag: 'Na rozgrzewkę',
    intro: 'Najprostszy obwód: rezystor i cewka szeregowo, napięcie = składowa stała + jedna sinusoida. Idealne, żeby zrozumieć, o co chodzi w superpozycji.',
    u: { sym: 'u', dc: 100, terms: [{ k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0 }] },
    circuit: { series: [R(10), L(10)], branches: null },
  },
  {
    id: 'H5',
    title: 'Kondensator nie przepuszcza prądu stałego',
    tag: 'I^{(0)} = 0',
    intro: 'Rezystor i kondensator szeregowo. Składowa stała jest w napięciu, ale prądu stałego nie ma – kondensator to dla niej przerwa.',
    u: {
      sym: 'u',
      dc: 50,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0 },
        { k: 3, amp: 30 * S2, ampTex: '30\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(40), K(30)], branches: null },
  },
  {
    id: 'H6',
    title: 'Rezonans napięć w gałęzi – zwarcie dla 3. harmonicznej',
    tag: 'Zwarcie',
    intro:
      'Gałąź L–C ma dla 3. harmonicznej X_L = X_C, więc jej impedancja to zero – zwiera rezystor R_2. Dla prądu stałego ta sama gałąź jest przerwą (kondensator).',
    u: {
      sym: 'u',
      dc: 150,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0 },
        { k: 3, amp: 60 * S2, ampTex: '60\\sqrt{2}', ph: -30 },
      ],
    },
    circuit: { series: [R(10)], branches: [[L(3), K(27)], [R(20, 'R2')]] },
  },
  {
    id: 'H7',
    title: 'Cosinus w treści i rezonans prądów dla 3. harmonicznej',
    tag: 'cos → sin',
    intro:
      'Pierwsza harmoniczna jest zapisana cosinusem – zamieniamy ją na sinus (+90°). Cewka i kondensator równolegle: dla 3. harmonicznej wpadają w rezonans prądów i prąd tej harmonicznej znika.',
    u: {
      sym: 'u',
      dc: 60,
      terms: [
        { k: 1, amp: 120, ph: 0, fn: 'cos' },
        { k: 3, amp: 90 * S2, ampTex: '90\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(20)], branches: [[L(10)], [K(90)]] },
  },
  {
    id: 'H8',
    title: 'Piąta harmoniczna i brak składowej stałej',
    tag: 'k = 5',
    intro: 'Szeregowe R, L, C. Nie ma składowej stałej, a dla 5. harmonicznej X_L = X_C – obwód zachowuje się jak sam rezystor.',
    u: {
      sym: 'u',
      dc: 0,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0 },
        { k: 5, amp: 20 * S2, ampTex: '20\\sqrt{2}', ph: 60 },
      ],
    },
    circuit: { series: [R(10), L(4), K(100)], branches: null },
  },
]

export const PRACTICE = [
  {
    id: 'HP1',
    title: 'R i L szeregowo, 60 V stałego',
    level: 1,
    u: { sym: 'u', dc: 60, terms: [{ k: 1, amp: 50 * S2, ampTex: '50\\sqrt{2}', ph: 0 }] },
    circuit: { series: [R(30), L(40)], branches: null },
  },
  {
    id: 'HP2',
    title: 'R i C szeregowo z 3. harmoniczną',
    level: 1,
    u: {
      sym: 'u',
      dc: 100,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0 },
        { k: 3, amp: 50 * S2, ampTex: '50\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(10), K(30)], branches: null },
  },
  {
    id: 'HP3',
    title: 'Jak na tablicy: R + L_1, potem C ∥ L_2',
    level: 2,
    u: {
      sym: 'u',
      dc: 80,
      terms: [
        { k: 1, amp: 100, ph: 0 },
        { k: 3, amp: 200, ph: 0 },
      ],
    },
    circuit: { series: [R(20), L(10, 'L1')], branches: [[K(90)], [L(10, 'L2')]] },
  },
  {
    id: 'HP4',
    title: 'Jak na tablicy: R, potem (L_1 + C) ∥ L_2',
    level: 2,
    u: {
      sym: 'e',
      dc: 120,
      terms: [
        { k: 1, amp: 60 * S2, ampTex: '60\\sqrt{2}', ph: 30 },
        { k: 2, amp: 90, ph: 0 },
      ],
    },
    circuit: { series: [R(30)], branches: [[L(20, 'L1'), K(80)], [L(40, 'L2')]] },
  },
  {
    id: 'HP5',
    title: 'Cosinus w napięciu',
    level: 2,
    u: {
      sym: 'u',
      dc: 40,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: 0, fn: 'cos' },
        { k: 3, amp: 30 * S2, ampTex: '30\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(20), L(20)], branches: null },
  },
  {
    id: 'HP6',
    title: 'Rezystor równolegle z gałęzią L–C',
    level: 3,
    u: {
      sym: 'u',
      dc: 90,
      terms: [
        { k: 1, amp: 100 * S2, ampTex: '100\\sqrt{2}', ph: -45 },
        { k: 3, amp: 40 * S2, ampTex: '40\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(10)], branches: [[R(20, 'R2')], [L(10), K(90)]] },
  },
  {
    id: 'HP7',
    title: 'Szeregowe RLC i 5. harmoniczna',
    level: 3,
    u: {
      sym: 'u',
      dc: 0,
      terms: [
        { k: 1, amp: 200 * S2, ampTex: '200\\sqrt{2}', ph: 0 },
        { k: 5, amp: 50 * S2, ampTex: '50\\sqrt{2}', ph: 0 },
      ],
    },
    circuit: { series: [R(25), L(2), K(50)], branches: null },
  },
  {
    id: 'HP8',
    title: 'Ujemna składowa stała',
    level: 3,
    u: {
      sym: 'u',
      dc: -60,
      terms: [
        { k: 1, amp: 80 * S2, ampTex: '80\\sqrt{2}', ph: 90 },
        { k: 2, amp: 60, ph: 0 },
      ],
    },
    circuit: { series: [R(20), L(10, 'L1')], branches: [[K(40)], [L(10, 'L2')]] },
  },
]

export const byId = (id) => [...LEARN, ...PRACTICE].find((t) => t.id === id)
