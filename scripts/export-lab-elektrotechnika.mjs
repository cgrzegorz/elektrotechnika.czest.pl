// Generuje rozwiazania/elektrotechnika/laboratorium.md – kartki na 5 minut z src/data/labelektro/kolokwium.js.
// Uruchom: npm run solutions
import { writeFileSync } from 'node:fs'
import { LABS, SHEETS, topicById } from '../src/data/labelektro/kolokwium.js'

const out = [
  '# Elektrotechnika – laboratorium: kolokwium Z1, Z5, Z6',
  '',
  '> Plik wygenerowany automatycznie poleceniem `npm run solutions` z `src/data/labelektro/kolokwium.js`.',
  '> Każda odpowiedź mieści się w 5 minutach pisania. Rysunki są w aplikacji.',
  '',
]
for (const l of LABS) {
  out.push(`## ${l.name} – ${l.title}`, '')
  for (const s of SHEETS.filter((x) => x.lab === l.id)) {
    out.push(`### ${topicById(s.topic).n} ${s.title}`, '', `_${s.q}_`, '')
    for (const e of s.eq) out.push('$$' + e + '$$', '')
    out.push(...s.write.map((w) => '- ' + w), '', `**Została minuta?** ${s.sos}`, '')
  }
}
writeFileSync(new URL('../rozwiazania/elektrotechnika/laboratorium.md', import.meta.url), out.join('\n'))
console.log('Zapisano rozwiazania/elektrotechnika/laboratorium.md')
