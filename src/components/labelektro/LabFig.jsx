import { Wire, Dot, Term, Res, Cap, Src, Arrow, VArrow, L, Plot, sub } from '../elektronika/Draw.jsx'
import { Meter } from '../elektronika/LabSchem.jsx'

// Rysunki do działu „Laboratorium z elektrotechniki” (Z1, Z5, Z6). Symbole jak w materiałach z zajęć:
// źródło napięcia – kreska wzdłuż przewodu, źródło prądu – kreska w poprzek.

const RED = 'var(--ph-a)'
const BLUE = 'var(--ph-b)'
const TEAL = 'var(--ph-c)'
const VIOLET = 'var(--ph-w)'

/** Cewka 48 px wyśrodkowana w (x, y). */
function Coil({ x, y, v = false, label, lx, ly }) {
  const arc = v ? 'a 6 6 0 0 1 0 12 ' : 'a 6 6 0 0 1 12 0 '
  return (
    <g>
      <path className="c-wire" d={`M ${v ? x : x - 24} ${v ? y - 24 : y} ${arc.repeat(4)}`} />
      {label && <L x={lx ?? (v ? x + 13 : x)} y={ly ?? (v ? y + 5 : y - 13)} t={label} anchor={v ? 'start' : 'middle'} small />}
    </g>
  )
}

/** Idealne źródło w pionowym przewodzie: napięcia (kreska wzdłuż) albo prądu (kreska w poprzek) + strzałka w górę. */
function Ideal({ x, y, cur = false, label }) {
  return (
    <g>
      <circle cx={x} cy={y} r={16} className="c-src" />
      {cur ? <line x1={x - 16} y1={y} x2={x + 16} y2={y} className="c-el" /> : <line x1={x} y1={y - 16} x2={x} y2={y + 16} className="c-el" />}
      <g className="c-uarrow">
        <line x1={x - 25} y1={y + 15} x2={x - 25} y2={y - 9} />
        <path d={`M ${x - 25} ${y - 17} l -4 9 h 8 z`} />
      </g>
      <L x={x - 33} y={y + 5} t={label} anchor="end" small />
    </g>
  )
}

function Vec({ x1, y1, x2, y2, c, label, lx, ly, w = 3 }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (d, r) => `${x2 - r * Math.cos(a + d)},${y2 - r * Math.sin(a + d)}`
  return (
    <g className="ph-vec" style={{ '--c': c }}>
      <line x1={x1} y1={y1} x2={x2 - 6 * Math.cos(a)} y2={y2 - 6 * Math.sin(a)} strokeWidth={w} />
      <path d={`M ${x2},${y2} L ${p(0.4, 12)} L ${p(-0.4, 12)} Z`} className="ph-head" />
      {label && <L x={lx} y={ly} t={label} cls="ph-label" />}
    </g>
  )
}

const Cap2 = ({ x, y, children }) => <text x={x} y={y} textAnchor="middle" className="water-t">{children}</text>
const Svg = ({ box, label, children }) => <svg viewBox={box} className="circuit" role="img" aria-label={label}>{children}</svg>

// ---------- Z1 ----------
function Box({ children }) {
  return (
    <g>
      <rect x={10} y={30} width={86} height={100} className="c-src" />
      <Cap2 x={53} y={68}>liniowy</Cap2>
      <Cap2 x={53} y={84}>obwód</Cap2>
      <Cap2 x={53} y={100}>aktywny</Cap2>
      {children}
    </g>
  )
}
function Load({ x }) {
  // gałąź A-B z odbiornikiem: zaciski w (x, 40) i (x, 120)
  return (
    <g>
      <Wire pts={[[x, 40], [x + 40, 40], [x + 40, 120], [x, 120]]} />
      <Arrow x={x + 24} y={40} dir="right" label="I" lx={x + 24} ly={29} anchor="middle" />
      <Res x={x + 40} y={84} v label="R_0" />
      <Term x={x} y={40} />
      <Term x={x} y={120} />
      <text x={x} y={28} textAnchor="middle" className="c-phase">A</text>
      <text x={x} y={140} textAnchor="middle" className="c-phase">B</text>
    </g>
  )
}
function Equiv({ norton = false }) {
  return (
    <Svg box="0 10 440 140" label={norton ? 'Twierdzenie Nortona' : 'Twierdzenie Thevenina'}>
      <Box />
      <Wire pts={[[96, 40], [118, 40]]} />
      <Wire pts={[[96, 120], [118, 120]]} />
      <Load x={118} />
      <text x={206} y={88} textAnchor="middle" style={{ fontSize: 26 }}>≡</text>
      {norton ? (
        <>
          <Wire pts={[[350, 40], [275, 40], [275, 120], [350, 120]]} />
          <Wire pts={[[318, 40], [318, 120]]} />
          <Dot x={318} y={40} />
          <Dot x={318} y={120} />
          <Ideal x={275} y={80} cur label="J_z" />
          <Res x={318} y={80} v label="R_w" />
          <Load x={362} />
          <Wire pts={[[348, 40], [358, 40]]} />
          <Wire pts={[[348, 120], [358, 120]]} />
        </>
      ) : (
        <>
          <Wire pts={[[356, 40], [275, 40], [275, 120], [356, 120]]} />
          <Ideal x={275} y={80} label="E_0" />
          <Res x={318} y={40} label="R_w" />
          <Load x={360} />
        </>
      )}
    </Svg>
  )
}

