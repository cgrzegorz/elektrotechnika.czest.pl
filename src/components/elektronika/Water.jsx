import { useState } from 'react'
import { fmt } from '../../data/elektronika/diodyTranzystory.js'

// Interaktywne „wodne” rysunki do trybu Idioty. Każdy: suwak(i) → rysunek → jedno zdanie, co się dzieje.
// Obliczenia używają tych samych modeli co teoria (0,7 V, βI_B, K(V_GS − V_TH)², dropout 2 V).

const W = '#5bb5e8'
const PIPE = { fill: '#e9eef3', stroke: '#8b97a6', strokeWidth: 2 }
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))

function Slider({ label, unit, value, set, min, max, step }) {
  return (
    <label className="water-slider">
      <span>{label}: <b>{fmt(value)} {unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  )
}

function Frame({ title, sliders, state, tone = '', children, text }) {
  return (
    <figure className="water">
      <div className="card-title">Pobaw się: {title}</div>
      {sliders}
      <svg viewBox="0 0 400 190" role="img" aria-label={`${title}: ${state}`}>{children}</svg>
      <figcaption aria-live="polite"><span className={'water-state ' + tone}>{state}</span> {text}</figcaption>
    </figure>
  )
}

const T = ({ x, y, children, a = 'middle' }) => <text x={x} y={y} textAnchor={a} className="water-t">{children}</text>
/** Płynąca woda: przerywana kreska przesuwana animacją. */
const Flow = ({ d, w = 4 }) => <path d={d} className="water-flow" strokeWidth={w} />

function Diode() {
  const [u, setU] = useState(0.3)
  const open = u >= 0.7
  const back = u < 0
  return (
    <Frame
      title="klapka (dioda)"
      sliders={<Slider label="Jak mocno pchamy" unit="V" value={u} set={setU} min={-3} max={3} step={0.1} />}
      state={open ? 'PRZEWODZI' : 'NIE PRZEWODZI'}
      tone={open ? 'on' : 'off'}
      text={open
        ? `Klapka otwarta. Zabiera 0,7 V, dla rezystora zostaje ${fmt(u - 0.7)} V.`
        : back ? 'Pchamy od złej strony, więc klapka się zatrzaskuje.' : 'Dobra strona, ale za słabo. Sprężynka puszcza dopiero przy 0,7 V.'}
    >
      <rect x="20" y="70" width="360" height="60" rx="6" {...PIPE} />
      <rect x="22" y="72" width={open ? 356 : 176} height="56" fill={W} opacity={back ? 0.25 : 0.7} />
      {back && <rect x="202" y="72" width="176" height="56" fill={W} opacity="0.7" />}
      {open && <Flow d="M30 112 H370" w={3 + u * 2} />}
      <line x1="200" y1="72" x2={open ? 246 : 200} y2={open ? 86 : 128} stroke="#c2410c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="200" cy="72" r="6" fill="#7c2d12" />
      <T x={60} y={58}>A (wejście)</T>
      <T x={340} y={58}>K (wyjście)</T>
      <T x={200} y={160}>{back ? '← pchamy pod prąd' : 'pchamy →'}</T>
    </Frame>
  )
}

function Zener() {
  const [e, setE] = useState(3)
  const vz = 5.1
  const over = e > vz
  const lvl = Math.min(e, vz)
  const y = 165 - lvl * 20
  return (
    <Frame
      title="przelew w umywalce (dioda Zenera 5,1 V)"
      sliders={<Slider label="Napięcie zasilania" unit="V" value={e} set={setE} min={0} max={12} step={0.1} />}
      state={over ? 'STABILIZUJE' : 'JESZCZE NIE'}
      tone={over ? 'on' : 'off'}
      text={`Na wyjściu (bez odbiornika): ${fmt(lvl)} V. ${over ? 'Nadmiar ucieka przelewem, poziom stoi.' : 'Woda nie sięga przelewu, więc poziom idzie za zasilaniem.'}`}
    >
      <path d="M20 25 H120 V45" fill="none" stroke="#8b97a6" strokeWidth="10" />
      {e > 0 && <Flow d={`M120 45 V${y}`} w={2 + e / 3} />}
      <rect x="82" y={y} width="176" height={165 - y} fill={W} opacity="0.75" />
      <path d="M80 35 V167 H260 V68 M260 56 V35" fill="none" stroke="#8b97a6" strokeWidth="4" />
      {over && <Flow d="M255 63 H290 V175" w={2 + (e - vz)} />}
      <T x={300} y={60} a="start">przelew: 5,1 V</T>
      <T x={170} y={184}>poziom = napięcie wyjściowe</T>
    </Frame>
  )
}

function Bjt() {
  const [ib, setIb] = useState(20)
  const want = ib * 0.1 // β = 100, µA → mA
  const max = 5 // 10 V / 2 kΩ
  const ic = Math.min(want, max)
  const st = ib === 0 ? 'ODCIĘCIE' : want < max ? 'STAN AKTYWNY' : 'NASYCENIE'
  const gate = 60 * (ic / max)
  const text = ib === 0
    ? 'Kran zakręcony. Nic nie płynie. V_CE = 10 V.'
    : want < max
      ? `Kurek rządzi: 100 · ${fmt(ib)} µA = ${fmt(ic)} mA. V_CE = ${fmt(10 - 2 * ic)} V.`
      : `Kurek chce ${fmt(want)} mA, ale rura daje najwyżej 5 mA. V_CE ≈ 0.`
  return (
    <Frame
      title="kran (tranzystor: β = 100, zasilanie 10 V, rezystor 2 kΩ)"
      sliders={<Slider label="Strumyczek w bazie" unit="µA" value={ib} set={setIb} min={0} max={100} step={5} />}
      state={st}
      tone={ib === 0 ? 'off' : want < max ? 'mid' : 'on'}
      text={text.replace(/V_CE/g, 'Napięcie C–E')}
    >
      <rect x="20" y="85" width="360" height="60" rx="6" {...PIPE} />
      <rect x="22" y="87" width="176" height="56" fill={W} opacity="0.7" />
      {ic > 0 && <rect x="198" y={143 - gate * 0.93} width="180" height={gate * 0.93} fill={W} opacity="0.7" />}
      {ic > 0 && <Flow d="M30 136 H370" w={2 + ic * 1.6} />}
      <rect x="192" y={85 - gate} width="16" height="60" rx="3" fill="#c2410c" />
      {ib > 0 && <Flow d="M90 18 H200 V24" w={1.5 + ib / 40} />}
      <T x={85} y={22} a="end">B: kurek</T>
      <T x={60} y={165}>C (wlot)</T>
      <T x={340} y={165}>E (wylot)</T>
    </Frame>
  )
}

function Mos() {
  const [vg, setVg] = useState(2)
  const vds = 2
  const ov = vg - 1 // V_TH = 1 V, K = 1 mA/V²
  const off = ov <= 0
  const sat = !off && vds >= ov
  const id = off ? 0 : sat ? ov * ov : 2 * (ov * vds - vds * vds / 2)
  const h = off ? 0 : ov * 17
  return (
    <Frame
      title="śluza (MOS: próg 1 V, K = 1 mA/V², napięcie D–S = 2 V)"
      sliders={<Slider label="Nacisk na bramkę" unit="V" value={vg} set={setVg} min={0} max={5} step={0.1} />}
      state={off ? 'ODCIĘCIE' : sat ? 'NASYCENIE (wodospad)' : 'TRIODOWY (rura)'}
      tone={off ? 'off' : sat ? 'mid' : 'on'}
      text={off
        ? 'Za słaby nacisk, śluza ani drgnie. Prąd 0.'
        : `Śluza podniesiona o ${fmt(ov)} V, płynie ${fmt(id)} mA. Prąd bramki: 0. ${sat ? 'Tu MOS wzmacnia.' : 'Tu MOS jest włączonym kluczem.'}`}
    >
      <path d="M20 150 H200 V178 H380" fill="none" stroke="#8b97a6" strokeWidth="4" />
      <rect x="22" y="70" width="170" height="78" fill={W} opacity="0.7" />
      {!off && <rect x="202" y={sat ? 166 : 176 - h} width="176" height={sat ? 10 : h} fill={W} opacity="0.7" />}
      {!off && (sat
        ? <Flow d="M130 142 H206 Q222 144 226 172 H370" w={2 + id} />
        : <Flow d="M130 140 H370" w={2 + id * 0.9} />)}
      <rect x="190" y={62 - h} width="14" height="88" rx="3" fill="#c2410c" />
      <T x={215} y={30} a="start">G: przycisk za szybką</T>
      <T x={60} y={60}>D</T>
      <T x={350} y={60}>S</T>
    </Frame>
  )
}

function OpAmp() {
  const [d, setD] = useState(50)
  const raw = d * 0.1 // µV · 100 000 → V
  const out = clamp(raw, -15, 15)
  const lim = Math.abs(raw) >= 15
  const y = 95 - out * 4.5
  return (
    <Frame
      title="strażnik wiader (wzmocnienie 100 000, zasilanie ±15 V)"
      sliders={<Slider label="O ile (+) jest wyżej niż (−)" unit="µV" value={d} set={setD} min={-300} max={300} step={10} />}
      state={lim ? 'WYJŚCIE UDERZYŁO W SUFIT' : 'WZMACNIA'}
      tone={lim ? 'off' : 'on'}
      text={`Wyjście: ${fmt(out)} V. ${lim ? 'Wyżej się nie da, bo ogranicza je zasilanie.' : 'Milionowe części wolta na wejściu, a wolty na wyjściu!'}`}
    >
      {[[30, '(+)', d], [120, '(−)', -d]].map(([x, l, k]) => {
        const top = 100 - k * 0.1
        return (
          <g key={l}>
            <rect x={x} y={top} width="64" height={150 - top} fill={W} opacity="0.75" />
            <path d={`M${x} 55 V150 H${x + 64} V55`} fill="none" stroke="#8b97a6" strokeWidth="4" />
            <T x={x + 32} y={172}>{l}</T>
          </g>
        )
      })}
      <T x={228} y={100}>➜</T>
      <rect x="280" y="27" width="60" height="136" rx="4" {...PIPE} />
      <rect x="282" y={Math.min(y, 95)} width="56" height={Math.abs(95 - y)} fill={lim ? '#c2410c' : W} opacity="0.8" />
      <line x1="272" x2="348" y1="95" y2="95" stroke="#1f2433" strokeWidth="1.5" />
      <T x={352} y={35} a="start">+15 V</T>
      <T x={352} y={100} a="start">0 V</T>
      <T x={352} y={163} a="start">−15 V</T>
      <T x={310} y={184}>wyjście</T>
    </Frame>
  )
}

function Diff() {
  const [a, setA] = useState(20)
  const [b, setB] = useState(20)
  const i1 = 1 / (1 + Math.exp(-(a - b) / 26)) // część I_EE = 1 mA w T1
  const same = a === b
  return (
    <Frame
      title="dwa koryta (wzmacniacz różnicowy, razem 1 mA)"
      sliders={<>
        <Slider label="Wejście 1" unit="mV" value={a} set={setA} min={0} max={100} step={5} />
        <Slider label="Wejście 2" unit="mV" value={b} set={setB} min={0} max={100} step={5} />
      </>}
      state={same ? 'PÓŁ NA PÓŁ' : a > b ? 'WIĘCEJ W T1' : 'WIĘCEJ W T2'}
      tone={same ? 'mid' : 'on'}
      text={`T1: ${fmt(i1)} mA, T2: ${fmt(1 - i1)} mA, razem zawsze 1 mA. ${same ? 'Wejścia są równe, więc nieważne, jak wysoko stoją.' : 'Reaguje na różnicę.'}`}
    >
      <path d="M90 30 V95 Q90 125 200 125 M310 30 V95 Q310 125 200 125 M200 125 V180" fill="none" stroke="#dfe6ed" strokeWidth="36" />
      <path d="M90 30 V95 Q90 125 200 125" fill="none" stroke={W} strokeWidth={2 + i1 * 28} />
      <path d="M310 30 V95 Q310 125 200 125" fill="none" stroke={W} strokeWidth={2 + (1 - i1) * 28} />
      <path d="M200 125 V180" stroke={W} strokeWidth="30" />
      <Flow d="M90 30 V95 Q90 125 200 125 V180" w={3} />
      <Flow d="M310 30 V95 Q310 125 200 125 V180" w={3} />
      <T x={90} y={20}>T1</T>
      <T x={310} y={20}>T2</T>
      <T x={225} y={172} a="start">I_EE: zawsze tyle samo</T>
    </Frame>
  )
}

function Stab() {
  const [u, setU] = useState(10)
  const out = clamp(u - 2, 0, 12)
  const ok = u >= 14
  const y = (v) => 165 - v * 6.5
  return (
    <Frame
      title="pływak (stabilizator 7812, prąd 0,5 A)"
      sliders={<Slider label="Napięcie na wejściu" unit="V" value={u} set={setU} min={2} max={20} step={0.5} />}
      state={ok ? 'STABILIZUJE' : 'ZA MAŁO NA WEJŚCIU'}
      tone={ok ? 'on' : 'off'}
      text={`Na wyjściu: ${fmt(out)} V. ${ok ? `W ciepło idzie ${fmt((u - out) * 0.5)} W, więc im wyższe wejście, tym goręcej.` : 'Potrzeba co najmniej ok. 14 V (12 V + 2 V zapasu).'}`}
    >
      <rect x="42" y={y(u)} width="106" height={165 - y(u)} fill={W} opacity="0.75" />
      <rect x="242" y={y(out)} width="106" height={165 - y(out)} fill={W} opacity="0.75" />
      <path d="M40 25 V167 H150 V25 M240 25 V167 H350 V25" fill="none" stroke="#8b97a6" strokeWidth="4" />
      <path d="M150 155 H240" stroke="#8b97a6" strokeWidth="14" />
      {out > 0 && <Flow d="M130 155 H265" w={4} />}
      <circle cx="295" cy={y(out)} r="10" fill="#c2410c" />
      <line x1="195" y1="140" x2="288" y2={y(out)} stroke="#c2410c" strokeWidth="3" />
      <line x1="234" x2="356" y1={y(12)} y2={y(12)} stroke="#1f8a4c" strokeWidth="2" strokeDasharray="5 4" />
      <T x={360} y={y(12) + 4} a="start">12 V</T>
      <T x={95} y={184}>wejście</T>
      <T x={295} y={184}>wyjście</T>
    </Frame>
  )
}

const FIGS = { diode: Diode, zener: Zener, bjt: Bjt, mos: Mos, opamp: OpAmp, diff: Diff, stab: Stab }

export default function Water({ which }) {
  const F = FIGS[which]
  return F ? <F /> : null
}
