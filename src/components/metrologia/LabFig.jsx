import { Wire, Dot, Term, Res, Src, Arrow, VArrow, L } from '../elektronika/Draw.jsx'
import { Meter } from '../elektronika/LabSchem.jsx'

// Proste schematy do pytań z laboratorium metrologii (nazwa → rysunek + podpis).

function SeriesRd() {
  return (
    <svg viewBox="0 0 320 150" className="circuit">
      <Term x={30} y={30} />
      <Term x={30} y={125} />
      <Wire pts={[[34, 30], [92, 30]]} />
      <Res x={110} y={30} label="R_d" />
      <Wire pts={[[128, 30], [220, 30], [220, 64]]} />
      <Meter x={220} y={77} t="V" label="R_V" lx={200} anchor="end" />
      <Wire pts={[[220, 90], [220, 125], [34, 125]]} />
      <Arrow x={170} y={30} dir="right" label="I" lx={166} ly={20} />
      <VArrow x1={42} y1={115} x2={42} y2={42} label="U" lx={66} ly={82} />
      <VArrow x1={264} y1={112} x2={264} y2={44} label="U_Vn" lx={266} ly={82} />
    </svg>
  )
}

function Shunt() {
  return (
    <svg viewBox="0 0 320 150" className="circuit">
      <Term x={30} y={40} />
      <Term x={290} y={40} />
      <Wire pts={[[34, 40], [137, 40]]} />
      <Meter x={150} y={40} t="A" label="R_A" lx={150} ly={20} anchor="middle" />
      <Wire pts={[[163, 40], [286, 40]]} />
      <Dot x={85} y={40} />
      <Dot x={215} y={40} />
      <Wire pts={[[85, 40], [85, 110], [132, 110]]} />
      <Res x={150} y={110} label="R_b" ly={135} />
      <Wire pts={[[168, 110], [215, 110], [215, 40]]} />
      <Arrow x={58} y={40} dir="right" label="I_we" lx={48} ly={26} />
      <Arrow x={112} y={40} dir="right" label="I_n" lx={104} ly={26} />
      <Arrow x={85} y={78} dir="down" label="I_b" lx={74} anchor="end" />
    </svg>
  )
}

function AmpCircuit() {
  return (
    <svg viewBox="-20 0 340 165" className="circuit">
      <Wire pts={[[50, 74], [50, 35], [132, 35]]} />
      <Meter x={145} y={35} t="A" label="R_A" lx={145} ly={15} anchor="middle" />
      <Wire pts={[[158, 35], [240, 35], [240, 72]]} />
      <Res x={240} y={90} v label="R" lx={226} anchor="end" />
      <Wire pts={[[240, 108], [240, 145], [50, 145], [50, 106]]} />
      <Src x={50} y={90} label="U" />
      <Arrow x={205} y={35} dir="right" label="I" lx={201} ly={25} />
      <VArrow x1={168} y1={52} x2={122} y2={52} label="U_A" lx={145} ly={80} anchor="middle" />
      <VArrow x1={274} y1={120} x2={274} y2={60} label="U_R" lx={280} ly={94} />
    </svg>
  )
}

// Metoda techniczna: volt = woltomierz bezpośrednio przy odbiorniku (poprawnie mierzone napięcie).
function Tech({ volt }) {
  const vx = volt ? 205 : 95
  return (
    <svg viewBox="0 0 330 160" className="circuit">
      <Term x={30} y={35} />
      <Term x={30} y={140} />
      <L x={12} y={39} t="+" small />
      <L x={12} y={144} t="−" small />
      <Wire pts={[[34, 35], [137, 35]]} />
      <Meter x={150} y={35} t="A" />
      <Wire pts={[[163, 35], [270, 35], [270, 70]]} />
      <Res x={270} y={88} v label="R_x" />
      <Wire pts={[[270, 106], [270, 140], [34, 140]]} />
      <Dot x={vx} y={35} />
      <Dot x={vx} y={140} />
      <Wire pts={[[vx, 35], [vx, 75]]} />
      <Meter x={vx} y={88} t="V" />
      <Wire pts={[[vx, 101], [vx, 140]]} />
      <Arrow x={242} y={35} dir="right" label="I_x" lx={236} ly={24} />
    </svg>
  )
}

