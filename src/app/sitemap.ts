import type { MetadataRoute } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type AppPathname } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://huurbaken.de';
  const lastModified = new Date();
  const pathnames = Object.keys(routing.pathnames) as AppPathname[];

  return pathnames.flatMap((pathname) => {
    const languages: Record<string, string> = {};
    for (const loc of routing.locales) {
      languages[loc] = `${baseUrl}${getPathname({ href: pathname, locale: loc })}`;
    }

    return routing.locales.map((locale) => ({
      url: `${baseUrl}${getPathname({ href: pathname, locale })}`,
      lastModified,
      alternates: { languages },
    }));
  });
}
