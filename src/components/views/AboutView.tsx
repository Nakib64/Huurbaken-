'use client';

import React, { useRef } from 'react';
import { Link } from '@/i18n/navigation';
import { useI18n } from '@/i18n/useI18n';
import { useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { ArrowForwardIcon, CheckCircleIcon } from '../Icons';
import { Navbar } from '../Navbar';

const OWNER_IMAGES = [
  '/images/gruenderzeit-facade.webp',
  '/images/multifamily-rhineland.webp',
  '/images/apartment-interior.webp',
  '/images/multifamily-rhineland.webp',
] as const;

export function AboutView() {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);

  useLuxuryMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface">
      <Navbar variant="subpage" />

      <main id="about-top" className="flex-1">
        {/* SECTION 1: Centered Architectural Hero + Wide Frame */}
        <section className="bg-surface pt-10 sm:pt-14 lg:pt-24 pb-12 lg:pb-20 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-8 lg:gap-12">
            <div className="max-w-2xl text-center flex flex-col items-center gap-3 sm:gap-4">
              <span
                data-hero-focus
                className="font-label text-label-sm uppercase text-on-surface-muted"
              >
                {t.about.eyebrow}
              </span>
              <h1
                data-hero-focus
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
              >
                {t.about.title}
              </h1>
              <p
                data-hero-focus
                className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty"
              >
                {t.about.description}
              </p>
            </div>

            <div
              data-hero-frame
              className="relative w-full overflow-hidden rounded-2xl border border-outline-subtle will-change-transform"
            >
              <img
                data-hero-bg
                src="/images/gruenderzeit-facade.webp"
                alt={t.about.heroImageAlt}
                className="h-[240px] sm:h-[360px] lg:h-[520px] w-full object-cover will-change-transform"
              />
              <div
                data-hero-float
                className="absolute bottom-3.5 left-3.5 sm:left-auto sm:bottom-5 sm:right-5 rounded-full backdrop-blur-xl bg-black/65 border border-white/15 px-3.5 py-1.5 text-on-dark max-w-[calc(100%-28px)]"
              >
                <span className="block truncate font-label text-label-sm uppercase">
                  {t.about.heroBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Centered Statement + 3 Standards */}
        <section className="bg-surface-stone border-y border-outline-subtle py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-10 lg:gap-16">
            <h2
              data-reveal-focus
              className="font-headline text-[22px] leading-[30px] sm:text-headline-md text-on-surface text-center max-w-3xl text-balance"
            >
              {t.about.statement}
            </h2>

            <div
              data-stagger-group
              className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
            >
              {t.about.standards.map((std) => (
                <article
                  key={std.label}
                  data-stagger-item
                  className="border-t border-outline-subtle pt-5 lg:pt-6 flex flex-col gap-2.5 lg:gap-3"
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
                    {std.label}
                  </span>
                  <p className="font-body text-body-md text-on-surface">
                    {std.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Challenge vs. Huurbaken Approach */}
        <section className="bg-surface py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col gap-8 lg:gap-10">
            <h2
              data-reveal-focus
              className="font-headline text-headline-md text-on-surface"
            >
              {t.about.challengesTitle}
            </h2>

            <div
              data-stagger-group
              className="divide-y divide-outline-subtle border-y border-outline-subtle"
            >
              {t.about.challenges.map((ch) => (
                <div
                  key={ch.title}
                  data-stagger-item
                  className="py-5 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                >
                  <div className="lg:col-span-4 font-title text-title-lg text-on-surface tabular-nums">
                    {ch.title}
                  </div>
                  <div className="lg:col-span-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-on-surface-muted">
                      {t.about.challengeLabel}
                    </span>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {ch.friction}
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      {t.about.approachLabel}
                    </span>
                    <p className="font-body text-body-sm text-on-surface inline-flex items-start gap-2">
                      <CheckCircleIcon className="text-title-md text-primary shrink-0 mt-0.5" />
                      <span>{ch.solution}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: 4-Card Row ("OWNERS WE WORK WITH") */}
        <section className="bg-surface-stone border-y border-outline-subtle py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col gap-8 lg:gap-10">
            <div data-reveal-focus className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {t.about.ownersEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {t.about.ownersTitle}
              </h2>
            </div>

            <div
              data-stagger-group
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch"
            >
              {t.about.ownersCards.map((card, idx) => (
                <article
                  key={card.num}
                  data-stagger-item
                  className="rounded-xl border border-outline-subtle bg-surface p-5 sm:p-6 lg:p-7 min-h-0 lg:min-h-[270px] flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-4 sm:gap-8 lg:gap-10 transition-colors duration-state-change hover:border-outline"
                >
                  <div className="flex items-center sm:items-start justify-between shrink-0 sm:w-full">
                    <img
                      src={OWNER_IMAGES[idx] ?? OWNER_IMAGES[0]}
                      alt={card.imageAlt}
                      className={`h-12 w-12 rounded-full object-cover border border-outline-subtle ${
                        idx === 3 ? 'object-bottom' : 'object-center'
                      }`}
                    />
                    <span className="hidden sm:inline font-label text-label-sm text-on-surface-muted tabular-nums">
                      {card.num}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 flex-1 sm:flex-initial">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-title-md sm:text-title-lg text-on-surface">
                        {card.title}
                      </h3>
                      <span className="sm:hidden font-label text-label-sm text-on-surface-muted tabular-nums">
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

        {/* SECTION 5: 4-Column Tabular Metrics + Transparency Note */}
        <section className="bg-surface py-14 sm:py-20 lg:py-24 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] flex flex-col gap-10 lg:gap-14">
            <div
              data-stagger-group
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 text-center"
            >
              {t.about.metrics.map((m) => (
                <div
                  key={m.label}
                  data-stagger-item
                  className="flex flex-col gap-1.5 sm:gap-2"
                >
                  <span
                    data-counter={m.value}
                    className="font-headline text-[30px] leading-[36px] sm:text-headline-lg text-on-surface tabular-nums"
                  >
                    {m.value}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            <div
              data-float-panel
              className="rounded-xl border border-outline-subtle bg-surface-stone p-5 sm:p-6 text-center"
            >
              <p className="font-body text-body-sm text-on-surface-muted">
                {t.about.transparencyNote}
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA Band */}
        <section className="p-4 lg:p-6 bg-surface">
          {/* Mobile Version (< 1024px) */}
          <div className="lg:hidden mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-outline-subtle bg-[#161817] text-on-dark">
            <div className="relative h-44 sm:h-52 w-full overflow-hidden">
              <img
                src="/images/multifamily-rhineland.webp"
                alt={t.about.bottomImageAlt}
                className="h-full w-full object-cover object-[center_75%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#161817]"
                aria-hidden="true"
              />
            </div>
            <div className="p-5 sm:p-8 flex flex-col gap-4 sm:gap-5">
              <h2 className="font-headline text-headline-lg-mobile text-on-dark">
                {t.about.bottomTitle}
              </h2>
              <p className="font-body text-body-md text-on-dark-muted">
                {t.about.bottomDescription}
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-hover self-start transition-colors duration-state-change"
              >
                <span>{t.about.bottomCta}</span>
                <ArrowForwardIcon className="text-title-md" />
              </Link>
            </div>
          </div>

          {/* Desktop Frosted Split (>= 1024px) */}
          <div className="hidden lg:grid relative mx-auto max-w-[1400px] min-h-[420px] overflow-hidden rounded-2xl border border-outline-subtle grid-cols-2">
            <img
              data-parallax-img
              src="/images/multifamily-rhineland.webp"
              alt={t.about.bottomImageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[center_75%] will-change-transform"
            />
            <div aria-hidden="true" />
            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-14 flex flex-col justify-center gap-6 text-on-dark"
            >
              <h2 className="font-headline text-headline-lg text-on-dark">
                {t.about.bottomTitle}
              </h2>
              <p className="font-body text-body-md text-on-dark-muted">
                {t.about.bottomDescription}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-hover self-start transition-colors duration-state-change"
              >
                <span>{t.about.bottomCta}</span>
                <ArrowForwardIcon className="text-title-md" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
