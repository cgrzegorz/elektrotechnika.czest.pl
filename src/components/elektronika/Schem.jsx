import { LAB_SCHEM } from './LabSchem.jsx'
import { Wire, Dot, Term, Res, Cap, Diode, Gnd, Src, Arrow, BJT, MOS, VArrow, L } from './Draw.jsx'

// Schematy obwodów używane w teorii i zadaniach. `p` – wartości do podpisów (teksty).

function DiodeR({ p }) {
  const two = p.n === 2
  const dir = p.reversed ? 'up' : 'down'
  return (
    <svg viewBox="-50 0 330 175" className="circuit">
      <Wire pts={[[50, 74], [50, 30], [92, 30]]} />
      <Res x={110} y={30} label={p.R} />
      <Wire pts={[[128, 30], [200, 30], [200, two ? 53 : 68]]} />
      {two ? (
        <>
          <Diode x={200} y={65} dir={dir} label="D_1" />
          <Wire pts={[[200, 77], [200, 93]]} />
          <Diode x={200} y={105} dir={dir} label="D_2" />
          <Wire pts={[[200, 117], [200, 150], [50, 150], [50, 106]]} />
        </>
      ) : (
        <>
          <Diode x={200} y={80} dir={dir} />
          {/* V_D = anoda – katoda: grot przy anodzie */}
          {p.reversed ? (
            <VArrow x1={226} y1={62} x2={226} y2={98} label="V_D" lx={234} ly={84} />
          ) : (
            <VArrow x1={226} y1={98} x2={226} y2={62} label="V_D" lx={234} ly={84} />
          )}
          <Wire pts={[[200, 92], [200, 150], [50, 150], [50, 106]]} />
        </>
      )}
      <Src x={50} y={90} label={p.E} />
      <Arrow x={160} y={30} dir={p.reversed ? 'left' : 'right'} label="I_D" lx={153} ly={50} />
    </svg>
  )
}

function Rectifier({ p }) {
  return (
    <svg viewBox="-40 0 340 175" className="circuit">
      <Wire pts={[[50, 74], [50, 30], [98, 30]]} />
      <Diode x={110} y={30} dir="right" label="D" lx={110} ly={14} anchor="middle" />
      <Wire pts={[[122, 30], [250, 30]]} />
      <Wire pts={[[190, 30], [190, 72]]} />
      <Res x={190} y={90} v label={p.R} />
      <Wire pts={[[190, 108], [190, 150]]} />
      <Wire pts={[[250, 150], [50, 150], [50, 106]]} />
      <Dot x={190} y={30} />
      <Dot x={190} y={150} />
      <Term x={250} y={30} />
      <Term x={250} y={150} />
      <VArrow x1={262} y1={140} x2={262} y2={40} label="V_wy" lx={272} ly={96} />
      <Src x={50} y={90} ac label={p.E} />
    </svg>
  )
}

function Zener({ p }) {
  return (
    <svg viewBox="-40 0 380 175" className="circuit">
      <Wire pts={[[40, 74], [40, 30], [82, 30]]} />
      <Res x={100} y={30} label={p.R} />
      <Wire pts={[[118, 30], [250, 30]]} />
      <Wire pts={[[170, 30], [170, 78]]} />
      <Diode x={170} y={90} dir="up" kind="zener" label="D_Z" lx={150} anchor="end" />
      <Wire pts={[[170, 102], [170, 150]]} />
      {p.RL ? (
        <>
          <Wire pts={[[250, 30], [250, 72]]} />
          <Res x={250} y={90} v label={p.RL} />
          <Wire pts={[[250, 108], [250, 150]]} />
          <Arrow x={250} y={56} dir="down" label="I_L" />
        </>
      ) : (
        <>
          <Term x={250} y={30} />
          <Term x={250} y={150} />
        </>
      )}
      <Wire pts={[[250, 150], [40, 150], [40, 106]]} />
      <Dot x={170} y={30} />
      <Dot x={170} y={150} />
      <Arrow x={170} y={58} dir="down" label="I_Z" lx={152} anchor="end" />
      <Arrow x={136} y={30} dir="right" label="I" lx={136} ly={50} anchor="middle" />
      <Src x={40} y={90} label={p.E} />
    </svg>
  )
}

function DiodeAC({ p }) {
  return (
    <svg viewBox="0 0 395 190" className="circuit">
      <Wire pts={[[30, 94], [30, 40], [62, 40]]} />
      <Res x={80} y={40} label={p.Rg} />
      <Wire pts={[[98, 40], [136, 40]]} />
      <Cap x={140} y={40} label="C_s = ∞" />
      <Wire pts={[[144, 40], [232, 40]]} />
      <Res x={250} y={40} label={p.RB} />
      <Wire pts={[[268, 40], [310, 40], [310, 94]]} />
      <Wire pts={[[200, 40], [200, 98]]} />
      <Diode x={200} y={110} dir="down" />
      <VArrow x1={182} y1={128} x2={182} y2={92} label="V_D + v_d" lx={168} ly={114} anchor="end" />
      <Wire pts={[[200, 122], [200, 170]]} />
      <Wire pts={[[30, 126], [30, 170], [310, 170], [310, 126]]} />
      <Dot x={200} y={40} />
      <Dot x={200} y={170} />
      <Src x={30} y={110} ac label={p.v} lx={52} ly={140} anchor="start" />
      <Src x={310} y={110} label={p.E} lx={334} anchor="start" />
    </svg>
  )
}

