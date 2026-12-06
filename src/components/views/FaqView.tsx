'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useI18n } from '@/i18n/useI18n';
import { animateFocusSwap, useLuxuryMotion } from '@/lib/useLuxuryMotion';
import { Footer } from '../Footer';
import { ArrowForwardIcon, ExpandMoreIcon, SearchIcon } from '../Icons';
import { Navbar } from '../Navbar';

type FaqTopicKey = 'all' | 'process' | 'tenants' | 'discretion';

const TOPIC_KEYS: readonly FaqTopicKey[] = [
  'all',
  'process',
  'tenants',
  'discretion',
] as const;

export function FaqView() {
  const { t } = useI18n();
  const [activeTopic, setActiveTopic] = useState<FaqTopicKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const faqListRef = useRef<HTMLDivElement>(null);
  const didMountTopicRef = useRef(false);

  useLuxuryMotion(rootRef);

  useEffect(() => {
    if (!didMountTopicRef.current) {
      didMountTopicRef.current = true;
      return;
    }
    animateFocusSwap(faqListRef.current);
  }, [activeTopic]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return t.faq.items.filter((item) => {
      const matchesTopic =
        activeTopic === 'all' || item.category === activeTopic;
      if (!matchesTopic) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [t.faq.items, activeTopic, searchQuery]);

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-surface">
      <Navbar variant="subpage" />

      <main id="faq-top" className="flex-1">
        {/* SECTION 1: Minimal Centered Header */}
        <section className="bg-surface pt-16 lg:pt-24 pb-16 px-6 lg:px-12 border-b border-outline-subtle">
          <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-4">
            <span
              data-hero-focus
              className="font-label text-label-sm uppercase text-on-surface-muted"
            >
              {t.faq.eyebrow}
            </span>
            <h1
              data-hero-focus
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
            >
              {t.faq.title}
            </h1>
            <p
              data-hero-focus
              className="font-body text-body-lg text-on-surface-muted"
            >
              {t.faq.description}
            </p>
          </div>
        </section>

        {/* SECTION 2: Sticky Split FAQ Workspace */}
        <section className="bg-surface-stone py-16 lg:py-24 px-6 lg:px-12">
          <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Column (4 cols) */}
            <aside
              data-hero-float
              className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-outline-subtle bg-surface p-8 flex flex-col gap-6"
            >
              <img
                src="/images/apartment-interior.webp"
                alt={t.faq.asideImageAlt}
                className="h-24 w-24 rounded-full object-cover border border-outline-subtle"
              />
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {t.faq.asideTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  {t.faq.asideDescription}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-on-surface px-6 py-3 font-label text-label-lg text-on-dark hover:bg-primary transition-colors duration-state-change self-start"
              >
                {t.faq.asideCta}
              </Link>
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                {t.faq.asideBadge}
              </span>
            </aside>

            {/* Right Main Column (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-title-lg text-on-surface-muted pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.faq.searchPlaceholder}
                  aria-label={t.faq.searchPlaceholder}
                  className="w-full rounded-full border border-outline-subtle bg-surface pl-12 pr-6 py-3.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div
                role="tablist"
                aria-label="FAQ categories"
                className="flex flex-wrap gap-2"
              >
                {TOPIC_KEYS.map((topic) => {
                  const isActive = activeTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTopic(topic)}
                      className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'bg-on-surface text-on-dark'
                          : 'border border-outline-subtle bg-surface text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {t.faq.categories[topic]}
                    </button>
                  );
                })}
              </div>

              <div ref={faqListRef}>
                {filteredItems.length > 0 ? (
                  <div
                    data-stagger-group
                    className="rounded-2xl border border-outline-subtle bg-surface divide-y divide-outline-subtle px-8"
                  >
                    {filteredItems.map((item, idx) => (
                      <details
                        key={item.question}
                        data-stagger-item
                        className="group py-6"
                        open={idx === 0 && activeTopic === 'all' && !searchQuery}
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
                ) : (
                  <div className="rounded-2xl border border-outline-subtle bg-surface p-10 text-center flex flex-col items-center gap-4">
                    <p className="font-body text-body-md text-on-surface-muted">
                      {t.faq.emptyState}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTopic('all');
                        setSearchQuery('');
                      }}
                      className="rounded-full border border-outline-subtle bg-surface px-5 py-2.5 font-label text-label-md text-on-surface hover:border-on-surface transition-colors duration-state-change cursor-pointer"
                    >
                      {t.faq.emptyClear}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Bottom Frosted CTA Band */}
        <section className="p-4 lg:p-6 bg-surface">
          <div className="relative mx-auto max-w-[1400px] min-h-[420px] overflow-hidden rounded-2xl border border-outline-subtle grid grid-cols-1 lg:grid-cols-2">
            <img
              data-parallax-img
              src="/images/gruenderzeit-facade.webp"
              alt={t.faq.bottomImageAlt}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div className="hidden lg:block" aria-hidden="true" />
            <div
              data-float-panel
              className="relative z-10 backdrop-blur-xl bg-black/70 border-l border-white/15 p-8 lg:p-14 flex flex-col justify-center gap-6 text-on-dark"
            >
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-dark">
                {t.faq.bottomTitle}
              </h2>
              <p className="font-body text-body-md text-on-dark-muted">
                {t.faq.bottomDescription}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-hover self-start transition-colors duration-state-change"
              >
                <span>{t.faq.bottomCta}</span>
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
