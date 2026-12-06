import React from 'react';

interface HuurbakenLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Exact geometric SVG house + coral circle mark paired with the HUURBAKEN Plus Jakarta Sans wordmark.
 */
export function HuurbakenLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: HuurbakenLogoProps) {
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#254EDB';
  const textColor = variant === 'dark' ? 'text-on-dark' : 'text-on-surface';
  const iconSize = size === 'sm' ? 24 : 26;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 24V7L14 3L24 7V24H17V15H11V24H4Z"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
          className="transition-[stroke] duration-300 ease-out"
        />
        <circle cx="20.5" cy="9.5" r="3" fill="#E85D3F" />
      </svg>
      <span
        className={`font-headline text-title-md sm:text-headline-sm uppercase tracking-widest transition-colors duration-300 ease-out ${textColor}`}
      >
        HUURBAKEN
      </span>
    </span>
  );
}
