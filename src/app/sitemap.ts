import type { MetadataRoute } from 'next';
import { ROUTES } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://huurbaken.de';
  const lastModified = new Date();

  return Object.values(ROUTES).flatMap((route) => [
    {
      url: `${baseUrl}${route.paths.en}`,
      lastModified,
      alternates: {
        languages: {
          en: `${baseUrl}${route.paths.en}`,
          nl: `${baseUrl}${route.paths.nl}`,
        },
      },
    },
    {
      url: `${baseUrl}${route.paths.nl}`,
      lastModified,
      alternates: {
        languages: {
          en: `${baseUrl}${route.paths.en}`,
          nl: `${baseUrl}${route.paths.nl}`,
        },
      },
    },
  ]);
}
