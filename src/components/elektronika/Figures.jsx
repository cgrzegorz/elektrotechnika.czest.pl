import { Plot, Wire, Diode, Dot, Term, Res, L, sub } from './Draw.jsx'
import { Rich } from '../MathText.jsx'
import { LAB_PLOTS } from './LabSchem.jsx'

const ax = (s) => <Rich>{s}</Rich>
/** Typowa charakterystyka diody krzemowej (w jednostkach umownych): ~0 do 0,6 V, potem stromo. */
const dio = (x) => 1.5e-6 * (Math.exp(x / 0.05) - 1)

/** Charakterystyka diody Zenera; u – litera napięcia (wykład: V, laboratorium: U), cmp – porównanie ze zwykłą diodą. */
const zenerIv = (u, cmp = false) => (
  <Plot
    xr={[-6, 1.2]}
    yr={[-5, 5]}
    xLabel={ax(u + '_D')}
    yLabel={ax('I_D')}
    marks={[{ x: 0.7, label: '0,7' }, { x: -5.1, label: `−${u}_Z` }]}
    curves={[
      ...(cmp ? [{ f: () => 0.12, to: 0, cls: 'pc-ghost', dash: '4 4' }] : []),
      { f: (x) => (x > -5 ? dio(x) : -(Math.exp((-5 - x) / 0.04) - 1) / 30), from: -5.25, cls: 'pc-a' },
    ]}
  >
    {({ sx, sy }) => (
      <g>
        <line x1={sx(-5.6)} y1={sy(-1.4)} x2={sx(-0.4)} y2={sy(-1.4)} className="plot-mark" />
        <text x={sx(-3.6)} y={sy(-1.8)} className="plot-t muted-t">{sub('I_Z min')}</text>
        <text x={sx(-4.8)} y={sy(-3.5)} className="plot-t pc-a">stabilizacja</text>
        {cmp && <text x={sx(-3)} y={sy(0.5)} className="plot-t muted-t" textAnchor="middle">zwykła dioda: prąd ≈ 0</text>}
      </g>
    )}
  </Plot>
)

