'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { ArrowForwardIcon } from '../Icons';
import { Navbar } from '../Navbar';

export function NotFoundView() {
  const { t, toRoute } = useI18n();

  return (
    <div className="min-h-screen flex flex-col bg-surface-stone">
      <Navbar variant="minimal" />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-6">
          <img
            src="/images/gruenderzeit-facade.webp"
            alt={t.notFound.imageAlt}
            className="h-24 w-24 rounded-full object-cover border border-outline-subtle"
          />

          <span className="font-display text-display text-on-surface-muted/40 tabular-nums select-none">
            404
          </span>

          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            {t.notFound.title}
          </h1>

          <p className="font-body text-body-md text-on-surface-muted max-w-md">
            {t.notFound.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href={toRoute('home')}
              className="rounded-full bg-on-surface px-6 py-3.5 font-label text-label-lg text-on-dark hover:bg-primary transition-colors duration-state-change"
            >
              {t.notFound.backHome}
            </Link>
            <Link
              href={toRoute('contact')}
              className="rounded-full border border-outline-subtle bg-surface px-6 py-3.5 font-label text-label-lg text-on-surface hover:border-on-surface transition-colors duration-state-change"
            >
              {t.notFound.requestAssessment}
            </Link>
          </div>
        </div>

        {/* 4 Quick Destination Links */}
        <div className="mx-auto max-w-[960px] w-full mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {t.notFound.quickLinks.map((item) => (
            <Link
              key={item.routeKey}
              href={toRoute(item.routeKey)}
              className="rounded-xl border border-outline-subtle bg-surface p-5 flex items-center justify-between hover:border-on-surface transition-colors duration-state-change"
            >
              <span className="font-title text-title-md text-on-surface">
                {item.label}
              </span>
              <ArrowForwardIcon className="text-title-md text-on-surface-muted" />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
