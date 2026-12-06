import { defineRouting } from 'next-intl/routing';

/**
 * Centralized multi-language routing config.
 * Adding a new language (e.g. 'de', 'fr', 'es') only requires:
 * 1) Adding the locale code to `locales`
 * 2) Adding its translated slugs under `pathnames` (optional; falls back to canonical paths)
 * 3) Creating `messages/<locale>.json`
 */
export const routing = defineRouting({
  locales: ['en', 'nl'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/how-it-works': {
      nl: '/hoe-het-werkt',
    },
    '/about': {
      nl: '/over-ons',
    },
    '/faq': {
      nl: '/veelgestelde-vragen',
    },
    '/contact': {
      nl: '/contact',
    },
    '/privacy': {
      nl: '/privacy',
    },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

export type RouteKey =
  | 'home'
  | 'howItWorks'
  | 'about'
  | 'faq'
  | 'contact'
  | 'privacy';

export const ROUTE_KEY_TO_PATHNAME: Record<RouteKey, AppPathname> = {
  home: '/',
  howItWorks: '/how-it-works',
  about: '/about',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
};

export const PATHNAME_TO_ROUTE_KEY: Record<AppPathname, RouteKey> = {
  '/': 'home',
  '/how-it-works': 'howItWorks',
  '/about': 'about',
  '/faq': 'faq',
  '/contact': 'contact',
  '/privacy': 'privacy',
};
