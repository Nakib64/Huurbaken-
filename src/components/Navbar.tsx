'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Link, useRouter } from '@/i18n/navigation';
import { routing, type Locale, type RouteKey } from '@/i18n/routing';
import { useI18n } from '@/i18n/useI18n';
import { HuurbakenLogo } from './HuurbakenLogo';
import {
  ArrowForwardIcon,
  CloseIcon,
  MenuIcon,
  NavAboutIcon,
  NavContactIcon,
  NavFaqIcon,
  NavHomeIcon,
  NavProcessIcon,
} from './Icons';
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

// In the docked right rail, the top Brand Mark serves as the single Home destination
const DOCK_SECONDARY_ROUTES: readonly RouteKey[] = [
  'howItWorks',
  'about',
  'faq',
  'contact',
] as const;

function getRouteIcon(key: RouteKey) {
  switch (key) {
    case 'home':
      return <NavHomeIcon className="text-[22px]" />;
    case 'howItWorks':
      return <NavProcessIcon className="text-[22px]" />;
    case 'about':
      return <NavAboutIcon className="text-[22px]" />;
    case 'faq':
      return <NavFaqIcon className="text-[22px]" />;
    case 'contact':
    case 'privacy':
      return <NavContactIcon className="text-[22px]" />;
  }
}

