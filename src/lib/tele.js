// Tryb Idioty – stan przełącznika wspólny dla działów, zapamiętany w przeglądarce.
const TELE_KEY = 'elektronika-teletubis'

export const loadTele = () => {
  try {
    return localStorage.getItem(TELE_KEY) === '1'
  } catch {
    return false
  }
}

export const saveTele = (on) => {
  try {
    localStorage.setItem(TELE_KEY, on ? '1' : '0')
  } catch {
    /* brak pamięci – trudno */
  }
}
