'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import type { Locale } from '@/lib/routes';

interface LanguageSwitcherProps {
  variant?: 'hero' | 'light';
  className?: string;
}

const LOCALES: readonly Locale[] = ['en', 'nl'] as const;

export function LanguageSwitcher({
  variant = 'light',
  className = '',
}: LanguageSwitcherProps) {
  const { locale, t, getSwitchPath } = useI18n();

  const containerStyle =
    variant === 'hero'
      ? 'border border-white/25 bg-black/35 backdrop-blur-md'
      : 'border border-outline-subtle bg-surface-stone';

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full p-0.5 ${containerStyle} ${className}`.trim()}
    >
      {LOCALES.map((target) => {
        const isActive = locale === target;
        const activeClasses =
          variant === 'hero'
            ? 'bg-surface text-on-surface'
            : 'bg-on-surface text-on-dark';
        const inactiveClasses =
          variant === 'hero'
            ? 'text-on-dark/80 hover:text-on-dark'
            : 'text-on-surface-muted hover:text-on-surface';

        return (
          <Link
            key={target}
            href={getSwitchPath(target)}
            hrefLang={target}
            aria-current={isActive ? 'true' : undefined}
            className={`rounded-full px-2.5 py-1 font-label text-label-md uppercase transition-colors duration-state-change ${
              isActive ? activeClasses : inactiveClasses
            }`}
          >
            {target.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