function RwMeas() {
  const One = ({ dx, m, cap, val }) => (
    <g transform={`translate(${dx} 0)`}>
      <Box />
      <Wire pts={[[96, 40], [150, 40], [150, 120], [96, 120]]} />
      <Term x={118} y={40} />
      <Term x={118} y={120} />
      <text x={118} y={28} textAnchor="middle" className="c-phase">A</text>
      <text x={118} y={140} textAnchor="middle" className="c-phase">B</text>
      <Meter x={150} y={80} t={m} />
      <Cap2 x={90} y={162}>{cap}</Cap2>
      <L x={90} y={182} t={val} anchor="middle" small />
    </g>
  )
  return (
    <Svg box="0 10 440 185" label="Pomiar napięcia stanu jałowego i prądu zwarcia">
      <One dx={0} m="V" cap="stan jałowy" val="U_AB = E_0" />
      <One dx={235} m="A" cap="stan zwarcia" val="I = J_z" />
    </Svg>
  )
}

function BridgeRw() {
  return (
    <Svg box="0 0 360 200" label="Rezystancja zastępcza mostka przy zwartym źródle E">
      <Wire pts={[[80, 30], [250, 30]]} />
      <Wire pts={[[80, 170], [250, 170]]} />
      <Wire pts={[[80, 30], [80, 170]]} />
      <Wire pts={[[180, 30], [180, 170]]} />
      <line x1={80} y1={100} x2={180} y2={100} stroke={RED} strokeWidth={3} />
      <text x={130} y={92} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: RED }}>E zwarte</text>
      <Res x={80} y={65} v label="R_2" lx={66} anchor="end" />
      <Res x={80} y={135} v label="R_4" lx={66} anchor="end" />
      <Res x={180} y={65} v label="R_1" />
      <Res x={180} y={135} v label="R_3" />
      {[[180, 30], [180, 170], [80, 100], [180, 100]].map(([x, y]) => <Dot key={x + '-' + y} x={x} y={y} />)}
      <Term x={254} y={30} />
      <Term x={254} y={170} />
      <text x={266} y={34} className="c-phase">A</text>
      <text x={266} y={174} className="c-phase">B</text>
      <g className="c-uarrow">
        <line x1={300} y1={100} x2={252} y2={100} />
        <path d="M 244 100 l 9 -4 v 8 z" />
      </g>
      <L x={306} y={105} t="R_w" />
    </Svg>
  )
}

function IvChar() {
  return (
    <Plot
      w={340} h={230} xr={[0, 7]} yr={[0, 48]} xLabel="U" yLabel="I"
      marks={[{ x: 6, label: 'E_0' }]} hmarks={[{ y: 40, label: 'J_z' }]}
      curves={[
        { f: (u) => 40 - (40 / 6) * u, from: 0, to: 1.3, dash: '5 5' },
        { f: (u) => 40 - (40 / 6) * u, from: 1.3, to: 4.7 },
        { f: (u) => 40 - (40 / 6) * u, from: 4.7, to: 6, dash: '5 5' },
        { f: (u) => (u / 150) * 1000, from: 0, to: 4.6, cls: 'pc-ghost', dash: '3 4', label: 'I = U/R_0', lx: 4.4, ly: 34 },
      ]}
    >
      {({ sx, sy }) => (
        <g>
          <circle cx={sx(0)} cy={sy(40)} r={5} className="pt-q" />
          <circle cx={sx(6)} cy={sy(0)} r={5} className="pt-q" />
          <circle cx={sx(3)} cy={sy(20)} r={4} fill="var(--ink)" />
          <text x={sx(0) + 10} y={sy(40) - 6} className="water-t">zwarcie (U = 0)</text>
          <text x={sx(4.9)} y={sy(13.5)} className="water-t">stan jałowy</text>
          <text x={sx(4.9)} y={sy(9.8)} className="water-t">(I = 0)</text>
          <text x={sx(3) + 9} y={sy(20) - 4} className="water-t">punkt pracy P</text>
        </g>
      )}
    </Plot>
  )
}

