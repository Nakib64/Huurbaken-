'use client';

import React, { useRef, useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { Navbar } from '../Navbar';
import { useSmoothScroll } from '../SmoothScrollProvider';

export function PrivacyView() {
  const { t } = useI18n();
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState('sec-01');
  const rootRef = useRef<HTMLDivElement>(null);

  useLuxuryMotion(rootRef);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setActiveId(targetId);
    scrollTo(`#${targetId}`, -96);
  };

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface">
      <Navbar variant="subpage" />

      <main className="flex-1">
        {/* SECTION 1: Minimal Legal Header */}
        <section className="bg-surface pt-10 sm:pt-14 lg:pt-16 pb-10 lg:pb-12 px-5 sm:px-6 lg:px-12 border-b border-outline-subtle">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-3 sm:gap-4 max-w-3xl">
              <span
                data-hero-focus
                className="font-label text-label-sm uppercase text-on-surface-muted"
              >
                {t.privacy.eyebrow}
              </span>
              <h1
                data-hero-focus
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
              >
                {t.privacy.title}
              </h1>
              <p
                data-hero-focus
                className="font-body text-body-lg text-on-surface-muted"
              >
                {t.privacy.description}
              </p>
              <span
                data-hero-focus
                className="font-body text-body-sm text-on-surface-muted tabular-nums pt-2"
              >
                {t.privacy.metaNote}
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 2: 12-Column Sticky Table of Contents + Editorial Prose */}
        <section className="bg-surface py-10 sm:py-16 lg:py-20 px-5 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Mobile Compact Jump Pills (< 1024px) */}
            <div className="lg:hidden -mx-5 sm:-mx-6 px-5 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {t.privacy.sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => handleJump(e, sec.id)}
                    className={`shrink-0 rounded-full border px-3.5 py-2 font-label text-label-md whitespace-nowrap tabular-nums transition-colors ${
                      isActive
                        ? 'border-on-surface bg-on-surface text-on-dark'
                        : 'border-outline-subtle bg-surface-stone text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {sec.tocLabel}
                  </a>
                );
              })}
              <a
                href="#impressum"
                onClick={(e) => handleJump(e, 'impressum')}
                className={`shrink-0 rounded-full border px-3.5 py-2 font-label text-label-md whitespace-nowrap tabular-nums transition-colors ${
                  activeId === 'impressum'
                    ? 'border-on-surface bg-on-surface text-on-dark'
                    : 'border-outline-subtle bg-surface-stone text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {t.privacy.impressum.tocLabel}
              </a>
            </div>

            {/* Desktop Sticky Sidebar (4 cols) */}
            <aside
              data-hero-float
              className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 flex-col gap-4"
            >
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {t.privacy.contentsLabel}
              </span>
              <nav
                aria-label="Privacy policy sections"
                className="flex flex-col border-l border-outline-subtle"
              >
                {t.privacy.sections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => handleJump(e, sec.id)}
                      className={`border-l-2 pl-4 py-2 font-label text-label-md tabular-nums transition-colors duration-state-change ${
                        isActive
                          ? 'border-on-surface text-on-surface'
                          : 'border-transparent text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {sec.tocLabel}
                    </a>
                  );
                })}
                <a
                  href="#impressum"
                  onClick={(e) => handleJump(e, 'impressum')}
                  className={`border-l-2 pl-4 py-2 font-label text-label-md tabular-nums transition-colors duration-state-change ${
                    activeId === 'impressum'
                      ? 'border-on-surface text-on-surface'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {t.privacy.impressum.tocLabel}
                </a>
              </nav>
            </aside>

            {/* Right Reading Column (8 cols) */}
            <div
              data-stagger-group
              className="lg:col-span-8 max-w-[65ch] flex flex-col gap-12"
            >
              {t.privacy.sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  data-stagger-item
                  className="border-t border-outline-subtle pt-6 flex flex-col gap-3 scroll-mt-24"
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
                    {sec.num}
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {sec.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {sec.body}
                  </p>
                </article>
              ))}

              <article
                id="impressum"
                data-float-panel
                className="rounded-2xl border border-outline-subtle bg-surface-stone p-8 flex flex-col gap-4 scroll-mt-24"
              >
                <span className="font-label text-label-sm uppercase text-on-surface-muted tabular-nums">
                  {t.privacy.impressum.eyebrow}
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {t.privacy.impressum.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {t.privacy.impressum.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-outline-subtle pt-4 font-body text-body-sm text-on-surface">
                  {t.privacy.impressum.fields.map((field) => (
                    <div key={field.label}>
                      <span className="text-on-surface-muted">{field.label}</span>{' '}
                      <span>{field.value}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
