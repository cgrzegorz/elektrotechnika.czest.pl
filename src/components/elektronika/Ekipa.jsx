import Kropek from './Kropek.jsx'

// Ekipa z Wanny – maskotki trybu Idioty (własny projekt): Kropek (kropla), Pianka (chmurka piany), Bulgot (ośmiorniczka).

const Face = ({ x, y }) => (
  <g>
    <circle cx={x - 11} cy={y} r="4.5" fill="#1f2433" />
    <circle cx={x + 11} cy={y} r="4.5" fill="#1f2433" />
    <circle cx={x - 9.5} cy={y - 1.6} r="1.5" fill="#fff" />
    <circle cx={x + 12.5} cy={y - 1.6} r="1.5" fill="#fff" />
    <circle cx={x - 20} cy={y + 9} r="5" fill="#f28b9b" opacity=".6" />
    <circle cx={x + 20} cy={y + 9} r="5" fill="#f28b9b" opacity=".6" />
    <path d={`M${x - 8} ${y + 8} Q${x} ${y + 20} ${x + 8} ${y + 8} Z`} fill="#7a2e2e" />
  </g>
)

const Pianka = () => (
  <g fill="#fbd3e3">
    <circle cx="105" cy="118" r="28" /><circle cx="142" cy="92" r="32" /><circle cx="180" cy="116" r="29" />
    <circle cx="122" cy="142" r="30" /><circle cx="162" cy="142" r="30" /><circle cx="142" cy="120" r="34" />
    {/* gumowy czepek */}
    <path d="M112 82 Q116 48 142 48 Q168 48 172 82 Q142 72 112 82 Z" fill="#7c5cd6" />
    <circle cx="130" cy="64" r="4" fill="#f2c14e" /><circle cx="152" cy="60" r="4" fill="#f2c14e" />
    <Face x={142} y={108} />
  </g>
)

const Bulgot = () => (
  <g>
    <path d="M372 150 Q352 142 354 118 M452 150 Q474 138 468 104" fill="none" stroke="#3fae8c" strokeWidth="14" strokeLinecap="round" />
    <path d="M370 170 V104 Q370 60 412 60 Q454 60 454 104 V170 Z" fill="#53c6a2" />
    <circle cx="388" cy="78" r="5" fill="#8fe0c6" /><circle cx="434" cy="74" r="6" fill="#8fe0c6" /><circle cx="418" cy="66" r="3" fill="#8fe0c6" />
    {/* maska do nurkowania na czole */}
    <path d="M371 90 Q412 76 453 90" fill="none" stroke="#1f2433" strokeWidth="4" />
    <rect x="392" y="72" width="40" height="18" rx="9" fill="#cdeafa" stroke="#e58a2b" strokeWidth="4" />
    <Face x={412} y={108} />
  </g>
)

export default function Ekipa() {
  return (
    <figure className="ekipa">
      <svg viewBox="0 0 560 250" role="img" aria-label="Pianka, Kropek i Bulgot siedzą razem w wannie z pianą">
        <rect width="560" height="250" rx="18" fill="#fff0d4" />
        <g fill="none" stroke="#f3dcb0" strokeWidth="2">
          <path d="M0 50 H560 M0 100 H560 M0 150 H560 M70 0 V200 M140 0 V200 M210 0 V200 M280 0 V200 M350 0 V200 M420 0 V200 M490 0 V200" />
        </g>
        <Pianka />
        <g transform="translate(212 22)"><Kropek size={128} /></g>
        <Bulgot />
        {/* wanna, kran i piana */}
        <path d="M60 162 H500 Q498 232 440 234 H120 Q62 232 60 162 Z" fill="#fff" stroke="#c4ced8" strokeWidth="3" />
        <rect x="48" y="154" width="464" height="15" rx="7.5" fill="#fff" stroke="#c4ced8" strokeWidth="3" />
        <path d="M530 160 V112 Q530 98 516 98 H498 V110" fill="none" stroke="#8b97a6" strokeWidth="10" strokeLinecap="round" />
        <path d="M498 122 Q504 131 498 136 Q492 131 498 122 Z" fill="#5bb5e8" />
        <g fill="#eaf6fd" stroke="#b9dff3" strokeWidth="2">
          <circle cx="84" cy="156" r="13" /><circle cx="106" cy="160" r="10" /><circle cx="216" cy="158" r="12" /><circle cx="236" cy="162" r="9" />
          <circle cx="334" cy="160" r="11" /><circle cx="352" cy="156" r="13" /><circle cx="482" cy="158" r="12" />
          <circle cx="40" cy="60" r="9" /><circle cx="310" cy="26" r="7" /><circle cx="500" cy="48" r="11" /><circle cx="222" cy="40" r="6" />
        </g>
        <g className="water-t" textAnchor="middle">
          <text x="142" y="206">Pianka</text><text x="280" y="206">Kropek</text><text x="412" y="206">Bulgot</text>
        </g>
      </svg>
      <figcaption>Ekipa z Wanny mówi: <b>prąd to woda, reszta to rury!</b></figcaption>
    </figure>
  )
}
