'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap, useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { CheckIcon } from '../Icons';
import { Navbar } from '../Navbar';
import { QuickCallbackForm } from '../QuickCallbackForm';
import { ScrollPinnedShowcase, type ShowcaseItem } from '../ScrollPinnedShowcase';

const STAGE_IMAGES = [
  { src: '/images/multifamily-rhineland.webp', objectPosition: 'center center' },
  { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center center' },
  { src: '/images/apartment-interior.webp', objectPosition: 'center center' },
  { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center 35%' },
] as const;

export function HowItWorksView() {
  const { t } = useI18n();
  const [activeStage, setActiveStage] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageCaptionRef = useRef<HTMLDivElement>(null);
  const mobileStageCaptionRef = useRef<HTMLDivElement>(null);
  const didMountStageRef = useRef(false);

  const stageShowcaseItems: ShowcaseItem[] = useMemo(
    () =>
      t.howItWorks.stages.map((stage, idx) => {
        const media = STAGE_IMAGES[idx % STAGE_IMAGES.length] ?? STAGE_IMAGES[0];
        const specs = [{ label: stage.spec1Label, value: stage.spec1Value, tabular: true }];
        if (stage.spec2Label && stage.spec2Value) {
          specs.push({
            label: stage.spec2Label,
            value: stage.spec2Value,
            tabular: false,
          });
        }

        return {
          id: `stage-${idx}`,
          title: stage.detailTitle,
          description: stage.detailDescription,
          specs,
          imageSrc: media.src,
          imageAlt: stage.imageAlt ?? t.howItWorks.heroImageAlt,
          imageObjectPosition: media.objectPosition,
        };
      }),
    [t.howItWorks.stages, t.howItWorks.heroImageAlt],
  );

  useLuxuryMotion(rootRef);

  useEffect(() => {
    if (!didMountStageRef.current) {
      didMountStageRef.current = true;
      return;
    }
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
    animateFocusSwap(
      isDesktop ? stageCaptionRef.current : mobileStageCaptionRef.current,
    );
  }, [activeStage]);

  const currentStage = t.howItWorks.stages[activeStage] ?? t.howItWorks.stages[0];

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface">
      <Navbar variant="subpage" />

      <main id="process-top" className="flex-1">
        {/* SECTION 1: Editorial Header + Rounded Hero Strip */}
        <section className="bg-surface pt-10 sm:pt-14 lg:pt-24 pb-12 lg:pb-20 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-8 lg:gap-12">
            <div className="max-w-[620px] text-center flex flex-col items-center gap-3 sm:gap-4">
              <span
                data-hero-focus
                className="font-label text-label-sm uppercase text-on-surface-muted"
              >
                {t.howItWorks.eyebrow}
              </span>
              <h1
                data-hero-focus
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
              >
                {t.howItWorks.title}
              </h1>
              <p
                data-hero-focus
                className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty"
              >
                {t.howItWorks.description}
              </p>
            </div>

            <div
              data-hero-frame
              className="relative w-full overflow-hidden rounded-2xl border border-outline-subtle will-change-transform"
            >
              <img
                data-hero-bg
                src="/images/gruenderzeit-facade.webp"
                alt={t.howItWorks.heroImageAlt}
                className="h-[240px] sm:h-[360px] lg:h-[520px] w-full object-cover will-change-transform"
              />
              <div
                data-hero-float
                className="absolute bottom-3.5 left-3.5 sm:bottom-6 sm:left-6 inline-flex items-center gap-2 rounded-full backdrop-blur-xl bg-black/65 border border-white/15 px-3.5 py-2 sm:px-5 sm:py-2.5 text-on-dark max-w-[calc(100%-28px)]"
              >
                <span
                  className="h-2 w-2 rounded-full bg-coral shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate font-label text-label-sm sm:text-label-md tabular-nums">
                  {t.howItWorks.heroBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Interactive Timeline (Mobile Card < 1024px + Desktop Split >= 1024px) */}
        <section className="px-4 lg:px-6 bg-surface pb-12 lg:pb-20">
          {/* Mobile Version (< 1024px) */}
          <div className="lg:hidden mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-outline-subtle bg-[#141615] text-on-dark">
            <div className="relative h-44 sm:h-52 w-full overflow-hidden">
              <img
                src="/images/apartment-interior.webp"
                alt={t.howItWorks.timelineImageAlt}
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#141615]"
                aria-hidden="true"
              />
              <span className="absolute top-4 left-4 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-label text-label-sm uppercase text-on-dark">
                {t.howItWorks.timelineEyebrow}
              </span>
            </div>

            <div className="p-5 sm:p-7 flex flex-col gap-5">
              <div className="-mx-5 sm:-mx-7 px-5 sm:px-7 flex items-center gap-2 overflow-x-auto no-scrollbar">
                {t.howItWorks.stages.map((stage, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`shrink-0 rounded-full px-4 py-2 font-title text-title-md tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-surface text-on-surface'
                          : 'border border-white/15 bg-white/[0.06] text-on-dark/80 hover:text-on-dark'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              {currentStage && (
                <div
                  ref={mobileStageCaptionRef}
                  className="rounded-xl bg-white/[0.06] border border-white/15 p-5 flex flex-col gap-2"
                >
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-coral shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm uppercase text-on-dark tabular-nums">
                      {currentStage.tag}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-dark">
                    {currentStage.desc}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Frosted Split (>= 1024px) */}
          <div className="hidden lg:grid relative mx-auto max-w-[1400px] min-h-[560px] overflow-hidden rounded-2xl border border-outline-subtle grid-cols-2">
            <img
              data-parallax-img
              src="/images/apartment-interior.webp"
              alt={t.howItWorks.timelineImageAlt}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div aria-hidden="true" />

            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-14 flex flex-col justify-between gap-10 text-on-dark"
            >
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-on-dark">
                  {t.howItWorks.timelineEyebrow}
                </span>
                <div className="flex flex-col gap-2 pt-2">
                  {t.howItWorks.stages.map((stage, idx) => {
                    const isActive = activeStage === idx;
                    return (
                      <button
                        key={stage.label}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        className={`text-left font-headline text-headline-md tabular-nums transition-opacity duration-state-change cursor-pointer ${
                          isActive
                            ? 'text-on-dark'
                            : 'text-on-dark/60 hover:text-on-dark'
                        }`}
                      >
                        {stage.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {currentStage && (
                <div
                  ref={stageCaptionRef}
                  className="rounded-xl bg-black/50 border border-white/15 p-5 flex flex-col gap-1.5"
                >
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-coral"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm uppercase text-on-dark tabular-nums">
                      {currentStage.tag}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-dark">
                    {currentStage.desc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 3: Dual-Experience 4-Stage Specification Showcase */}
        <ScrollPinnedShowcase
          surface="white"
          title={t.howItWorks.stagesDetailTitle}
          items={stageShowcaseItems}
        />

        {/* SECTION 4: Asymmetric 50/50 Split with Circular Crop */}
        <section className="bg-surface-stone border-y border-outline-subtle py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div
              data-reveal-focus
              className="lg:col-span-6 flex flex-col items-center text-center gap-5 sm:gap-6 px-2 sm:px-4"
            >
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t.howItWorks.prepTitle}
              </h2>
              <img
                src="/images/apartment-interior.webp"
                alt={t.howItWorks.prepCircleAlt}
                className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40 rounded-full object-cover border border-outline-subtle"
              />
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                {t.howItWorks.prepDescription}
              </p>
              <ul
                data-stagger-group
                className="w-full max-w-md divide-y divide-outline-subtle border-y border-outline-subtle text-left"
              >
                {t.howItWorks.prepChecklist.map((item) => (
                  <li
                    key={item}
                    data-stagger-item
                    className="py-3.5 flex items-center justify-between gap-3 font-body text-body-md text-on-surface"
                  >
                    <span>{item}</span>
                    <CheckIcon className="text-title-md text-primary shrink-0" />
                  </li>
                ))}
              </ul>
            </div>

            <div data-float-panel className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-outline-subtle">
                <img
                  data-parallax-img
                  src="/images/apartment-interior.webp"
                  alt={t.howItWorks.prepTallAlt}
                  className="h-[260px] sm:h-[380px] lg:h-[540px] w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Bottom CTA / Quick Callback Band */}
        <section className="p-4 lg:p-6 bg-surface">
          {/* Mobile Card (< 1024px) */}
          <div className="lg:hidden mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-outline-subtle bg-[#161817] text-on-dark">
            <div className="relative h-44 sm:h-52 w-full overflow-hidden">
              <img
                src="/images/multifamily-rhineland.webp"
                alt={t.howItWorks.bottomImageAlt}
                className="h-full w-full object-cover object-[center_75%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#161817]"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 sm:p-8 flex flex-col gap-5">
              <h2 className="font-headline text-headline-lg-mobile text-on-dark">
                {t.howItWorks.bottomTitle}
              </h2>
              <QuickCallbackForm
                showPropertyType={false}
                idPrefix="hiw-lead-mobile"
              />
            </div>
          </div>

          {/* Desktop Frosted Split (>= 1024px) */}
          <div className="hidden lg:grid relative mx-auto max-w-[1400px] min-h-[520px] overflow-hidden rounded-2xl border border-outline-subtle grid-cols-2">
            <img
              data-parallax-img
              src="/images/multifamily-rhineland.webp"
              alt={t.howItWorks.bottomImageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[center_75%] will-change-transform"
            />
            <div aria-hidden="true" />
            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-14 flex flex-col justify-center gap-6 text-on-dark"
            >
              <h2 className="font-headline text-headline-lg text-on-dark">
                {t.howItWorks.bottomTitle}
              </h2>
              <QuickCallbackForm
                showPropertyType={false}
                idPrefix="hiw-lead"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
