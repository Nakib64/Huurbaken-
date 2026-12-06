import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Crisp 1em Material-Symbols-matched inline SVG icons so icons render instantly with zero font-swap flash.
 */
export function AddIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function RemoveIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M5 12h14" />
    </svg>
  );
}

export function ExpandMoreIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ArrowForwardIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SearchIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function CheckIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M5 12.5 9.5 17 19 7" />
    </svg>
  );
}

export function CheckCircleIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 7.47a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.97-1.97a.75.75 0 1 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5-5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function MenuIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/* Luxury Desktop Floating Dock Navigation Icons */
export function NavHomeIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}

export function NavProcessIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <path d="M10.5 7.25h4a2.25 2.25 0 0 1 2.25 2.25v4M13.5 16.75h-4a2.25 2.25 0 0 1-2.25-2.25v-4" />
    </svg>
  );
}

export function NavAboutIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <path d="M4 20h16M6 20V6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v14M14 10h3a1 1 0 0 1 1 1v9" />
      <path d="M9 9h2M9 13h2" />
    </svg>
  );
}

export function NavFaqIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.5-2.4 2-2.4 3.3" />
      <circle cx="12" cy="16.75" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function NavContactIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`.trim()}
    >
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </svg>
  );
}