function ThevMeas() {
  return (
    <Svg box="0 0 380 190" label="Układ do pomiaru charakterystyki dwójnika zastępczego">
      <Wire pts={[[70, 40], [300, 40], [300, 160], [70, 160], [70, 40]]} />
      <Ideal x={70} y={100} label="E_0" />
      <Res x={120} y={40} label="R_w" />
      <Wire pts={[[205, 40], [205, 160]]} />
      <Dot x={205} y={40} />
      <Dot x={205} y={160} />
      <Meter x={205} y={100} t="V" />
      <VArrow x1={238} y1={128} x2={238} y2={72} label="U" lx={243} ly={105} />
      <Meter x={250} y={40} t="mA" />
      <Arrow x={280} y={40} dir="right" label="I" lx={280} ly={29} anchor="middle" />
      <g className="c-uarrow">
        <line x1={280} y1={122} x2={318} y2={80} />
        <path d="M 323 74 l -10 5 l 6 6 z" />
      </g>
      <Res x={300} y={100} v label="R_0" lx={326} />
      <Term x={168} y={40} />
      <Term x={168} y={160} />
      <text x={168} y={28} textAnchor="middle" className="c-phase">A</text>
      <text x={168} y={180} textAnchor="middle" className="c-phase">B</text>
    </Svg>
  )
}

// ---------- Z5 ----------
/** Przebiegi: shift = przesunięcie napięcia w stopniach (+90 cewka, −90 kondensator, 0 rezystor). */
function Waves({ shift, el }) {
  const X0 = 40
  const T = 260
  const Y = 95
  const path = (amp, sh) => {
    const pts = []
    for (let d = 0; d <= 405; d += 3) pts.push(`${(X0 + (d / 360) * T).toFixed(1)},${(Y - amp * Math.sin(((d + sh) * Math.PI) / 180)).toFixed(1)}`)
    return pts.join(' ')
  }
  // szczyt prądu w T/4; sąsiedni szczyt napięcia: cewka 0, kondensator T/2
  const iPk = X0 + T / 4
  const uPk = X0 + T / 4 - (shift / 360) * T
  const TICKS = [['T/4', 1], ['T/2', 2], ['3T/4', 3], ['T', 4]]
  return (
    <Svg box="0 0 360 200" label={`Przebiegi czasowe napięcia i prądu: ${el}`}>
      <line x1={X0} y1={182} x2={X0} y2={14} className="ph-axis" />
      <path d={`M ${X0} 8 l -4 9 h 8 z`} className="ph-axis-head" />
      <line x1={X0 - 8} y1={Y} x2={346} y2={Y} className="ph-axis" />
      <path d={`M 353 ${Y} l -9 -4 v 8 z`} className="ph-axis-head" />
      <L x={346} y={Y + 18} t="t" small />
      <polyline points={path(65, shift)} fill="none" stroke={RED} strokeWidth={2.8} />
      <polyline points={path(40, 0)} fill="none" stroke={BLUE} strokeWidth={2} />
      {TICKS.map(([t, k]) => (
        <g key={t}>
          <line x1={X0 + (k * T) / 4} y1={Y - 4} x2={X0 + (k * T) / 4} y2={Y + 4} className="ph-axis" />
          <text x={X0 + (k * T) / 4 + 3} y={Y + 17} className="ph-axis-t le-halo">{t}</text>
        </g>
      ))}
      {shift !== 0 && (
        <g>
          <line x1={iPk} y1={24} x2={iPk} y2={55} className="plot-mark" />
          <line x1={uPk} y1={16} x2={uPk} y2={30} className="plot-mark" />
          <line x1={Math.min(iPk, uPk)} y1={24} x2={Math.max(iPk, uPk)} y2={24} stroke="var(--ink)" strokeWidth={1.4} />
          <path d={`M ${Math.min(iPk, uPk)} 24 l 7 -3.5 v 7 z M ${Math.max(iPk, uPk)} 24 l -7 -3.5 v 7 z`} fill="var(--ink)" />
          <text x={(iPk + uPk) / 2} y={17} textAnchor="middle" className="water-t">90°</text>
        </g>
      )}
      <g style={{ '--c': RED }}><L x={shift < 0 ? 228 : shift > 0 ? 268 : 118} y={shift < 0 ? 50 : shift > 0 ? 42 : 30} t={`u_${el}`} cls="ph-label" /></g>
      <g style={{ '--c': BLUE }}><L x={shift < 0 ? 70 : 150} y={shift < 0 ? 62 : 72} t={`i_${el}`} cls="ph-label" /></g>
    </Svg>
  )
}

