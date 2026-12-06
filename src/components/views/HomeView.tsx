'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap, useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { AddIcon, ExpandMoreIcon, RemoveIcon } from '../Icons';
import { Footer } from '../Footer';
import { Navbar } from '../Navbar';
import { QuickCallbackForm } from '../QuickCallbackForm';
import { useSmoothScroll } from '../SmoothScrollProvider';

type ScopeFilterKey = 'all' | 'apartments' | 'multiFamily' | 'portfolios';

const SCALE_IMAGES = [
  '/images/apartment-interior.webp',
  '/images/multifamily-rhineland.webp',
  '/images/gruenderzeit-facade.webp',
  '/images/multifamily-rhineland.webp',
] as const;

const SCOPE_ROW_IMAGES = [
  '/images/multifamily-rhineland.webp',
  '/images/gruenderzeit-facade.webp',
  '/images/multifamily-rhineland.webp',
  '/images/gruenderzeit-facade.webp',
] as const;

export function HomeView() {
  const { t } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [activeStep, setActiveStep] = useState(0);
  const [scopeFilter, setScopeFilter] = useState<ScopeFilterKey>('all');
  const [expandedRow, setExpandedRow] = useState<string | null>('01');
  const [prefilledCity, setPrefilledCity] = useState('');

  const pageRef = useRef<HTMLDivElement>(null);
  const processCaptionRef = useRef<HTMLDivElement>(null);
  const scopeListRef = useRef<HTMLDivElement>(null);
  const didMountStepRef = useRef(false);
  const didMountFilterRef = useRef(false);

  useLuxuryMotion(pageRef);

  useEffect(() => {
    if (!didMountStepRef.current) {
      didMountStepRef.current = true;
      return;
    }
    animateFocusSwap(processCaptionRef.current);
  }, [activeStep]);

  useEffect(() => {
    if (!didMountFilterRef.current) {
      didMountFilterRef.current = true;
      return;
    }
    animateFocusSwap(scopeListRef.current);
  }, [scopeFilter]);

  const currentStep = t.home.processSteps[activeStep] ?? t.home.processSteps[0];

  const filteredScopeRows = t.home.scopeRows.filter((row) =>
    scopeFilter === 'all' ? true : row.filterCategories.includes(scopeFilter),
  );

  const handleSelectRegionForLead = (regionName: string) => {
    setPrefilledCity(regionName);
    scrollTo('#lead-capture');
  };

  return (
    <div ref={pageRef} id="top" className="flex flex-col min-h-screen bg-surface">
      <Navbar variant="hero" />

      {/* 1. HERO: Full-bleed rounded-edge architectural facade */}
      <section className="p-4 lg:p-6 bg-surface">
        <div
          data-hero-frame
          className="relative mx-auto max-w-[1400px] min-h-[760px] lg:min-h-[820px] overflow-hidden rounded-2xl border border-outline-subtle flex flex-col justify-between will-change-transform"
        >
          <img
            data-hero-bg
            src="/images/multifamily-rhineland.webp"
            alt={t.home.heroImageAlt}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65"
            aria-hidden="true"
          />

          {/* Top spacer matching transparent fixed hero header height */}
          <div className="h-20 lg:h-24 shrink-0" aria-hidden="true" />

          {/* Top-left crisp white headline */}
          <div className="relative z-10 px-6 lg:px-10 pt-12 pb-16 max-w-2xl">
            <h1
              data-hero-focus
              className="font-display text-display-mobile lg:text-display text-on-dark text-balance"
            >
              {t.home.heroTitle}
            </h1>
          </div>

          {/* Bottom Row: Frosted Preview Card (left) + Oversized Cropped Wordmark (right) */}
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 px-6 lg:px-10 pt-8">
            <button
              type="button"
              data-hero-float
              onClick={() => scrollTo('#lead-capture')}
              className="mb-6 lg:mb-10 inline-flex items-center gap-4 rounded-xl backdrop-blur-xl bg-black/45 border border-white/15 p-3 pr-5 text-left text-on-dark hover:bg-black/60 transition-colors duration-state-change cursor-pointer"
            >
              <img
                src="/images/gruenderzeit-facade.webp"
                alt={t.home.heroThumbAlt}
                className="h-14 w-14 rounded-lg object-cover shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <div className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm uppercase text-on-dark-muted">
                    {t.home.heroCardEyebrow}
                  </span>
                </div>
                <span className="font-title text-title-md text-on-dark tabular-nums">
                  {t.home.heroCardAction}
                </span>
              </div>
            </button>

            <div className="overflow-hidden select-none leading-none -mb-3 lg:-mb-5">
              <span
                data-hero-float
                className="block font-display font-extrabold tracking-tight text-on-dark/95 text-[60px] sm:text-[108px] lg:text-[148px] leading-none will-change-transform"
              >
                {t.home.heroWordmark}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CENTERED STATEMENT (#FFFFFF) */}
      <section id="approach" className="bg-surface py-24 lg:py-32 px-6">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-6">
          <span
            data-reveal-focus
            className="font-label text-label-sm uppercase text-on-surface-muted"
          >
            {t.home.approachEyebrow}
          </span>
          <h2
            data-word-scrub
            className="font-headline text-headline-md lg:text-headline-lg text-[#C4C2BC] motion-reduce:text-on-surface font-bold text-balance"
          >
            {t.home.approachStatement.split(/(\s+)/).map((token, idx) =>
              /^\s+$/.test(token) ? (
                token
              ) : (
                <span key={idx} data-scrub-word>
                  {token}
                </span>
              ),
            )}
          </h2>
          <Link
            data-reveal-focus
            href="/how-it-works"
            className="font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-primary transition-colors duration-state-change"
          >
            {t.home.approachLink}
          </Link>
        </div>
      </section>

      {/* 3. 4-CARD ROW ("Every property, regardless of scale") */}
      <section className="bg-surface pb-24 lg:pb-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] flex flex-col gap-10">
          <h2
            data-reveal-focus
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
          >
            {t.home.scaleTitle}
          </h2>

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          >
            {t.home.scaleCards.map((card, idx) => (
              <article
                key={card.num}
                data-stagger-item
                className="rounded-xl border border-outline-subtle bg-surface p-7 min-h-[280px] flex flex-col justify-between gap-12 transition-colors duration-state-change hover:border-outline"
              >
                <div className="flex items-start justify-between">
                  <img
                    src={SCALE_IMAGES[idx] ?? SCALE_IMAGES[0]}
                    alt={card.imageAlt}
                    className={`h-14 w-14 rounded-full object-cover border border-outline-subtle ${
                      idx === 3 ? 'object-bottom' : 'object-center'
                    }`}
                  />
                  <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                    {card.num}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-lg text-on-surface">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {card.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FROSTED SPLIT PROCESS BANNER */}
      <section id="process" className="px-4 lg:px-6 bg-surface">
        <div className="relative mx-auto max-w-[1400px] min-h-[580px] overflow-hidden rounded-2xl border border-outline-subtle grid grid-cols-1 lg:grid-cols-2">
          <img
            data-parallax-img
            src="/images/gruenderzeit-facade.webp"
            alt={t.home.processImageAlt}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Right 50% Dark Frosted Panel */}
          <div
            data-float-panel
            className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-8 lg:p-14 flex flex-col justify-between gap-10 text-on-dark"
          >
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-on-dark">
                {t.home.processEyebrow}
              </span>
              <div className="flex flex-col gap-1 pt-2">
                {t.home.processSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={step.word}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`text-left font-display text-headline-lg transition-opacity duration-state-change cursor-pointer ${
                        isActive
                          ? 'text-on-dark'
                          : 'text-on-dark/45 hover:text-on-dark/80'
                      }`}
                    >
                      {step.word}
                    </button>
                  );
                })}
              </div>
            </div>

            {currentStep && (
              <div
                ref={processCaptionRef}
                className="rounded-xl bg-black/50 border border-white/15 p-5 flex items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-coral"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm uppercase text-on-dark tabular-nums">
                      {currentStep.tag}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-dark">
                    {currentStep.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollTo('#lead-capture')}
                  className="shrink-0 rounded-full bg-surface px-4 py-2 font-label text-label-md text-on-surface hover:bg-surface-stone transition-colors duration-state-change cursor-pointer"
                >
                  {t.home.processStartCta}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. EXPANDABLE ACQUISITION LIST ("Regional scope, lasting clarity") */}
      <section className="bg-surface-stone py-24 lg:py-32 px-6 lg:px-12 mt-20">
        <div className="mx-auto max-w-[1280px] flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div data-reveal-focus className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {t.home.scopeEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t.home.scopeTitle}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Property scope filter"
              className="flex flex-wrap gap-2"
            >
              {(
                ['all', 'apartments', 'multiFamily', 'portfolios'] as const
              ).map((tabKey) => {
                const active = scopeFilter === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setScopeFilter(tabKey);
                      const first = t.home.scopeRows.find((r) =>
                        tabKey === 'all' ? true : r.filterCategories.includes(tabKey),
                      );
                      if (first) setExpandedRow(first.num);
                    }}
                    className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      active
                        ? 'bg-on-surface text-on-dark'
                        : 'border border-outline-subtle bg-surface text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {t.home.scopeTabs[tabKey]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={scopeListRef}
            data-stagger-group
            className="divide-y divide-outline-subtle border-y border-outline-subtle"
          >
            {filteredScopeRows.map((row, idx) => {
              const isOpen = expandedRow === row.num;
              return (
                <div
                  key={row.num}
                  data-stagger-item
                  className={isOpen ? 'py-8' : 'py-6'}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedRow((curr) => (curr === row.num ? null : row.num))
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                        {row.num}
                      </span>
                      <h3 className="font-title text-title-lg text-on-surface">
                        {row.title}
                      </h3>
                    </div>
                    {isOpen ? (
                      <RemoveIcon className="text-title-lg text-on-surface" />
                    ) : (
                      <AddIcon className="text-title-lg text-on-surface" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-5">
                        <img
                          src={SCOPE_ROW_IMAGES[idx % SCOPE_ROW_IMAGES.length]}
                          alt={row.imageAlt}
                          className="h-56 w-full rounded-xl object-cover border border-outline-subtle"
                        />
                      </div>
                      <div className="lg:col-span-7 flex flex-col gap-6">
                        <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                          {row.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-outline-subtle pt-5">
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
                            onClick={() => handleSelectRegionForLead(row.title)}
                            className="font-label text-label-md text-primary hover:text-primary-hover underline underline-offset-4 cursor-pointer"
                          >
                            {row.prefillLabel}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ASYMMETRIC SPLIT ("A calmer way to sell") */}
      <section className="bg-surface py-24 lg:py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div
            data-reveal-focus
            className="lg:col-span-5 flex flex-col items-center text-center gap-8 px-4"
          >
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t.home.splitTitle}
            </h2>
            <img
              src="/images/apartment-interior.webp"
              alt={t.home.splitCircleAlt}
              className="h-44 w-44 rounded-full object-cover border border-outline-subtle"
            />
            <p className="font-body text-body-md text-on-surface-muted max-w-sm">
              {t.home.splitBody}
            </p>
            <Link
              href="/contact"
              className="rounded-full border border-outline-subtle bg-surface px-6 py-3 font-label text-label-lg text-on-surface hover:border-on-surface transition-colors duration-state-change"
            >
              {t.home.splitCta}
            </Link>
          </div>

          <div data-float-panel className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-outline-subtle">
              <img
                data-parallax-img
                src="/images/apartment-interior.webp"
                alt={t.home.splitTallAlt}
                className="h-[420px] lg:h-[580px] w-full object-cover will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. 4-COLUMN TABULAR METRICS */}
      <section className="bg-surface-stone border-y border-outline-subtle py-24 px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-14">
          <span
            data-reveal-focus
            className="font-label text-label-sm uppercase text-on-surface-muted"
          >
            {t.home.metricsEyebrow}
          </span>
          <div
            data-stagger-group
            className="w-full grid grid-cols-2 lg:grid-cols-4 gap-10 text-center"
          >
            {t.home.metrics.map((metric) => (
              <div
                key={metric.label}
                data-stagger-item
                className="flex flex-col items-center gap-2"
              >
                <span
                  data-counter={metric.value}
                  className="font-display text-headline-lg lg:text-display text-on-surface tabular-nums"
                >
                  {metric.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CENTERED FAQ */}
      <section id="faq" className="bg-surface py-24 lg:py-32 px-6">
        <div className="mx-auto max-w-3xl flex flex-col gap-12">
          <h2
            data-reveal-focus
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-center"
          >
            {t.home.faqTitle}
          </h2>

          <div
            data-stagger-group
            className="divide-y divide-outline-subtle border-y border-outline-subtle"
          >
            {t.home.faqItems.map((item, idx) => (
              <details
                key={item.question}
                data-stagger-item
                className="group py-6"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-title text-title-lg text-on-surface">
                  <span>{item.question}</span>
                  <ExpandMoreIcon className="text-title-lg text-on-surface-muted group-open:rotate-180 transition-transform duration-state-change" />
                </summary>
                <p className="pt-3 pr-8 font-body text-body-md text-on-surface-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM FROSTED CTA / LEAD CAPTURE */}
      <section id="lead-capture" className="px-4 lg:px-6 bg-surface">
        <div className="relative mx-auto max-w-[1400px] min-h-[600px] overflow-hidden rounded-2xl border border-outline-subtle grid grid-cols-1 lg:grid-cols-2">
          <img
            data-parallax-img
            src="/images/multifamily-rhineland.webp"
            alt={t.home.bottomCtaImageAlt}
            className="absolute inset-0 h-full w-full object-cover object-[center_75%] will-change-transform"
          />
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Right 50% Dark Frosted Blur Panel with Quick Callback Form */}
          <div
            data-float-panel
            className="relative z-10 backdrop-blur-xl bg-black/55 border-l border-white/15 p-8 lg:p-14 flex flex-col justify-center gap-6 text-on-dark"
          >
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-coral"
                  aria-hidden="true"
                />
                <span className="font-label text-label-sm uppercase text-on-dark-muted">
                  {t.home.bottomCtaEyebrow}
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-dark">
                {t.home.bottomCtaTitle}
              </h2>
            </div>

            <QuickCallbackForm
              showPropertyType
              prefilledCity={prefilledCity}
              idPrefix="home-lead"
            />
          </div>
        </div>
      </section>

      {/* 10. MINIMAL ARCHITECTURAL FOOTER (#FFFFFF) */}
      <Footer topBorder={false} />
    </div>
  );
}
