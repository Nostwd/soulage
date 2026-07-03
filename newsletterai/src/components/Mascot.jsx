/**
 * Soulage — mascotte officielle.
 * Personnage récurrent : un blob jaune, flat & mat, contour noir affirmé.
 * Dessiné à la main (SVG) pour rester net à toutes les tailles et pouvoir
 * réagir via la prop `mood`.
 *
 *   <Mascot mood="happy" className="w-16 h-16" />
 *
 * mood : 'happy' (défaut) | 'wave' | 'think' | 'wow'
 */
export default function Mascot({ mood = 'happy', className = 'w-16 h-16', title = 'Soulage' }) {
  const INK = '#202020'
  const YELLOW = '#F6C324'
  const SHADE = '#E0A91C'   // ombre mate (flat)
  const LIGHT = '#FBD45E'   // touche claire mate (flat)
  const BLUSH = 'rgba(232,90,60,0.25)'

  // Visage selon l'humeur
  const Face = () => {
    switch (mood) {
      case 'wow':
        return (
          <>
            {/* yeux écarquillés */}
            <circle cx="82" cy="98" r="9" fill={INK} />
            <circle cx="120" cy="98" r="9" fill={INK} />
            <circle cx="85" cy="95" r="2.6" fill="#fff" />
            <circle cx="123" cy="95" r="2.6" fill="#fff" />
            {/* bouche grande ouverte (ohh) */}
            <ellipse cx="101" cy="128" rx="13" ry="15" fill={INK} />
            <ellipse cx="101" cy="134" rx="7" ry="6" fill={BLUSH} />
          </>
        )
      case 'think':
        return (
          <>
            {/* yeux levés */}
            <circle cx="82" cy="94" r="7.5" fill={INK} />
            <circle cx="118" cy="94" r="7.5" fill={INK} />
            {/* petite bouche pincée de côté */}
            <path d="M90 126 q12 -7 24 1" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* points de réflexion */}
            <circle cx="150" cy="70" r="4" fill={INK} opacity="0.55" />
            <circle cx="163" cy="58" r="6" fill={INK} opacity="0.8" />
          </>
        )
      case 'wave':
      case 'happy':
      default:
        return (
          <>
            {/* yeux ronds */}
            <circle cx="82" cy="100" r="8" fill={INK} />
            <circle cx="120" cy="100" r="8" fill={INK} />
            <circle cx="85" cy="97" r="2.4" fill="#fff" />
            <circle cx="123" cy="97" r="2.4" fill="#fff" />
            {/* sourire ouvert */}
            <path d="M84 122 Q101 150 118 122 Q101 134 84 122 Z" fill={INK} />
            {/* joues */}
            <ellipse cx="66" cy="120" rx="8" ry="5" fill={BLUSH} />
            <ellipse cx="136" cy="120" rx="8" ry="5" fill={BLUSH} />
          </>
        )
    }
  }

  return (
    <svg viewBox="0 0 200 210" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <title>{title}</title>

      {/* corps */}
      <path
        d="M100 14
           C142 14 178 44 182 92
           C185 130 168 172 122 184
           C90 193 42 187 22 150
           C6 120 12 60 46 34
           C62 21 80 14 100 14 Z"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="6.5"
        strokeLinejoin="round"
      />

      {/* ombrage mat (flat) bas-droite */}
      <path
        d="M182 92 C185 130 168 172 122 184 C108 187 92 188 78 185
           C120 176 150 150 158 110 C162 92 160 70 150 54
           C170 64 180 76 182 92 Z"
        fill={SHADE}
        opacity="0.55"
      />

      {/* touche claire mate (flat) haut-gauche */}
      <path
        d="M46 34 C62 21 80 14 100 14 C78 20 58 34 46 56
           C38 70 36 84 40 96 C26 80 30 52 46 34 Z"
        fill={LIGHT}
        opacity="0.7"
      />

      <Face />
    </svg>
  )
}
