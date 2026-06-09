interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  light?: boolean;
}

export default function Logo({ className = '', size = 'md', light = false }: LogoProps) {
  const sizes = {
    sm: { width: 140, height: 40 },
    md: { width: 180, height: 50 },
    lg: { width: 240, height: 65 },
    xl: { width: 320, height: 85 },
  };

  const { width, height } = sizes[size];
  const textColor = light ? '#F5F0E8' : '#0F2318';
  const accentColor = '#D4822A';

  return (
    <svg
      viewBox="0 0 320 85"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kitchen Fingers logo"
    >
      {/* "KITCHEN" text */}
      <text
        x="160"
        y="38"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontWeight="700"
        fontSize="36"
        letterSpacing="6"
        fill={textColor}
      >
        KITCHEN
      </text>

      {/* "FINGERS" text */}
      <text
        x="160"
        y="68"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontWeight="400"
        fontSize="24"
        letterSpacing="10"
        fill={textColor}
      >
        FINGERS
      </text>

      {/* Flame accent above the 'I' in KITCHEN */}
      <g transform="translate(133, 6)">
        <path
          d="M3 14 C3 14, 0 9, 2 5 C3 2, 4 0, 5 0 C6 0, 7 2, 8 5 C10 9, 7 14, 7 14 C7 14, 9 10, 8 7 C7 5, 8 3, 5 0"
          fill={accentColor}
          opacity="0.9"
        />
        <path
          d="M4 14 C4 14, 2 11, 3.5 8 C4 6, 5 5, 5 5 C5 5, 6 6, 6.5 8 C7 11, 6 14, 6 14"
          fill="#e8a44d"
          opacity="0.8"
        />
      </g>

      {/* Decorative line left */}
      <line x1="30" y1="44" x2="90" y2="44" stroke={accentColor} strokeWidth="0.75" opacity="0.6" />
      {/* Decorative line right */}
      <line x1="230" y1="44" x2="290" y2="44" stroke={accentColor} strokeWidth="0.75" opacity="0.6" />

      {/* Small diamond accents */}
      <polygon points="93,44 95,42 97,44 95,46" fill={accentColor} opacity="0.7" />
      <polygon points="223,44 225,42 227,44 225,46" fill={accentColor} opacity="0.7" />

      {/* Tagline */}
      <text
        x="160"
        y="82"
        textAnchor="middle"
        fontFamily="'DM Sans', sans-serif"
        fontWeight="400"
        fontSize="7"
        letterSpacing="3"
        fill={accentColor}
        opacity="0.8"
      >
        BARNAWA • KADUNA
      </text>
    </svg>
  );
}
