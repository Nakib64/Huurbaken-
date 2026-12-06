'use client';

import React from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { HuurbakenLogo } from './HuurbakenLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterProps {
  topBorder?: boolean;
}

export function Footer({ topBorder = true }: FooterProps) {
  const { t, toRoute } = useI18n();

  return (
    <footer
      className={`bg-surface ${
        topBorder ? 'border-t border-outline-subtle pt-16' : 'pt-20'
      } pb-12 px-6 lg:px-12`}
    >
      <div className="mx-auto max-w-[1280px] flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-4 items-start">
            <Link href={toRoute('home')} aria-label="HUURBAKEN">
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
              href={toRoute('home')}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.home}
            </Link>
            <Link
              href={toRoute('howItWorks')}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.howItWorks}
            </Link>
            <Link
              href={toRoute('about')}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.nav.about}
            </Link>
            <Link
              href={toRoute('faq')}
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
              href={`${toRoute('contact')}?type=apartment`}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.apartment}
            </Link>
            <Link
              href={`${toRoute('contact')}?type=multi-family`}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.multiFamily}
            </Link>
            <Link
              href={`${toRoute('contact')}?type=inherited`}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.inherited}
            </Link>
            <Link
              href={`${toRoute('contact')}?type=portfolio`}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.acquisitionsLinks.portfolio}
            </Link>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              {t.footer.legalHeading}
            </span>
            <Link
              href={toRoute('privacy')}
              className="font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {t.footer.privacyLabel}
            </Link>
            <Link
              href={`${toRoute('privacy')}#impressum`}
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
