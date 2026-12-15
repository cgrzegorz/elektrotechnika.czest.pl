// Generuje rozwiazania/elektronika/laboratorium.md – zakres, zadania z rozwiązaniami, pytania opisowe i testowe.
// Dane z src/data/elektronika/laboratorium.js (te same co w aplikacji). Uruchom: npm run solutions
import { mkdirSync, writeFileSync } from 'node:fs'
import { TASKS, QUIZ, EXAM, OPEN, fmt } from '../src/data/elektronika/laboratorium.js'

const out = []
const p = (...l) => out.push(...l)

p(
  '# Podstawy elektroniki – laboratorium: kolokwium zaliczeniowe',
  '',
  '> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji',
  '> (`src/data/elektronika/laboratorium.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.',
  '',
  '## Zakres materiału (od prowadzącego laboratorium)',
  '',
  ...EXAM.map((e, i) => `${i + 1}. ${e.t}`),
  '',
  '## Pytania opisowe – odpowiedzi w skrócie',
  '',
)
OPEN.forEach((q, i) => {
  p(`${i + 1}. **[${q.topic}]** ${q.q}`, '')
  for (const b of q.a) {
    if (b.p) p('   ' + b.p, '')
    if (b.eq) p('   $$' + b.eq + '$$', '')
    if (b.schem) p(`   _(schemat: ${b.schem.type} – w aplikacji)_`, '')
    if (b.plot) p(`   _(wykres: ${b.plot} – w aplikacji)_`, '')
    if (b.table) {
      p('   | ' + b.table.head.join(' | ') + ' |', '   |' + b.table.head.map(() => '---|').join(''))
      for (const r of b.table.rows) p('   | ' + r.join(' | ') + ' |')
      p('')
    }
  }
})

p('## Zadania', '')
TASKS.forEach((t, i) => {
  p(`### ${i + 1}. ${t.title}`, '', `_${t.topic} · poziom ${'★'.repeat(t.level)}${'☆'.repeat(3 - t.level)}_`, '', t.text, '')
  p('**Wyniki:**', '', '| Wielkość | Wynik |', '|---|---|')
  for (const f of t.fields) p(`| ${f.label} | ${f.choice ? f.ans : fmt(f.ans, 4)}${f.unit ? ' ' + f.unit : ''} |`)
  p('', '**Rozwiązanie:**', '')
  t.steps.forEach((s, k) => {
    p(`${k + 1}. **${s.t}**`)
    for (const e of s.eq || []) p('', '   $$' + e + '$$')
    if (s.s) p('', '   ' + s.s)
    p('')
  })
})

p('## Pytania testowe – odpowiedzi', '')
QUIZ.forEach((q, i) => p(`${i + 1}. _[${q.topic}]_ ${q.q}`, '', `   **Odpowiedź:** ${q.opts[q.a]}`, '', `   ${q.why}`, ''))

mkdirSync(new URL('../rozwiazania/elektronika/', import.meta.url), { recursive: true })
writeFileSync(new URL('../rozwiazania/elektronika/laboratorium.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/elektronika/laboratorium.md')
