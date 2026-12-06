'use client';

import React, { Suspense, useRef } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { AssessmentForm } from '../AssessmentForm';
import { Footer } from '../Footer';
import { CheckCircleIcon } from '../Icons';
import { Navbar } from '../Navbar';

export function ContactView() {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);

  useLuxuryMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface-stone">
      <Navbar variant="subpage" />

      <main id="contact-top" className="flex-1">
        {/* SECTION 1: Compact Editorial Header */}
        <section className="bg-surface-stone pt-8 sm:pt-12 pb-6 sm:pb-10 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-2.5 sm:gap-3 max-w-2xl">
              <span
                data-hero-focus
                className="font-label text-label-sm uppercase text-on-surface-muted"
              >
                {t.contact.eyebrow}
              </span>
              <h1
                data-hero-focus
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
              >
                {t.contact.title}
              </h1>
              <p
                data-hero-focus
                className="font-body text-body-lg text-on-surface-muted"
              >
                {t.contact.description}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: 12-Column Conversion Split (Form First on Mobile!) */}
        <section id="assessment-form" className="bg-surface-stone pb-14 lg:pb-20 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Column (4 cols desktop; appears below form on mobile) */}
            <aside
              data-stagger-group
              className="order-2 lg:order-1 lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-5 lg:gap-6"
            >
              {/* Card 1: What to expect */}
              <div
                data-stagger-item
                className="rounded-2xl border border-outline-subtle bg-surface p-7 flex flex-col gap-5"
              >
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  {t.contact.expectEyebrow}
                </span>
                <ul className="flex flex-col gap-3.5">
                  {t.contact.expectItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-body text-body-md text-on-surface"
                    >
                      <CheckCircleIcon className="text-title-md text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card 2: After you submit */}
              <div
                data-stagger-item
                className="rounded-2xl border border-outline-subtle bg-surface-stone p-7 flex flex-col gap-5"
              >
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  {t.contact.timelineEyebrow}
                </span>
                <div className="flex flex-col gap-4">
                  {t.contact.timelineSteps.map((step) => (
                    <div key={step.num} className="flex items-start gap-3">
                      <span className="font-label text-label-sm text-on-surface-muted tabular-nums mt-0.5">
                        {step.num}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-on-surface">
                          {step.title}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                          {step.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Direct Human Fallback & Privacy */}
              <div
                data-stagger-item
                className="rounded-2xl border border-outline-subtle bg-surface p-7 flex flex-col gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src="/images/gruenderzeit-facade.webp"
                    alt={t.contact.directThumbAlt}
                    className="h-12 w-12 rounded-full object-cover border border-outline-subtle"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface tabular-nums">
                      {t.contact.directPhone}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      {t.contact.directEmail}
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted border-t border-outline-subtle pt-3">
                  {t.contact.privacyNote}
                </p>
              </div>
            </aside>

            {/* Right Main Form Card (8 cols desktop; first thing visitors see on mobile) */}
            <div data-hero-float className="order-1 lg:order-2 lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-outline-subtle bg-surface p-5 sm:p-8 lg:p-12 min-h-[420px] lg:min-h-[520px]" />
                }
              >
                <AssessmentForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
