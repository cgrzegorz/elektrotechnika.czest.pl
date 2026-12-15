// Generuje rozwiazania/elektronika/diody-tranzystory.md – zadania, wyniki, rozwiązania krok po kroku
// i pytania z odpowiedziami. Dane z src/data/elektronika/diodyTranzystory.js (te same co w aplikacji).
// Uruchom: npm run solutions
import { mkdirSync, writeFileSync } from 'node:fs'
import { TASKS, QUIZ, EXAM, fmt } from '../src/data/elektronika/diodyTranzystory.js'

const out = []
const p = (...l) => out.push(...l)

p(
  '# Podstawy elektroniki – diody i tranzystory: zadania i rozwiązania',
  '',
  '> Plik wygenerowany automatycznie poleceniem `npm run solutions` z danych aplikacji',
  '> (`src/data/elektronika/diodyTranzystory.js`). Nie edytuj ręcznie – zmień dane i wygeneruj ponownie.',
  '',
  '## Założenia',
  '',
  '- Dioda krzemowa w modelu uproszczonym: przewodzi → źródło 0,7 V, nie przewodzi → przerwa.',
  '- Tranzystor bipolarny: V_BE = 0,7 V, w nasyceniu V_CE ≈ 0 (jak na wykładzie), I_C sat = V_CC / R_C.',
  '- U_T = 26 mV (T = 300 K), n = 1, o ile nie podano inaczej.',
  '',
  '## Co trzeba umieć',
  '',
  ...EXAM.map((e, i) => `${i + 1}. ${e.t} _(${e.src})_`),
  '',
  '## Spis zadań',
  '',
  ...TASKS.map((t, i) => `${i + 1}. [${t.title}](#${i + 1}-${slug(t.title)})${t.zal ? ' – **na zaliczenie**' : ''}`),
  '',
)

function slug(s) {
  return s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-')
}

TASKS.forEach((t, i) => {
  p(`## ${i + 1}. ${t.title}`, '', `_${t.topic} · poziom ${'★'.repeat(t.level)}${'☆'.repeat(3 - t.level)}${t.zal ? ' · na zaliczenie' : ''}_`, '', t.text, '')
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

p('## Pytania z teorii – odpowiedzi', '')
QUIZ.forEach((q, i) => {
  p(`${i + 1}. ${q.zal ? '**[na zaliczenie]** ' : ''}${q.q}`, '', `   **Odpowiedź:** ${q.opts[q.a]}`, '', `   ${q.why}`, '')
})

mkdirSync(new URL('../rozwiazania/elektronika/', import.meta.url), { recursive: true })
writeFileSync(new URL('../rozwiazania/elektronika/diody-tranzystory.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/elektronika/diody-tranzystory.md')