const coil = (x, y, n, left) => {
  let d = `M ${x} ${y}`
  for (let i = 0; i < n; i++) d += ` a 7 7 0 0 ${left ? 0 : 1} 0 14`
  return d
}

// Przekładnik: prądowy (ct) – pierwotne szeregowo, mało zwojów; napięciowy – równolegle, wiele zwojów.
function Transformer({ ct }) {
  const [n1, n2] = ct ? [2, 6] : [6, 2]
  const y1 = 90 - n1 * 7
  const y2 = 90 - n2 * 7
  return (
    <svg viewBox="0 0 340 175" className="circuit">
      <path d={coil(140, y1, n1, false)} className="c-wire" />
      <line x1={161} y1={42} x2={161} y2={138} className="c-el" strokeWidth={3} />
      <line x1={168} y1={42} x2={168} y2={138} className="c-el" strokeWidth={3} />
      <path d={coil(190, y2, n2, true)} className="c-wire" />
      {ct ? (
        <>
          <Term x={40} y={25} />
          <Wire pts={[[44, 25], [140, 25], [140, y1]]} />
          <Wire pts={[[140, 90 + n1 * 7], [140, 155], [98, 155]]} />
          <Res x={80} y={155} label="odbiornik" ly={140} />
          <Wire pts={[[62, 155], [44, 155]]} />
          <Term x={40} y={155} />
          <Arrow x={90} y={25} dir="right" label="I_1" lx={84} ly={15} />
          <text x={118} y={80} className="c-phase">P1</text>
          <text x={118} y={112} className="c-phase">P2</text>
        </>
      ) : (
        <>
          <Term x={40} y={25} />
          <Wire pts={[[44, 25], [140, 25], [140, y1]]} />
          <Wire pts={[[140, 90 + n1 * 7], [140, 155], [44, 155]]} />
          <Term x={40} y={155} />
          <VArrow x1={52} y1={145} x2={52} y2={36} label="U_1" lx={84} ly={94} />
        </>
      )}
      <Wire pts={[[190, y2], [190, 25], [280, 25], [280, 77]]} />
      <Meter x={280} y={90} t={ct ? 'A' : 'V'} />
      <Wire pts={[[280, 103], [280, 155], [190, 155], [190, 90 + n2 * 7]]} />
      {ct ? (
        <>
          <Arrow x={238} y={25} dir="right" label="I_2" lx={232} ly={15} />
          <text x={196} y={44} className="c-phase">S1</text>
          <text x={196} y={146} className="c-phase">S2</text>
        </>
      ) : (
        <L x={302} y={95} t="U_2" small />
      )}
      <L x={130} y={ct ? 62 : 94} t="z_1" small anchor="end" />
      <L x={200} y={ct ? 94 : 72} t="z_2" small />
    </svg>
  )
}

const FIGS = {
  rd: [<SeriesRd key="f" />, 'Rezystor dodatkowy włączony szeregowo z woltomierzem'],
  rb: [<Shunt key="f" />, 'Bocznik włączony równolegle do miernika'],
  amp: [<AmpCircuit key="f" />, 'Amperomierz dokłada do obwodu swoją rezystancję'],
  'tech-i': [<Tech key="f" />, 'Układ poprawnie mierzonego prądu (duża rezystancja R_x)'],
  'tech-u': [<Tech key="f" volt />, 'Układ poprawnie mierzonego napięcia (mała rezystancja R_x)'],
  pn: [<Transformer key="f" />, 'Przekładnik napięciowy: uzwojenie pierwotne równolegle'],
  pp: [<Transformer key="f" ct />, 'Przekładnik prądowy: uzwojenie pierwotne szeregowo'],
}

export default function LabFig({ name }) {
  const [svg, cap] = FIGS[name]
  return (
    <figure className="ml-fig">
      {svg}
      <figcaption className="small muted">{cap.replace('R_x', 'Rx')}</figcaption>
    </figure>
  )
}
