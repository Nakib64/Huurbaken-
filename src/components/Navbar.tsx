'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/i18n/I18nProvider';
import { getRouteKeyFromPath, type RouteKey } from '@/lib/routes';
import { HuurbakenLogo } from './HuurbakenLogo';
import { CloseIcon, MenuIcon } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  variant?: 'hero' | 'subpage' | 'minimal';
}

const NAV_ROUTE_KEYS: readonly RouteKey[] = [
  'home',
  'howItWorks',
  'about',
  'faq',
  'contact',
] as const;

export function Navbar({ variant = 'subpage' }: NavbarProps) {
  const { t, toRoute } = useI18n();
  const pathname = usePathname() || '/';
  const activeKey = getRouteKeyFromPath(pathname);
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLabels: Record<RouteKey, string> = {
    home: t.nav.home,
    howItWorks: t.nav.howItWorks,
    about: t.nav.about,
    faq: t.nav.faq,
    contact: t.nav.contact,
    privacy: t.footer.privacyLabel,
  };

  if (variant === 'hero') {
    return (
      <header className="relative z-20 px-6 lg:px-10 pt-6 lg:pt-8">
        <div className="flex items-center justify-between gap-4">
          <Link href={toRoute('home')} aria-label="HUURBAKEN">
            <HuurbakenLogo variant="dark" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ROUTE_KEYS.filter((k) => k !== 'contact').map((key) => {
              const isActive = activeKey === key;
              return (
                <Link
                  key={key}
                  href={toRoute(key)}
                  className={`font-label text-label-lg transition-opacity duration-state-change ${
                    isActive
                      ? 'text-on-dark'
                      : 'text-on-dark/85 hover:text-on-dark'
                  }`}
                >
                  {navLabels[key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="hero" className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={() => scrollTo('#lead-capture')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 font-label text-label-lg text-on-surface hover:bg-surface-stone transition-colors duration-state-change cursor-pointer"
            >
              <span>{t.nav.ctaHome}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-on-dark backdrop-blur-md cursor-pointer"
            >
              {mobileOpen ? (
                <CloseIcon className="text-title-lg" />
              ) : (
                <MenuIcon className="text-title-lg" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-4 rounded-xl border border-white/15 bg-black/80 backdrop-blur-xl p-5 flex flex-col gap-4 text-on-dark">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_ROUTE_KEYS.map((key) => (
                <Link
                  key={key}
                  href={toRoute(key)}
                  onClick={() => setMobileOpen(false)}
                  className="font-label text-label-lg py-1 text-on-dark hover:text-on-dark-muted"
                >
                  {navLabels[key]}
                </Link>
              ))}
            </nav>
            <div className="flex items-center justify-between border-t border-white/15 pt-4">
              <LanguageSwitcher variant="hero" />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  scrollTo('#lead-capture');
                }}
                className="rounded-full bg-surface px-5 py-2 font-label text-label-md text-on-surface cursor-pointer"
              >
                {t.nav.ctaHome}
              </button>
            </div>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline-subtle">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12 py-4 flex items-center justify-between gap-6">
        <Link href={toRoute('home')} aria-label="HUURBAKEN">
          <HuurbakenLogo variant="light" size="sm" />
        </Link>

        {variant !== 'minimal' && (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ROUTE_KEYS.map((key) => {
              const isActive = activeKey === key;
              return (
                <Link
                  key={key}
                  href={toRoute(key)}
                  className={`font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'text-on-surface'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {navLabels[key]}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="light" className="hidden sm:inline-flex" />

          <Link
            href={toRoute('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-on-surface px-5 py-2.5 font-label text-label-lg text-on-dark hover:bg-primary transition-colors duration-state-change whitespace-nowrap"
          >
            {t.nav.ctaSubpage}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-subtle bg-surface text-on-surface cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="text-title-lg" />
            ) : (
              <MenuIcon className="text-title-lg" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-outline-subtle bg-surface px-6 py-5 flex flex-col gap-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ROUTE_KEYS.map((key) => {
              const isActive = activeKey === key;
              return (
                <Link
                  key={key}
                  href={toRoute(key)}
                  onClick={() => setMobileOpen(false)}
                  className={`font-label text-label-lg py-1 ${
                    isActive ? 'text-on-surface' : 'text-on-surface-muted'
                  }`}
                >
                  {navLabels[key]}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center justify-between border-t border-outline-subtle pt-4">
            <LanguageSwitcher variant="light" />
            <Link
              href={toRoute('contact')}
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-on-surface px-5 py-2.5 font-label text-label-md text-on-dark hover:bg-primary"
            >
              {t.nav.ctaSubpage}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