function BjtSwitch({ p }) {
  return (
    <svg viewBox="0 0 300 215" className="circuit">
      <L x={200} y={14} t="+V_CC" anchor="middle" small />
      <Wire pts={[[200, 20], [200, 42]]} />
      <Res x={200} y={60} v label={p.RC} />
      <Wire pts={[[200, 78], [200, 86]]} />
      <BJT x={190} y={120} labels />
      <Wire pts={[[200, 154], [200, 186]]} />
      <Gnd x={200} y={192} />
      <Term x={30} y={120} />
      <L x={30} y={106} t="V_we" anchor="middle" small />
      <Wire pts={[[34, 120], [82, 120]]} />
      <Res x={100} y={120} label={p.RB} />
      <Wire pts={[[118, 120], [160, 120]]} />
      <Arrow x={140} y={120} dir="right" label="I_B" lx={134} ly={140} />
      <Arrow x={200} y={30} dir="down" label="I_C" lx={208} ly={34} />
      <VArrow x1={236} y1={154} x2={236} y2={86} label="V_CE" lx={244} ly={124} />
      {p.beta && <L x={240} y={200} t={p.beta} small />}
    </svg>
  )
}

function BjtCurrentSource({ p }) {
  return (
    <svg viewBox="0 0 300 230" className="circuit">
      <L x={120} y={12} t="+V_CC" anchor="middle" small />
      <Wire pts={[[50, 20], [190, 20]]} />
      <Wire pts={[[50, 20], [50, 42]]} />
      <Res x={50} y={60} v label={p.R1} />
      <Wire pts={[[50, 78], [50, 142]]} />
      <Res x={50} y={160} v label={p.R2} />
      <Wire pts={[[50, 178], [50, 196]]} />
      <Gnd x={50} y={202} />
      <Wire pts={[[50, 110], [150, 110]]} />
      <Dot x={50} y={110} />
      <Wire pts={[[190, 20], [190, 30]]} />
      <Res x={190} y={48} v label="R_obc" />
      <Wire pts={[[190, 66], [190, 76]]} />
      <BJT x={180} y={110} labels />
      <Wire pts={[[190, 144], [190, 154]]} />
      <Res x={190} y={172} v label={p.RE} />
      <Wire pts={[[190, 190], [190, 196]]} />
      <Gnd x={190} y={202} />
      <L x={70} y={104} t="V_B" small />
      <Arrow x={190} y={71} dir="down" label="I_C" lx={182} ly={75} anchor="end" />
    </svg>
  )
}

function BjtCE({ p }) {
  return (
    <svg viewBox="0 0 430 235" className="circuit">
      <L x={300} y={12} t="+V_CC" anchor="middle" small />
      <Wire pts={[[170, 20], [300, 20]]} />
      <Wire pts={[[30, 144], [30, 110], [57, 110]]} />
      <Res x={75} y={110} label={p.Rg} />
      <Wire pts={[[93, 110], [126, 110]]} />
      <Cap x={130} y={110} label="C_1" />
      <Wire pts={[[134, 110], [190, 110]]} />
      <Wire pts={[[170, 20], [170, 37]]} />
      <Res x={170} y={55} v label={p.RB} lx={160} anchor="end" />
      <Wire pts={[[170, 73], [170, 110]]} />
      <Dot x={170} y={110} />
      <BJT x={220} y={110} />
      <Wire pts={[[230, 20], [230, 30]]} />
      <Res x={230} y={48} v label={p.RC} />
      <Wire pts={[[230, 66], [230, 76], [286, 76]]} />
      <Dot x={230} y={76} />
      <Cap x={290} y={76} label="C_2" below />
      <Wire pts={[[294, 76], [340, 76], [340, 112]]} />
      <Res x={340} y={130} v label={p.RL} />
      <Wire pts={[[340, 148], [340, 200]]} />
      <Wire pts={[[230, 144], [230, 200]]} />
      <Wire pts={[[30, 176], [30, 200], [340, 200]]} />
      <Dot x={230} y={200} />
      <Src x={30} y={160} ac label="e_g" lx={52} ly={168} anchor="start" />
      <L x={244} y={160} t={p.beta} small />
      <L x={244} y={178} t={p.VA} small />
    </svg>
  )
}

