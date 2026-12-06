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

function getRouteIcon(key: RouteKey) {
  switch (key) {
    case 'home':
      return <NavHomeIcon className="text-[19px]" />;
    case 'howItWorks':
      return <NavProcessIcon className="text-[19px]" />;
    case 'about':
      return <NavAboutIcon className="text-[19px]" />;
    case 'faq':
      return <NavFaqIcon className="text-[19px]" />;
    case 'contact':
    case 'privacy':
      return <NavContactIcon className="text-[19px]" />;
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
    const dockEnterThreshold = 96;
    const dockExitThreshold = 48;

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

  // GSAP luxury curved bend-to-right-column transition on desktop (>= 1024px)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const topEl = topBarRef.current;
      const dockEl = rightDockRef.current;
      if (!topEl || !dockEl) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Initial mount state (no transition flash)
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
          duration: 0.15,
          onStart: () => {
            if (!isDesktopDocked) topEl.style.pointerEvents = 'auto';
          },
          onComplete: () => {
            if (isDesktopDocked) topEl.style.pointerEvents = 'none';
          },
        });
        gsap.to(dockEl, {
          autoAlpha: isDesktopDocked ? 1 : 0,
          duration: 0.15,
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
        // 1) Top navbar bends rightward and releases
        tl.to(topEl, {
          x: 110,
          y: 20,
          scaleX: 0.78,
          scaleY: 0.9,
          autoAlpha: 0,
          duration: 0.34,
          ease: 'power3.in',
          onComplete: () => {
            topEl.style.pointerEvents = 'none';
          },
        });

        // 2) Right vertical dock arcs down-right along a gentle bend and settles into place
        tl.fromTo(
          dockEl,
          {
            x: -180,
            y: -170,
            rotation: -13,
            skewY: 6,
            scaleX: 1.5,
            scaleY: 0.65,
            autoAlpha: 0,
          },
          {
            keyframes: [
              {
                x: -44,
                y: -52,
                rotation: 4.5,
                skewY: -2.5,
                scaleX: 1.06,
                scaleY: 0.95,
                autoAlpha: 0.92,
                duration: 0.3,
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
                duration: 0.44,
                ease: 'power4.out',
              },
            ],
            onStart: () => {
              dockEl.style.pointerEvents = 'auto';
            },
          },
          '-=0.14',
        );

        // 3) Luxury staggered icon settle inside vertical dock
        if (dockItems.length > 0) {
          tl.fromTo(
            dockItems,
            { x: 12, opacity: 0, scale: 0.85 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.36,
              stagger: 0.04,
              ease: 'power3.out',
            },
            '-=0.42',
          );
        }
      } else {
        // Reverse: right vertical dock bends upward-left back into top horizontal bar
        tl.to(dockEl, {
          keyframes: [
            {
              x: -42,
              y: -50,
              rotation: 3,
              skewY: -2,
              scaleX: 1.08,
              scaleY: 0.92,
              autoAlpha: 0.85,
              duration: 0.16,
              ease: 'power2.in',
            },
            {
              x: -170,
              y: -160,
              rotation: -10,
              skewY: 5,
              scaleX: 1.4,
              scaleY: 0.7,
              autoAlpha: 0,
              duration: 0.24,
              ease: 'power3.in',
            },
          ],
          onComplete: () => {
            dockEl.style.pointerEvents = 'none';
          },
        });

        tl.fromTo(
          topEl,
          { x: 75, y: 12, scaleX: 0.9, scaleY: 0.96, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.48,
            ease: 'power4.out',
            onStart: () => {
              topEl.style.pointerEvents = 'auto';
            },
          },
          '-=0.16',
        );
      }
    });

    return () => mm.revert();
  }, [isDesktopDocked]);

  const ctaTargetIsLocalForm = variant === 'hero' || activeRouteKey === 'howItWorks';

  const handleDockCta = () => {
    if (variant === 'hero') {
      scrollTo('#lead-capture');
      return;
    }
    router.push('/contact');
  };

  const renderDesktopRightDock = () => (
    <div className="hidden lg:flex fixed right-3 xl:right-5 inset-y-0 z-50 items-center pointer-events-none">
      <aside
        ref={rightDockRef}
        aria-label="Floating navigation rail"
        className="flex flex-col items-center gap-2 rounded-full border border-outline-subtle bg-surface/88 backdrop-blur-2xl px-2 py-3 shadow-[0_18px_48px_rgba(20,22,21,0.10)] will-change-transform opacity-0 pointer-events-none"
      >
      {/* Compact Brand Mark */}
      <Link
        href="/"
        aria-label="HUURBAKEN"
        data-dock-item
        className="group relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-stone transition-colors duration-200"
      >
        <svg
          width="20"
          height="20"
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
        <span className="pointer-events-none absolute right-full mr-3.5 whitespace-nowrap rounded-full bg-on-surface px-3.5 py-1.5 font-label text-label-md uppercase tracking-widest text-on-dark opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-[0_8px_22px_rgba(20,22,21,0.18)]">
          HUURBAKEN
        </span>
      </Link>

      <div className="h-px w-5 bg-outline-subtle" aria-hidden="true" />

      {/* Vertical Icon Links */}
      {variant !== 'minimal' && (
        <nav aria-label="Floating navigation" className="flex flex-col items-center gap-1.5">
          {NAV_ROUTE_KEYS.map((key) => {
            const isActive = activeRouteKey === key;
            const label = navLabels[key];

            return (
              <Link
                key={key}
                href={toPathname(key)}
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                data-dock-item
                className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'bg-on-surface text-on-dark'
                    : 'text-on-surface-muted hover:bg-surface-stone hover:text-on-surface'
                }`}
              >
                {getRouteIcon(key)}
                {isActive && (
                  <span
                    className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                )}
                <span className="pointer-events-none absolute right-full mr-3.5 whitespace-nowrap rounded-full bg-on-surface px-3.5 py-1.5 font-label text-label-md text-on-dark opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-[0_8px_22px_rgba(20,22,21,0.18)]">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      )}

      <div className="h-px w-5 bg-outline-subtle" aria-hidden="true" />

      {/* Compact Locale Switcher inside Vertical Dock */}
      {routing.locales.length <= 4 ? (
        <div
          data-dock-item
          role="group"
          aria-label={t.nav.languageLabel}
          className="flex flex-col items-center gap-0.5 rounded-full bg-surface-stone p-0.5 border border-outline-subtle"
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
                className={`flex h-6 w-7 items-center justify-center rounded-full font-label text-[10px] font-bold uppercase transition-colors duration-150 ${
                  isActive
                    ? 'bg-on-surface text-on-dark'
                    : 'text-on-surface-muted hover:text-on-surface'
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
          className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-subtle bg-surface-stone font-label text-[10px] font-bold uppercase text-on-surface cursor-pointer"
        >
          {locale.toUpperCase()}
        </button>
      )}

      {/* Primary Cobalt Action Icon */}
      <button
        type="button"
        data-dock-item
        onClick={handleDockCta}
        aria-label={variant === 'hero' ? t.nav.ctaHome : t.nav.ctaSubpage}
        className="group relative mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-hover shadow-[0_6px_18px_rgba(37,78,219,0.28)] transition-colors duration-200 cursor-pointer"
      >
        <ArrowForwardIcon className="text-[17px]" />
        <span className="pointer-events-none absolute right-full mr-3.5 whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 font-label text-label-md text-on-primary opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-[0_8px_24px_rgba(37,78,219,0.28)]">
          {ctaTargetIsLocalForm && variant === 'hero'
            ? t.nav.ctaHome
            : t.nav.ctaSubpage}
        </span>
      </button>
    </aside>
    </div>
  );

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
