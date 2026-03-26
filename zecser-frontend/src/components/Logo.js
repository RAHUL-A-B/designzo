export default function Logo({ size = 'md', theme = 'color' }) {
  const scales = { sm: 0.75, md: 1, lg: 1.5 };
  const s = scales[size] || 1;

  const isWhite = theme === 'white';
  const textColor = isWhite ? '#ffffff' : '#0f172a';
  const subColor = isWhite ? 'rgba(255,255,255,0.65)' : '#64748b';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: `${10 * s}px`, textDecoration: 'none' }}>
      {/* Premium "D" icon mark */}
      <svg
        width={Math.round(40 * s)}
        height={Math.round(40 * s)}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="dz-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="dz-shine" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        {/* Rounded square base */}
        <rect width="48" height="48" rx="12" fill="url(#dz-bg)" />
        {/* Subtle shine overlay */}
        <rect width="48" height="48" rx="12" fill="url(#dz-shine)" />
        {/* Bold "D" letterform with cutout */}
        <path
          d="M15 10h10c7.18 0 13 5.82 13 14s-5.82 14-13 14H15V10z"
          fill="white"
        />
        <path
          d="M21 17h4c3.87 0 7 3.13 7 7s-3.13 7-7 7h-4V17z"
          fill="url(#dz-bg)"
        />
        {/* Small accent dot */}
        <circle cx="17.5" cy="41" r="2" fill="rgba(255,255,255,0.5)" />
      </svg>

      {/* Wordmark */}
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          fontSize: `${Math.round(20 * s)}px`,
          color: textColor,
          letterSpacing: '-0.03em',
        }}>
          Design<span style={{
            background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: isWhite ? 'white' : 'transparent',
            backgroundClip: 'text',
          }}>zo</span>
        </span>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 500,
          fontSize: `${Math.round(8.5 * s)}px`,
          color: subColor,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginTop: `${2 * s}px`,
        }}>
          Digital Agency
        </span>
      </span>
    </span>
  );
}