function SeriesRlc() {
  return (
    <Svg box="0 0 380 130" label="Szeregowa gałąź RLC">
      <Wire pts={[[24, 50], [116, 50]]} />
      <Wire pts={[[164, 50], [216, 50]]} />
      <Wire pts={[[224, 50], [356, 50]]} />
      <Wire pts={[[20, 50], [70, 50]]} />
      <Term x={20} y={50} />
      <Term x={360} y={50} />
      <Arrow x={42} y={50} dir="right" label="I" lx={42} ly={38} anchor="middle" />
      <Res x={85} y={50} label="R" />
      <Coil x={140} y={50} label="L" />
      <Cap x={220} y={50} label="C" />
      {[[85, 'U_R'], [140, 'U_L'], [220, 'U_C']].map(([x, t]) => (
        <g key={t} className="c-uarrow">
          <line x1={x + 22} y1={72} x2={x - 16} y2={72} />
          <path d={`M ${x - 24} 72 l 9 -4 v 8 z`} />
          <L x={x} y={90} t={t} anchor="middle" small />
        </g>
      ))}
      <g className="c-uarrow">
        <line x1={356} y1={104} x2={32} y2={104} />
        <path d="M 24 104 l 9 -4 v 8 z" />
        <L x={190} y={122} t="U" anchor="middle" small />
      </g>
    </Svg>
  )
}

function ParallelRlc() {
  const xs = [140, 220, 300]
  return (
    <Svg box="0 0 380 190" label="Równoległa gałąź RLC">
      <Wire pts={[[34, 40], [300, 40]]} />
      <Wire pts={[[34, 165], [300, 165]]} />
      <Term x={30} y={40} />
      <Term x={30} y={165} />
      <Wire pts={[[140, 40], [140, 165]]} />
      <Wire pts={[[220, 40], [220, 86]]} />
      <Wire pts={[[220, 134], [220, 165]]} />
      <Wire pts={[[300, 40], [300, 106]]} />
      <Wire pts={[[300, 114], [300, 165]]} />
      <Res x={140} y={110} v label="R" />
      <Coil x={220} y={110} v label="L" />
      <Cap x={300} y={110} v label="C" />
      {[['I_R', 0], ['I_L', 1], ['I_C', 2]].map(([t, k]) => <Arrow key={t} x={xs[k]} y={66} dir="down" label={t} />)}
      {[140, 220].map((x) => <g key={x}><Dot x={x} y={40} /><Dot x={x} y={165} /></g>)}
      <Arrow x={80} y={40} dir="right" label="I" lx={80} ly={29} anchor="middle" />
      <g className="c-uarrow">
        <line x1={30} y1={153} x2={30} y2={60} />
        <path d="M 30 52 l -4 9 h 8 z" />
        <L x={40} y={107} t="U" small />
      </g>
    </Svg>
  )
}

