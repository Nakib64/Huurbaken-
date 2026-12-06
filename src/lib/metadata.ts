import type { Metadata } from 'next';
import { getMessages } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import {
  ROUTE_KEY_TO_PATHNAME,
  routing,
  type Locale,
  type RouteKey,
} from '@/i18n/routing';
import type { Dictionary } from '@/i18n/types';

export async function buildPageMetadata(
  key: RouteKey,
  locale: Locale,
): Promise<Metadata> {
  const messages = (await getMessages({ locale })) as unknown as Dictionary;
  const meta = messages.meta[key];
  const pathname = ROUTE_KEY_TO_PATHNAME[key];

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = getPathname({ href: pathname, locale: loc });
  }

  const canonical = getPathname({ href: pathname, locale });

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      siteName: 'HUURBAKEN',
      locale: locale === 'nl' ? 'nl_NL' : 'en_US',
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}
