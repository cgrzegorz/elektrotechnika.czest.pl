import { Wire, Dot, Term, Res, Cap, Diode, Gnd, Src, Arrow, BJT, MOS, VArrow, L, Plot } from './Draw.jsx'
import { Rich } from '../MathText.jsx'

// Schematy i wykresy do działu „Laboratorium” (układy pomiarowe, wzmacniacz różnicowy,
// konfiguracje wzmacniacza operacyjnego, stabilizatory). Rejestrowane w Schem.jsx i Figures.jsx.

/** Miernik (koło z literą): V, mA, μA… */
export function Meter({ x, y, t, label, lx, ly, anchor = 'start' }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} className="c-src" />
      <text x={x} y={y + 4.5} textAnchor="middle" className="c-meter-t" style={{ fontSize: 11 }}>{t}</text>
      {label && <L x={lx ?? x + 18} y={ly ?? y + 5} t={label} anchor={anchor} small />}
    </g>
  )
}

/** Trójkąt wzmacniacza operacyjnego: wejście górne (x, y−18), dolne (x, y+18), wyjście (x+70, y). inv – „−” u góry. */
function OA({ x, y, inv = true }) {
  return (
    <g>
      <path d={`M ${x} ${y - 40} L ${x} ${y + 40} L ${x + 70} ${y} Z`} className="c-src" />
      <text x={x + 6} y={y - 12} className="c-phase">{inv ? '−' : '+'}</text>
      <text x={x + 6} y={y + 26} className="c-phase">{inv ? '+' : '−'}</text>
    </g>
  )
}

