// Logowanie na stronie statycznej: przy budowaniu aplikacja (JS + CSS) jest szyfrowana AES-GCM,
// a index.html zastępuje strona logowania, która odszyfrowuje ją kluczem z loginu i hasła.
// Dane logowania można nadpisać zmiennymi GATE_LOGIN i GATE_PASSWORD. `npm run dev` działa bez logowania.
import process from 'node:process'
import { Buffer } from 'node:buffer'
import { readFileSync } from 'node:fs'
import { createCipheriv, createHash, pbkdf2Sync, randomBytes } from 'node:crypto'
import { gzipSync } from 'node:zlib'

const LOGIN = (process.env.GATE_LOGIN || 'student').trim().toLowerCase()
const PASSWORD = process.env.GATE_PASSWORD || 'student'
const SESSION_DAYS = 30
const ITER = 600000
// Stała sól: dzięki niej zapisana sesja przetrwa wgranie nowej wersji strony.
const SALT = createHash('sha256').update('elektrotechnika.czest.pl/logowanie-v1').digest().subarray(0, 16)

export default function gate() {
  return {
    name: 'logowanie',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const files = Object.values(bundle)
        const js = files.filter((f) => f.type === 'chunk')
        const css = files.filter((f) => f.fileName.endsWith('.css'))
        // Kilka plików JS importowałoby się nawzajem po adresach – po zaszyfrowaniu to nie zadziała.
        if (js.length !== 1) this.error(`logowanie: oczekiwano jednego pliku JS, jest ${js.length}`)
        if (!bundle['index.html']) this.error('logowanie: brak index.html')

        const payload = gzipSync(JSON.stringify({ css: css.map((f) => String(f.source)).join('\n'), js: js[0].code }))
        const iv = randomBytes(12)
        const cipher = createCipheriv('aes-256-gcm', pbkdf2Sync(`${LOGIN}\n${PASSWORD}`, SALT, ITER, 32, 'sha256'), iv)
        const source = Buffer.concat([cipher.update(payload), cipher.final(), cipher.getAuthTag()])
        const fileName = `assets/app-${createHash('sha256').update(source).digest('hex').slice(0, 10)}.bin`

        for (const f of [...js, ...css]) delete bundle[f.fileName]
        this.emitFile({ type: 'asset', fileName, source })

        const cfg = { file: '/' + fileName, salt: SALT.toString('base64'), iv: iv.toString('base64'), iter: ITER, days: SESSION_DAYS }
        const html = readFileSync(new URL('./logowanie.html', import.meta.url), 'utf8')
        bundle['index.html'].source = html.replace('/*CFG*/ null', () => JSON.stringify(cfg))
      },
    },
  }
}