// Charakterystyki i diagramy do teorii.
const PLOTS = {
  'diode-iv': () => (
    <Plot
      xr={[-2.2, 1]}
      yr={[-3, 5]}
      xLabel={ax('V_D')}
      yLabel={ax('I_D')}
      marks={[{ x: 0.7, label: '0,7 V' }]}
      curves={[{ f: (x) => (x < -1.8 ? -(Math.exp((-1.8 - x) / 0.04) - 1) * 0.05 : dio(x)), cls: 'pc-a' }]}
    >
      {({ sx, sy }) => (
        <g>
          <text x={sx(-0.9)} y={sy(0.6)} className="plot-t muted-t" textAnchor="middle">zakres zaporowy</text>
          <text x={sx(0.55)} y={sy(4)} className="plot-t muted-t" textAnchor="end">przewodzenie</text>
          <text x={sx(-1.72)} y={sy(-2.2)} className="plot-t muted-t">przebicie</text>
        </g>
      )}
    </Plot>
  ),
  'diode-model': () => (
    <Plot
      xr={[-2, 1.2]}
      yr={[-0.6, 5]}
      xLabel={ax('V_D')}
      yLabel={ax('I_D')}
      marks={[{ x: 0.7, label: '0,7 V' }]}
      curves={[
        { f: (x) => dio(x), cls: 'pc-ghost', dash: '4 4' },
        { f: () => 0, to: 0.7, cls: 'pc-a' },
      ]}
    >
      {({ sx, sy }) => (
        <g>
          <line x1={sx(0.7)} y1={sy(0)} x2={sx(0.7)} y2={sy(4.8)} className="plot-curve pc-a" />
          <text x={sx(-1)} y={sy(1.2)} className="plot-t muted-t" textAnchor="middle">przerwa</text>
          <text x={sx(0.62)} y={sy(3.4)} className="plot-t pc-a" textAnchor="end">źródło 0,7 V</text>
        </g>
      )}
    </Plot>
  ),
  rectifier: () => (
    <Plot
      xr={[0, 4 * Math.PI]}
      yr={[-10.5, 10.5]}
      xLabel={ax('t')}
      yLabel={ax('V')}
      curves={[
        { f: (x) => 10 * Math.sin(x), cls: 'pc-ghost', dash: '4 4', label: 'V_we', lx: 4.6, ly: -8.5 },
        { f: (x) => Math.max(0, 10 * Math.sin(x) - 0.7), cls: 'pc-a', label: 'V_wy', lx: 2.2, ly: 9 },
      ]}
    />
  ),
  'zener-iv': () => zenerIv('V'),
  'zener-iv-lab': () => zenerIv('U', true),
  'photo-iv': () => (
    <Plot
      xr={[-3, 1]}
      yr={[-4, 4]}
      xLabel={ax('V_D')}
      yLabel={ax('I_D')}
      curves={[0, 1.2, 2.4].map((I, k) => ({
        f: (x) => dio(x) - I,
        cls: ['pc-a', 'pc-b', 'pc-c'][k],
        label: ['Φ = 0', 'Φ₁', 'Φ₂ > Φ₁'][k],
        lx: -2.9,
        ly: -I + 0.3,
      }))}
    >
      {({ sx, sy }) => (
        <g>
          <text x={sx(-1.6)} y={sy(-3.4)} className="plot-t muted-t">III: fotodetektor</text>
          <text x={sx(0.1)} y={sy(-3.4)} className="plot-t muted-t">IV: ogniwo</text>
        </g>
      )}
    </Plot>
  ),
  'diode-ss': () => {
    const f = dio
    const x0 = 0.68
    const y0 = f(x0)
    const k = (y0 + 1.5e-6) / 0.05
    return (
      <Plot
        xr={[0, 0.8]}
        yr={[-0.2, 5]}
        xLabel={ax('V_D')}
        yLabel={ax('I_D')}
        marks={[{ x: x0, label: 'V_D' }]}
        hmarks={[{ y: y0, label: 'I_D' }]}
        curves={[
          { f, cls: 'pc-a' },
          { f: (x) => y0 + k * (x - x0), from: 0.63, to: 0.75, cls: 'pc-b', label: 'styczna (nachylenie g_d)', lx: 0.05, ly: 3.2 },
        ]}
      >
        {({ sx, sy }) => <circle cx={sx(x0)} cy={sy(y0)} r={4.5} className="pt-q" />}
      </Plot>
    )
  },
  'bjt-in': () => (
    <Plot
      xr={[0, 1]}
      yr={[0, 5]}
      xLabel={ax('V_{BE}')}
      yLabel={ax('I_B')}
      marks={[{ x: 0.7, label: '0,7 V' }]}
      curves={[{ f: dio, cls: 'pc-a' }]}
    />
  ),
  'bjt-ic-ib': () => (
    <Plot
      xr={[0, 5]}
      yr={[0, 5]}
      xLabel={ax('I_B')}
      yLabel={ax('I_C')}
      curves={[{ f: (x) => 0.85 * x, cls: 'pc-a', label: 'nachylenie = β', lx: 2.6, ly: 1.6 }]}
    />
  ),
  'bjt-out': () => (
    <Plot
      w={320}
      xr={[0, 10]}
      yr={[0, 5.6]}
      xLabel={ax('V_{CE}')}
      yLabel={ax('I_C')}
      curves={[1, 2, 3, 4].map((n) => ({
        f: (x) => n * (1 - Math.exp(-x / 0.35)) * (1 + x / 60),
        cls: 'pc-a',
        label: `I_B${n}`,
        lx: 8.3,
        ly: n * 1.15 + 0.15,
      }))}
    >
      {({ sx, sy }) => (
        <g>
          <rect x={sx(0)} y={sy(5.6)} width={sx(0.7) - sx(0)} height={sy(0) - sy(5.6)} className="zone-sat" />
          <text x={sx(0.9)} y={sy(5.3)} className="plot-t muted-t">nasycenie</text>
          <text x={sx(4.5)} y={sy(5.3)} className="plot-t muted-t">stan aktywny</text>
          <text x={sx(4.5)} y={sy(0.25)} className="plot-t muted-t">{sub('odcięcie (I_B = 0)')}</text>
        </g>
      )}
    </Plot>
  ),
  'mos-transfer': () => (
    <Plot
      xr={[-2, 5]}
      yr={[0, 5]}
      xLabel={ax('V_{GS}')}
      yLabel={ax('I_D')}
      marks={[{ x: 1.5, label: 'V_TH' }]}
      curves={[
        { f: (x) => (x < 1.5 ? 0 : 0.6 * (x - 1.5) ** 2), cls: 'pc-a', label: 'wzbogacany', lx: 3.3, ly: 4.2 },
        { f: (x) => (x < -1.5 ? 0 : 0.3 * (x + 1.5) ** 2), cls: 'pc-c', dash: '5 4', label: 'zubażany', lx: -1.4, ly: 4.2 },
      ]}
    />
  ),
  'mos-out': () => {
    const K = 0.5
    const id = (vgs) => (x) => {
      const ov = vgs - 1
      return x < ov ? 2 * K * (ov * x - x * x / 2) : K * ov * ov
    }
    return (
      <Plot
        w={320}
        xr={[0, 8]}
        yr={[0, 6]}
        xLabel={ax('V_{DS}')}
        yLabel={ax('I_D')}
        curves={[
          ...[2.4, 3.2, 3.8, 4.1].map((v, k) => ({ f: id(v), cls: 'pc-a', label: `V_GS${k + 1}`, lx: 6.6, ly: K * (v - 1) ** 2 + 0.15 })),
          { f: (x) => K * x * x, to: 3.1, cls: 'pc-c', dash: '5 4' },
        ]}
      >
        {({ sx, sy }) => (
          <g>
            <text x={sx(0.2)} y={sy(5.6)} className="plot-t muted-t">triodowy</text>
            <text x={sx(4)} y={sy(5.6)} className="plot-t muted-t">nasycenie</text>
          </g>
        )}
      </Plot>
    )
  },
  'opamp-vtc': () => {
    // A skończone (nachylenie), ±V_zas; rzeczywisty przesunięty o V_os.
    const A = 4, Vz = 4, Vos = 0.5
    const sat = (y) => Math.max(-Vz, Math.min(Vz, y))
    return (
      <Plot
        w={320}
        xr={[-2.2, 2.6]}
        yr={[-5, 5]}
        xLabel={ax('V_d')}
        yLabel={ax('V_{wy}')}
        hmarks={[{ y: Vz, label: '+V_zas' }, { y: -Vz, label: '−V_zas' }]}
        curves={[
          { f: (x) => sat(A * x), cls: 'pc-a', label: 'idealny', lx: -2.1, ly: -3.5 },
          { f: (x) => sat(A * (x - Vos)), cls: 'pc-c', dash: '5 4', label: 'rzeczywisty', lx: 1.45, ly: 2.2 },
        ]}
      >
        {({ sx, sy }) => (
          <g>
            <line x1={sx(0)} y1={sy(-0.6)} x2={sx(Vos)} y2={sy(-0.6)} className="plot-curve pc-c" />
            <text x={sx(Vos) + 4} y={sy(-0.5)} className="plot-t pc-c">{sub('V_os')}</text>
            <text x={sx(0.35)} y={sy(2.2)} className="plot-t muted-t" textAnchor="end">nachylenie A</text>
          </g>
        )}
      </Plot>
    )
  },
}

