export type Locale = 'en' | 'nl';

export type RouteKey =
  | 'home'
  | 'howItWorks'
  | 'about'
  | 'faq'
  | 'contact'
  | 'privacy';

export interface RouteEntry {
  key: RouteKey;
  paths: Record<Locale, string>;
}

export const ROUTES: Record<RouteKey, RouteEntry> = {
  home: {
    key: 'home',
    paths: {
      en: '/',
      nl: '/nl',
    },
  },
  howItWorks: {
    key: 'howItWorks',
    paths: {
      en: '/how-it-works',
      nl: '/nl/hoe-het-werkt',
    },
  },
  about: {
    key: 'about',
    paths: {
      en: '/about',
      nl: '/nl/over-ons',
    },
  },
  faq: {
    key: 'faq',
    paths: {
      en: '/faq',
      nl: '/nl/veelgestelde-vragen',
    },
  },
  contact: {
    key: 'contact',
    paths: {
      en: '/contact',
      nl: '/nl/contact',
    },
  },
  privacy: {
    key: 'privacy',
    paths: {
      en: '/privacy',
      nl: '/nl/privacy',
    },
  },
};

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = normalizePath(pathname);
  return normalized === '/nl' || normalized.startsWith('/nl/') ? 'nl' : 'en';
}

export function getLocalizedPath(key: RouteKey, locale: Locale): string {
  return ROUTES[key].paths[locale];
}

export function getRouteKeyFromPath(pathname: string): RouteKey | null {
  const normalized = normalizePath(pathname);
  for (const route of Object.values(ROUTES)) {
    if (route.paths.en === normalized || route.paths.nl === normalized) {
      return route.key;
    }
  }
  return null;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const key = getRouteKeyFromPath(pathname);
  if (key) {
    return getLocalizedPath(key, targetLocale);
  }
  return getLocalizedPath('home', targetLocale);
}
