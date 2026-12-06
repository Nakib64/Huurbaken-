'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n/useI18n';
import { AddIcon, RemoveIcon } from './Icons';
import { useSmoothScroll } from './SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

type ScopeFilterKey = 'all' | 'apartments' | 'multiFamily' | 'portfolios';

const TAB_KEYS: readonly ScopeFilterKey[] = [
  'all',
  'apartments',
  'multiFamily',
  'portfolios',
] as const;

const REGION_IMAGES: Record<string, { src: string; objectPosition: string }> = {
  '01': { src: '/images/multifamily-rhineland.webp', objectPosition: 'center center' },
  '02': { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center center' },
  '03': { src: '/images/multifamily-rhineland.webp', objectPosition: 'center 25%' },
  '04': { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center 35%' },
};

interface RegionalScopeShowcaseProps {
  onSelectRegion: (regionName: string) => void;
}

export function RegionalScopeShowcase({
  onSelectRegion,
}: RegionalScopeShowcaseProps) {
  const { locale, t } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [scopeFilter, setScopeFilter] = useState<ScopeFilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const tabButtonRefs = useRef<Partial<Record<ScopeFilterKey, HTMLButtonElement | null>>>({});
  const rowBodyRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const photoWrapperRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const prevOpenNumRef = useRef<string | null>('01');
  const didMountPhotoRef = useRef(false);

  const filteredRows = t.home.scopeRows.filter((row) =>
    scopeFilter === 'all' ? true : row.filterCategories.includes(scopeFilter),
  );

  const safeIndex = Math.min(activeIndex, Math.max(filteredRows.length - 1, 0));
  const activeRow = filteredRows[safeIndex] ?? filteredRows[0] ?? t.home.scopeRows[0];
  const openNum = activeRow?.num ?? null;
  const activeMedia =
    (activeRow ? REGION_IMAGES[activeRow.num] : undefined) ?? REGION_IMAGES['01']!;

  // 1. Center-pinned ScrollTrigger on desktop (>= 1024px):
  // Locks section at center of viewport and steps through 01, 02, 03, 04 sequentially with scroll
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || filteredRows.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const count = filteredRows.length;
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
  }, [filteredRows.length, scopeFilter]);

  // 2. GSAP sliding indicator pill on filter tabs
  useLayoutEffect(() => {
    const updateIndicator = (animate: boolean) => {
      const btn = tabButtonRefs.current[scopeFilter];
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
  }, [scopeFilter, locale]);

  // 3. GSAP smooth height expand/collapse across rows (height-stable inside pinned layout)
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const prevOpen = prevOpenNumRef.current;
    prevOpenNumRef.current = openNum;

    Object.entries(rowBodyRefs.current).forEach(([num, el]) => {
      if (!el) return;
      const shouldBeOpen = num === openNum;

      if (reduced) {
        gsap.set(el, {
          height: shouldBeOpen ? 'auto' : 0,
          opacity: shouldBeOpen ? 1 : 0,
        });
        return;
      }

      gsap.killTweensOf(el);

      if (shouldBeOpen) {
        if (prevOpen === num && el.style.height === 'auto') return;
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
  }, [openNum, scopeFilter]);

  // 4. Clean lens-focus transition on the pure right architectural photo when active row switches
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
  }, [activeRow?.num]);

  const handleTabClick = (tabKey: ScopeFilterKey) => {
    setScopeFilter(tabKey);
    setActiveIndex(0);
    if (stRef.current) {
      scrollTo(stRef.current.start + 10, 0);
    }
  };

  const handleRowSelect = (index: number) => {
    setActiveIndex(index);
    const st = stRef.current;
    if (st && filteredRows.length > 0) {
      const targetProgress = (index + 0.35) / filteredRows.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      scrollTo(targetY, 0);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-surface-stone py-16 lg:py-20 px-6 lg:px-12 mt-20"
    >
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
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.home.scopeEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t.home.scopeTitle}
            </h2>
          </div>

          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Property scope filter"
            className="relative inline-flex flex-wrap items-center gap-1 rounded-full border border-outline-subtle bg-surface p-1 self-start lg:self-auto"
          >
            <span
              ref={tabIndicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-on-surface opacity-0 will-change-transform"
            />
            {TAB_KEYS.map((tabKey) => {
              const active = scopeFilter === tabKey;
              return (
                <button
                  key={tabKey}
                  ref={(el) => {
                    tabButtonRefs.current[tabKey] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabClick(tabKey)}
                  className={`relative z-10 rounded-full px-4 py-2 font-label text-label-md transition-colors duration-300 cursor-pointer ${
                    active
                      ? 'text-on-dark'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {t.home.scopeTabs[tabKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Layout: Constant-height container prevents pin layout jitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sequential Scroll-Driven Accordion Rows */}
          <div className="lg:col-span-6 lg:min-h-[460px] divide-y divide-outline-subtle border-y border-outline-subtle">
            {filteredRows.map((row, idx) => {
              const isOpen = openNum === row.num;
              const media = REGION_IMAGES[row.num] ?? REGION_IMAGES['01']!;

              return (
                <div
                  key={row.num}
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
                      <span
                        className={`font-label text-label-sm tabular-nums transition-colors duration-300 ${
                          isOpen ? 'text-primary' : 'text-on-surface-muted'
                        }`}
                      >
                        {row.num}
                      </span>
                      <h3
                        className={`font-title text-title-lg transition-colors duration-300 ${
                          isOpen ? 'text-on-surface' : 'text-on-surface/75'
                        }`}
                      >
                        {row.title}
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
                      rowBodyRefs.current[row.num] = el;
                    }}
                    style={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="pt-5 pl-10 flex flex-col gap-5">
                      {/* Mobile image */}
                      <div className="lg:hidden overflow-hidden rounded-xl border border-outline-subtle">
                        <img
                          src={media.src}
                          alt={row.imageAlt}
                          style={{ objectPosition: media.objectPosition }}
                          className="h-44 w-full object-cover"
                        />
                      </div>

                      <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                        {row.description}
                      </p>

                      <div className="grid grid-cols-2 gap-6 border-t border-outline-subtle pt-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-label text-label-sm uppercase text-on-surface-muted">
                            {row.regionLabel}
                          </span>
                          <span className="font-title text-title-md text-on-surface">
                            {row.regionValue}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-label text-label-sm uppercase text-on-surface-muted">
                            {row.unitsLabel}
                          </span>
                          <span className="font-title text-title-md text-on-surface tabular-nums">
                            {row.unitsValue}
                          </span>
                        </div>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectRegion(row.title)}
                          className="font-label text-label-md text-primary hover:text-primary-hover underline underline-offset-4 cursor-pointer"
                        >
                          {row.prefillLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (Desktop): Pure, uncluttered architectural photograph */}
          {activeRow && (
            <div className="hidden lg:block lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-outline-subtle bg-surface h-[460px] xl:h-[490px]">
                <div ref={photoWrapperRef} className="h-full w-full will-change-transform">
                  <img
                    src={activeMedia.src}
                    alt={activeRow.imageAlt}
                    style={{ objectPosition: activeMedia.objectPosition }}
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
