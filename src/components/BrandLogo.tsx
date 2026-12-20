interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const strokeColor = variant === 'dark' ? '#EEC068' : '#785602';
  const fillColor = variant === 'dark' ? '#EEC068' : '#785602';
  const accentFill = variant === 'dark' ? '#1C1B18' : '#FCF9F4';
  const dims = size === 'sm' ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-9 h-9 sm:w-10 sm:h-10';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dims} shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Outer hairline diamond-arch frame */}
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="20"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeOpacity="0.45"
      />
      {/* Classical Mughal-inspired pointed arch */}
      <path
        d="M12 34V22C12 16 17 11.5 22 8.5C27 11.5 32 16 32 22V34"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base plinth line */}
      <path
        d="M9.5 34H34.5"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Crown crystal diamond at arch apex */}
      <path
        d="M22 12.8L24.2 15.6L22 18.4L19.8 15.6L22 12.8Z"
        fill={fillColor}
      />
      {/* Subtle geometric inner monogram pillars */}
      <path
        d="M17.5 22.5V29.5M26.5 22.5V29.5M17.5 29.5H26.5"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="22" cy="24.5" r="1.6" fill={accentFill} stroke={strokeColor} strokeWidth="1.2" />
    </svg>
  );
}
