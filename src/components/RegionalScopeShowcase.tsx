'use client';

import React, { useMemo, useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import {
  ScrollPinnedShowcase,
  type ShowcaseItem,
  type ShowcaseTab,
} from './ScrollPinnedShowcase';

type ScopeFilterKey = 'all' | 'apartments' | 'multiFamily' | 'portfolios';

const REGION_IMAGES: Record<string, { src: string; objectPosition: string }> = {
  '01': { src: '/images/multifamily-rhineland.webp', objectPosition: 'center center' },
  '02': { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center center' },
  '03': { src: '/images/multifamily-rhineland.webp', objectPosition: 'center 25%' },
  '04': { src: '/images/gruenderzeit-facade.webp', objectPosition: 'center 35%' },
};

interface RegionalScopeShowcaseProps {
  onSelectRegion: (regionName: string) => void;
}

export function RegionalScopeShowcase({
  onSelectRegion,
}: RegionalScopeShowcaseProps) {
  const { t } = useI18n();
  const [scopeFilter, setScopeFilter] = useState<ScopeFilterKey>('all');

  const tabs: ShowcaseTab[] = useMemo(
    () => [
      { key: 'all', label: t.home.scopeTabs.all },
      { key: 'apartments', label: t.home.scopeTabs.apartments },
      { key: 'multiFamily', label: t.home.scopeTabs.multiFamily },
      { key: 'portfolios', label: t.home.scopeTabs.portfolios },
    ],
    [t.home.scopeTabs],
  );

  const items: ShowcaseItem[] = useMemo(() => {
    const filtered = t.home.scopeRows.filter((row) =>
      scopeFilter === 'all' ? true : row.filterCategories.includes(scopeFilter),
    );

    return filtered.map((row) => {
      const media = REGION_IMAGES[row.num] ?? REGION_IMAGES['01']!;
      return {
        id: row.num,
        num: row.num,
        title: row.title,
        description: row.description,
        specs: [
          { label: row.regionLabel, value: row.regionValue },
          { label: row.unitsLabel, value: row.unitsValue, tabular: true },
        ],
        ctaLabel: row.prefillLabel,
        onCtaClick: () => onSelectRegion(row.title),
        imageSrc: media.src,
        imageAlt: row.imageAlt,
        imageObjectPosition: media.objectPosition,
      };
    });
  }, [t.home.scopeRows, scopeFilter, onSelectRegion]);

  return (
    <ScrollPinnedShowcase
      surface="stone"
      eyebrow={t.home.scopeEyebrow}
      title={t.home.scopeTitle}
      tabs={tabs}
      activeTab={scopeFilter}
      onTabChange={(nextKey) => setScopeFilter(nextKey as ScopeFilterKey)}
      items={items}
    />
  );
}
