'use client';

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import {
  getLocaleFromPath,
  getLocalizedPath,
  switchLocalePath,
  type Locale,
  type RouteKey,
} from '@/lib/routes';
import { getDictionary, type Dictionary } from './index';

interface I18nContextValue {
  locale: Locale;
  t: Dictionary;
  toRoute: (key: RouteKey) => string;
  getSwitchPath: (targetLocale: Locale) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  children,
  initialLocale = 'en',
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const pathname = usePathname() || '/';
  const locale: Locale = pathname ? getLocaleFromPath(pathname) : initialLocale;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('huurbaken_locale', locale);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    return {
      locale,
      t: getDictionary(locale),
      toRoute: (key: RouteKey) => getLocalizedPath(key, locale),
      getSwitchPath: (targetLocale: Locale) =>
        switchLocalePath(pathname, targetLocale),
    };
  }, [locale, pathname]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