export function Navbar({ variant = 'subpage' }: NavbarProps) {
  const { locale, pathname, t, activeRouteKey, toPathname } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDesktopDocked, setIsDesktopDocked] = useState(false);

  const topBarRef = useRef<HTMLDivElement>(null);
  const rightDockRef = useRef<HTMLElement>(null);
  const hasMountedRef = useRef(false);

  const navLabels: Record<RouteKey, string> = {
    home: t.nav.home,
    howItWorks: t.nav.howItWorks,
    about: t.nav.about,
    faq: t.nav.faq,
    contact: t.nav.contact,
    privacy: t.footer.privacyLabel,
  };

  useEffect(() => {
    const mobileThreshold = variant === 'hero' ? 48 : 20;
    const dockEnterThreshold = 120;
    const dockExitThreshold = 56;

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > mobileThreshold);
      setIsDesktopDocked((prev) => {
        if (!prev && y > dockEnterThreshold) return true;
        if (prev && y < dockExitThreshold) return false;
        return prev;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [variant]);

  // GSAP delayed, silky curved bend-to-right-column transition on desktop (>= 1024px)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const topEl = topBarRef.current;
      const dockEl = rightDockRef.current;
      if (!topEl || !dockEl) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        if (isDesktopDocked) {
          gsap.set(topEl, { autoAlpha: 0, pointerEvents: 'none' });
          gsap.set(dockEl, {
            autoAlpha: 1,
            pointerEvents: 'auto',
            x: 0,
            y: 0,
            rotation: 0,
            skewY: 0,
            scaleX: 1,
            scaleY: 1,
          });
        } else {
          gsap.set(topEl, {
            autoAlpha: 1,
            pointerEvents: 'auto',
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
          });
          gsap.set(dockEl, { autoAlpha: 0, pointerEvents: 'none' });
        }
        return;
      }

      gsap.killTweensOf([topEl, dockEl]);
      const dockItems = dockEl.querySelectorAll('[data-dock-item]');
      gsap.killTweensOf(dockItems);

      if (reduced) {
        gsap.to(topEl, {
          autoAlpha: isDesktopDocked ? 0 : 1,
          duration: 0.2,
          onStart: () => {
            if (!isDesktopDocked) topEl.style.pointerEvents = 'auto';
          },
          onComplete: () => {
            if (isDesktopDocked) topEl.style.pointerEvents = 'none';
          },
        });
        gsap.to(dockEl, {
          autoAlpha: isDesktopDocked ? 1 : 0,
          duration: 0.2,
          onStart: () => {
            if (isDesktopDocked) dockEl.style.pointerEvents = 'auto';
          },
          onComplete: () => {
            if (!isDesktopDocked) dockEl.style.pointerEvents = 'none';
          },
        });
        return;
      }

      const tl = gsap.timeline();

      if (isDesktopDocked) {
        // 1) Intentional gentle delay + unhurried rightward curve fade on horizontal bar
        tl.to(topEl, {
          x: 130,
          y: 26,
          scaleX: 0.76,
          scaleY: 0.9,
          autoAlpha: 0,
          delay: 0.08,
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: () => {
            topEl.style.pointerEvents = 'none';
          },
        });

        // 2) Liquid waterdrop column glides along a slow, curved diagonal bend into right edge
        tl.fromTo(
          dockEl,
          {
            x: -210,
            y: -210,
            rotation: -14,
            skewY: 6,
            scaleX: 1.5,
            scaleY: 0.68,
            autoAlpha: 0,
          },
          {
            keyframes: [
              {
                x: -54,
                y: -66,
                rotation: 4,
                skewY: -2,
                scaleX: 1.07,
                scaleY: 0.95,
                autoAlpha: 0.92,
                duration: 0.45,
                ease: 'power2.out',
              },
              {
                x: 0,
                y: 0,
                rotation: 0,
                skewY: 0,
                scaleX: 1,
                scaleY: 1,
                autoAlpha: 1,
                duration: 0.72,
                ease: 'expo.out',
              },
            ],
            onStart: () => {
              dockEl.style.pointerEvents = 'auto';
            },
          },
          '-=0.18',
        );

        // 3) Smooth delayed cascade of droplet buttons inside the column
        if (dockItems.length > 0) {
          tl.fromTo(
            dockItems,
            { x: 16, opacity: 0, scale: 0.86 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.54,
              stagger: 0.065,
              ease: 'power3.out',
            },
            '-=0.72',
          );
        }
      } else {
        // Reverse: unhurried curved arc back into the horizontal top navbar
        tl.to(dockEl, {
          keyframes: [
            {
              x: -48,
              y: -60,
              rotation: 3,
              skewY: -2,
              scaleX: 1.08,
              scaleY: 0.93,
              autoAlpha: 0.85,
              duration: 0.24,
              ease: 'power2.in',
            },
            {
              x: -190,
              y: -180,
              rotation: -11,
              skewY: 5,
              scaleX: 1.4,
              scaleY: 0.72,
              autoAlpha: 0,
              duration: 0.34,
              ease: 'power3.inOut',
            },
          ],
          delay: 0.06,
          onComplete: () => {
            dockEl.style.pointerEvents = 'none';
          },
        });

        tl.fromTo(
          topEl,
          { x: 90, y: 16, scaleX: 0.88, scaleY: 0.95, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.68,
            ease: 'expo.out',
            onStart: () => {
              topEl.style.pointerEvents = 'auto';
            },
          },
          '-=0.18',
        );
      }
    });

    return () => mm.revert();
  }, [isDesktopDocked]);

  const handleDockCta = () => {
    if (variant === 'hero') {
      scrollTo('#lead-capture');
      return;
    }
    router.push('/contact');
  };

  // Waterdrop / liquid glass styling tokens
  const dockShellGlass =
    'bg-white/55 backdrop-blur-2xl backdrop-saturate-150 border border-white/70 shadow-[0_20px_54px_rgba(15,23,42,0.14),inset_0_1.5px_1px_rgba(255,255,255,0.92),inset_0_-2px_6px_rgba(20,22,21,0.06)]';

  const waterdropActiveStyle =
    'bg-gradient-to-br from-white/95 via-white/65 to-primary/20 border border-white/85 text-primary shadow-[0_6px_18px_rgba(37,78,219,0.18),inset_0_2px_4px_rgba(255,255,255,0.98),inset_0_-2px_4px_rgba(37,78,219,0.14)] backdrop-blur-md';

  const waterdropInactiveStyle =
    'border border-transparent text-on-surface/80 hover:text-on-surface hover:border-white/65 hover:bg-gradient-to-br hover:from-white/80 hover:to-white/35 hover:shadow-[0_4px_12px_rgba(15,23,42,0.08),inset_0_1.5px_2px_rgba(255,255,255,0.9)]';

  const waterdropTooltipStyle =
    'pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded-full bg-white/80 backdrop-blur-2xl backdrop-saturate-150 border border-white/85 px-4 py-2 font-label text-label-md text-on-surface opacity-0 translate-x-2.5 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-[0_10px_28px_rgba(15,23,42,0.14),inset_0_1.5px_1px_rgba(255,255,255,0.95)]';

  const renderDesktopRightDock = () => {
    const isHomeActive = activeRouteKey === 'home';

    return (
      <div className="hidden lg:flex fixed right-4 xl:right-7 inset-y-0 z-50 items-center pointer-events-none">
        <aside
          ref={rightDockRef}
          aria-label="Floating navigation rail"
          className={`flex flex-col items-center gap-3 rounded-full px-3 py-4 will-change-transform opacity-0 pointer-events-none ${dockShellGlass}`}
        >
          {/* Single Home Button (Brand House Mark) */}
          <Link
            href="/"
            aria-label={`${t.nav.home} — HUURBAKEN`}
            aria-current={isHomeActive ? 'page' : undefined}
            data-dock-item
            className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
              isHomeActive ? waterdropActiveStyle : waterdropInactiveStyle
            }`}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M4 24V7L14 3L24 7V24H17V15H11V24H4Z"
                stroke="#254EDB"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <circle cx="20.5" cy="9.5" r="3.1" fill="#E85D3F" />
            </svg>
            {isHomeActive && (
              <span
                className="absolute top-2 right-2 h-2 w-2 rounded-full bg-coral shadow-[0_0_8px_rgba(232,93,63,0.6)]"
                aria-hidden="true"
              />
            )}
            <span className={waterdropTooltipStyle}>
              {t.nav.home} · HUURBAKEN
            </span>
          </Link>

          <div className="h-px w-7 bg-on-surface/12" aria-hidden="true" />

          {/* Secondary Page Icon Links (No duplicate Home icon) */}
          {variant !== 'minimal' && (
            <nav
              aria-label="Floating navigation"
              className="flex flex-col items-center gap-2"
            >
              {DOCK_SECONDARY_ROUTES.map((key) => {
                const isActive = activeRouteKey === key;
                const label = navLabels[key];

                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    aria-label={label}
                    aria-current={isActive ? 'page' : undefined}
                    data-dock-item
                    className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive ? waterdropActiveStyle : waterdropInactiveStyle
                    }`}
                  >
                    {getRouteIcon(key)}
                    {isActive && (
                      <span
                        className="absolute top-2 right-2 h-2 w-2 rounded-full bg-coral shadow-[0_0_8px_rgba(232,93,63,0.6)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className={waterdropTooltipStyle}>{label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="h-px w-7 bg-on-surface/12" aria-hidden="true" />

          {/* Translucent Waterdrop Locale Switcher */}
          {routing.locales.length <= 4 ? (
            <div
              data-dock-item
              role="group"
              aria-label={t.nav.languageLabel}
              className="flex flex-col items-center gap-1 rounded-full bg-white/35 backdrop-blur-md p-1 border border-white/60 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85)]"
            >
              {routing.locales.map((target) => {
                const isActive = locale === target;
                return (
                  <Link
                    key={target}
                    href={pathname}
                    locale={target}
                    hrefLang={target}
                    aria-label={`${t.nav.languageLabel}: ${target.toUpperCase()}`}
                    className={`flex h-7 w-9 items-center justify-center rounded-full font-label text-[11px] font-bold uppercase transition-all duration-200 ${
                      isActive
                        ? 'bg-white/90 text-primary border border-white/90 shadow-[0_3px_10px_rgba(37,78,219,0.16),inset_0_1px_2px_rgba(255,255,255,1)]'
                        : 'text-on-surface/75 hover:text-on-surface hover:bg-white/40'
                    }`}
                  >
                    {target.toUpperCase()}
                  </Link>
                );
              })}
            </div>
          ) : (
            <button
              type="button"
              data-dock-item
              aria-label={t.nav.languageLabel}
              onClick={() => {
                const idx = routing.locales.indexOf(locale);
                const next = routing.locales[(idx + 1) % routing.locales.length] as Locale;
                router.replace(pathname, { locale: next });
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-full font-label text-label-md uppercase cursor-pointer ${waterdropActiveStyle}`}
            >
              {locale.toUpperCase()}
            </button>
          )}

          {/* Cobalt Waterdrop Primary Action */}
          <button
            type="button"
            data-dock-item
            onClick={handleDockCta}
            aria-label={variant === 'hero' ? t.nav.ctaHome : t.nav.ctaSubpage}
            className="group relative mt-0.5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/85 to-primary-hover/95 backdrop-blur-xl border border-white/45 text-on-primary shadow-[0_10px_24px_rgba(37,78,219,0.34),inset_0_2px_4px_rgba(255,255,255,0.5)] hover:scale-[1.04] transition-all duration-300 cursor-pointer"
          >
            <ArrowForwardIcon className="text-[20px]" />
            <span className="pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded-full bg-primary/90 backdrop-blur-xl border border-white/40 px-4 py-2 font-label text-label-md text-on-primary opacity-0 translate-x-2.5 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-[0_10px_26px_rgba(37,78,219,0.3)]">
              {variant === 'hero' ? t.nav.ctaHome : t.nav.ctaSubpage}
            </span>
          </button>
        </aside>
      </div>
    );
  };

  if (variant === 'hero') {
    const isMobileScrolled = scrolled;

    return (
      <>
        <header
          className={`fixed top-0 inset-x-0 z-50 lg:pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isMobileScrolled
              ? 'bg-surface/90 backdrop-blur-xl border-b border-outline-subtle shadow-[0_8px_30px_rgba(20,22,21,0.06)] lg:bg-transparent lg:backdrop-blur-none lg:border-transparent lg:shadow-none'
              : 'bg-transparent border-b border-transparent'
          }`}
        >
          <div
            ref={topBarRef}
            className={`mx-auto flex items-center justify-between gap-4 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:pointer-events-auto ${
              isMobileScrolled
                ? 'max-w-[1280px] px-6 py-3.5 lg:max-w-[1448px] lg:px-16 lg:pt-14 lg:pb-3'
                : 'max-w-[1448px] px-10 lg:px-16 pt-10 lg:pt-14 pb-3'
            }`}
          >
            <Link href="/" aria-label="HUURBAKEN">
              <HuurbakenLogo
                variant={isMobileScrolled ? 'light' : 'dark'}
                size={isMobileScrolled ? 'sm' : 'md'}
                className="lg:hidden"
              />
              <HuurbakenLogo variant="dark" size="md" className="hidden lg:inline-flex" />
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
              {NAV_ROUTE_KEYS.filter((k) => k !== 'contact').map((key) => {
                const isActive = activeRouteKey === key;
                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    className={`font-label text-label-lg transition-colors duration-300 ${
                      isMobileScrolled
                        ? isActive
                          ? 'text-on-surface lg:text-on-dark'
                          : 'text-on-surface-muted lg:text-on-dark/85 lg:hover:text-on-dark hover:text-on-surface'
                        : isActive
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
              <LanguageSwitcher
                variant={isMobileScrolled ? 'light' : 'hero'}
                className="hidden sm:inline-flex lg:hidden"
              />
              <LanguageSwitcher variant="hero" className="hidden lg:inline-flex" />

              <button
                type="button"
                onClick={() => scrollTo('#lead-capture')}
                className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isMobileScrolled
                    ? 'bg-on-surface text-on-dark hover:bg-primary lg:bg-surface lg:text-on-surface lg:hover:bg-surface-stone'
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
                  isMobileScrolled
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
                isMobileScrolled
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
                        isMobileScrolled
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
                  isMobileScrolled ? 'border-outline-subtle' : 'border-white/15'
                }`}
              >
                <LanguageSwitcher variant={isMobileScrolled ? 'light' : 'hero'} />
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollTo('#lead-capture');
                  }}
                  className={`rounded-full px-5 py-2 font-label text-label-md cursor-pointer ${
                    isMobileScrolled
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

        {renderDesktopRightDock()}
      </>
    );
  }

  return (
    <>
      <header
        className={`sticky top-0 lg:relative z-40 border-b border-outline-subtle transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? 'bg-surface/88 backdrop-blur-xl shadow-[0_8px_28px_rgba(20,22,21,0.06)] lg:bg-surface lg:backdrop-blur-none lg:shadow-none'
            : 'bg-surface/95 backdrop-blur-md shadow-none'
        }`}
      >
        <div
          ref={topBarRef}
          className={`mx-auto max-w-[1280px] px-6 lg:px-12 flex items-center justify-between gap-6 will-change-transform transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled ? 'py-3 lg:py-4' : 'py-4'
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

      {renderDesktopRightDock()}
    </>
  );
}