/** Wykres wskazowy szeregu: up = UL, down = UC (px). */
function PhSeries() {
  const [x, y] = [40, 150]
  return (
    <Svg box="0 0 340 200" label="Wykres wskazowy szeregowej gałęzi RLC, X_L większe od X_C">
      <Vec x1={x} y1={y} x2={310} y2={y} c="var(--muted)" label="I" lx={300} ly={y + 20} w={2} />
      <Vec x1={x} y1={y} x2={190} y2={y} c={BLUE} label="U_R" lx={105} ly={y + 20} />
      <Vec x1={190} y1={y} x2={190} y2={26} c={RED} label="U_L" lx={160} ly={44} />
      <Vec x1={202} y1={26} x2={202} y2={82} c={TEAL} label="U_C" lx={211} ly={58} />
      <line x1={190} y1={26} x2={202} y2={26} className="plot-mark" />
      <line x1={202} y1={82} x2={190} y2={82} className="plot-mark" />
      <Vec x1={x} y1={y} x2={190} y2={82} c={VIOLET} label="U" lx={95} ly={104} w={3.6} />
      <path d={`M ${x + 46} ${y} A 46 46 0 0 0 ${x + 42} ${y - 19}`} fill="none" stroke="var(--ink)" strokeWidth={1.5} />
      <text x={x + 52} y={y - 5} className="water-t">φ</text>
    </Svg>
  )
}
function PhParallel() {
  const [x, y] = [40, 150]
  return (
    <Svg box="0 0 340 200" label="Wykres wskazowy równoległej gałęzi RLC, B_C większe od B_L">
      <Vec x1={x} y1={y} x2={310} y2={y} c="var(--muted)" label="U" lx={300} ly={y + 20} w={2} />
      <Vec x1={x} y1={y} x2={190} y2={y} c={BLUE} label="I_R" lx={105} ly={y + 20} />
      <Vec x1={190} y1={y} x2={190} y2={26} c={TEAL} label="I_C" lx={162} ly={44} />
      <Vec x1={202} y1={26} x2={202} y2={82} c={RED} label="I_L" lx={211} ly={58} />
      <line x1={190} y1={26} x2={202} y2={26} className="plot-mark" />
      <line x1={202} y1={82} x2={190} y2={82} className="plot-mark" />
      <Vec x1={x} y1={y} x2={190} y2={82} c={VIOLET} label="I" lx={95} ly={104} w={3.6} />
      <path d={`M ${x + 46} ${y} A 46 46 0 0 0 ${x + 42} ${y - 19}`} fill="none" stroke="var(--ink)" strokeWidth={1.5} />
      <text x={x + 52} y={y - 5} className="water-t">φ</text>
    </Svg>
  )
}

function Triangle({ par = false }) {
  return (
    <Svg box="0 0 340 170" label={par ? 'Trójkąt admitancji' : 'Trójkąt impedancji'}>
      <path d="M 50 130 L 230 130 L 230 35 Z" fill="var(--accent-soft)" stroke="none" />
      <line x1={50} y1={130} x2={230} y2={130} stroke={BLUE} strokeWidth={3} />
      <line x1={230} y1={130} x2={230} y2={35} stroke={RED} strokeWidth={3} />
      <line x1={50} y1={130} x2={230} y2={35} stroke={VIOLET} strokeWidth={3.6} />
      <path d="M 218 130 v -12 h 12" fill="none" stroke="var(--ink)" strokeWidth={1.3} />
      <path d="M 100 130 A 50 50 0 0 0 94 107" fill="none" stroke="var(--ink)" strokeWidth={1.5} />
      <text x={106} y={124} className="water-t">φ</text>
      <L x={140} y={152} t={par ? 'G' : 'R'} anchor="middle" />
      <L x={240} y={88} t={par ? 'B_C − B_L' : 'X_L − X_C'} />
      <L x={128} y={74} t={par ? 'Y = 1/Z' : 'Z'} anchor="end" />
    </Svg>
  )
}

