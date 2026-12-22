export default function Logo({ size = 44, showText = true, light = true }) {
  const textColor = light ? '#f5e6cc' : '#1a0a00';
  const accentColor = '#c8872a';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

      {/* ── ICÔNE SVG ── */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Fond carré arrondi dégradé */}
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#c8872a" />
            <stop offset="100%" stopColor="#e09a35" />
          </linearGradient>
          <linearGradient id="steamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="white" stopOpacity="0.9" />
            <stop offset="100%" stopColor="white" stopOpacity="0"   />
          </linearGradient>
        </defs>

        {/* Fond */}
        <rect width="44" height="44" rx="12" fill="url(#logoGrad)" />

        {/* Ombre intérieure subtile */}
        <rect width="44" height="44" rx="12" fill="black" fillOpacity="0.06" />

        {/* Corps de la tasse */}
        <path
          d="M12 20 C12 18.9 12.9 18 14 18 L28 18 C29.1 18 30 18.9 30 20 L29 30 C29 31.1 28.1 32 27 32 L15 32 C13.9 32 13 31.1 13 30 Z"
          fill="white"
          fillOpacity="0.95"
        />

        {/* Café à l'intérieur */}
        <path
          d="M13.5 23 L28.5 23 L27.8 30 C27.8 30.9 27.0 31.6 26.1 31.6 L15.9 31.6 C15.0 31.6 14.2 30.9 14.2 30 Z"
          fill="#6b3310"
          fillOpacity="0.85"
        />

        {/* Mousse / reflet */}
        <ellipse cx="21" cy="23.5" rx="6" ry="1.5" fill="white" fillOpacity="0.5" />

        {/* Anse de la tasse */}
        <path
          d="M30 21 C33 21 35 22.5 35 24.5 C35 26.5 33 28 30 28"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          strokeOpacity="0.9"
        />

        {/* Soucoupe */}
        <ellipse cx="21" cy="33" rx="10" ry="1.8" fill="white" fillOpacity="0.6" />

        {/* Vapeur 1 */}
        <path
          d="M17 16 C17 14.5 18.5 14 18.5 12.5 C18.5 11 17 10.5 17 9"
          stroke="url(#steamGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Vapeur 2 */}
        <path
          d="M21 15 C21 13.5 22.5 13 22.5 11.5 C22.5 10 21 9.5 21 8"
          stroke="url(#steamGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Vapeur 3 */}
        <path
          d="M25 16 C25 14.5 26.5 14 26.5 12.5 C26.5 11 25 10.5 25 9"
          stroke="url(#steamGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* ── TEXTE ── */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{
            fontSize: '19px',
            fontWeight: 900,
            color: textColor,
            letterSpacing: '-0.4px',
            fontFamily: "'Segoe UI', system-ui, sans-serif",
          }}>
            CAFÉ
          </span>
          <span style={{
            fontSize: '13px',
            fontWeight: 700,
            color: accentColor,
            letterSpacing: '3.5px',
            textTransform: 'uppercase',
            marginTop: '1px',
            fontFamily: "'Segoe UI', system-ui, sans-serif",
          }}>
            SHOP
          </span>
        </div>
      )}

    </div>
  );
}
