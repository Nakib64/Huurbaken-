'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n/useI18n';
import { AddIcon, RemoveIcon } from './Icons';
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
 * Center-pinned GSAP ScrollTrigger + Lenis sequential showcase:
 * locks at viewport center on desktop (>= 1024px) and steps through items 1..N with scroll,
 * paired with an uncluttered architectural photograph on the right.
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

  // 2. GSAP sliding indicator pill on optional filter tabs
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

  // 3. GSAP smooth height expand/collapse across rows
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

  // 4. Clean lens-focus transition on the pure right architectural photo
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

    if (photoWrapperRef.current) {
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

  const sectionBgClass =
    surface === 'stone'
      ? 'bg-surface-stone py-16 lg:py-20 px-6 lg:px-12 mt-20'
      : 'bg-surface py-16 lg:py-20 px-6 lg:px-12';

  return (
    <section ref={sectionRef} className={`relative ${sectionBgClass}`}>
      {/* Minimal Scroll Progress Hairline */}
      <div className="mx-auto max-w-[1280px] mb-10 lg:mb-12">
        <div className="relative h-[1px] w-full bg-outline-subtle">
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full origin-left bg-on-surface scale-x-[0.04]"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] flex flex-col gap-10 lg:gap-12">
        {/* Header + Optional Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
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
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Filter options"
              className="relative inline-flex flex-wrap items-center gap-1 rounded-full border border-outline-subtle bg-surface p-1 self-start lg:self-auto"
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
          )}
        </div>

        {/* 12-Col Layout: Constant-height container prevents pin layout jitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sequential Scroll-Driven Accordion Rows */}
          <div className="lg:col-span-6 lg:min-h-[460px] divide-y divide-outline-subtle border-y border-outline-subtle">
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
                      {/* Mobile image */}
                      <div className="lg:hidden overflow-hidden rounded-xl border border-outline-subtle">
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          style={{
                            objectPosition: item.imageObjectPosition ?? 'center center',
                          }}
                          className="h-44 w-full object-cover"
                        />
                      </div>

                      <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                        {item.description}
                      </p>

                      {item.specs.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-outline-subtle pt-4">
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

          {/* Right Column (Desktop): Pure, uncluttered architectural photograph */}
          {activeItem && (
            <div className="hidden lg:block lg:col-span-6">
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