function MeasRlc({ par = false }) {
  const top = 45
  const bot = 185
  return (
    <Svg box="-8 0 508 210" label={`Układ pomiarowy ${par ? 'równoległego' : 'szeregowego'} obwodu RLC`}>
      {/* sieć i autotransformator */}
      <Wire pts={[[50, 114], [50, 80], [92, 80], [92, 106]]} />
      <Wire pts={[[50, 146], [50, bot], [92, bot]]} />
      <Wire pts={[[92, 154], [92, bot], [par ? 440 : 420, bot]]} />
      <Src x={50} y={130} ac />
      <text x={50} y={204} textAnchor="middle" className="water-t">~230 V, 50 Hz</text>
      <Coil x={92} y={130} v />
      <Wire pts={[[108, 122], [120, 122], [120, top], [187, top]]} />
      <path d="M 100 122 l 9 -4 v 8 z" className="c-fill" />
      <text x={102} y={72} className="water-t" textAnchor="middle">Atr</text>
      {/* woltomierz */}
      <Wire pts={[[148, top], [148, bot]]} />
      <Dot x={148} y={top} />
      <Dot x={148} y={bot} />
      <Meter x={148} y={120} t="V" />
      {/* watomierz: prądowa w szereg, napięciowa do B */}
      <Wire pts={[[200, top], [200, bot]]} />
      <Dot x={200} y={bot} />
      <Meter x={200} y={top} t="W" />
      <text x={179} y={top - 6} className="c-star">*</text>
      <text x={204} y={top + 28} className="c-star">*</text>
      <Wire pts={[[213, top], [237, top]]} />
      <Meter x={250} y={top} t="A" />
      <Wire pts={[[263, top], [293, top]]} />
      <Arrow x={278} y={top} dir="right" label="I" lx={278} ly={top + 22} anchor="middle" />
      {par ? (
        <>
          <Wire pts={[[293, top], [440, top]]} />
          <Wire pts={[[330, top], [330, bot]]} />
          <Wire pts={[[385, top], [385, 91]]} />
          <Wire pts={[[385, 139], [385, bot]]} />
          <Wire pts={[[440, top], [440, 111]]} />
          <Wire pts={[[440, 119], [440, bot]]} />
          <Res x={330} y={115} v label="R" />
          <Coil x={385} y={115} v label="L" />
          <Cap x={440} y={115} v label="C" />
          {[330, 385].map((x) => <g key={x}><Dot x={x} y={top} /><Dot x={x} y={bot} /></g>)}
        </>
      ) : (
        <>
          <Wire pts={[[293, top], [365, top]]} />
          <Wire pts={[[413, top], [420, top], [420, 111]]} />
          <Wire pts={[[420, 119], [420, bot]]} />
          <Res x={330} y={top} label="R" />
          <Coil x={389} y={top} label="L" />
          <Cap x={420} y={115} v label="C" />
        </>
      )}
      <Term x={299} y={top} />
      <Term x={299} y={bot} />
      <text x={299} y={top - 12} textAnchor="middle" className="c-phase">A</text>
      <text x={299} y={bot + 20} textAnchor="middle" className="c-phase">B</text>
    </Svg>
  )
}

// ---------- Z6 ----------
function PhRes() {
  const x = 60
  const y = 110
  return (
    <Svg box="0 0 340 215" label="Wykres wskazowy w rezonansie: U_L równe U_C, U równe U_R">
      <Vec x1={x} y1={y} x2={300} y2={y} c="var(--muted)" label="I" lx={290} ly={y + 20} w={2} />
      <Vec x1={x} y1={y} x2={205} y2={y} c={VIOLET} label="U = U_R" lx={110} ly={y + 21} w={3.6} />
      <Vec x1={x} y1={y} x2={x} y2={18} c={RED} label="U_L" lx={x + 9} ly={32} />
      <Vec x1={x} y1={y} x2={x} y2={202} c={TEAL} label="U_C" lx={x + 9} ly={196} />
      <text x={165} y={48} className="water-t">{sub('U_L i U_C równej długości,')}</text>
      <text x={165} y={64} className="water-t">znoszą się → φ = 0</text>
    </Svg>
  )
}

function Reactances() {
  // x = ω/ω0, wartości względem √(L/C)
  return (
    <Plot
      w={360} h={230} xr={[0, 2.5]} yr={[0, 2.8]} xLabel="ω" yLabel="X, Z"
      marks={[{ x: 1, label: 'ω_0' }]} hmarks={[{ y: 0.5, label: 'R' }]}
      curves={[
        { f: (w) => w, cls: 'pc-b', label: 'X_L = ωL', lx: 1.75, ly: 2.2 },
        { f: (w) => (w > 0.02 ? 1 / w : null), cls: 'pc-c', label: 'X_C = 1/(ωC)', lx: 1.72, ly: 0.18 },
        { f: (w) => (w > 0.02 ? Math.hypot(0.5, w - 1 / w) : null), label: 'Z', lx: 1.86, ly: 1.1 },
      ]}
    >
      {({ sx, sy }) => (
        <g>
          <circle cx={sx(1)} cy={sy(1)} r={5} className="pt-q" />
          <text x={sx(1) + 2} y={sy(1.32)} textAnchor="middle" className="water-t">{sub('X_L = X_C')}</text>
          <text x={sx(0.71)} y={sy(2.65)} textAnchor="middle" className="water-t">pojemn.</text>
          <text x={sx(1.36)} y={sy(2.65)} textAnchor="middle" className="water-t">indukc.</text>
        </g>
      )}
    </Plot>
  )
}

