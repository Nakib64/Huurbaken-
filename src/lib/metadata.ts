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

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: getPathname({ href: pathname, locale }),
      languages,
    },
  };
}
