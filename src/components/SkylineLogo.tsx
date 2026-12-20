interface SkylineLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Friendly, rounded geometric mark faithful to the Skyline Home Ltd emblem:
 * soft skyline towers rising above a cozy pitched roofline, four-pane window, and golden arc.
 */
export function SkylineLogo({ variant = 'light', className = 'w-8 h-8' }: SkylineLogoProps) {
  const navyColor = variant === 'dark' ? '#F8F7F4' : '#0D1526';
  const goldColor = variant === 'dark' ? '#E2B96D' : '#C28D38';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle warm sky backdrop disc */}
      <circle
        cx="32"
        cy="34"
        r="24"
        fill={variant === 'dark' ? '#1A2948' : '#F6EEDC'}
      />

      {/* Framing golden horizon arc */}
      <path
        d="M12 39C12 27.954 20.954 19 32 19C43.046 19 52 27.954 52 39"
        stroke={goldColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Left cozy rounded tower */}
      <rect x="20.5" y="22.5" width="6.5" height="16" rx="2.5" fill={navyColor} />
      <circle cx="23.8" cy="26.5" r="1" fill={goldColor} />
      <circle cx="23.8" cy="30.5" r="1" fill={goldColor} />

      {/* Center primary rounded tower */}
      <rect x="28.2" y="12.5" width="8.2" height="23.5" rx="3" fill={navyColor} />
      <circle cx="32.3" cy="17" r="1.2" fill={goldColor} />
      <circle cx="32.3" cy="21.5" r="1.2" fill={goldColor} />
      <circle cx="32.3" cy="26" r="1.2" fill={goldColor} />

      {/* Right warm gold rounded tower */}
      <rect x="37.8" y="20" width="6.5" height="18.5" rx="2.5" fill={goldColor} />
      <circle cx="41" cy="24.5" r="1" fill="#FFFBF4" />
      <circle cx="41" cy="28.5" r="1" fill="#FFFBF4" />

      {/* Cozy pitched roofline */}
      <path
        d="M11 46.5L32 33L53 46.5"
        stroke={navyColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 46.5L32 37.5L46 46.5"
        stroke={goldColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cute rounded 4-pane attic window */}
      <rect x="28.2" y="42.5" width="3.3" height="3.3" fill={goldColor} rx="1" />
      <rect x="32.5" y="42.5" width="3.3" height="3.3" fill={goldColor} rx="1" />
      <rect x="28.2" y="46.8" width="3.3" height="3.3" fill={navyColor} rx="1" />
      <rect x="32.5" y="46.8" width="3.3" height="3.3" fill={navyColor} rx="1" />
    </svg>
  );
}
