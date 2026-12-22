/** Kropek – maskotka trybu Idioty: kropla wody-hydraulik z kurkiem na głowie i kluczem w ręce (własny projekt). */
export default function Kropek({ size = 110, talking = false }) {
  return (
    <svg className="gnome gnome-bob" viewBox="0 0 120 150" width={size} height={size * 1.25} role="img" aria-label="Kropek, kropla wody hydraulik">
      <ellipse cx="60" cy="144" rx="32" ry="5" fill="rgba(0,0,0,.12)" />
      {/* kurek na głowie */}
      <rect x="56" y="10" width="8" height="20" rx="2" fill="#a87b12" />
      <rect x="38" y="5" width="44" height="9" rx="4.5" fill="#c2410c" />
      <circle cx="60" cy="9.5" r="5.5" fill="#f2c14e" />
      {/* nogi i ręce */}
      <ellipse cx="44" cy="137" rx="14" ry="8" fill="#2f94cc" />
      <ellipse cx="76" cy="137" rx="14" ry="8" fill="#2f94cc" />
      <path d="M28 88 Q10 84 12 66" fill="none" stroke="#5bb5e8" strokeWidth="13" strokeLinecap="round" />
      <path d="M92 88 Q108 96 104 112" fill="none" stroke="#5bb5e8" strokeWidth="13" strokeLinecap="round" />
      {/* ciało-kropla */}
      <path d="M60 22 Q70 38 84 54 Q100 74 98 100 Q94 136 60 136 Q26 136 22 100 Q20 74 36 54 Q50 38 60 22 Z" fill="#5bb5e8" />
      {/* buzia */}
      <ellipse cx="60" cy="68" rx="24" ry="19" fill="#eaf6fd" />
      <g className="gnome-eyes" style={{ transformOrigin: '60px 64px' }}>
        <circle cx="51" cy="64" r="4" fill="#1f2433" />
        <circle cx="69" cy="64" r="4" fill="#1f2433" />
        <circle cx="52.4" cy="62.6" r="1.3" fill="#fff" />
        <circle cx="70.4" cy="62.6" r="1.3" fill="#fff" />
      </g>
      <circle cx="43" cy="73" r="4" fill="#f4a3a3" opacity=".7" />
      <circle cx="77" cy="73" r="4" fill="#f4a3a3" opacity=".7" />
      <path className={talking ? 'gnome-mouth talking' : 'gnome-mouth'} d="M52 74 Q60 86 68 74 Z" fill="#7a2e2e" style={{ transformOrigin: '60px 77px' }} />
      {/* ogrodniczki */}
      <path d="M22 104 Q60 114 98 104 Q93 136 60 136 Q27 136 22 104 Z" fill="#e58a2b" />
      <path d="M36 107 L31 86 M84 107 L89 86" stroke="#e58a2b" strokeWidth="6" strokeLinecap="round" />
      <circle cx="36" cy="108" r="3" fill="#fff4d9" />
      <circle cx="84" cy="108" r="3" fill="#fff4d9" />
      <path d="M50 114 H70 V122 Q60 130 50 122 Z" fill="#c96f16" />
      {/* klucz w ręce */}
      <path d="M12 68 V40" stroke="#6b7684" strokeWidth="5" strokeLinecap="round" />
      <path d="M5 26 V34 Q12 44 19 34 V26" fill="none" stroke="#6b7684" strokeWidth="5" strokeLinecap="round" />
      <circle cx="12" cy="66" r="7" fill="#5bb5e8" />
    </svg>
  )
}
