'use client';

import React from 'react';
import { Link } from '@/i18n/navigation';
import { useI18n } from '@/i18n/useI18n';
import { HuurbakenLogo } from './HuurbakenLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterProps {
  topBorder?: boolean;
}

export function Footer({ topBorder = true }: FooterProps) {
  const { t } = useI18n();

  return (
    <footer
      className={`bg-surface ${
        topBorder ? 'border-t border-outline-subtle pt-12 lg:pt-16' : 'pt-14 lg:pt-20'
      } pb-10 lg:pb-12 px-5 sm:px-6 lg:px-12`}
    >
      <div className="mx-auto max-w-[1280px] flex flex-col gap-10 lg:gap-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="col-span-2 lg:col-span-5 flex flex-col gap-4 items-start">
            <Link href="/" aria-label="HUURBAKEN">
              <HuurbakenLogo variant="light" size="sm" />
            </Link>
            <p className="font-body text-body-sm text-on-surface-muted max-w-xs">
              {t.footer.tagline}
            </p>
            <LanguageSwitcher variant="light" className="mt-1" />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.footer.navigationHeading}
            </span>
            <Link
              href="/"
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/how-it-works"
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.howItWorks}
            </Link>
            <Link
              href="/about"
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/faq"
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.faq}
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.footer.acquisitionsHeading}
            </span>
            <Link
              href={{ pathname: '/contact', query: { type: 'apartment' } }}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.apartment}
            </Link>
            <Link
              href={{ pathname: '/contact', query: { type: 'multi-family' } }}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.multiFamily}
            </Link>
            <Link
              href={{ pathname: '/contact', query: { type: 'inherited' } }}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.inherited}
            </Link>
            <Link
              href={{ pathname: '/contact', query: { type: 'portfolio' } }}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.portfolio}
            </Link>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.footer.legalHeading}
            </span>
            <Link
              href="/privacy"
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.privacyLabel}
            </Link>
            <Link
              href={{ pathname: '/privacy', hash: 'impressum' }}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.impressumLabel}
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-outline-subtle pt-8">
          <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
            {t.footer.copyright}
          </p>
          <p className="font-body text-body-sm text-on-surface-muted">
            {t.footer.cities}
          </p>
        </div>
      </div>
    </footer>
  );
}
