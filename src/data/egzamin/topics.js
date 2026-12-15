// Egzamin z wykładu (dr inż. Ewa Łada-Tondyra) – działy, liczba pytań w egzaminie próbnym.
// Treść oparta na prezentacjach z folderu Materialy_wzorcowe/Elektrotechnikawykład
// (wykłady 1–12 oraz „Powtórzenie”).

export const TOPICS = [
  { id: 'osm', name: 'Obwody sprzężone magnetycznie', short: 'Sprzężenia M', lecture: 'Wykład 1–2', exam: 5, calc: 2 },
  { id: 'tf', name: 'Obwody trójfazowe – pojęcia i analiza', short: 'Trójfazowe', lecture: 'Wykład 3–4', exam: 7, calc: 3 },
  { id: 'pom', name: 'Pomiary mocy w układach trójfazowych', short: 'Pomiary mocy', lecture: 'Wykład 5', exam: 4, calc: 1 },
  { id: 'ss', name: 'Metoda składowych symetrycznych', short: 'Składowe sym.', lecture: 'Wykład 6–7', exam: 4, calc: 1 },
  { id: 'odk', name: 'Obwody z przebiegami odkształconymi (harmoniczne)', short: 'Harmoniczne', lecture: 'Wykład 11–12', exam: 7, calc: 3 },
  { id: 'tfh', name: 'Trójfazowe z przebiegami odkształconymi', short: 'Trójfaz. + harm.', lecture: 'Powtórzenie', exam: 3, calc: 1 },
]

export const topicById = (id) => TOPICS.find((t) => t.id === id)

export const EXAM_LEN = TOPICS.reduce((s, t) => s + t.exam, 0) // 30
export const SECONDS_PER_Q = 60

// Zwykła polska skala procentowa – orientacyjnie, prowadząca może mieć własną.
export const grade = (pct) =>
  pct >= 91 ? '5,0' : pct >= 81 ? '4,5' : pct >= 71 ? '4,0' : pct >= 61 ? '3,5' : pct >= 51 ? '3,0' : '2,0'

export const fmt = (x, d = 2) => {
  if (!Number.isFinite(x)) return '–'
  let r = Number(x.toFixed(d))
  if (Object.is(r, -0)) r = 0
  return String(r).replace('.', ',')
}