/** Względne: Q = 1,2 jak w materiałach. UC/U i UL/U, prąd I/Imax w innej skali. */
function FreqChar() {
  const Q = 1.2
  const d = (w) => Math.hypot(1, Q * (w - 1 / w))
  const wC = Math.sqrt(1 - 1 / (2 * Q * Q))
  return (
    <Plot
      w={400} h={250} xr={[0, 2.4]} yr={[0, 1.55]} xLabel="ω" yLabel="I, U"
      marks={[{ x: wC, label: 'ω_C' }, { x: 1, label: 'ω_0' }, { x: 1 / wC, label: 'ω_L' }]}
      hmarks={[{ y: 1, label: 'U' }]}
      curves={[
        { f: (w) => (w < 0.01 ? 0 : 0.7 / d(w)), label: 'I', lx: 2.25, ly: 0.36 },
        { f: (w) => (w < 0.01 ? 0 : (Q * w) / d(w)), cls: 'pc-b', dash: '6 4', label: 'U_L', lx: 1.9, ly: 1.24 },
        { f: (w) => (w < 0.01 ? 1 : Q / w / d(w)), cls: 'pc-c', label: 'U_C', lx: 0.26, ly: 1.16 },
      ]}
    >
      {({ sx, sy }) => (
        <g>
          <circle cx={sx(1)} cy={sy(Q)} r={4.5} className="pt-q" />
          <circle cx={sx(1)} cy={sy(0.7)} r={4.5} className="pt-q" />
          <text x={sx(1.05)} y={sy(0.76)} className="water-t">{sub('I_max')}</text>
        </g>
      )}
    </Plot>
  )
}

function ResMeas() {
  return (
    <Svg box="0 0 420 205" label="Układ do wyznaczania krzywej rezonansowej prądu">
      <Wire pts={[[60, 80], [60, 40], [166, 40]]} />
      <Wire pts={[[174, 40], [216, 40]]} />
      <Wire pts={[[264, 40], [310, 40], [310, 170], [60, 170], [60, 120]]} />
      <rect x={14} y={80} width={92} height={40} className="c-src" />
      <text x={60} y={97} textAnchor="middle" className="water-t">Generator</text>
      <text x={60} y={112} textAnchor="middle" className="water-t">(f regulowane)</text>
      <Wire pts={[[132, 40], [132, 170]]} />
      <Dot x={132} y={40} />
      <Dot x={132} y={170} />
      <Meter x={132} y={105} t="V" />
      <Cap x={170} y={40} label="C" />
      <Coil x={240} y={40} label="L, R_L" />
      <Arrow x={288} y={40} dir="right" label="I" lx={288} ly={29} anchor="middle" />
      <Res x={310} y={105} v label="R" lx={298} anchor="end" />
      <Wire pts={[[310, 66], [370, 66], [370, 144], [310, 144]]} />
      <Dot x={310} y={66} />
      <Dot x={310} y={144} />
      <Meter x={370} y={105} t="V" label="V_R" lx={387} />
      <L x={215} y={196} t="I = U_R / R" anchor="middle" small />
    </Svg>
  )
}

const FIGS = {
  thevenin: () => <Equiv />,
  norton: () => <Equiv norton />,
  rwMeas: RwMeas,
  bridgeRw: BridgeRw,
  iv: IvChar,
  thevMeas: ThevMeas,
  waveR: () => <Waves shift={0} el="R" />,
  waveL: () => <Waves shift={90} el="L" />,
  waveC: () => <Waves shift={-90} el="C" />,
  series: SeriesRlc,
  parallel: ParallelRlc,
  phSeries: PhSeries,
  phParallel: PhParallel,
  triZ: () => <Triangle />,
  triY: () => <Triangle par />,
  measSeries: () => <MeasRlc />,
  measParallel: () => <MeasRlc par />,
  phRes: PhRes,
  reactances: Reactances,
  freq: FreqChar,
  resMeas: ResMeas,
}

export default function LabFig({ name, cap }) {
  const F = FIGS[name]
  if (!F) return null
  return (
    <figure className="fig le-fig">
      <F />
      {cap && <figcaption className="small muted center">{cap}</figcaption>}
    </figure>
  )
}
