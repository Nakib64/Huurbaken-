'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Link, useRouter } from '@/i18n/navigation';
import { routing, type Locale, type RouteKey } from '@/i18n/routing';
import { useI18n } from '@/i18n/useI18n';
import { HuurbakenLogo, HuurbakenMark } from './HuurbakenLogo';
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
      return <NavHomeIcon className="text-[20px]" />;
    case 'howItWorks':
      return <NavProcessIcon className="text-[20px]" />;
    case 'about':
      return <NavAboutIcon className="text-[20px]" />;
    case 'faq':
      return <NavFaqIcon className="text-[20px]" />;
    case 'contact':
    case 'privacy':
      return <NavContactIcon className="text-[20px]" />;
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
    const mobileThreshold = variant === 'hero' ? 40 : 16;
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

  // Close mobile drawer on Escape and prevent background scroll while open
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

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

  const handleMobilePrimaryCta = () => {
    setMobileOpen(false);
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
            <HuurbakenMark variant="light" size={24} />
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

          {variant !== 'minimal' && (
            <nav
              aria-label="Floating navigation"
              className="flex flex-col items-center gap-2"
            >
              {DOCK_SECONDARY_ROUTES.map((key) => {
                const isActive = activeRouteKey === key;
                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    aria-label={navLabels[key]}
                    aria-current={isActive ? 'page' : undefined}
                    data-dock-item
                    className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive ? waterdropActiveStyle : waterdropInactiveStyle
                    }`}
                  >
                    {getRouteIcon(key)}
                    {isActive && (
                      <span
                        className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-coral"
                        aria-hidden="true"
                      />
                    )}
                    <span className={waterdropTooltipStyle}>
                      {navLabels[key]}
                    </span>
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="h-px w-7 bg-on-surface/12" aria-hidden="true" />

          {routing.locales.length <= 4 ? (
            <button
              type="button"
              data-dock-item
              onClick={() => {
                const currentIdx = routing.locales.indexOf(locale);
                const nextLocale =
                  routing.locales[(currentIdx + 1) % routing.locales.length] ??
                  routing.defaultLocale;
                router.replace(pathname, { locale: nextLocale });
              }}
              aria-label={t.nav.languageLabel}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-full font-label text-label-md uppercase transition-all duration-300 cursor-pointer ${waterdropInactiveStyle}`}
            >
              <span>{locale.toUpperCase()}</span>
              <span className={waterdropTooltipStyle}>
                {t.nav.languageLabel}: {locale.toUpperCase()}
              </span>
            </button>
          ) : (
            <button
              type="button"
              data-dock-item
              onClick={() => scrollTo('#top')}
              aria-label={t.nav.languageLabel}
              className={`flex h-10 w-10 items-center justify-center rounded-full font-label text-label-md uppercase cursor-pointer ${waterdropActiveStyle}`}
            >
              {locale.toUpperCase()}
            </button>
          )}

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

  /**
   * Dedicated mobile & tablet navigation experience (< 1024px):
   * - Clean single-row header bar that adapts between translucent dark (Hero top) and light frosted glass
   * - Full-height frosted glass navigation sheet drawer with large 48px touch rows
   */
  const renderMobileNav = () => {
    const isHeroUnscrolled = variant === 'hero' && !scrolled;

    return (
      <div className="lg:hidden">
        <header
          className={`${
            variant === 'hero' ? 'fixed top-0 inset-x-0' : 'sticky top-0'
          } z-40 transition-all duration-300 ease-out ${
            isHeroUnscrolled
              ? 'bg-transparent border-b border-transparent'
              : 'bg-surface/92 backdrop-blur-2xl backdrop-saturate-150 border-b border-outline-subtle shadow-[0_8px_28px_rgba(20,22,21,0.06)]'
          }`}
        >
          <div
            className={`mx-auto max-w-[1280px] flex items-center justify-between gap-2 transition-all duration-300 ${
              isHeroUnscrolled ? 'px-5 sm:px-7 pt-5 pb-3' : 'px-4 sm:px-6 py-3'
            }`}
          >
            <Link
              href="/"
              aria-label="HUURBAKEN"
              className="shrink-0"
              onClick={() => setMobileOpen(false)}
            >
              <HuurbakenLogo
                variant={isHeroUnscrolled ? 'dark' : 'light'}
                size="sm"
              />
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <LanguageSwitcher variant={isHeroUnscrolled ? 'hero' : 'light'} />

              {variant !== 'minimal' && (
                <button
                  type="button"
                  onClick={handleMobilePrimaryCta}
                  className={`hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 font-label text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                    isHeroUnscrolled
                      ? 'bg-surface text-on-surface hover:bg-surface-stone'
                      : 'bg-on-surface text-on-dark hover:bg-primary'
                  }`}
                >
                  {variant === 'hero' ? t.nav.ctaHome : t.nav.ctaSubpage}
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 cursor-pointer ${
                  isHeroUnscrolled
                    ? 'border-white/25 bg-black/35 text-on-dark backdrop-blur-md'
                    : 'border-outline-subtle bg-surface text-on-surface'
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
        </header>

        {/* Full-screen Frosted Glass Mobile Sheet Drawer */}
        {mobileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation drawer"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-surface/96 backdrop-blur-2xl backdrop-saturate-150 px-5 pt-4 pb-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {/* Sheet Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-outline-subtle pb-4">
                <Link
                  href="/"
                  aria-label="HUURBAKEN"
                  onClick={() => setMobileOpen(false)}
                >
                  <HuurbakenLogo variant="light" size="sm" />
                </Link>
                <div className="flex items-center gap-2">
                  <LanguageSwitcher variant="light" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={t.nav.closeMenu}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-subtle bg-surface-stone text-on-surface cursor-pointer"
                  >
                    <CloseIcon className="text-title-lg" />
                  </button>
                </div>
              </div>

              {/* Large Touch-Friendly Route Rows */}
              {variant !== 'minimal' && (
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-2"
                >
                  {NAV_ROUTE_KEYS.map((key) => {
                    const isActive = activeRouteKey === key;
                    return (
                      <Link
                        key={key}
                        href={toPathname(key)}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-colors ${
                          isActive
                            ? 'border-primary/25 bg-surface-stone text-on-surface shadow-[0_4px_14px_rgba(37,78,219,0.08)]'
                            : 'border-transparent bg-surface text-on-surface-muted hover:bg-surface-stone/70 hover:text-on-surface'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-primary/30 bg-surface text-primary'
                                : 'border-outline-subtle bg-surface-stone text-on-surface-muted'
                            }`}
                          >
                            {getRouteIcon(key)}
                          </span>
                          <span className="font-title text-title-md text-on-surface">
                            {navLabels[key]}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {isActive && (
                            <span
                              className="h-2 w-2 rounded-full bg-coral"
                              aria-hidden="true"
                            />
                          )}
                          <ArrowForwardIcon className="text-title-md text-on-surface-muted" />
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>

            {/* Bottom Action Stack */}
            <div className="flex flex-col gap-3 border-t border-outline-subtle pt-5 mt-6">
              <button
                type="button"
                onClick={handleMobilePrimaryCta}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-label text-label-lg text-on-primary hover:bg-primary-hover transition-colors cursor-pointer"
              >
                <span>
                  {variant === 'hero' ? t.nav.ctaHome : t.nav.ctaSubpage}
                </span>
                <ArrowForwardIcon className="text-title-md" />
              </button>

              <div className="flex items-center justify-between px-1 pt-1">
                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-body-sm text-on-surface-muted hover:text-on-surface"
                >
                  {t.footer.privacyLabel}
                </Link>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {t.footer.cities}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (variant === 'hero') {
    return (
      <>
        {renderMobileNav()}

        {/* Desktop Hero Transparent Header + Liquid Dock */}
        <header className="hidden lg:block fixed top-0 inset-x-0 z-50 pointer-events-none">
          <div
            ref={topBarRef}
            className="mx-auto max-w-[1448px] px-16 pt-14 pb-3 flex items-center justify-between gap-4 will-change-transform pointer-events-auto"
          >
            <Link href="/" aria-label="HUURBAKEN">
              <HuurbakenLogo variant="dark" size="md" />
            </Link>

            <nav aria-label="Primary navigation" className="flex items-center gap-8">
              {NAV_ROUTE_KEYS.filter((k) => k !== 'contact').map((key) => {
                const isActive = activeRouteKey === key;
                return (
                  <Link
                    key={key}
                    href={toPathname(key)}
                    className={`font-label text-label-lg transition-colors duration-300 ${
                      isActive ? 'text-on-dark' : 'text-on-dark/85 hover:text-on-dark'
                    }`}
                  >
                    {navLabels[key]}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <LanguageSwitcher variant="hero" />

              <button
                type="button"
                onClick={() => scrollTo('#lead-capture')}
                className="inline-flex items-center gap-2 rounded-full bg-surface text-on-surface hover:bg-surface-stone px-5 py-2.5 font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                <span>{t.nav.ctaHome}</span>
              </button>
            </div>
          </div>
        </header>

        {renderDesktopRightDock()}
      </>
    );
  }

  return (
    <>
      {renderMobileNav()}

      {/* Desktop Subpage Top Header + Liquid Dock */}
      <header className="hidden lg:block relative z-40 border-b border-outline-subtle bg-surface">
        <div
          ref={topBarRef}
          className="mx-auto max-w-[1280px] px-12 py-4 flex items-center justify-between gap-6 will-change-transform"
        >
          <Link href="/" aria-label="HUURBAKEN">
            <HuurbakenLogo variant="light" size="sm" />
          </Link>

          {variant !== 'minimal' && (
            <nav aria-label="Primary navigation" className="flex items-center gap-8">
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
            <LanguageSwitcher variant="light" />

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-on-surface px-5 py-2.5 font-label text-label-lg text-on-dark hover:bg-primary transition-colors duration-state-change whitespace-nowrap"
            >
              {t.nav.ctaSubpage}
            </Link>
          </div>
        </div>
      </header>

      {renderDesktopRightDock()}
    </>
  );
}
