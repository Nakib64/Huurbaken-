import React from 'react';

interface HuurbakenMarkProps {
  variant?: 'light' | 'dark' | 'cobalt';
  size?: number;
  className?: string;
}

/**
 * Geometric HUURBAKEN house + Coral beacon emblem.
 * Shared across the top navigation bar, floating dock, and footer lockups.
 */
export function HuurbakenMark({
  variant = 'light',
  size = 28,
  className = '',
}: HuurbakenMarkProps) {
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#254EDB';
  const haloOpacity = variant === 'dark' ? 0.22 : variant === 'cobalt' ? 0 : 0.16;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      {haloOpacity > 0 && (
        <circle cx="25.25" cy="7.25" r="5" fill="#E85D3F" fillOpacity={haloOpacity} />
      )}
      <path
        d="M4.5 26.75V13.25L15 5.75L25.5 13.25V26.75H18.25V18H11.75V26.75H4.5Z"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-[stroke] duration-300 ease-out"
      />
      <circle cx="25.25" cy="7.25" r="3.1" fill="#E85D3F" />
    </svg>
  );
}

interface HuurbakenLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Full HUURBAKEN brand lockup pairing the architectural beacon mark with the uppercase wordmark.
 */
export function HuurbakenLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: HuurbakenLogoProps) {
  const textColor = variant === 'dark' ? 'text-on-dark' : 'text-on-surface';
  const iconSize = size === 'sm' ? 23 : 27;
  // Avoid overriding caller-supplied display classes such as `hidden` in Tailwind v4 cascade.
  const hasCustomDisplay = /\b(?:hidden|flex|inline-flex|block|inline-block|grid)\b/.test(
    className,
  );
  const displayClass = hasCustomDisplay ? '' : 'inline-flex';

  return (
    <span className={`${displayClass} items-center gap-2.5 sm:gap-3 ${className}`.trim()}>
      <HuurbakenMark variant={variant} size={iconSize} />
      <span
        className={`font-headline text-title-md sm:text-headline-sm uppercase tracking-widest whitespace-nowrap transition-colors duration-300 ease-out ${textColor}`}
      >
        HUURBAKEN
      </span>
    </span>
  );
}