function MosRD({ p }) {
  return (
    <svg viewBox="0 0 300 215" className="circuit">
      <L x={200} y={14} t={p.VDD ?? '+V_DD'} anchor="middle" small />
      <Wire pts={[[200, 20], [200, 42]]} />
      <Res x={200} y={60} v label={p.RD} />
      <Wire pts={[[200, 78], [200, 86]]} />
      <MOS x={190} y={120} labels />
      <Wire pts={[[200, 154], [200, 186]]} />
      <Wire pts={[[160, 120], [100, 120], [100, 134]]} />
      <Src x={100} y={150} label={p.VG ?? 'V_GS'} lx={78} />
      <Wire pts={[[100, 166], [100, 186], [200, 186]]} />
      <Gnd x={150} y={192} />
      <Arrow x={200} y={30} dir="down" label="I_D" lx={208} ly={34} />
      <VArrow x1={236} y1={154} x2={236} y2={86} label="V_DS" lx={244} ly={124} />
    </svg>
  )
}

function MosBare() {
  return (
    <svg viewBox="0 0 260 190" className="circuit">
      <MOS x={140} y={95} labels />
      <Wire pts={[[150, 61], [150, 30]]} />
      <Wire pts={[[150, 129], [150, 165]]} />
      <Wire pts={[[110, 95], [70, 95]]} />
      <Term x={150} y={28} />
      <Term x={150} y={167} />
      <Term x={68} y={95} />
      <Arrow x={150} y={45} dir="down" label="I_D" lx={158} ly={49} />
      <VArrow x1={72} y1={110} x2={140} y2={165} label="V_GS" lx={78} ly={152} />
      <VArrow x1={196} y1={160} x2={196} y2={34} label="V_DS" lx={204} ly={100} />
    </svg>
  )
}

function BjtBare() {
  return (
    <svg viewBox="0 0 240 180" className="circuit">
      <BJT x={130} y={90} labels />
      <Wire pts={[[140, 56], [140, 26]]} />
      <Wire pts={[[140, 124], [140, 156]]} />
      <Wire pts={[[100, 90], [60, 90]]} />
      <Term x={140} y={24} />
      <Term x={140} y={158} />
      <Term x={58} y={90} />
      <Arrow x={140} y={40} dir="down" label="I_C" lx={148} ly={44} />
      <Arrow x={140} y={142} dir="down" label="I_E" lx={148} ly={146} />
      <Arrow x={80} y={90} dir="right" label="I_B" lx={74} ly={110} />
    </svg>
  )
}

/** Galeria symboli – do teorii. */
export function Symbols({ which }) {
  const items = {
    diode: ['Dioda', <Diode key="d" x={40} y={40} dir="right" />],
    zener: ['Dioda Zenera', <Diode key="z" x={40} y={40} dir="right" kind="zener" />],
    photo: ['Fotodioda', <Diode key="p" x={44} y={46} dir="down" kind="photo" />],
    npn: ['npn', <BJT key="n" x={44} y={40} labels />],
    pnp: ['pnp', <BJT key="p" x={44} y={40} pnp labels />],
    nmos: ['MOS kanał n (wzbog.)', <MOS key="n" x={44} y={40} labels />],
    pmos: ['MOS kanał p (wzbog.)', <MOS key="p" x={44} y={40} p labels />],
    nmosd: ['MOS kanał n (zubaż.)', <MOS key="nd" x={44} y={40} depletion labels />],
  }
  return (
    <div className="symbols">
      {which.map((k) => (
        <figure key={k} className="symbol">
          <svg viewBox="0 -2 90 84" className="circuit">
            {k === 'diode' || k === 'zener' ? (
              <>
                <Wire pts={[[8, 40], [28, 40]]} />
                <Wire pts={[[52, 40], [72, 40]]} />
                <text x={6} y={30} className="c-phase">A</text>
                <text x={66} y={30} className="c-phase">K</text>
              </>
            ) : null}
            {k === 'photo' ? (
              <>
                <Wire pts={[[44, 8], [44, 34]]} />
                <Wire pts={[[44, 58], [44, 80]]} />
                <text x={50} y={16} className="c-phase">A</text>
                <text x={50} y={78} className="c-phase">K</text>
              </>
            ) : null}
            {items[k][1]}
          </svg>
          <figcaption className="small">{items[k][0]}</figcaption>
        </figure>
      ))}
    </div>
  )
}

const MAP = {
  'diode-r': DiodeR,
  rectifier: Rectifier,
  zener: Zener,
  'diode-ac': DiodeAC,
  'bjt-sw': BjtSwitch,
  'bjt-cs': BjtCurrentSource,
  'bjt-ce': BjtCE,
  'mos-rd': MosRD,
  mos: MosBare,
  bjt: BjtBare,
  ...LAB_SCHEM,
}

export default function Schem({ type, p = {} }) {
  const C = MAP[type]
  return C ? <C p={p} /> : null
}