// ---------------------------------------------------------------------------
// 1. Dioda – pomiar charakterystyki
// ---------------------------------------------------------------------------
function LabDiode({ p }) {
  // rev = kierunek zaporowy: woltomierz PRZED amperomierzem (poprawnie mierzony prąd).
  const rev = !!p.rev
  const vx = rev ? 150 : 205
  const ax = rev ? 205 : 150
  return (
    <svg viewBox="-30 0 360 190" className="circuit">
      <Wire pts={[[40, 84], [40, 40], [77, 40]]} />
      <Res x={95} y={40} label="R" />
      <Wire pts={[[113, 40], [ax - 13, 40]]} />
      <Meter x={ax} y={40} t={rev ? 'μA' : 'mA'} />
      <Wire pts={[[ax + 13, 40], [260, 40], [260, 88]]} />
      <Diode x={260} y={100} dir={rev ? 'up' : 'down'} label="D" />
      <Wire pts={[[260, 112], [260, 160], [40, 160], [40, 116]]} />
      <Wire pts={[[vx, 40], [vx, 87]]} />
      <Meter x={vx} y={100} t="V" />
      <Wire pts={[[vx, 113], [vx, 160]]} />
      <Dot x={vx} y={40} />
      <Dot x={vx} y={160} />
      <Src x={40} y={100} label="E_reg" />
      <L x={150} y={184} t={rev ? 'woltomierz przed amperomierzem' : 'woltomierz bezpośrednio na diodzie'} anchor="middle" small cls="muted-t" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 1b. Mostek Graetza. half = 1 (plus na A) / 2 (plus na B) podświetla drogę prądu; bez half – sam schemat.
// ---------------------------------------------------------------------------
// Ramiona rombu: [od, do] zgodnie z kierunkiem przewodzenia; A u góry, B na dole, minus z lewej, plus z prawej.
const ROMB = { A: [190, 34], B: [190, 190], P: [268, 112], M: [112, 112] }

/** Ramię mostka: przewód od–do z diodą pośrodku, obróconą o ±45°. */
function Arm({ from, to, label, lx, ly, anchor }) {
  const [x1, y1] = ROMB[from]
  const [x2, y2] = ROMB[to]
  const x = (x1 + x2) / 2
  const y = (y1 + y2) / 2
  const s = y2 > y1 ? 1 : -1
  return (
    <g>
      <Wire pts={[[x1, y1], [x - 8.5, y - 8.5 * s]]} />
      <Wire pts={[[x + 8.5, y + 8.5 * s], [x2, y2]]} />
      <g transform={`rotate(${45 * s} ${x} ${y})`}>
        <Diode x={x} y={y} dir="right" />
      </g>
      <L x={lx} y={ly} t={label} anchor={anchor} small />
    </g>
  )
}

function Graetz({ p }) {
  const a = p.half === 1
  const b = p.half === 2
  const on = (x) => (x ? 'hl' : undefined)
  const dim = (x) => (p.half && !x ? { opacity: 0.3 } : undefined)
  const way = a || b
  return (
    <svg viewBox="-34 0 454 254" className="circuit">
      <g className={on(b)} style={dim(b)}>
        <Arm from="B" to="P" label="D_2" lx={246} ly={170} />
        <Arm from="M" to="A" label="D_3" lx={134} ly={64} anchor="end" />
      </g>
      <g className={on(a)} style={dim(a)}>
        <Arm from="A" to="P" label="D_1" lx={246} ly={64} />
        <Arm from="M" to="B" label="D_4" lx={134} ly={170} anchor="end" />
      </g>
      {/* źródło i odbiornik – w obu połówkach na drodze prądu */}
      <g className={on(way)}>
        <Wire pts={[[30, 96], [30, 34], [190, 34]]} />
        <path d="M 30 128 V 190 H 72 A 8 8 0 0 1 88 190 H 190" className="c-wire" />
        <Wire pts={[[268, 112], [340, 112], [340, 152]]} />
        <Res x={340} y={170} v label="R" lx={326} anchor="end" />
        <Wire pts={[[340, 188], [340, 228], [80, 228], [80, 112], [112, 112]]} />
        {Object.entries(ROMB).map(([k, [x, y]]) => <Dot key={k} x={x} y={y} />)}
      </g>
      <Src x={30} y={112} ac label="U_we" />
      <text x={190} y={22} textAnchor="middle" className="c-phase">{a ? 'A (+)' : b ? 'A (−)' : 'A'}</text>
      <text x={190} y={211} textAnchor="middle" className="c-phase">{a ? 'B (−)' : b ? 'B (+)' : 'B'}</text>
      <text x={280} y={104} textAnchor="middle" className="c-phase">+</text>
      <text x={100} y={104} textAnchor="middle" className="c-phase">−</text>
      <VArrow x1={385} y1={220} x2={385} y2={120} label="U_wy" lx={380} ly={174} />
      {way && (
        <>
          <Arrow x={308} y={112} dir="right" />
          <Arrow x={340} y={136} dir="down" label="I" lx={326} ly={141} anchor="end" />
          <Arrow x={210} y={228} dir="left" />
          <Arrow x={80} y={150} dir="up" />
          <Arrow x={110} y={34} dir={a ? 'right' : 'left'} />
          <Arrow x={52} y={190} dir={a ? 'left' : 'right'} />
        </>
      )}
      {way && (
        <L x={190} y={248} t={a ? 'połówka dodatnia: przewodzą D_1 i D_4' : 'połówka ujemna: przewodzą D_2 i D_3'} anchor="middle" small cls="muted-t" />
      )}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 2–3. Tranzystor BJT / MOS – pomiar charakterystyk (układ WE / WS)
// ---------------------------------------------------------------------------
function LabTransistor({ p }) {
  const mos = !!p.mos
  return (
    <svg viewBox="-34 0 504 235" className="circuit">
      {/* obwód wejściowy */}
      <Wire pts={[[30, 124], [30, 70], [57, 70]]} />
      <Res x={75} y={70} label={mos ? 'R_G' : 'R_B'} />
      {mos ? (
        <Wire pts={[[93, 70], [180, 70], [180, 120], [210, 120]]} />
      ) : (
        <>
          <Wire pts={[[93, 70], [117, 70]]} />
          <Meter x={130} y={70} t="μA" />
          <Wire pts={[[143, 70], [180, 70], [180, 120], [210, 120]]} />
          <Arrow x={196} y={120} dir="right" label="I_B" lx={192} ly={108} anchor="middle" />
        </>
      )}
      <Dot x={180} y={120} />
      <Wire pts={[[180, 120], [180, 147]]} />
      <Meter x={180} y={160} t="V" label={mos ? 'U_GS' : 'U_BE'} lx={150} anchor="end" />
      <Wire pts={[[180, 173], [180, 205]]} />
      <Src x={30} y={140} label={mos ? 'E_G' : 'E_B'} />
      <Wire pts={[[30, 156], [30, 205]]} />
      {/* tranzystor */}
      {mos ? <MOS x={240} y={120} labels /> : <BJT x={240} y={120} labels />}
      <Wire pts={[[250, 154], [250, 205]]} />
      {/* obwód wyjściowy */}
      <Wire pts={[[250, 86], [250, 40], [337, 40]]} />
      <Dot x={300} y={40} />
      <Wire pts={[[300, 40], [300, 137]]} />
      <Meter x={300} y={150} t="V" label={mos ? 'U_DS' : 'U_CE'} />
      <Wire pts={[[300, 163], [300, 205]]} />
      <Meter x={350} y={40} t="mA" />
      <Arrow x={250} y={62} dir="down" label={mos ? 'I_D' : 'I_C'} lx={242} anchor="end" />
      <Wire pts={[[363, 40], [420, 40], [420, 124]]} />
      <Src x={420} y={140} label={mos ? 'E_D' : 'E_C'} lx={444} anchor="start" />
      <Wire pts={[[420, 156], [420, 205], [30, 205]]} />
      <Dot x={180} y={205} />
      <Dot x={250} y={205} />
      <Dot x={300} y={205} />
      <Gnd x={250} y={217} />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 4. Wzmacniacz różnicowy na tranzystorach bipolarnych
// ---------------------------------------------------------------------------
function DiffAmp({ p }) {
  return (
    <svg viewBox="0 0 360 290" className="circuit">
      <L x={180} y={14} t="+U_CC" anchor="middle" small />
      <Wire pts={[[100, 20], [260, 20]]} />
      <Wire pts={[[100, 20], [100, 42]]} />
      <Res x={100} y={60} v label="R_C" lx={90} anchor="end" />
      <Wire pts={[[100, 78], [100, 106]]} />
      <Wire pts={[[260, 20], [260, 42]]} />
      <Res x={260} y={60} v label="R_C" />
      <Wire pts={[[260, 78], [260, 106]]} />
      <BJT x={90} y={140} />
      <g transform="translate(520 0) scale(-1 1)">
        <BJT x={250} y={140} />
      </g>
      <L x={72} y={160} t="T_1" anchor="end" small />
      <L x={288} y={160} t="T_2" small />
      {/* wyjścia */}
      <Dot x={100} y={92} />
      <Wire pts={[[100, 92], [146, 92]]} />
      <Term x={150} y={92} />
      <Dot x={260} y={92} />
      <Wire pts={[[260, 92], [214, 92]]} />
      <Term x={210} y={92} />
      <L x={150} y={116} t="U_C1" anchor="middle" small />
      <L x={210} y={116} t="U_C2" anchor="middle" small />
      <VArrow x1={154} y1={84} x2={206} y2={84} label="U_wy" lx={180} ly={56} anchor="middle" />
      {/* emitery i źródło prądowe */}
      <Wire pts={[[100, 174], [100, 192], [260, 192], [260, 174]]} />
      <Dot x={180} y={192} />
      <Wire pts={[[180, 192], [180, 212]]} />
      <circle cx={180} cy={228} r={16} className="c-src" />
      <line x1={180} y1={218} x2={180} y2={236} className="c-wire" />
      <path d="M 175 232 l 5 8 l 5 -8 z" className="c-fill" />
      <L x={202} y={232} t={p.ee ?? 'I_EE (lub R_E)'} small />
      <Wire pts={[[180, 244], [180, 262]]} />
      <L x={180} y={278} t="−U_EE" anchor="middle" small />
      {/* wejścia */}
      <Wire pts={[[60, 140], [34, 140]]} />
      <Term x={30} y={140} />
      <L x={30} y={128} t="U_1" anchor="middle" small />
      <Wire pts={[[300, 140], [326, 140]]} />
      <Term x={330} y={140} />
      <L x={330} y={128} t="U_2" anchor="middle" small />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 5. Konfiguracje wzmacniacza operacyjnego
// ---------------------------------------------------------------------------
/** Gałąź sprzężenia zwrotnego z węzła (120, 62) do wyjścia (250, 80): rezystor albo kondensator. */
function Feedback({ el = 'R', label = 'R_2', y = 20 }) {
  return (
    <g>
      <Wire pts={[[120, 62], [120, y]]} />
      {el === 'C' ? (
        <>
          <Wire pts={[[120, y], [181, y]]} />
          <Cap x={185} y={y} label={label} />
          <Wire pts={[[189, y], [250, y], [250, 80]]} />
        </>
      ) : (
        <>
          <Wire pts={[[120, y], [167, y]]} />
          <Res x={185} y={y} label={label} />
          <Wire pts={[[203, y], [250, y], [250, 80]]} />
        </>
      )}
      <Dot x={120} y={62} />
      <Dot x={250} y={80} />
    </g>
  )
}
const Out = () => (
  <g>
    <Wire pts={[[220, 80], [286, 80]]} />
    <Term x={290} y={80} />
    <L x={290} y={102} t="U_wy" anchor="middle" small />
  </g>
)
const PlusToGnd = () => (
  <g>
    <Wire pts={[[150, 98], [130, 98], [130, 112]]} />
    <Gnd x={130} y={118} />
  </g>
)

function OaCfg({ p }) {
  const k = p.k
  if (k === 'inv' || k === 'int' || k === 'der')
    return (
      <svg viewBox="0 -16 320 162" className="circuit">
        <Term x={20} y={62} />
        <L x={20} y={50} t="U_we" anchor="middle" small />
        {k === 'der' ? (
          <>
            <Wire pts={[[24, 62], [66, 62]]} />
            <Cap x={70} y={62} label="C" />
            <Wire pts={[[74, 62], [150, 62]]} />
          </>
        ) : (
          <>
            <Wire pts={[[24, 62], [52, 62]]} />
            <Res x={70} y={62} label={k === 'int' ? 'R' : 'R_1'} />
            <Wire pts={[[88, 62], [150, 62]]} />
          </>
        )}
        <Feedback el={k === 'int' ? 'C' : 'R'} label={k === 'int' ? 'C' : k === 'der' ? 'R' : 'R_2'} />
        <OA x={150} y={80} />
        <PlusToGnd />
        <Out />
      </svg>
    )
  if (k === 'noninv' || k === 'follower')
    return (
      <svg viewBox="0 -16 320 162" className="circuit">
        {k === 'noninv' ? (
          <>
            <Wire pts={[[120, 62], [98, 62]]} />
            <Res x={80} y={62} label="R_1" />
            <Wire pts={[[62, 62], [40, 62], [40, 72]]} />
            <Gnd x={40} y={78} />
            <Feedback label="R_2" />
          </>
        ) : (
          <>
            <Wire pts={[[120, 62], [120, 20], [250, 20], [250, 80]]} />
            <Dot x={250} y={80} />
          </>
        )}
        <Wire pts={[[120, 62], [150, 62]]} />
        <Term x={60} y={98} />
        <L x={60} y={122} t="U_we" anchor="middle" small />
        <Wire pts={[[64, 98], [150, 98]]} />
        <OA x={150} y={80} />
        <Out />
      </svg>
    )
  if (k === 'sum')
    return (
      <svg viewBox="0 -24 320 170" className="circuit">
        <Term x={20} y={30} />
        <L x={20} y={18} t="U_1" anchor="middle" small />
        <Wire pts={[[24, 30], [52, 30]]} />
        <Res x={70} y={30} label="R_1" />
        <Wire pts={[[88, 30], [120, 30], [120, 62]]} />
        <Term x={20} y={62} />
        <L x={20} y={86} t="U_2" anchor="middle" small />
        <Wire pts={[[24, 62], [52, 62]]} />
        <Res x={70} y={62} label="R_2" ly={84} />
        <Wire pts={[[88, 62], [150, 62]]} />
        <Dot x={120} y={30} />
        <Wire pts={[[120, 30], [120, 0], [167, 0]]} />
        <Res x={185} y={0} label="R_f" />
        <Wire pts={[[203, 0], [250, 0], [250, 80]]} />
        <Dot x={120} y={62} />
        <Dot x={250} y={80} />
        <OA x={150} y={80} />
        <PlusToGnd />
        <Out />
      </svg>
    )
  // k === 'diff' – wzmacniacz odejmujący
  return (
    <svg viewBox="0 -16 320 196" className="circuit">
      <Term x={20} y={62} />
      <L x={20} y={50} t="U_1" anchor="middle" small />
      <Wire pts={[[24, 62], [52, 62]]} />
      <Res x={70} y={62} label="R_1" />
      <Wire pts={[[88, 62], [150, 62]]} />
      <Feedback label="R_2" />
      <Term x={20} y={98} />
      <L x={20} y={122} t="U_2" anchor="middle" small />
      <Wire pts={[[24, 98], [52, 98]]} />
      <Res x={70} y={98} label="R_3" ly={120} />
      <Wire pts={[[88, 98], [150, 98]]} />
      <Dot x={120} y={98} />
      <Wire pts={[[120, 98], [120, 112]]} />
      <Res x={120} y={130} v label="R_4" />
      <Wire pts={[[120, 148], [120, 158]]} />
      <Gnd x={120} y={164} />
      <OA x={150} y={80} />
      <Out />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 6. Stabilizatory napięcia
// ---------------------------------------------------------------------------
function StabSeries() {
  return (
    <svg viewBox="-50 0 390 210" className="circuit">
      <Term x={20} y={30} />
      <Wire pts={[[24, 30], [160, 30], [160, 56]]} />
      <Dot x={60} y={30} />
      <Wire pts={[[60, 30], [60, 44]]} />
      <Res x={60} y={62} v label="R" lx={48} anchor="end" />
      <Wire pts={[[60, 80], [60, 108]]} />
      <Wire pts={[[60, 90], [120, 90]]} />
      <Dot x={60} y={90} />
      <Diode x={60} y={120} dir="up" kind="zener" label="D_Z" lx={42} anchor="end" />
      <Wire pts={[[60, 132], [60, 190]]} />
      <BJT x={150} y={90} labels />
      <Wire pts={[[160, 124], [160, 140], [276, 140]]} />
      <Dot x={230} y={140} />
      <Wire pts={[[230, 140], [230, 147]]} />
      <Res x={230} y={165} v label="R_L" />
      <Wire pts={[[230, 183], [230, 190]]} />
      <Term x={280} y={140} />
      <Wire pts={[[24, 190], [276, 190]]} />
      <Term x={280} y={190} />
      <Term x={20} y={190} />
      <Dot x={60} y={190} />
      <Dot x={230} y={190} />
      <VArrow x1={8} y1={182} x2={8} y2={38} label="U_we" lx={-6} ly={114} anchor="end" />
      <VArrow x1={294} y1={184} x2={294} y2={146} label="U_wy" lx={306} ly={170} />
      <L x={86} y={128} t="U_Z" small />
    </svg>
  )
}

function StabFeedback() {
  return (
    <svg viewBox="-40 0 460 245" className="circuit">
      <Term x={20} y={30} />
      <L x={20} y={18} t="U_we" anchor="middle" small />
      <Wire pts={[[24, 30], [200, 30]]} />
      <BJT x={190} y={64} labels />
      <L x={214} y={70} t="T (element regulacyjny)" small cls="muted-t" />
      <Wire pts={[[200, 98], [200, 110], [376, 110]]} />
      <Term x={380} y={110} />
      <L x={380} y={98} t="U_wy" anchor="middle" small />
      {/* źródło odniesienia */}
      <Dot x={40} y={30} />
      <Wire pts={[[40, 30], [40, 47]]} />
      <Res x={40} y={65} v label="R_Z" />
      <Wire pts={[[40, 83], [40, 168]]} />
      <Dot x={40} y={122} />
      <Wire pts={[[40, 122], [90, 122]]} />
      <Diode x={40} y={180} dir="up" kind="zener" />
      <L x={26} y={184} t="U_ref" anchor="end" small />
      <Wire pts={[[40, 192], [40, 222]]} />
      {/* wzmacniacz błędu */}
      <OA x={90} y={140} inv={false} />
      <Wire pts={[[160, 140], [160, 64]]} />
      <L x={100} y={196} t="wzm. błędu" small cls="muted-t" />
      {/* dzielnik */}
      <Dot x={320} y={110} />
      <Wire pts={[[320, 110], [320, 117]]} />
      <Res x={320} y={135} v label="R_1" />
      <Wire pts={[[320, 153], [320, 167]]} />
      <Res x={320} y={185} v label="R_2" />
      <Wire pts={[[320, 203], [320, 222]]} />
      <Dot x={320} y={160} />
      <Wire pts={[[320, 160], [290, 160], [290, 210], [70, 210], [70, 158], [90, 158]]} />
      <Wire pts={[[20, 222], [380, 222]]} />
      <Term x={20} y={222} />
      <Term x={380} y={222} />
      <Gnd x={200} y={234} />
    </svg>
  )
}

function StabIC({ p }) {
  const adj = p.k === 'lm317'
  return (
    <svg viewBox="0 0 380 200" className="circuit">
      <rect x={150} y={30} width={80} height={50} className="c-src" />
      <text x={190} y={60} textAnchor="middle" className="c-meter-t" style={{ fontSize: 13 }}>{adj ? 'LM317' : '78xx'}</text>
      <text x={156} y={46} className="c-pin">IN</text>
      <text x={224} y={46} textAnchor="end" className="c-pin">OUT</text>
      <text x={190} y={76} textAnchor="middle" className="c-pin">{adj ? 'ADJ' : 'GND'}</text>
      <Term x={20} y={45} />
      <L x={20} y={33} t="U_we" anchor="middle" small />
      <Wire pts={[[24, 45], [150, 45]]} />
      <Dot x={80} y={45} />
      <Wire pts={[[80, 45], [80, 116]]} />
      <Cap x={80} y={120} v label="C_we" />
      <Wire pts={[[80, 124], [80, 175]]} />
      <Wire pts={[[230, 45], [346, 45]]} />
      <Term x={350} y={45} />
      <L x={350} y={33} t="U_wy" anchor="middle" small />
      {adj ? (
        <>
          <Dot x={290} y={45} />
          <Wire pts={[[290, 45], [290, 52]]} />
          <Res x={290} y={70} v label="R_1" />
          <Wire pts={[[290, 88], [290, 117]]} />
          <Dot x={290} y={105} />
          <Wire pts={[[190, 80], [190, 105], [290, 105]]} />
          <Res x={290} y={135} v label="R_2" />
          <Wire pts={[[290, 153], [290, 175]]} />
          <L x={302} y={42} t="1,25 V na R_1" small cls="muted-t" />
        </>
      ) : (
        <>
          <Wire pts={[[190, 80], [190, 175]]} />
          <Dot x={190} y={175} />
          <Dot x={300} y={45} />
          <Wire pts={[[300, 45], [300, 116]]} />
          <Cap x={300} y={120} v label="C_wy" />
          <Wire pts={[[300, 124], [300, 175]]} />
        </>
      )}
      <Wire pts={[[20, 175], [350, 175]]} />
      <Term x={20} y={175} />
      <Term x={350} y={175} />
      <Gnd x={250} y={187} />
    </svg>
  )
}

export const LAB_SCHEM = {
  'lab-diode': LabDiode,
  graetz: Graetz,
  'lab-tr': LabTransistor,
  'diff-amp': DiffAmp,
  oa: OaCfg,
  'stab-series': StabSeries,
  'stab-fb': StabFeedback,
  'stab-ic': StabIC,
}

// ---------------------------------------------------------------------------
// Wykresy
// ---------------------------------------------------------------------------
const ax = (s) => <Rich>{s}</Rich>

export const LAB_PLOTS = {
  // Mostek Graetza: |U_we| pomniejszone o dwa spadki po 0,7 V.
  graetz: () => (
    <Plot
      xr={[0, 4 * Math.PI]}
      yr={[-10.5, 10.5]}
      xLabel={ax('t')}
      yLabel={ax('U')}
      curves={[
        { f: (x) => 10 * Math.sin(x), cls: 'pc-ghost', dash: '4 4', label: 'U_we', lx: 5.7, ly: -8.5 },
        { f: (x) => Math.max(0, Math.abs(10 * Math.sin(x)) - 1.4), cls: 'pc-a', label: 'U_wy', lx: 2.5, ly: 8 },
      ]}
    />
  ),
  // Prądy kolektorów pary różnicowej w funkcji U_d (I_C1 = I_EE / (1 + e^(−U_d/U_T))).
  'diff-transfer': () => (
    <Plot
      w={320}
      xr={[-200, 200]}
      yr={[0, 1.25]}
      xLabel={ax('U_d [mV]')}
      yLabel={ax('I_C')}
      marks={[{ x: -100, label: '−100' }, { x: 100, label: '+100' }]}
      hmarks={[{ y: 1, label: 'I_EE' }, { y: 0.5, label: 'I_EE/2' }]}
      curves={[
        { f: (x) => 1 / (1 + Math.exp(-x / 26)), cls: 'pc-a', label: 'I_C1', lx: 120, ly: 1.07 },
        { f: (x) => 1 - 1 / (1 + Math.exp(-x / 26)), cls: 'pc-c', label: 'I_C2', lx: -190, ly: 1.07 },
      ]}
    >
      {({ sx, sy }) => (
        <text x={sx(0)} y={sy(0.12)} textAnchor="middle" className="plot-t muted-t">liniowo tylko dla |U_d| ≲ 2U_T</text>
      )}
    </Plot>
  ),
  // Charakterystyka U_wy(U_we) stabilizatora.
  'stab-char': () => (
    <Plot
      w={320}
      xr={[0, 15]}
      yr={[0, 7.5]}
      xLabel={ax('U_{we}')}
      yLabel={ax('U_{wy}')}
      marks={[{ x: 7, label: 'U_we min' }]}
      hmarks={[{ y: 5, label: 'U_wy' }]}
      curves={[
        { f: (x) => x, to: 7.5, cls: 'pc-ghost', dash: '4 4' },
        { f: (x) => (x < 2 ? 0 : Math.min(x - 2, 5 + (x - 7) * 0.01)), cls: 'pc-a' },
      ]}
    >
      {({ sx, sy }) => (
        <g>
          <text x={sx(10.5)} y={sy(5.6)} textAnchor="middle" className="plot-t pc-a">stabilizacja</text>
          <text x={sx(3.2)} y={sy(6.3)} className="plot-t muted-t">brak zapasu</text>
        </g>
      )}
    </Plot>
  ),
  // Pasmo wzmacniacza operacyjnego: |A| maleje 20 dB/dek, z ujemnym sprzężeniem K·f_g = GBW.
  'oa-gbw': () => (
    <Plot
      w={320}
      xr={[0, 7]}
      yr={[0, 110]}
      xLabel={ax('\\log f')}
      yLabel={ax('|A|, dB')}
      marks={[{ x: 4, label: 'f_g' }, { x: 6, label: 'GBW' }]}
      hmarks={[{ y: 40, label: 'K' }]}
      curves={[
        { f: (x) => (x < 1 ? 100 : 120 - 20 * x), to: 6, cls: 'pc-ghost', dash: '4 4', label: 'A(f) bez sprzężenia', lx: 1.2, ly: 102 },
        { f: (x) => (x < 4 ? 40 : 120 - 20 * x), to: 6, cls: 'pc-a', label: 'ze sprzężeniem', lx: 0.3, ly: 46 },
      ]}
    />
  ),
}
