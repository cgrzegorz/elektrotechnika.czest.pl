// Mieszanie pytań i odpowiedzi ABCD – wspólne dla wszystkich testów.
// Zapamiętujemy, na którym miejscu (A–D) poprawna odpowiedź była ostatnio,
// żeby przy następnym podejściu trafiła pod inną literę.

const STORE = 'abcd-miejsca-v1'
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || {}
  } catch {
    return {}
  }
}

export const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Losowa kolejność `n` odpowiedzi; poprawna (`good`) na innym miejscu niż ostatnio w pytaniu `id`. */
export const mixOpts = (id, n, good) => {
  const order = shuffle([...Array(n).keys()])
  const at = order.indexOf(good)
  if (n > 1 && at === load()[id]) {
    const to = (at + 1 + Math.floor(Math.random() * (n - 1))) % n
    ;[order[at], order[to]] = [order[to], order[at]]
  }
  return order
}

/** Wywołaj po odpowiedzi: zapisuje miejsce poprawnej odpowiedzi. */
export const rememberPlace = (id, place) => {
  try {
    localStorage.setItem(STORE, JSON.stringify({ ...load(), [id]: place }))
  } catch {
    /* brak pamięci – kolejność i tak jest losowa */
  }
}
