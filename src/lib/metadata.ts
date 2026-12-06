import type { Metadata } from 'next';
import { getDictionary } from '@/i18n';
import { ROUTES, type Locale, type RouteKey } from './routes';

export function buildPageMetadata(key: RouteKey, locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const meta = dict.meta[key];
  const route = ROUTES[key];

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: route.paths[locale],
      languages: {
        en: route.paths.en,
        nl: route.paths.nl,
      },
    },
  };
}
