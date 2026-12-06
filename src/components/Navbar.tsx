'use client';

import React, { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { RouteKey } from '@/i18n/routing';
import { useI18n } from '@/i18n/useI18n';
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
  const { t, activeRouteKey, toPathname } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const threshold = variant === 'hero' ? 48 : 20;
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  const navLabels: Record<RouteKey, string> = {
    home: t.nav.home,
    howItWorks: t.nav.howItWorks,
    about: t.nav.about,
    faq: t.nav.faq,
    contact: t.nav.contact,
    privacy: t.footer.privacyLabel,
  };

  if (variant === 'hero') {
    const isFloatingLight = scrolled;

    return (
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isFloatingLight
            ? 'bg-surface/90 backdrop-blur-xl border-b border-outline-subtle shadow-[0_8px_30px_rgba(20,22,21,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isFloatingLight
              ? 'max-w-[1280px] px-6 lg:px-12 py-3.5'
              : 'max-w-[1448px] px-10 lg:px-16 pt-10 lg:pt-14 pb-3'
          }`}
        >
          <Link href="/" aria-label="HUURBAKEN">
            <HuurbakenLogo
              variant={isFloatingLight ? 'light' : 'dark'}
              size={isFloatingLight ? 'sm' : 'md'}
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ROUTE_KEYS.filter((k) => k !== 'contact').map(
              (key) => {
                const isActive = activeRouteKey === key;
                const linkClass = isFloatingLight
                  ? isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-muted hover:text-on-surface'
                  : isActive
                    ? 'text-on-dark'
                    : 'text-on-dark/85 hover:text-on-dark';

                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    className={`font-label text-label-lg transition-colors duration-300 ${linkClass}`}
                  >
                    {navLabels[key]}
                  </Link>
                );
              },
            )}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher
              variant={isFloatingLight ? 'light' : 'hero'}
              className="hidden sm:inline-flex"
            />

            <button
              type="button"
              onClick={() => scrollTo('#lead-capture')}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isFloatingLight
                  ? 'bg-on-surface text-on-dark hover:bg-primary'
                  : 'bg-surface text-on-surface hover:bg-surface-stone'
              }`}
            >
              <span>{t.nav.ctaHome}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 cursor-pointer ${
                isFloatingLight
                  ? 'border-outline-subtle bg-surface text-on-surface'
                  : 'border-white/25 bg-black/35 text-on-dark backdrop-blur-md'
              }`}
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
          <div
            className={`md:hidden mx-4 mb-4 rounded-xl border p-5 flex flex-col gap-4 transition-all duration-300 ${
              isFloatingLight
                ? 'border-outline-subtle bg-surface/95 backdrop-blur-xl text-on-surface shadow-lg'
                : 'border-white/15 bg-black/85 backdrop-blur-xl text-on-dark'
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_ROUTE_KEYS.map((key) => {
                const isActive = activeRouteKey === key;
                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    onClick={() => setMobileOpen(false)}
                    className={`font-label text-label-lg py-1 transition-colors duration-state-change ${
                      isFloatingLight
                        ? isActive
                          ? 'text-on-surface'
                          : 'text-on-surface-muted'
                        : 'text-on-dark hover:text-on-dark-muted'
                    }`}
                  >
                    {navLabels[key]}
                  </Link>
                );
              })}
            </nav>
            <div
              className={`flex items-center justify-between border-t pt-4 ${
                isFloatingLight ? 'border-outline-subtle' : 'border-white/15'
              }`}
            >
              <LanguageSwitcher variant={isFloatingLight ? 'light' : 'hero'} />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  scrollTo('#lead-capture');
                }}
                className={`rounded-full px-5 py-2 font-label text-label-md cursor-pointer ${
                  isFloatingLight
                    ? 'bg-on-surface text-on-dark hover:bg-primary'
                    : 'bg-surface text-on-surface'
                }`}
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
    <header
      className={`sticky top-0 z-50 border-b border-outline-subtle transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled
          ? 'bg-surface/88 backdrop-blur-xl shadow-[0_8px_28px_rgba(20,22,21,0.06)]'
          : 'bg-surface/95 backdrop-blur-md shadow-none'
      }`}
    >
      <div
        className={`mx-auto max-w-[1280px] px-6 lg:px-12 flex items-center justify-between gap-6 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled ? 'py-3' : 'py-4'
        }`}
      >
        <Link href="/" aria-label="HUURBAKEN">
          <HuurbakenLogo variant="light" size="sm" />
        </Link>

        {variant !== 'minimal' && (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ROUTE_KEYS.map((key) => {
              const isActive = activeRouteKey === key;
              return (
                <Link
                  key={key}
                  href={toPathname(key)}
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
            href="/contact"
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
        <div className="md:hidden border-t border-outline-subtle bg-surface/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ROUTE_KEYS.map((key) => {
              const isActive = activeRouteKey === key;
              return (
                <Link
                  key={key}
                  href={toPathname(key)}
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
              href="/contact"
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
