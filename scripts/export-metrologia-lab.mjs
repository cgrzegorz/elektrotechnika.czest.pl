// Generuje rozwiazania/metrologia/laboratorium.md – pytania z instrukcji laboratoryjnych, odpowiedź krótka i długa.
// Dane z src/data/metrologia/laboratorium.js (te same co w aplikacji). Uruchom: npm run solutions
import { mkdirSync, writeFileSync } from 'node:fs'
import { LABS, LAB_QUESTIONS } from '../src/data/metrologia/laboratorium.js'

const out = []
const p = (...l) => out.push(...l)
const eqs = (list) => (list || []).forEach((e) => p('$$' + e + '$$', ''))

p(
  '# Metrologia – laboratorium: pytania z instrukcji',
  '',
  '> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji',
  '> (`src/data/metrologia/laboratorium.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.',
  '',
)
for (const l of LABS) {
  p(`## Ćwiczenie ${l.id}. ${l.name}`, '')
  for (const q of LAB_QUESTIONS.filter((x) => x.lab === l.id)) {
    p(`### ${l.id}.${q.n}. ${q.q}`, '', '**Krótka odpowiedź**', '')
    if (q.short.p) p(q.short.p, '')
    if (q.short.li) p(...q.short.li.map((x) => '- ' + x), '')
    if (q.short.end) p(q.short.end, '')
    eqs(q.short.eqs)
    p('**Długa odpowiedź**', '')
    for (const x of q.full) p(x, '')
    if (q.table) {
      p('| ' + q.table.head.join(' | ') + ' |', '|' + q.table.head.map(() => '---|').join(''))
      for (const row of q.table.rows) p('| ' + row.join(' | ') + ' |')
      p('')
    }
    eqs(q.feqs)
    if (q.note) p('> **Uwaga:** ' + q.note, '')
    if (q.links) p('Źródła: ' + q.links.map(([t, u]) => `[${t}](${u})`).join(', '), '')
  }
}
mkdirSync(new URL('../rozwiazania/metrologia/', import.meta.url), { recursive: true })
writeFileSync(new URL('../rozwiazania/metrologia/laboratorium.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/metrologia/laboratorium.md')