export function FigPlot({ name }) {
  const P = PLOTS[name] ?? LAB_PLOTS[name]
  return P ? <figure className="fig">{P()}</figure> : null
}

/** Drzewko podziału tranzystorów. */
export function TransistorTree() {
  return (
    <div className="tree">
      <div className="tree-node root-n">Tranzystory</div>
      <div className="tree-kids">
        <div className="tree-col">
          <div className="tree-node">Bipolarne (BJT)</div>
          <div className="tree-kids">
            <div className="tree-node leaf">npn</div>
            <div className="tree-node leaf">pnp</div>
          </div>
        </div>
        <div className="tree-col">
          <div className="tree-node">Unipolarne (polowe, FET)</div>
          <div className="tree-kids">
            <div className="tree-col">
              <div className="tree-node leaf">złączowe (JFET)</div>
            </div>
            <div className="tree-col">
              <div className="tree-node">z izolowaną bramką (MOS)</div>
              <div className="tree-kids">
                <div className="tree-node leaf">kanał wzbogacany</div>
                <div className="tree-node leaf">kanał zubażany</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const CSrc = ({ x, y, up = false, label, lx, anchor = 'start' }) => (
  <g>
    <circle cx={x} cy={y} r={14} className="c-src" />
    <circle cx={x} cy={y} r={10} className="c-src" />
    <path d={up ? `M ${x} ${y + 7} L ${x} ${y - 6} M ${x - 4} ${y - 2} L ${x} ${y - 7} L ${x + 4} ${y - 2}` : `M ${x} ${y - 7} L ${x} ${y + 6} M ${x - 4} ${y + 2} L ${x} ${y + 7} L ${x + 4} ${y + 2}`} className="c-wire" />
    {label && <L x={lx ?? x + 20} y={y + 5} t={label} anchor={anchor} small />}
  </g>
)

/** Model Ebersa–Molla tranzystora npn. */
export function EbersMoll() {
  return (
    <figure className="fig">
      <svg viewBox="0 0 320 230" className="circuit">
        <Term x={110} y={14} />
        <L x={120} y={18} t="C" small />
        <Wire pts={[[110, 18], [110, 34], [60, 34], [60, 68]]} />
        <Wire pts={[[110, 34], [200, 34], [200, 66]]} />
        <Diode x={60} y={80} dir="up" label="D_C" lx={74} />
        <Wire pts={[[60, 92], [60, 130]]} />
        <Diode x={60} y={150} dir="down" label="D_E" lx={74} />
        <Wire pts={[[60, 162], [60, 196], [110, 196], [200, 196], [200, 164]]} />
        <Wire pts={[[110, 196], [110, 210]]} />
        <Term x={110} y={214} />
        <L x={120} y={222} t="E" small />
        <Term x={14} y={115} />
        <L x={10} y={104} t="B" small />
        <Wire pts={[[18, 115], [60, 115]]} />
        <Dot x={60} y={115} />
        <Wire pts={[[60, 115], [200, 115]]} />
        <Dot x={200} y={115} />
        <CSrc x={200} y={80} label="α_F·I_DE" />
        <Wire pts={[[200, 94], [200, 136]]} />
        <CSrc x={200} y={150} up label="α_R·I_DC" />
      </svg>
    </figure>
  )
}

/** Model małosygnałowy hybryd π. */
export function HybridPi() {
  return (
    <figure className="fig">
      <svg viewBox="0 0 380 150" className="circuit">
        <Term x={20} y={30} />
        <L x={18} y={20} t="B" small />
        <Wire pts={[[24, 30], [90, 30], [90, 52]]} />
        <Res x={90} y={70} v label="r_π" />
        <Wire pts={[[90, 88], [90, 120]]} />
        <Term x={20} y={120} />
        <L x={18} y={140} t="E" small />
        <Wire pts={[[24, 120], [330, 120]]} />
        <L x={40} y={80} t="v_be" small />
        <Wire pts={[[170, 30], [170, 61]]} />
        <CSrc x={170} y={75} label="g_m·v_be" lx={190} />
        <Wire pts={[[170, 89], [170, 120]]} />
        <Wire pts={[[170, 30], [330, 30]]} />
        <Wire pts={[[280, 30], [280, 57]]} />
        <Res x={280} y={75} v label="r_ce" />
        <Wire pts={[[280, 93], [280, 120]]} />
        <Dot x={280} y={30} />
        <Dot x={280} y={120} />
        <Dot x={170} y={120} />
        <Term x={334} y={30} />
        <L x={344} y={34} t="C" small />
        <Term x={334} y={120} />
        <L x={344} y={124} t="E" small />
      </svg>
    </figure>
  )
}

/** Model małosygnałowy MOSFET (zakres pentodowy / nasycenia): źródło g_m·v_gs ∥ g_ds. */
export function MosSmallSignal() {
  return (
    <figure className="fig">
      <svg viewBox="0 0 380 150" className="circuit">
        <Term x={20} y={30} />
        <L x={18} y={20} t="G" small />
        <Wire pts={[[24, 30], [70, 30]]} />
        <Term x={20} y={120} />
        <L x={18} y={140} t="S" small />
        <Wire pts={[[24, 120], [330, 120]]} />
        <L x={40} y={80} t="v_gs" small />
        <Wire pts={[[170, 30], [170, 61]]} />
        <CSrc x={170} y={75} label="g_m·v_gs" lx={190} />
        <Wire pts={[[170, 89], [170, 120]]} />
        <Wire pts={[[170, 30], [330, 30]]} />
        <Wire pts={[[280, 30], [280, 57]]} />
        <Res x={280} y={75} v label="g_ds" />
        <Wire pts={[[280, 93], [280, 120]]} />
        <Dot x={280} y={30} />
        <Dot x={280} y={120} />
        <Dot x={170} y={120} />
        <Term x={334} y={30} />
        <L x={344} y={34} t="D" small />
        <Term x={334} y={120} />
        <L x={344} y={124} t="S" small />
      </svg>
    </figure>
  )
}

/** Trójkąt wzmacniacza operacyjnego: wejścia po lewej (y−18: +, y+18: −), wyjście w (x+70, y). */
function OA({ x, y, swap = false }) {
  return (
    <g>
      <path d={`M ${x} ${y - 40} L ${x} ${y + 40} L ${x + 70} ${y} Z`} className="c-src" />
      <text x={x + 6} y={y - 12} className="c-phase">{swap ? '−' : '+'}</text>
      <text x={x + 6} y={y + 26} className="c-phase">{swap ? '+' : '−'}</text>
    </g>
  )
}

/** Wzmacniacz operacyjny: which = 'symbol' | 'model' | 'cm'. */
export function OpAmp({ which }) {
  if (which === 'model')
    return (
      <figure className="fig">
        <svg viewBox="0 0 360 150" className="circuit">
          <Term x={40} y={30} />
          <L x={14} y={34} t="(+)" small />
          <Term x={40} y={120} />
          <L x={14} y={124} t="(−)" small />
          <Wire pts={[[44, 30], [80, 30]]} />
          <Wire pts={[[44, 120], [80, 120]]} />
          <line x1={60} y1={110} x2={60} y2={42} stroke="var(--muted)" strokeWidth="1.3" />
          <path d="M 60 38 l -4 8 h 8 z" fill="var(--muted)" />
          <L x={66} y={80} t="V_d" small />
          <Wire pts={[[200, 120], [200, 89]]} />
          <CSrc x={200} y={75} up label="A·V_d" lx={220} />
          <Wire pts={[[200, 61], [200, 30], [310, 30]]} />
          <Term x={314} y={30} />
          <L x={322} y={34} t="wy" small />
          <Wire pts={[[180, 120], [220, 120]]} />
          <L x={200} y={142} t="masa" anchor="middle" small cls="muted-t" />
          <L x={240} y={100} t="A → ∞ (idealny)" small />
        </svg>
      </figure>
    )
  if (which === 'cm')
    return (
      <figure className="fig">
        <svg viewBox="0 0 340 185" className="circuit">
          <Term x={40} y={40} />
          <Wire pts={[[44, 40], [110, 40]]} />
          <Dot x={110} y={40} />
          <Wire pts={[[110, 40], [110, 62], [150, 62]]} />
          <Wire pts={[[110, 40], [110, 20], [130, 20], [130, 98], [150, 98]]} />
          <OA x={150} y={80} />
          <Wire pts={[[220, 80], [280, 80]]} />
          <Term x={284} y={80} />
          <Term x={40} y={140} />
          <Term x={284} y={140} />
          <line x1={40} y1={134} x2={40} y2={48} stroke="var(--muted)" strokeWidth="1.3" />
          <path d="M 40 46 l -4 8 h 8 z" fill="var(--muted)" />
          <L x={10} y={96} t="V_we" small />
          <line x1={284} y1={134} x2={284} y2={88} stroke="var(--muted)" strokeWidth="1.3" />
          <path d="M 284 86 l -4 8 h 8 z" fill="var(--muted)" />
          <L x={292} y={116} t="V_wy" small />
          <L x={170} y={175} t="oba wejścia zwarte – ten sam sygnał" anchor="middle" small cls="muted-t" />
        </svg>
      </figure>
    )
  return (
    <figure className="fig">
      <svg viewBox="-150 0 510 140" className="circuit">
        <Term x={60} y={52} />
        <Term x={60} y={88} />
        <Wire pts={[[64, 52], [140, 52]]} />
        <Wire pts={[[64, 88], [140, 88]]} />
        <OA x={140} y={70} />
        <Wire pts={[[210, 70], [280, 70]]} />
        <Term x={284} y={70} />
        <L x={292} y={74} t="V_wy" small />
        <Wire pts={[[175, 52], [175, 22]]} />
        <L x={182} y={20} t="+V_zas" small />
        <Wire pts={[[175, 88], [175, 118]]} />
        <L x={182} y={128} t="−V_zas" small />
        <L x={50} y={56} t="wejście nieodwracające" anchor="end" small />
        <L x={50} y={92} t="wejście odwracające" anchor="end" small />
      </svg>
    </figure>
  )
}
