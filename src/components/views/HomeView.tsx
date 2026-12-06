'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap, useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { ArrowForwardIcon, ExpandMoreIcon } from '../Icons';
import { Navbar } from '../Navbar';
import { QuickCallbackForm } from '../QuickCallbackForm';
import { RegionalScopeShowcase } from '../RegionalScopeShowcase';
import { useSmoothScroll } from '../SmoothScrollProvider';

const SCALE_IMAGES = [
  '/images/apartment-interior.webp',
  '/images/multifamily-rhineland.webp',
  '/images/gruenderzeit-facade.webp',
  '/images/multifamily-rhineland.webp',
] as const;

export function HomeView() {
  const { t } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [activeStep, setActiveStep] = useState(0);
  const [prefilledCity, setPrefilledCity] = useState('');

  const pageRef = useRef<HTMLDivElement>(null);
  const processCaptionRef = useRef<HTMLDivElement>(null);
  const mobileProcessCaptionRef = useRef<HTMLDivElement>(null);
  const didMountStepRef = useRef(false);

  useLuxuryMotion(pageRef);

  useEffect(() => {
    if (!didMountStepRef.current) {
      didMountStepRef.current = true;
      return;
    }
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
    animateFocusSwap(
      isDesktop ? processCaptionRef.current : mobileProcessCaptionRef.current,
    );
  }, [activeStep]);

  const currentStep = t.home.processSteps[activeStep] ?? t.home.processSteps[0];

  const handleSelectRegionForLead = (regionName: string) => {
    setPrefilledCity(regionName);
    scrollTo('#lead-capture');
  };

  return (
    <div ref={pageRef} id="top" className="flex flex-col min-h-screen bg-surface">
      <Navbar variant="hero" />

      {/* 1. HERO: Full-bleed rounded-edge architectural facade */}
      <section className="p-2.5 sm:p-4 lg:p-6 bg-surface">
        <div
          data-hero-frame
          className="relative mx-auto max-w-[1400px] min-h-[580px] h-[calc(100svh-20px)] max-h-[760px] lg:h-auto lg:min-h-[820px] lg:max-h-none overflow-hidden rounded-2xl border border-outline-subtle flex flex-col justify-between will-change-transform"
        >
          <img
            data-hero-bg
            src="/images/multifamily-rhineland.webp"
            alt={t.home.heroImageAlt}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/75"
            aria-hidden="true"
          />

          {/* Top spacer matching fixed hero header height */}
          <div className="h-16 sm:h-20 lg:h-24 shrink-0" aria-hidden="true" />

          {/* Top-left crisp white headline */}
          <div className="relative z-10 px-5 sm:px-8 lg:px-10 pt-4 sm:pt-8 lg:pt-12 pb-6 lg:pb-16 max-w-2xl">
            <h1
              data-hero-focus
              className="font-display text-display-mobile sm:text-[42px] sm:leading-[48px] lg:text-display text-on-dark text-balance"
            >
              {t.home.heroTitle}
            </h1>
          </div>

          {/* Bottom Row: Frosted Preview Card + Responsive Oversized Wordmark */}
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 sm:gap-6 lg:gap-8 px-5 sm:px-8 lg:px-10 pt-4">
            <button
              type="button"
              data-hero-float
              onClick={() => scrollTo('#lead-capture')}
              className="mb-1 sm:mb-4 lg:mb-10 inline-flex items-center gap-3.5 sm:gap-4 rounded-xl backdrop-blur-xl bg-black/50 border border-white/15 p-2.5 sm:p-3 pr-4 sm:pr-5 text-left text-on-dark hover:bg-black/65 transition-colors duration-state-change cursor-pointer max-w-full"
            >
              <img
                src="/images/gruenderzeit-facade.webp"
                alt={t.home.heroThumbAlt}
                className="h-11 w-11 sm:h-14 sm:w-14 rounded-lg object-cover shrink-0"
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-coral shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm uppercase text-on-dark-muted truncate">
                    {t.home.heroCardEyebrow}
                  </span>
                </div>
                <span className="font-title text-title-md text-on-dark tabular-nums">
                  {t.home.heroCardAction}
                </span>
              </div>
            </button>

            <div className="w-full lg:w-auto overflow-hidden select-none leading-none -mb-2 sm:-mb-3 lg:-mb-5">
              <span
                data-hero-float
                className="block font-display font-extrabold tracking-tight text-on-dark/95 text-[clamp(42px,13.5vw,62px)] sm:text-[104px] lg:text-[148px] leading-none will-change-transform"
              >
                {t.home.heroWordmark}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CENTERED STATEMENT (#FFFFFF) */}
      <section id="approach" className="bg-surface py-16 sm:py-24 lg:py-32 px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-5 lg:gap-6">
          <span
            data-reveal-focus
            className="font-label text-label-sm uppercase text-on-surface-muted"
          >
            {t.home.approachEyebrow}
          </span>
          <h2
            data-word-scrub
            className="font-headline text-[23px] leading-[31px] sm:text-headline-md lg:text-headline-lg text-[#C4C2BC] motion-reduce:text-on-surface font-bold text-balance"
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
      <section className="bg-surface pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] flex flex-col gap-7 lg:gap-10">
          <h2
            data-reveal-focus
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
          >
            {t.home.scaleTitle}
          </h2>

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch"
          >
            {t.home.scaleCards.map((card, idx) => (
              <article
                key={card.num}
                data-stagger-item
                className="rounded-xl border border-outline-subtle bg-surface p-5 sm:p-6 lg:p-7 min-h-0 lg:min-h-[280px] flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-4 sm:gap-8 lg:gap-12 transition-colors duration-state-change hover:border-outline"
              >
                <div className="flex items-center sm:items-start justify-between shrink-0 sm:w-full">
                  <img
                    src={SCALE_IMAGES[idx] ?? SCALE_IMAGES[0]}
                    alt={card.imageAlt}
                    className={`h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover border border-outline-subtle ${
                      idx === 3 ? 'object-bottom' : 'object-center'
                    }`}
                  />
                  <span className="hidden sm:inline font-label text-label-sm text-on-surface-muted tabular-nums">
                    {card.num}
                  </span>
                </div>
                <div className="flex flex-col gap-1 min-w-0 flex-1 sm:flex-initial">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-md sm:text-title-lg text-on-surface">
                      {card.title}
                    </h3>
                    <span className="sm:hidden font-label text-label-sm text-on-surface-muted tabular-nums shrink-0">
                      {card.num}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {card.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS BANNER: Mobile-first interactive version (< 1024px) + Frosted Split (>= 1024px) */}
      <section id="process" className="px-4 lg:px-6 bg-surface">
        {/* Mobile Version (< 1024px): Architectural Photo Header + Pill Selector + Full-Width Caption */}
        <div className="lg:hidden mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-outline-subtle bg-[#141615] text-on-dark">
          <div className="relative h-44 sm:h-56 w-full overflow-hidden">
            <img
              src="/images/gruenderzeit-facade.webp"
              alt={t.home.processImageAlt}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#141615]"
              aria-hidden="true"
            />
            <span className="absolute top-4 left-4 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-label text-label-sm uppercase text-on-dark">
              {t.home.processEyebrow}
            </span>
          </div>

          <div className="p-5 sm:p-7 flex flex-col gap-5">
            <div className="-mx-5 sm:-mx-7 px-5 sm:px-7 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {t.home.processSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.word}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`shrink-0 rounded-full px-4 py-2 font-title text-title-md transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-surface text-on-surface'
                        : 'border border-white/15 bg-white/[0.06] text-on-dark/80 hover:text-on-dark'
                    }`}
                  >
                    {step.word}
                  </button>
                );
              })}
            </div>

            {currentStep && (
              <div
                ref={mobileProcessCaptionRef}
                className="rounded-xl bg-white/[0.06] border border-white/15 p-5 flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-coral shrink-0"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-surface px-5 py-3 font-label text-label-md text-on-surface hover:bg-surface-stone transition-colors cursor-pointer"
                >
                  <span>{t.home.processStartCta}</span>
                  <ArrowForwardIcon className="text-title-md" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Version (>= 1024px) */}
        <div className="hidden lg:grid relative mx-auto max-w-[1400px] min-h-[580px] overflow-hidden rounded-2xl border border-outline-subtle grid-cols-2">
          <img
            data-parallax-img
            src="/images/gruenderzeit-facade.webp"
            alt={t.home.processImageAlt}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div aria-hidden="true" />

          <div
            data-float-panel
            className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-14 flex flex-col justify-between gap-10 text-on-dark"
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
      <RegionalScopeShowcase onSelectRegion={handleSelectRegionForLead} />

      {/* 6. ASYMMETRIC SPLIT ("A calmer way to sell") */}
      <section className="bg-surface py-16 sm:py-24 lg:py-32 px-5 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            data-reveal-focus
            className="lg:col-span-5 flex flex-col items-center text-center gap-5 sm:gap-7 lg:gap-8 px-2 sm:px-4"
          >
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t.home.splitTitle}
            </h2>
            <img
              src="/images/apartment-interior.webp"
              alt={t.home.splitCircleAlt}
              className="h-28 w-28 sm:h-36 sm:w-36 lg:h-44 lg:w-44 rounded-full object-cover border border-outline-subtle"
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
                className="h-[260px] sm:h-[380px] lg:h-[580px] w-full object-cover will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. 4-COLUMN TABULAR METRICS */}
      <section className="bg-surface-stone border-y border-outline-subtle py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-9 lg:gap-14">
          <span
            data-reveal-focus
            className="font-label text-label-sm uppercase text-on-surface-muted"
          >
            {t.home.metricsEyebrow}
          </span>
          <div
            data-stagger-group
            className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 text-center"
          >
            {t.home.metrics.map((metric) => (
              <div
                key={metric.label}
                data-stagger-item
                className="flex flex-col items-center gap-1.5 sm:gap-2"
              >
                <span
                  data-counter={metric.value}
                  className="font-display text-[30px] leading-[36px] sm:text-headline-lg lg:text-display text-on-surface tabular-nums"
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
      <section id="faq" className="bg-surface py-16 sm:py-24 lg:py-32 px-5 sm:px-6">
        <div className="mx-auto max-w-3xl flex flex-col gap-8 lg:gap-12">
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
                className="group py-5 lg:py-6"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-title text-title-md sm:text-title-lg text-on-surface">
                  <span>{item.question}</span>
                  <ExpandMoreIcon className="text-title-lg text-on-surface-muted shrink-0 group-open:rotate-180 transition-transform duration-state-change" />
                </summary>
                <p className="pt-3 pr-2 sm:pr-8 font-body text-body-md text-on-surface-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM CTA / LEAD CAPTURE: Mobile gallery card (< 1024px) + Desktop frosted split (>= 1024px) */}
      <section id="lead-capture" className="px-4 lg:px-6 bg-surface">
        {/* Mobile Card (< 1024px) */}
        <div className="lg:hidden mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-outline-subtle bg-[#161817] text-on-dark">
          <div className="relative h-44 sm:h-52 w-full overflow-hidden">
            <img
              src="/images/multifamily-rhineland.webp"
              alt={t.home.bottomCtaImageAlt}
              className="h-full w-full object-cover object-[center_75%]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#161817]"
              aria-hidden="true"
            />
          </div>

          <div className="p-5 sm:p-8 flex flex-col gap-5">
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
              <h2 className="font-headline text-headline-lg-mobile text-on-dark">
                {t.home.bottomCtaTitle}
              </h2>
            </div>

            <QuickCallbackForm
              showPropertyType
              prefilledCity={prefilledCity}
              idPrefix="home-lead-mobile"
            />
          </div>
        </div>

        {/* Desktop 50/50 Frosted Split (>= 1024px) */}
        <div className="hidden lg:grid relative mx-auto max-w-[1400px] min-h-[600px] overflow-hidden rounded-2xl border border-outline-subtle grid-cols-2">
          <img
            data-parallax-img
            src="/images/multifamily-rhineland.webp"
            alt={t.home.bottomCtaImageAlt}
            className="absolute inset-0 h-full w-full object-cover object-[center_75%] will-change-transform"
          />
          <div aria-hidden="true" />

          <div
            data-float-panel
            className="relative z-10 backdrop-blur-xl bg-black/55 border-l border-white/15 p-14 flex flex-col justify-center gap-6 text-on-dark"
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
              <h2 className="font-headline text-headline-lg text-on-dark">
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
