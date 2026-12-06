'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap, useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { AddIcon, CheckIcon, RemoveIcon } from '../Icons';
import { Navbar } from '../Navbar';
import { QuickCallbackForm } from '../QuickCallbackForm';

export function HowItWorksView() {
  const { t } = useI18n();
  const [activeStage, setActiveStage] = useState(0);
  const [openDetail, setOpenDetail] = useState<number | null>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageCaptionRef = useRef<HTMLDivElement>(null);
  const didMountStageRef = useRef(false);

  useLuxuryMotion(rootRef);

  useEffect(() => {
    if (!didMountStageRef.current) {
      didMountStageRef.current = true;
      return;
    }
    animateFocusSwap(stageCaptionRef.current);
  }, [activeStage]);

  const currentStage = t.howItWorks.stages[activeStage] ?? t.howItWorks.stages[0];

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface">
      <Navbar variant="subpage" />

      <main id="process-top" className="flex-1">
        {/* SECTION 1: Editorial Header + Rounded Hero Strip */}
        <section className="bg-surface pt-16 lg:pt-24 pb-20 px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-12">
            <div className="max-w-[620px] text-center flex flex-col items-center gap-4">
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
                className="font-body text-body-lg text-on-surface-muted text-pretty"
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
                className="h-[360px] lg:h-[520px] w-full object-cover will-change-transform"
              />
              <div
                data-hero-float
                className="absolute bottom-6 left-6 inline-flex items-center gap-2.5 rounded-full backdrop-blur-xl bg-black/65 border border-white/15 px-5 py-2.5 text-on-dark"
              >
                <span
                  className="h-2 w-2 rounded-full bg-coral"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md tabular-nums">
                  {t.howItWorks.heroBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Interactive Frosted Split Timeline */}
        <section className="px-4 lg:px-6 bg-surface pb-20">
          <div className="relative mx-auto max-w-[1400px] min-h-[560px] overflow-hidden rounded-2xl border border-outline-subtle grid grid-cols-1 lg:grid-cols-2">
            <img
              data-parallax-img
              src="/images/apartment-interior.webp"
              alt={t.howItWorks.timelineImageAlt}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div className="hidden lg:block" aria-hidden="true" />

            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-8 lg:p-14 flex flex-col justify-between gap-10 text-on-dark"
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

        {/* SECTION 3: Expandable 4-Stage Specification Rows */}
        <section className="bg-surface py-20 lg:py-24 px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col gap-10">
            <h2
              data-reveal-focus
              className="font-headline text-headline-md text-on-surface"
            >
              {t.howItWorks.stagesDetailTitle}
            </h2>

            <div
              data-stagger-group
              className="divide-y divide-outline-subtle border-y border-outline-subtle"
            >
              {t.howItWorks.stages.map((stage, idx) => {
                const isOpen = openDetail === idx;
                return (
                  <div
                    key={stage.detailTitle}
                    data-stagger-item
                    className={isOpen ? 'py-8' : 'py-6'}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenDetail((curr) => (curr === idx ? null : idx))
                      }
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <h3 className="font-title text-title-lg text-on-surface tabular-nums">
                        {stage.detailTitle}
                      </h3>
                      {isOpen ? (
                        <RemoveIcon className="text-title-lg text-on-surface" />
                      ) : (
                        <AddIcon className="text-title-lg text-on-surface" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {idx === 0 && (
                          <div className="lg:col-span-4">
                            <img
                              src="/images/multifamily-rhineland.webp"
                              alt={stage.imageAlt ?? t.howItWorks.heroImageAlt}
                              className="h-48 w-full rounded-xl object-cover border border-outline-subtle"
                            />
                          </div>
                        )}
                        <div
                          className={`${
                            idx === 0 ? 'lg:col-span-8' : 'lg:col-span-12'
                          } flex flex-col gap-6`}
                        >
                          <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                            {stage.detailDescription}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-outline-subtle pt-5 max-w-2xl">
                            <div className="flex flex-col gap-1">
                              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                                {stage.spec1Label}
                              </span>
                              <span className="font-title text-title-md text-on-surface tabular-nums">
                                {stage.spec1Value}
                              </span>
                            </div>
                            {stage.spec2Label && stage.spec2Value && (
                              <div className="flex flex-col gap-1">
                                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                                  {stage.spec2Label}
                                </span>
                                <span className="font-title text-title-md text-on-surface">
                                  {stage.spec2Value}
                                </span>
                              </div>
                            )}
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

        {/* SECTION 4: Asymmetric 50/50 Split with Circular Crop */}
        <section className="bg-surface-stone border-y border-outline-subtle py-20 lg:py-24 px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              data-reveal-focus
              className="lg:col-span-6 flex flex-col items-center text-center gap-6 px-4"
            >
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t.howItWorks.prepTitle}
              </h2>
              <img
                src="/images/apartment-interior.webp"
                alt={t.howItWorks.prepCircleAlt}
                className="h-40 w-40 rounded-full object-cover border border-outline-subtle"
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
                    className="py-3.5 flex items-center justify-between font-body text-body-md text-on-surface"
                  >
                    <span>{item}</span>
                    <CheckIcon className="text-title-md text-primary" />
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
                  className="h-[420px] lg:h-[540px] w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Bottom Frosted CTA / Quick Callback Band */}
        <section className="p-4 lg:p-6 bg-surface">
          <div className="relative mx-auto max-w-[1400px] min-h-[520px] overflow-hidden rounded-2xl border border-outline-subtle grid grid-cols-1 lg:grid-cols-2">
            <img
              data-parallax-img
              src="/images/multifamily-rhineland.webp"
              alt={t.howItWorks.bottomImageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[center_75%] will-change-transform"
            />
            <div className="hidden lg:block" aria-hidden="true" />
            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-8 lg:p-14 flex flex-col justify-center gap-6 text-on-dark"
            >
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-dark">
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
