'use client';

import React from 'react';
import { Link, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { useI18n } from '@/i18n/useI18n';

interface LanguageSwitcherProps {
  variant?: 'hero' | 'light';
  className?: string;
}

export function LanguageSwitcher({
  variant = 'light',
  className = '',
}: LanguageSwitcherProps) {
  const { locale, t, pathname } = useI18n();
  const router = useRouter();

  const containerStyle =
    variant === 'hero'
      ? 'border border-white/25 bg-black/35 backdrop-blur-md'
      : 'border border-outline-subtle bg-surface-stone';

  // Automatically switch to a compact pill selector when scaling beyond 4 languages
  if (routing.locales.length > 4) {
    return (
      <label className={`inline-flex items-center ${className}`.trim()}>
        <span className="sr-only">{t.nav.languageLabel}</span>
        <select
          aria-label={t.nav.languageLabel}
          value={locale}
          onChange={(e) => {
            router.replace(pathname, { locale: e.target.value as Locale });
          }}
          className={`rounded-full px-3 py-1.5 font-label text-label-md uppercase cursor-pointer focus:outline-none ${
            variant === 'hero'
              ? 'border border-white/25 bg-black/50 text-on-dark'
              : 'border border-outline-subtle bg-surface-stone text-on-surface'
          }`}
        >
          {routing.locales.map((target) => (
            <option key={target} value={target} className="bg-surface text-on-surface">
              {target.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
    );
  }

  const hasCustomDisplay = /\b(?:hidden|flex|inline-flex|block|inline-block|grid)\b/.test(
    className,
  );
  const displayClass = hasCustomDisplay ? '' : 'inline-flex';

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`${displayClass} items-center rounded-full p-0.5 ${containerStyle} ${className}`.trim()}
    >
      {routing.locales.map((target) => {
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
            href={pathname}
            locale={target}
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
