'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n/useI18n';
import { AddIcon, ArrowForwardIcon, RemoveIcon } from './Icons';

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
  const [scopeFilter, setScopeFilter] = useState<ScopeFilterKey>('all');
  const [activeNum, setActiveNum] = useState<string>('01');
  const [openNum, setOpenNum] = useState<string | null>('01');

  const sectionRef = useRef<HTMLElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const tabButtonRefs = useRef<Partial<Record<ScopeFilterKey, HTMLButtonElement | null>>>({});
  const rowBodyRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const stageMediaRef = useRef<HTMLDivElement>(null);
  const stageOverlayRef = useRef<HTMLDivElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);
  const didMountStageRef = useRef(false);
  const prevOpenNumRef = useRef<string | null>('01');

  const filteredRows = t.home.scopeRows.filter((row) =>
    scopeFilter === 'all' ? true : row.filterCategories.includes(scopeFilter),
  );

  const activeRow =
    filteredRows.find((r) => r.num === activeNum) ??
    filteredRows[0] ??
    t.home.scopeRows[0];

  const activeMedia =
    (activeRow ? REGION_IMAGES[activeRow.num] : undefined) ?? REGION_IMAGES['01']!;

  // 1. ScrollTrigger entrance + hairline draw + continuous Lenis parallax on sticky showcase image
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (hairlineRef.current) {
          gsap.fromTo(
            hairlineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.25,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                once: true,
              },
            },
          );
        }

        if (stageImgRef.current && stageMediaRef.current) {
          gsap.fromTo(
            stageImgRef.current,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // 2. GSAP sliding pill indicator under active filter tab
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
          duration: 0.48,
          ease: 'expo.out',
        });
      }
    };

    updateIndicator(true);
    const onResize = () => updateIndicator(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [scopeFilter, locale]);

  // 3. GSAP smooth height accordion expand / collapse across rows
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
          { height: el.offsetHeight || 0, opacity: 0, y: 10 },
          {
            height: 'auto',
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power3.out',
            onComplete: () => {
              ScrollTrigger.refresh();
            },
          },
        );
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          y: -4,
          duration: 0.36,
          ease: 'power3.inOut',
        });
      }
    });
  }, [openNum, scopeFilter]);

  // 4. GSAP lens-focus crossfade on sticky right architectural card when switching region
  useEffect(() => {
    if (!didMountStageRef.current) {
      didMountStageRef.current = true;
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    if (stageMediaRef.current) {
      gsap.fromTo(
        stageMediaRef.current,
        { filter: 'blur(8px)', opacity: 0.72 },
        {
          filter: 'blur(0px)',
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'filter',
        },
      );
    }

    if (stageOverlayRef.current) {
      gsap.fromTo(
        stageOverlayRef.current,
        { y: 16, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.56,
          delay: 0.06,
          ease: 'power4.out',
          clearProps: 'filter,transform',
        },
      );
    }
  }, [activeRow?.num]);

  const handleTabClick = (tabKey: ScopeFilterKey) => {
    setScopeFilter(tabKey);
    const firstMatch = t.home.scopeRows.find((r) =>
      tabKey === 'all' ? true : r.filterCategories.includes(tabKey),
    );
    if (firstMatch) {
      setActiveNum(firstMatch.num);
      setOpenNum(firstMatch.num);
    }
  };

  const handleRowClick = (num: string) => {
    setActiveNum(num);
    setOpenNum((curr) => (curr === num ? null : num));
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-surface-stone py-24 lg:py-32 px-6 lg:px-12 mt-20 overflow-x-clip"
    >
      {/* Top animated architectural progress hairline */}
      <div
        ref={hairlineRef}
        aria-hidden="true"
        className="mx-auto max-w-[1280px] h-[2px] origin-left bg-gradient-to-r from-primary via-coral/70 to-outline-subtle mb-14 lg:mb-16"
      />

      <div className="mx-auto max-w-[1280px] flex flex-col gap-12 lg:gap-16">
        {/* Header + Sliding Luxury Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div data-reveal-focus className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {t.home.scopeEyebrow}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t.home.scopeTitle}
            </h2>
          </div>

          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Property scope filter"
            className="relative inline-flex flex-wrap items-center gap-1 rounded-full border border-outline-subtle bg-surface/85 backdrop-blur-md p-1.5 self-start lg:self-auto shadow-[0_6px_22px_rgba(20,22,21,0.04)]"
          >
            {/* GSAP animated sliding backdrop */}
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

        {/* 12-Col Asymmetric Showcase: Left Smooth Accordion Rows + Right Sticky Luxury Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Expandable Hairline Rows */}
          <div
            data-stagger-group
            className="lg:col-span-6 divide-y divide-outline-subtle border-y border-outline-subtle"
          >
            {filteredRows.map((row) => {
              const isOpen = openNum === row.num;
              const isActive = activeRow?.num === row.num;
              const media = REGION_IMAGES[row.num] ?? REGION_IMAGES['01']!;

              return (
                <div
                  key={row.num}
                  data-stagger-item
                  onMouseEnter={() => setActiveNum(row.num)}
                  className={`group relative transition-colors duration-300 ${
                    isOpen ? 'py-7 lg:py-8' : 'py-5 lg:py-6'
                  }`}
                >
                  {/* Subtle left Cobalt indicator bar when row is active */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 bottom-6 w-[2px] rounded-full bg-primary transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleRowClick(row.num)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 pl-4 text-left"
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-label text-label-sm tabular-nums transition-colors duration-300 ${
                          isActive ? 'text-primary' : 'text-on-surface-muted'
                        }`}
                      >
                        {row.num}
                      </span>
                      <h3
                        className={`font-title text-title-lg transition-transform duration-300 group-hover:translate-x-1 ${
                          isActive ? 'text-on-surface' : 'text-on-surface/85'
                        }`}
                      >
                        {row.title}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-on-surface bg-on-surface text-on-dark'
                          : 'border-outline-subtle bg-surface text-on-surface group-hover:border-on-surface'
                      }`}
                    >
                      {isOpen ? (
                        <RemoveIcon className="text-title-md" />
                      ) : (
                        <AddIcon className="text-title-md" />
                      )}
                    </span>
                  </button>

                  {/* Animated Accordion Content */}
                  <div
                    ref={(el) => {
                      rowBodyRefs.current[row.num] = el;
                    }}
                    style={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    className="overflow-hidden pl-4"
                  >
                    <div className="pt-6 flex flex-col gap-6">
                      {/* Mobile-only image (Desktop uses the right sticky architectural frame) */}
                      <div className="lg:hidden overflow-hidden rounded-xl border border-outline-subtle">
                        <img
                          src={media.src}
                          alt={row.imageAlt}
                          style={{ objectPosition: media.objectPosition }}
                          className="h-48 w-full object-cover"
                        />
                      </div>

                      <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                        {row.description}
                      </p>

                      <div className="grid grid-cols-2 gap-6 border-t border-outline-subtle pt-5">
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
                          className="inline-flex items-center gap-2 rounded-full border border-outline-subtle bg-surface px-5 py-2.5 font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
                        >
                          <span>{row.prefillLabel.replace(' →', '')}</span>
                          <ArrowForwardIcon className="text-title-md" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (Desktop): Sticky Luxury Architectural Showcase Card */}
          {activeRow && (
            <div data-float-panel className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
              <div className="group relative h-[520px] overflow-hidden rounded-2xl border border-outline-subtle bg-surface shadow-[0_24px_64px_rgba(20,22,21,0.10)]">
                <div ref={stageMediaRef} className="absolute inset-0 will-change-transform">
                  <img
                    ref={stageImgRef}
                    src={activeMedia.src}
                    alt={activeRow.imageAlt}
                    style={{ objectPosition: activeMedia.objectPosition }}
                    className="h-full w-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                </div>

                {/* Top Floating Liquid Badge */}
                <div className="relative z-10 flex items-center justify-between p-6">
                  <span className="inline-flex items-center gap-2 rounded-full backdrop-blur-xl bg-black/45 border border-white/20 px-4 py-1.5 font-label text-label-sm uppercase text-on-dark tabular-nums">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                    <span>
                      {activeRow.num} · {activeRow.regionValue}
                    </span>
                  </span>
                </div>

                {/* Bottom Floating Frosted Dossier Card */}
                <div className="absolute inset-x-6 bottom-6 z-10">
                  <div
                    ref={stageOverlayRef}
                    className="rounded-xl backdrop-blur-2xl backdrop-saturate-150 bg-black/55 border border-white/20 p-6 text-on-dark shadow-[0_16px_40px_rgba(0,0,0,0.28)] flex flex-col gap-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-on-dark">
                        {activeRow.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-dark-muted line-clamp-2">
                        {activeRow.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-label text-[10px] uppercase tracking-wider text-on-dark-muted">
                          {activeRow.unitsLabel}
                        </span>
                        <span className="font-title text-title-md text-on-dark tabular-nums">
                          {activeRow.unitsValue}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectRegion(activeRow.title)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label text-label-md text-on-primary hover:bg-primary-hover transition-colors duration-state-change cursor-pointer shadow-[0_8px_20px_rgba(37,78,219,0.35)]"
                      >
                        <span>{activeRow.prefillLabel.replace(' →', '')}</span>
                        <ArrowForwardIcon className="text-title-md" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
