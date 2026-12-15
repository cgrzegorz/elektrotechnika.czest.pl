// Generuje rozwiazania/mikrokontrolery/zaliczenie-tm.md – pytania z ZaliczenieTM z odpowiedziami
// (krótka: 2 zdania, rozszerzona: 3–4 zdania), tabelami i listingami.
// Dane z src/data/mikro/zaliczenieTM.js (te same co w aplikacji). Uruchom: npm run solutions
import { mkdirSync, writeFileSync } from 'node:fs'
import { GROUPS, QUESTIONS } from '../src/data/mikro/zaliczenieTM.js'

const out = []
const p = (...l) => out.push(...l)
const cell = (s) => String(s).replace(/\|/g, '\\|')

p(
  '# Technika mikroprocesorowa – opracowanie pytań na zaliczenie',
  '',
  '> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji',
  '> (`src/data/mikro/zaliczenieTM.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.',
  '',
  'Każde pytanie ma dwie wersje odpowiedzi: **krótką (2 zdania)** i **rozszerzoną (3–4 zdania)**.',
  '',
)
for (const g of GROUPS) {
  p(`## ${g.id}. ${g.name}`, '')
  for (const q of QUESTIONS.filter((x) => x.g === g.id)) {
    p(`### ${g.id}.${q.n}. ${q.q}`, '', `**Krótko:** ${q.short}`, '', `**Rozszerzona:** ${q.long}`, '')
    if (q.table) {
      p(`| ${q.table.head.map(cell).join(' | ')} |`, `|${q.table.head.map(() => '---').join('|')}|`)
      for (const r of q.table.rows) p(`| ${r.map(cell).join(' | ')} |`)
      p('')
    }
    if (q.code) p('```asm', q.code, '```', '')
    if (q.note) p(`> **Uwaga:** ${q.note}`, '')
  }
}
mkdirSync('rozwiazania/mikrokontrolery', { recursive: true })
writeFileSync('rozwiazania/mikrokontrolery/zaliczenie-tm.md', out.join('\n'))
console.log('rozwiazania/mikrokontrolery/zaliczenie-tm.md –', QUESTIONS.length, 'pytań')
