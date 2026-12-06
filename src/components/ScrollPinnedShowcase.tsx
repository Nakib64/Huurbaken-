'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap } from '@/lib/useLuxuryMotion';
import { AddIcon, ArrowForwardIcon, RemoveIcon } from './Icons';
import { useSmoothScroll } from './SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

export interface ShowcaseSpec {
  label: string;
  value: string;
  tabular?: boolean;
}

export interface ShowcaseItem {
  id: string;
  num?: string;
  title: string;
  description: string;
  specs: ShowcaseSpec[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  imageSrc: string;
  imageAlt: string;
  imageObjectPosition?: string;
}

export interface ShowcaseTab {
  key: string;
  label: string;
}

interface ScrollPinnedShowcaseProps {
  surface?: 'white' | 'stone';
  eyebrow?: string;
  title: string;
  tabs?: ShowcaseTab[];
  activeTab?: string;
  onTabChange?: (tabKey: string) => void;
  items: ShowcaseItem[];
}

/**
 * Dual-experience Showcase:
 * - Desktop (>= 1024px): Center-pinned GSAP ScrollTrigger + Lenis sequential showcase
 * - Mobile (< 1024px): Dedicated single-row scrollable filter bar + touch-first interactive card switcher
 */
export function ScrollPinnedShowcase({
  surface = 'stone',
  eyebrow,
  title,
  tabs,
  activeTab,
  onTabChange,
  items,
}: ScrollPinnedShowcaseProps) {
  const { locale } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rowBodyRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const photoWrapperRef = useRef<HTMLDivElement>(null);
  const mobileCardRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const prevOpenIdRef = useRef<string | null>(items[0]?.id ?? null);
  const didMountPhotoRef = useRef(false);

  const safeIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));
  const activeItem = items[safeIndex] ?? items[0];
  const openId = activeItem?.id ?? null;

  // 1. Center-pinned ScrollTrigger on desktop (>= 1024px)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || items.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const count = items.length;
      const scrollDistance = Math.max(count, 1) * 440;

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'center center',
        end: `+=${scrollDistance}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, {
              scaleX: Math.max(0.04, self.progress),
            });
          }

          const nextIdx = Math.min(
            count - 1,
            Math.max(0, Math.floor(self.progress * count)),
          );
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });

      stRef.current = st;
      ScrollTrigger.refresh();

      return () => {
        stRef.current = null;
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [items.length, activeTab]);

  // 2. GSAP sliding indicator pill on optional desktop filter tabs
  useLayoutEffect(() => {
    if (!tabs || !activeTab) return;

    const updateIndicator = (animate: boolean) => {
      const btn = tabButtonRefs.current[activeTab];
      const indicator = tabIndicatorRef.current;
      const container = tabListRef.current;
      if (!btn || !indicator || !container) return;

      const x = btn.offsetLeft;
      const y = btn.offsetTop;
      const width = btn.offsetWidth;
      const height = btn.offsetHeight;

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!animate || reduced) {
        gsap.set(indicator, { x, y, width, height, opacity: 1 });
      } else {
        gsap.to(indicator, {
          x,
          y,
          width,
          height,
          opacity: 1,
          duration: 0.45,
          ease: 'expo.out',
        });
      }
    };

    updateIndicator(true);
    const onResize = () => updateIndicator(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [tabs, activeTab, locale]);

  // 3. GSAP smooth height expand/collapse across desktop rows
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const prevOpen = prevOpenIdRef.current;
    prevOpenIdRef.current = openId;

    Object.entries(rowBodyRefs.current).forEach(([id, el]) => {
      if (!el) return;
      const shouldBeOpen = id === openId;

      if (reduced) {
        gsap.set(el, {
          height: shouldBeOpen ? 'auto' : 0,
          opacity: shouldBeOpen ? 1 : 0,
        });
        return;
      }

      gsap.killTweensOf(el);

      if (shouldBeOpen) {
        if (prevOpen === id && el.style.height === 'auto') return;
        gsap.fromTo(
          el,
          { height: el.offsetHeight || 0, opacity: 0, y: 8 },
          {
            height: 'auto',
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
          },
        );
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          y: -4,
          duration: 0.35,
          ease: 'power3.inOut',
        });
      }
    });
  }, [openId, activeTab]);

  // 4. Clean lens-focus transition on photo swap
  useEffect(() => {
    if (!didMountPhotoRef.current) {
      didMountPhotoRef.current = true;
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;

    if (isDesktop && photoWrapperRef.current) {
      gsap.fromTo(
        photoWrapperRef.current,
        { scale: 1.045, filter: 'blur(6px)', opacity: 0.8 },
        {
          scale: 1,
          filter: 'blur(0px)',
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'filter,transform',
        },
      );
    } else if (!isDesktop && mobileCardRef.current) {
      animateFocusSwap(mobileCardRef.current);
    }
  }, [activeItem?.id]);

  const handleTabClick = (key: string) => {
    setActiveIndex(0);
    onTabChange?.(key);
    if (stRef.current) {
      scrollTo(stRef.current.start + 10, 0);
    }
  };

  const handleRowSelect = (index: number) => {
    setActiveIndex(index);
    const st = stRef.current;
    if (st && items.length > 0) {
      const targetProgress = (index + 0.35) / items.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      scrollTo(targetY, 0);
    }
  };

  const handleMobileStep = (delta: -1 | 1) => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const sectionBgClass =
    surface === 'stone'
      ? 'bg-surface-stone py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12 mt-12 lg:mt-20'
      : 'bg-surface py-14 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12';

  const mobileProgressPercent =
    items.length > 0 ? ((safeIndex + 1) / items.length) * 100 : 100;

  return (
    <section ref={sectionRef} className={`relative ${sectionBgClass}`}>
      {/* Minimal Scroll Progress Hairline */}
      <div className="mx-auto max-w-[1280px] mb-8 lg:mb-12">
        <div className="relative h-[1px] w-full bg-outline-subtle">
          <div
            ref={progressBarRef}
            aria-hidden="true"
            style={{ width: `${mobileProgressPercent}%` }}
            className="lg:hidden absolute inset-y-0 left-0 bg-on-surface transition-[width] duration-300 ease-out"
          />
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-full origin-left bg-on-surface scale-x-[0.04]"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] flex flex-col gap-7 lg:gap-12">
        {/* Header + Optional Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-6">
          <div className="flex flex-col gap-2.5 lg:gap-3">
            {eyebrow && (
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {eyebrow}
              </span>
            )}
            <h2
              className={`font-headline text-on-surface ${
                eyebrow
                  ? 'text-headline-lg-mobile lg:text-headline-lg'
                  : 'text-headline-md'
              }`}
            >
              {title}
            </h2>
          </div>

          {tabs && tabs.length > 0 && activeTab && (
            <>
              {/* Mobile: Crisp horizontal scrollable pill bar (never wraps onto broken second line) */}
              <div
                role="tablist"
                aria-label="Filter options"
                className="lg:hidden -mx-5 px-5 flex items-center gap-2 overflow-x-auto no-scrollbar"
              >
                {tabs.map((tab) => {
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabClick(tab.key)}
                      className={`shrink-0 rounded-full px-4 py-2 font-label text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-on-surface text-on-dark'
                          : 'border border-outline-subtle bg-surface text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Desktop: Animated GSAP floating indicator pill */}
              <div
                ref={tabListRef}
                role="tablist"
                aria-label="Filter options"
                className="hidden lg:inline-flex relative items-center gap-1 rounded-full border border-outline-subtle bg-surface p-1 self-auto"
              >
                <span
                  ref={tabIndicatorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 rounded-full bg-on-surface opacity-0 will-change-transform"
                />
                {tabs.map((tab) => {
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      ref={(el) => {
                        tabButtonRefs.current[tab.key] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabClick(tab.key)}
                      className={`relative z-10 rounded-full px-4 py-2 font-label text-label-md transition-colors duration-300 cursor-pointer ${
                        active
                          ? 'text-on-dark'
                          : 'text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Dedicated Mobile Experience (< 1024px): Touch-first selector + Active Editorial Card */}
        {activeItem && (
          <div className="lg:hidden flex flex-col gap-4">
            {/* Horizontal Step Selector Chips */}
            <div className="-mx-5 px-5 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {items.map((item, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-label text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-on-surface bg-surface text-on-surface shadow-xs'
                        : 'border-outline-subtle bg-transparent text-on-surface-muted'
                    }`}
                  >
                    <span
                      className={`tabular-nums ${
                        isSelected ? 'text-primary' : 'text-on-surface-muted'
                      }`}
                    >
                      {item.num ?? `0${idx + 1}`}
                    </span>
                    <span className="max-w-[170px] truncate">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Mobile Showcase Card */}
            <div
              ref={mobileCardRef}
              className="rounded-2xl border border-outline-subtle bg-surface overflow-hidden shadow-[0_6px_24px_rgba(20,22,21,0.04)]"
            >
              <div className="relative h-48 sm:h-56 w-full overflow-hidden border-b border-outline-subtle">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  style={{
                    objectPosition: activeItem.imageObjectPosition ?? 'center center',
                  }}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 font-label text-label-sm text-on-dark tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                  {activeItem.num ?? `0${safeIndex + 1}`} / 0{items.length}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-lg text-on-surface">
                    {activeItem.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {activeItem.description}
                  </p>
                </div>

                {activeItem.specs.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 border-t border-outline-subtle pt-4">
                    {activeItem.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-label-sm uppercase text-on-surface-muted truncate">
                          {spec.label}
                        </span>
                        <span
                          className={`font-title text-title-md text-on-surface ${
                            spec.tabular ? 'tabular-nums' : ''
                          }`}
                        >
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 border-t border-outline-subtle pt-4">
                  {activeItem.ctaLabel && activeItem.onCtaClick ? (
                    <button
                      type="button"
                      onClick={activeItem.onCtaClick}
                      className="font-label text-label-md text-primary hover:text-primary-hover underline underline-offset-4 cursor-pointer text-left"
                    >
                      {activeItem.ctaLabel}
                    </button>
                  ) : (
                    <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
                      0{safeIndex + 1} — 0{items.length}
                    </span>
                  )}

                  {items.length > 1 && (
                    <div className="inline-flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMobileStep(-1)}
                        aria-label="Previous item"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-subtle bg-surface-stone text-on-surface hover:border-on-surface cursor-pointer"
                      >
                        <ArrowForwardIcon className="text-title-md rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMobileStep(1)}
                        aria-label="Next item"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-subtle bg-on-surface text-on-dark cursor-pointer"
                      >
                        <ArrowForwardIcon className="text-title-md" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop 12-Col Layout (>= 1024px): Constant-height container prevents pin layout jitter */}
        <div className="hidden lg:grid grid-cols-12 gap-14 items-start">
          <div className="col-span-6 min-h-[460px] divide-y divide-outline-subtle border-y border-outline-subtle">
            {items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`relative transition-colors duration-300 ${
                    isOpen ? 'py-6' : 'py-5'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleRowSelect(idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-5">
                      {item.num && (
                        <span
                          className={`font-label text-label-sm tabular-nums transition-colors duration-300 ${
                            isOpen ? 'text-primary' : 'text-on-surface-muted'
                          }`}
                        >
                          {item.num}
                        </span>
                      )}
                      <h3
                        className={`font-title text-title-lg transition-colors duration-300 ${
                          item.num ? '' : 'tabular-nums'
                        } ${isOpen ? 'text-on-surface' : 'text-on-surface/75'}`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    {isOpen ? (
                      <RemoveIcon className="text-title-lg text-on-surface" />
                    ) : (
                      <AddIcon className="text-title-lg text-on-surface-muted" />
                    )}
                  </button>

                  <div
                    ref={(el) => {
                      rowBodyRefs.current[item.id] = el;
                    }}
                    style={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`pt-5 ${item.num ? 'pl-10' : ''} flex flex-col gap-5`}
                    >
                      <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                        {item.description}
                      </p>

                      {item.specs.length > 0 && (
                        <div className="grid grid-cols-2 gap-6 border-t border-outline-subtle pt-4">
                          {item.specs.map((spec) => (
                            <div key={spec.label} className="flex flex-col gap-1">
                              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                                {spec.label}
                              </span>
                              <span
                                className={`font-title text-title-md text-on-surface ${
                                  spec.tabular ? 'tabular-nums' : ''
                                }`}
                              >
                                {spec.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.ctaLabel && item.onCtaClick && (
                        <div>
                          <button
                            type="button"
                            onClick={item.onCtaClick}
                            className="font-label text-label-md text-primary hover:text-primary-hover underline underline-offset-4 cursor-pointer"
                          >
                            {item.ctaLabel}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {activeItem && (
            <div className="col-span-6">
              <div className="overflow-hidden rounded-2xl border border-outline-subtle bg-surface h-[460px] xl:h-[490px]">
                <div ref={photoWrapperRef} className="h-full w-full will-change-transform">
                  <img
                    src={activeItem.imageSrc}
                    alt={activeItem.imageAlt}
                    style={{
                      objectPosition:
                        activeItem.imageObjectPosition ?? 'center center',
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
